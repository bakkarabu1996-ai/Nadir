#!/usr/bin/env python3
"""Turn a Hushwork script (scripts/*.md) into a finished 1080p video.

Usage: build_video.py SCRIPT.md VOICE.onnx OUT_DIR

Narration = every paragraph after the '---' line, minus '*(Visual...)*' notes.
Each paragraph gets its own slide (its first sentence, large) + TTS audio.
Requires: piper (pip install piper-tts), ffmpeg, Pillow.
"""
import os, re, subprocess, sys, textwrap
from PIL import Image, ImageDraw, ImageFont

W, H = 1920, 1080
SLATE, SAGE, CREAM, AMBER = (30, 36, 48), (168, 195, 160), (244, 241, 234), (232, 163, 61)
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
SANS = "/usr/share/fonts/opentype/inter/Inter-Medium.otf"
SANS_B = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"


def font(path, size):
    for p in (path, "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"):
        try:
            return ImageFont.truetype(p, size)
        except OSError:
            continue
    return ImageFont.load_default(size)


def hush_icon(d, cx, cy, r, color, width=6):
    """Closed-eye line icon: a downward arc with three lashes."""
    d.arc([cx - r, cy - r, cx + r, cy + r], 20, 160, fill=color, width=width)
    for ang, ln in ((60, 0.35), (90, 0.4), (120, 0.35)):
        import math
        a = math.radians(ang)
        x1, y1 = cx + r * math.cos(a), cy + r * math.sin(a)
        x2, y2 = cx + r * (1 + ln) * math.cos(a), cy + r * (1 + ln) * math.sin(a)
        d.line([x1, y1, x2, y2], fill=color, width=width)


def parse(md):
    body = md.split("\n---\n", 1)[1]
    sections, cur = [], None
    for block in re.split(r"\n\s*\n", body):
        block = block.strip()
        if not block:
            continue
        m = re.match(r"^## \[[^\]]*\]\s*(.*)", block)
        if m:
            cur = {"title": m.group(1).strip(), "paras": []}
            sections.append(cur)
            continue
        if block.startswith("*("):
            if block.lower().startswith("*(pause"):
                cur["paras"].append(None)  # silence marker
            continue
        text = re.sub(r"\*\*?([^*]+)\*\*?", r"\1", block)
        text = re.sub(r"\*\([^)]*\)\*", "", text).strip()
        if text:
            cur["paras"].append(" ".join(text.split()))
    return sections


def headline(p):
    s = re.split(r"(?<=[.?!…])\s+", p)[0]
    return s if len(s) < 140 else s[:137].rsplit(" ", 1)[0] + "…"


def slide(path, section, text, idx, total):
    im = Image.new("RGB", (W, H), SLATE)
    d = ImageDraw.Draw(im)
    d.text((120, 100), section.upper(), font=font(SANS_B, 34), fill=SAGE)
    f = font(SERIF, 76 if len(text) < 70 else 62)
    lines = textwrap.wrap(text, 30 if len(text) < 70 else 38)
    lh = f.size * 1.3
    y = H / 2 - len(lines) * lh / 2
    for ln in lines:
        d.text((120, y), ln, font=f, fill=CREAM)
        y += lh
    hush_icon(d, W - 140, 120, 34, SAGE)
    d.text((120, H - 110), "Hushwork", font=font(SANS, 30), fill=SAGE)
    d.rectangle([0, H - 10, W * (idx + 1) / total, H], fill=AMBER)
    im.save(path)


def run(cmd, **kw):
    subprocess.run(cmd, check=True, **kw)


def main(script, voice, out):
    os.makedirs(out, exist_ok=True)
    work = os.path.join(out, "work")
    os.makedirs(work, exist_ok=True)
    sections = parse(open(script).read())
    items = []
    for s in sections:
        for p in s["paras"]:
            if p is None:
                if items:
                    items[-1]["pad"] += 1.2
            else:
                items.append({"section": s["title"], "text": p, "pad": 0.7})
        if items:
            items[-1]["pad"] += 0.8
    clips = []
    for i, it in enumerate(items):
        wav, png, mp4 = (os.path.join(work, f"{i:03d}.{e}") for e in ("wav", "png", "mp4"))
        run(["piper", "-m", voice, "--length_scale", "1.12", "--sentence_silence", "0.45", "-f", wav],
            input=it["text"].encode(), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        slide(png, it["section"], headline(it["text"]), i, len(items))
        run(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-i", png, "-i", wav,
             "-af", f"apad=pad_dur={it['pad']}", "-vf", "fade=in:st=0:d=0.4,format=yuv420p",
             "-r", "30", "-c:v", "libx264", "-tune", "stillimage", "-preset", "veryfast",
             "-c:a", "aac", "-ar", "48000", "-ac", "2", "-shortest", mp4])
        clips.append(mp4)
        print(f"[{i+1}/{len(items)}] {it['section']}", flush=True)
    lst = os.path.join(work, "list.txt")
    open(lst, "w").write("".join(f"file '{c}'\n" for c in clips))
    voice_only = os.path.join(work, "voice.mp4")
    run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", voice_only])
    # Soft ambient pad (A minor-ish chord, slow tremolo) mixed very low under the voice.
    final = os.path.join(out, os.path.splitext(os.path.basename(script))[0] + ".mp4")
    pad = ("sine=f=110:r=48000,volume=0.5[a];sine=f=164.8:r=48000,volume=0.35[b];"
           "sine=f=220:r=48000,volume=0.25[c];[a][b][c]amix=inputs=3,tremolo=f=0.15:d=0.6,"
           "lowpass=f=900,volume=0.05,aformat=channel_layouts=stereo[pad];"
           "[1:a][pad]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-16:TP=-1.5[out]")
    run(["ffmpeg", "-y", "-loglevel", "error", "-i", voice_only, "-f", "lavfi", "-i", "anullsrc=r=48000",
         "-filter_complex", pad.replace("[1:a]", "[0:a]"), "-map", "0:v", "-map", "[out]",
         "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", final])
    print("DONE", final)


if __name__ == "__main__":
    main(*sys.argv[1:4])
