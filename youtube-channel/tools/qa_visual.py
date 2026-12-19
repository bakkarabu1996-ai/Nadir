"""Visual QA gate. Run after make_episode.py and BEFORE upload. Upload only if it prints QA PASS.

    python tools/qa_visual.py storyboards/NN-slug.json out/

1. Storyboard checks: enough data graphics, not too much plain text, no text overflow,
   sources on quoted numbers, screenshots sharp enough, zoom boxes on real content,
   thumbnail arrow target set and on real content.
2. Renders one still per scene + the thumbnail (studio/qa-stills.mjs) into out/qa/,
   checks none is blank, and builds contact sheets out/qa/sheet-NN.png plus
   out/qa/thumb-check.png (full size, 168x94 and greyscale).
3. Writes out/qa/qa_report.json. Exit code 1 on any failure.

The automatic checks can't judge everything: AUTOMATION.md step 6 requires opening every
contact sheet and the thumbnail check image and fixing anything that looks wrong.
"""
import datetime as _dt
import json
import os
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageStat

ROOT = Path(__file__).resolve().parent.parent
STUDIO = ROOT / "studio"
PUB = STUDIO / "public"
FPS = 30

# Scene families
DATA = {"delta", "chart", "bars", "stats", "waffle", "timeline", "compare", "progress", "number", "dashboard", "network", "source", "screen"}
TEXT_ONLY = {"statement", "punch", "title"}
NEEDS_SOURCE = {"delta", "chart", "bars", "stats", "waffle", "progress", "timeline"}  # number: needs source unless own data
KNOWN = DATA | TEXT_ONLY | {"list", "flow", "calendar", "outro", "chapter"}

# Limits
MIN_DATA_SHARE = 0.45  # of scenes
MAX_TEXT_SHARE = 0.30
MAX_TEXT_RUN = 2  # consecutive text-only scenes
MAX_NO_DATA_SECONDS = 20
MIN_DATA_PER_CHAPTER = 2
MAX_UP = 1.5  # keep in step with studio/src/scenes.tsx
MIN_FOCUS_STD = 14
MIN_SCREEN_W = 1400  # narrower screenshots look small and soft on a 1080p frame
LIMITS = {  # max characters per on-screen field
    "statement.text": 110, "punch.text": 28, "title.title": 60, "list.heading": 40, "list.item": 34,
    "number.label": 40, "flow.step": 22, "bars.heading": 48, "bars.label": 18, "stats.heading": 48,
    "stats.label": 28, "waffle.heading": 48, "waffle.label": 30, "timeline.heading": 48, "timeline.when": 14,
    "timeline.what": 30, "compare.heading": 48, "compare.title": 20, "compare.item": 32, "progress.heading": 48,
    "progress.label": 40, "source.quote": 170, "chart.heading": 48, "screen.label": 26, "outro.text": 60, "chapter.title": 40, "delta.heading": 48, "delta.when": 18,
}


def screen_geometry(src_w, src_h, focus):
    """Mirror of screenGeometry() in studio/src/scenes.tsx."""
    aspect = src_w / src_h
    max_w, max_h = min(1640, src_w * 1.1), min(820, src_h * 1.1)
    w, h = max_w, max_w / aspect
    if h > max_h:
        h = max_h
        w = max_h * aspect
    w = round(w)
    want = min(2.2, 0.6 / max(focus[2], focus[3])) if focus else 1.08
    z = max(1, min(want, src_w * MAX_UP / w))
    return w, round(h), z, want


def focus_std(img_path, focus):
    with Image.open(img_path) as im:
        g = im.convert("L")
        W, H = g.size
        x, y, w, h = focus
        box = (int(x * W), int(y * H), int((x + w) * W), int((y + h) * H))
        if box[2] - box[0] < 4 or box[3] - box[1] < 4:
            return 0.0
        return ImageStat.Stat(g.crop(box)).stddev[0]


def check_board(board, scenes):
    fails, warns = [], []
    types = [s.get("type") for s in board["scenes"]]
    n = len(types)
    for i, t in enumerate(types):
        if t not in KNOWN:
            fails.append(f"scene {i}: unknown type {t!r}")

    # --- mix of graphics vs text ---
    data_share = sum(t in DATA for t in types) / max(1, n)
    text_share = sum(t in TEXT_ONLY for t in types) / max(1, n)
    if data_share < MIN_DATA_SHARE:
        fails.append(f"only {data_share:.0%} of scenes are data graphics (need >= {MIN_DATA_SHARE:.0%})")
    if text_share > MAX_TEXT_SHARE:
        fails.append(f"{text_share:.0%} of scenes are plain text (statement/punch/title; max {MAX_TEXT_SHARE:.0%})")
    run = 0
    for i, t in enumerate(types):
        run = run + 1 if t in TEXT_ONLY else 0
        if run > MAX_TEXT_RUN:
            fails.append(f"scene {i}: {run} plain-text scenes in a row (max {MAX_TEXT_RUN})")
    for i in range(2, n):
        if types[i] == types[i - 1] == types[i - 2]:
            fails.append(f"scene {i}: 3 '{types[i]}' scenes in a row (max 2)")

    # time without a data graphic, per chapter counts (needs frames from episode.json)
    if scenes:
        gap, chap, counts = 0.0, -1, []
        for i, sc in enumerate(scenes):
            if i == 0 or sc.get("section"):
                chap += 1
                counts.append([sc.get("section") or f"chapter {chap}", 0])
            secs = sc["frames"] / FPS
            if sc["type"] in DATA:
                counts[-1][1] += 1
                gap = 0
            else:
                gap += secs
                if gap > MAX_NO_DATA_SECONDS:
                    fails.append(f"scene {i}: {gap:.0f}s without a data graphic (max {MAX_NO_DATA_SECONDS}s)")
                    gap = -1e9  # report once per stretch
        for name, c in counts:
            if c < MIN_DATA_PER_CHAPTER:
                fails.append(f"chapter '{name}': {c} data graphics (need >= {MIN_DATA_PER_CHAPTER})")

    # --- roadmap strip: every chapter label must fit its share of the bar ---
    # uses built frames when available (episode.json), else narration length as a proxy
    src = scenes if scenes else board["scenes"]
    dur = lambda sc: sc.get("frames") or max(1, len(sc.get("narration", "").split()))
    total = sum(dur(sc) for sc in src) or 1
    chaps = []
    for i, sc in enumerate(src):
        if i == 0 or sc.get("section"):
            chaps.append([sc.get("tag") or sc.get("section") or "Intro", 0])
        chaps[-1][1] += dur(sc)
    if len(chaps) > 6:
        fails.append(f"{len(chaps)} chapters: the roadmap strip holds 6 at most")
    if len(chaps) > 1:
        usable = 1740 - 18 * (len(chaps) - 1)
        for name, fr in chaps:
            need = (len(name) + 3) * 13.5  # 16 px caps + 3 px tracking + "01 "
            have = usable * fr / total
            if len(name) > 14:
                fails.append(f"chapter label '{name}' is {len(name)} chars (max 14 for the roadmap)")
            elif need > have:
                fails.append(f"chapter '{name}' is too short for its roadmap label ({have:.0f}px < {need:.0f}px): shorten the label or merge chapters")
    for i, sc in enumerate(board["scenes"]):
        st = sc.get("stamp")
        if st and len(st.get("text", "")) > 14:
            fails.append(f"scene {i}: stamp '{st['text']}' too long (max 14)")
        ct = sc.get("counter")
        if ct and not (1 <= ct.get("n", 0) <= ct.get("of", 0) <= 9):
            fails.append(f"scene {i}: counter {ct} invalid")
        if sc.get("strike") and len(sc["strike"]) > 30:
            fails.append(f"scene {i}: strike text too long (max 30)")

    # --- per-scene content ---
    def lim(i, key, text):
        if text is not None and len(str(text)) > LIMITS[key]:
            fails.append(f"scene {i}: {key} too long ({len(str(text))} > {LIMITS[key]} chars): {str(text)[:50]}…")

    for i, s in enumerate(board["scenes"]):
        t = s.get("type")
        if t == "statement": lim(i, "statement.text", s.get("text"))
        if t == "punch": lim(i, "punch.text", s.get("text"))
        if t == "title": lim(i, "title.title", s.get("title"))
        if t == "outro": lim(i, "outro.text", s.get("text"))
        if t == "chapter": lim(i, "chapter.title", s.get("title"))
        if t == "delta":
            lim(i, "delta.heading", s.get("heading"))
            lim(i, "delta.when", s.get("from", {}).get("when")); lim(i, "delta.when", s.get("to", {}).get("when"))
        if t == "list":
            lim(i, "list.heading", s.get("heading"))
            if len(s.get("items", [])) > 4: fails.append(f"scene {i}: list has > 4 items")
            for it in s.get("items", []): lim(i, "list.item", it)
        if t == "number": lim(i, "number.label", s.get("label"))
        if t == "flow":
            for st in s.get("steps", []): lim(i, "flow.step", st)
        if t == "chart": lim(i, "chart.heading", s.get("heading"))
        if t == "bars":
            lim(i, "bars.heading", s.get("heading"))
            if not 2 <= len(s.get("bars", [])) <= 6: fails.append(f"scene {i}: bars needs 2–6 bars")
            for b in s.get("bars", []): lim(i, "bars.label", b.get("label"))
        if t == "stats":
            lim(i, "stats.heading", s.get("heading"))
            if not 2 <= len(s.get("stats", [])) <= 4: fails.append(f"scene {i}: stats needs 2–4 tiles")
            for st in s.get("stats", []): lim(i, "stats.label", st.get("label"))
        if t == "waffle":
            lim(i, "waffle.heading", s.get("heading")); lim(i, "waffle.label", s.get("label"))
            if not (0 <= s.get("filled", -1) <= s.get("total", 0) <= 100): fails.append(f"scene {i}: waffle needs 0 <= filled <= total <= 100")
        if t == "timeline":
            lim(i, "timeline.heading", s.get("heading"))
            if not 2 <= len(s.get("points", [])) <= 6: fails.append(f"scene {i}: timeline needs 2–6 points")
            for p in s.get("points", []): lim(i, "timeline.when", p.get("when")); lim(i, "timeline.what", p.get("what"))
        if t == "compare":
            lim(i, "compare.heading", s.get("heading"))
            for side in ("left", "right"):
                sd = s.get(side, {})
                lim(i, "compare.title", sd.get("title"))
                if len(sd.get("items", [])) > 4: fails.append(f"scene {i}: compare {side} has > 4 items")
                for it in sd.get("items", []): lim(i, "compare.item", it)
        if t == "progress":
            lim(i, "progress.heading", s.get("heading")); lim(i, "progress.label", s.get("label"))
        if t == "source":
            lim(i, "source.quote", s.get("quote"))
            if not s.get("publisher"): fails.append(f"scene {i}: source card without publisher")
        if t in NEEDS_SOURCE and not s.get("source"):
            fails.append(f"scene {i}: {t} shows numbers but has no 'source' (use e.g. 'Hushwork YouTube Studio' for our own data)")
        if t == "screen":
            lim(i, "screen.label", s.get("label"))
            p = PUB / s.get("image", "")
            if not p.is_file():
                fails.append(f"scene {i}: screenshot missing: {s.get('image')}")
                continue
            with Image.open(p) as im:
                sw, sh = im.size
            for r in s.get("redact", []):
                if len(r) not in (4, 5) or min(r[:4]) < 0 or r[0] + r[2] > 1.001 or r[1] + r[3] > 1.001:
                    fails.append(f"scene {i}: redact box {r} outside the image")
            f = s.get("focus")
            if f:
                if len(f) != 4 or min(f) < 0 or f[0] + f[2] > 1.001 or f[1] + f[3] > 1.001 or f[2] <= 0 or f[3] <= 0:
                    fails.append(f"scene {i}: focus box {f} outside the image (0–1 units)")
                    continue
                sd = focus_std(p, f)
                if sd < MIN_FOCUS_STD:
                    fails.append(f"scene {i}: focus box {f} on {s['image']} looks empty (contrast {sd:.1f} < {MIN_FOCUS_STD}); point it at the real number/label")
            w, h, z, want = screen_geometry(sw, sh, f)
            if sw < MIN_SCREEN_W:
                fails.append(f"scene {i}: {s['image']} is only {sw}px wide (min {MIN_SCREEN_W}); it shows small and soft. Recapture at 2x or use a data graphic instead")
            if f and want > z * 1.25:
                warns.append(f"scene {i}: zoom capped at {z:.2f}x (wanted {want:.2f}x) because {s['image']} has too few pixels; recapture at 2x")

    # --- thumbnail ---
    th = board.get("thumbnail", {})
    words = len(f"{th.get('big', '')} {th.get('small', '')}".split())
    if words > 4:
        fails.append(f"thumbnail text has {words} words (max 4 incl. the big number)")
    if th.get("image"):
        p = PUB / th["image"]
        if not p.is_file():
            fails.append(f"thumbnail image missing: {th['image']}")
        elif Image.open(p).size[0] < MIN_SCREEN_W:
            fails.append(f"thumbnail image {th['image']} is too low-res ({Image.open(p).size[0]}px); use a 2x capture")
        elif not th.get("focus"):
            fails.append("thumbnail has an image but no 'focus' box: the arrow needs a real target")
        else:
            sd = focus_std(p, th["focus"])
            if sd < MIN_FOCUS_STD:
                fails.append(f"thumbnail focus {th['focus']} looks empty (contrast {sd:.1f}); point it at the number the thumbnail is about")
    return fails, warns, {"data_share": round(data_share, 2), "text_share": round(text_share, 2), "scenes": n}


def render_stills(qa_dir):
    npx_node = "node"
    subprocess.run([npx_node, "qa-stills.mjs", str(qa_dir.resolve())], cwd=STUDIO, check=True)


def check_stills(qa_dir):
    fails = []
    for p in sorted(qa_dir.glob("scene-*.png")):
        with Image.open(p) as im:
            g = im.convert("L").resize((480, 270))
            # centre region (where content lives) must not be flat background
            centre = g.crop((60, 30, 420, 220))
            if ImageStat.Stat(centre).stddev[0] < 10:
                fails.append(f"{p.name}: looks blank (no visible content)")
    return fails


# Phrases viewers recognise as AI-written. Fail on any (whole-word, case-insensitive).
AI_TELLS = [
    "delve", "dive in", "dive into", "let's dive", "deep dive", "game-changer", "game changer", "unlock", "unleash",
    "in today's video", "in this video we", "buckle up", "without further ado", "in the ever-evolving", "ever-changing landscape",
    "landscape of", "realm of", "tapestry", "testament to", "navigate the", "harness the power", "elevate your",
    "supercharge", "seamless", "revolutionize", "revolutionise", "cutting-edge", "a myriad of", "plethora", "furthermore",
    "moreover", "in conclusion", "it's important to note", "it is important to note", "at the end of the day",
    "the secret sauce", "level up", "hidden gem", "embark", "journey of", "smash that like", "stay tuned",
]
import re as _re


def check_script(board):
    """AI-tell and realism scan of the narration. Fails on stock AI phrasing and robotic rhythm."""
    fails, warns = [], []
    lines = [(i, s.get("narration", "")) for i, s in enumerate(board["scenes"]) if s.get("narration")]
    text = " ".join(t for _, t in lines)
    low = text.lower()
    for p in AI_TELLS:
        if _re.search(r"(?<![a-z])" + _re.escape(p) + r"(?![a-z])", low):
            where = [i for i, t in lines if p in t.lower()]
            fails.append(f"AI-sounding phrase '{p}' in scene(s) {where}: rewrite in plain spoken words")
    if text.count("—") + text.count(" - ") > max(3, len(text.split()) // 250):
        fails.append(f"{text.count('—')} em dashes in narration: people don't talk in dashes; use full stops")
    nx = len(_re.findall(r"\b(?:it's|it is|this is|that's) not (?:just )?[^.,;]{1,40}[,;—-]+ (?:it's|it is|this is|that's)\b", low))
    if nx > 1:
        fails.append(f"'it's not X, it's Y' construction used {nx} times (max 1): a classic AI tell")
    sents = [s for s in _re.split(r"(?<=[.!?])\s+", text) if len(s.split()) > 0]
    if len(sents) >= 20:
        lens = [len(s.split()) for s in sents]
        mean = sum(lens) / len(lens)
        sd = (sum((l - mean) ** 2 for l in lens) / len(lens)) ** 0.5
        if sd < 4:
            fails.append(f"sentence lengths too uniform (sd {sd:.1f} words; need >= 4): vary short and long like real speech")
        if max(lens) > 30:
            warns.append(f"longest sentence is {max(lens)} words: hard to follow when spoken")
    # rule-of-three lists everywhere ("fast, simple, and powerful")
    triads = len(_re.findall(r"\b\w+, \w+,? and \w+\b", low))
    if sents and triads / len(sents) > 0.12:
        fails.append(f"{triads} 'A, B and C' triplets: too formulaic, break the pattern")
    return fails, warns


# References to other videos. Owner rule: only ever refer to LIVE videos (public, past publish time).
_NUM = r"(?:\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)"
_DAY = r"(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)"
VIDEO_REFS = [
    # references to OUR other videos (generic talk like "your first video gets 40 views" is fine)
    r"\b(?:my|our|this channel's)\s+(?:\w+\s+){0,2}(?:video|episode|upload)s?\b",
    r"\b(?:in|from|on) (?:the|my|our|this) (?:last|previous|next|earlier|other|first) (?:one|video|episode)\b",
    r"\b(?:next|last|previous) time\b", r"\bwe (?:covered|talked about|showed|looked at) (?:this|that|it) (?:before|earlier|last)\b",
    r"\bwe(?:'re| are) (?:now )?on (?:video|episode)\b", r"\b(?:video|episode) (?:\d+|two|three|four|five) (?:is|comes|drops|goes live|will)\b",
    r"\bsee you (?:on |next |this )?(?:" + _DAY + r"|next week|soon|then|in the next)\b",
    r"\bcoming (?:up )?(?:on |this |next )?(?:" + _DAY + r"|next week|soon)\b",
    r"^\s*next\s*:", r"\bwatch (?:this|that) (?:video|one) next\b", r"\bin the next (?:video|episode|one)\b",
    r"^\s*(?:video|episode|ep\.?)\s*#?\d+\s*$",  # an on-screen label that is just "Video 1"
]


def _texts(obj, skip=("type", "image", "url", "source", "section", "audio", "ref_video", "mode")):
    if isinstance(obj, str):
        yield obj
    elif isinstance(obj, dict):
        for k, v in obj.items():
            if k not in skip:
                yield from _texts(v, skip)
    elif isinstance(obj, list):
        for v in obj:
            yield from _texts(v, skip)


_WORDNUM = {"one": 1, "two": 2, "three": 3, "four": 4, "five": 5, "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10}


def check_day_consistency(board):
    """'Day 1' on the thumbnail but 'Day two' in the video is the kind of slip viewers notice."""
    days = set()
    for t in _texts(board):
        for m in _re.finditer(r"\bday\s+(\d+|" + "|".join(_WORDNUM) + r")\b", t, _re.I):
            v = m.group(1).lower()
            days.add(int(v) if v.isdigit() else _WORDNUM[v])
    return [f"'Day N' is inconsistent across thumbnail/script/screens: {sorted(days)}"] if len(days) > 1 else []


CHANNEL_START = _dt.date(2026, 12, 12)  # @hushworkyt was created on this day
_MONTHS = "jan feb mar apr may jun jul aug sep oct nov dec".split()
_OWN_SOURCES = ("hushwork youtube studio", "hushwork channel")
_NUMWORD = r"(?:[1-9][\d,]*|one|two|three|four|five|six|seven|eight|nine|ten)"


def _dates(text, year):
    out = []
    for m in _re.finditer(r"\b(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?(?:\s+(\d{4}))?", text, _re.I):
        try:
            out.append(_dt.date(int(m.group(3) or year), _MONTHS.index(m.group(2).lower()[:3]) + 1, int(m.group(1))))
        except ValueError:
            pass
    return out


def check_own_numbers(board, live_count):
    """Our own numbers must add up for a viewer, given what is public.
    - no date before the channel existed, no '28 days'/'last month' window longer than its age
    - with no video live there are no views or watch time to report (views from our own
      private testing make no sense to a viewer)"""
    fails, warns = [], []
    for i, s in enumerate(board["scenes"]):
        src = (s.get("source") or "").lower()
        studio_img = "studio" in (s.get("image") or "").lower()
        if not (any(k in src for k in _OWN_SOURCES) or studio_img):
            continue
        asof = (_dates(s.get("source", ""), _dt.date.today().year) or [_dt.date.today()])[-1]
        age = (asof - CHANNEL_START).days + 1
        txt = " ".join(_texts(s))
        for d in _dates(txt, asof.year):
            if d < CHANNEL_START:
                fails.append(f"scene {i}: date {d:%d %b %Y} is before the channel existed ({CHANNEL_START:%d %b %Y})")
        for m in _re.finditer(r"\b(\d+)[\s-]*(day|week|month|year)s?\b", txt, _re.I):
            span = int(m.group(1)) * {"day": 1, "week": 7, "month": 30, "year": 365}[m.group(2).lower()]
            if span > age:
                fails.append(f"scene {i}: '{m.group(0)}' is longer than the channel has existed ({age} days): it implies a history we don't have")
        if _re.search(r"\b(?:last|past|this) (?:month|year)\b", txt, _re.I) and age < 28:
            fails.append(f"scene {i}: 'last/this month' on a channel {age} days old")
        if live_count == 0:
            vals = [(st.get("label", ""), st.get("value", 0)) for st in s.get("stats", [])]
            if s.get("type") == "number":
                vals.append((s.get("label", ""), s.get("value", 0)))
            if s.get("type") in ("delta", "chart"):
                vals.append((s.get("heading", ""), (s.get("to") or {}).get("value", 0) or sum(s.get("points", []) or [0])))
            for lab, val in vals:
                if val and _re.search(r"view|watch|hour|minute|like|comment|impression|revenue", str(lab), _re.I):
                    fails.append(f"scene {i}: shows {val} {lab} but no video is live: a viewer can't get views from an empty channel. Show 0 subscribers / 0 videos live / channel age instead")
            m = _re.search(r"\b" + _NUMWORD + r"\s+(?:views?|hours? watched|likes?|comments?)\b", txt, _re.I)
            if m:
                fails.append(f"scene {i}: says '{m.group(0)}' but no video is live: those can only be our own test views")
            if studio_img and s.get("type") == "screen":
                warns.append(f"scene {i}: no video is live: check no non-zero views/watch time are readable in this Studio screenshot (redact, or keep them out of frame)")
    return fails, warns


def check_video_refs(board, live_ids):
    fails = []
    items = [(f"scene {i}", s) for i, s in enumerate(board["scenes"])] + [("thumbnail", board.get("thumbnail", {}))]
    for where, s in items:
        ref = s.get("ref_video")
        if ref and ref not in live_ids:
            fails.append(f"{where}: ref_video {ref} is not live (draft/private/scheduled). Only live videos may be referenced")
        for t in _texts(s):
            for pat in VIDEO_REFS:
                m = _re.search(pat, t, _re.I | _re.M)
                if m and not (ref and ref in live_ids):
                    fails.append(f"{where}: mentions another video ('{m.group(0).strip()}') without a live ref_video: remove it or point to a live video")
                    break
    return fails


def contact_sheets(qa_dir, shots, per=12, cols=3):
    files = sorted(qa_dir.glob("scene-*.png"))
    try:
        font = ImageFont.truetype("DejaVuSans-Bold.ttf", 22)
    except OSError:
        font = ImageFont.load_default()
    tw, th = 640, 360
    sheets = []
    for k in range(0, len(files), per):
        chunk = files[k:k + per]
        rows = (len(chunk) + cols - 1) // cols
        sheet = Image.new("RGB", (cols * tw, rows * (th + 34)), (12, 14, 18))
        d = ImageDraw.Draw(sheet)
        for j, p in enumerate(chunk):
            with Image.open(p) as im:
                sheet.paste(im.convert("RGB").resize((tw, th)), ((j % cols) * tw, (j // cols) * (th + 34) + 34))
            d.text(((j % cols) * tw + 8, (j // cols) * (th + 34) + 6), p.stem.replace("scene-", "#"), fill=(232, 163, 61), font=font)
        out = qa_dir / f"sheet-{k // per + 1:02d}.png"
        sheet.save(out)
        sheets.append(out.name)
    # thumbnail: full, phone size, greyscale
    t = qa_dir / "thumbnail.png"
    if t.is_file():
        with Image.open(t) as im:
            im = im.convert("RGB")
            small = im.resize((168, 94), Image.LANCZOS)
            grey = ImageOps.grayscale(im).convert("RGB").resize((640, 360))
            canvas = Image.new("RGB", (1280 + 40 + 640, 720), (240, 240, 240))
            canvas.paste(im, (0, 0))
            canvas.paste(small.resize((336, 188), Image.NEAREST), (1320, 20))
            canvas.paste(grey, (1320, 340))
            canvas.save(qa_dir / "thumb-check.png")
    return sheets


def main(board_path, out_dir):
    board = json.load(open(board_path, encoding="utf-8"))
    ep_path = STUDIO / "src" / "episode.json"
    scenes = json.load(open(ep_path, encoding="utf-8"))["scenes"] if ep_path.is_file() else []
    if scenes and len(scenes) != len(board["scenes"]):
        print("NOTE: studio/src/episode.json is from another storyboard; run make_episode.py first", flush=True)
        scenes = []
    qa_dir = Path(out_dir) / "qa"
    qa_dir.mkdir(parents=True, exist_ok=True)

    fails, warns, stats = check_board(board, scenes)
    f2, w2 = check_script(board)
    fails += f2
    warns += w2
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from live_videos import get_live

    live_ids = {v["id"] for v in get_live()}
    fails += check_video_refs(board, live_ids)
    fails += check_day_consistency(board)
    f4, w4 = check_own_numbers(board, len(live_ids))
    fails += f4
    warns += w4
    stats["live_videos"] = len(live_ids)
    sheets = []
    if scenes and "--no-render" not in sys.argv:
        for old in qa_dir.glob("*.png"):
            old.unlink()
        render_stills(qa_dir)
        fails += check_stills(qa_dir)
        shots = json.load(open(qa_dir / "shots.json"))
        sheets = contact_sheets(qa_dir, shots)
    elif not scenes:
        fails.append("no rendered episode.json for this storyboard: stills not checked")

    report = {"ok": not fails, "fails": fails, "warnings": warns, "stats": stats,
              "look_at": [str(qa_dir / s) for s in sheets] + [str(qa_dir / "thumb-check.png")]}
    (qa_dir / "qa_report.json").write_text(json.dumps(report, indent=1), encoding="utf-8")
    for w in warns:
        print("WARN ", w)
    for f in fails:
        print("FAIL ", f)
    print(json.dumps(stats))
    print("Now open and inspect every file in look_at:", *report["look_at"], sep="\n  ")
    print("QA PASS" if not fails else f"QA FAIL ({len(fails)} problems): fix, rebuild, re-run")
    sys.exit(0 if not fails else 1)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
