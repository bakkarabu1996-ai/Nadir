"""One Power a Day: build the timeline, lip-sync and soundtrack for a cartoon episode.

Usage (from youtube-channel/): py cartoon/build.py
Reads cartoon/lines.json and the voice wavs in studio/public/cartoon/ (made by tools/tts.py),
writes studio/src/cartoon/data.json (timeline, mouth curve, captions) and
cartoon/out/mix.wav (voice + original music + original SFX, -14 LUFS, 48 kHz).
Everything audible is generated here from code: no samples, no copyright.
"""
import json
import subprocess
from pathlib import Path

import numpy as np
import soundfile as sf

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "studio" / "public" / "cartoon"
OUT = ROOT / "cartoon" / "out"
DATA = ROOT / "studio" / "src" / "cartoon" / "data.json"
FFMPEG = ROOT / "studio" / "node_modules" / "@remotion" / "compositor-win32-x64-msvc" / "ffmpeg.exe"
FPS = 30
SR = 48000

# ---------------------------------------------------------------- timeline (seconds)
# Scene starts, and where each line starts. Events are set relative to the lines so a
# re-voice keeps the gags in sync.
SCENES = ["bedroom", "dial", "street", "nap", "twist", "end"]


def load_line(i):
    x, sr = sf.read(PUB / f"{i}.wav")
    if x.ndim > 1:
        x = x.mean(axis=1)
    return x, sr


def pauses(x, sr, min_gap=0.12):
    """Internal silences (start, end) in seconds, used to land cuts/gestures on phrase breaks."""
    hop = int(sr * 0.01)
    rms = np.array([np.sqrt(np.mean(x[i:i + hop] ** 2)) for i in range(0, len(x) - hop, hop)])
    quiet = rms < max(1e-4, rms.max() * 0.06)
    out, start = [], None
    for k, q in enumerate(quiet):
        t = k * 0.01
        if q and start is None:
            start = t
        elif not q and start is not None:
            if t - start >= min_gap and start > 0.05:
                out.append((round(start, 2), round(t, 2)))
            start = None
    return out


def build_timeline(lines):
    d = {l["id"]: l["dur"] for l in lines}
    t = {}
    ev = {}
    sc = {}
    # 1 bedroom: alarm, slap, sit up, L1, L2
    sc["bedroom"] = 0.0
    ev["slap"] = 0.8
    ev["sitUp"] = 1.0
    t["L1"] = 1.25
    t["L2"] = t["L1"] + d["L1"] + 0.2
    # 2 dial: Biscuit swats it, it spins, lands, stamp
    sc["dial"] = t["L2"] + d["L2"] + 0.2
    ev["swat"] = sc["dial"] + 0.35
    t["L3"] = sc["dial"] + 0.55
    ev["land"] = t["L3"] + d["L3"] + 0.55
    t["L4"] = ev["land"] + 0.15
    ev["stamp"] = t["L4"] + 0.05
    # 3 street: rain, bus leaving, snap, freeze, walk
    sc["street"] = t["L4"] + d["L4"] + 0.55
    ev["snap"] = sc["street"] + 1.0
    ev["freeze"] = ev["snap"] + 0.1
    t["L5"] = ev["freeze"] + 0.35
    t["L6"] = t["L5"] + d["L5"] + 0.25
    t["L7"] = t["L6"] + d["L6"] + 0.3
    ev["poke"] = t["L7"] + 0.2
    # 4 nap: three naps, cut on L8's phrase breaks
    sc["nap"] = t["L7"] + d["L7"] + 0.35
    t["L8"] = sc["nap"] + 0.3
    ps = lines_by_id[ "L8"]["pauses"]
    ev["nap2"] = t["L8"] + (ps[0][1] - 0.08 if len(ps) > 0 else d["L8"] * 0.36)
    ev["nap3"] = t["L8"] + (ps[1][1] - 0.08 if len(ps) > 1 else d["L8"] * 0.6)
    # 5 twist: stretch, L9, two failed snaps, L10, push in
    sc["twist"] = t["L8"] + d["L8"] + 0.45
    ev["stretch"] = sc["twist"] + 0.1
    t["L9"] = sc["twist"] + 0.45
    ev["fail1"] = t["L9"] + d["L9"] + 0.15
    ev["fail2"] = ev["fail1"] + 0.55
    t["L10"] = ev["fail2"] + 0.45
    # 6 end: title card
    sc["end"] = t["L10"] + d["L10"] + 0.4
    t["L11"] = sc["end"] + 0.35
    t["L12"] = t["L11"] + d["L11"] + 0.35
    ev["title"] = sc["end"] + 0.1
    total = t["L12"] + d["L12"] + 1.3
    return t, ev, sc, total


# ---------------------------------------------------------------- synthesis helpers
def tone(f, dur, amp=1.0, harm=(1.0,), decay=None, attack=0.005):
    n = int(dur * SR)
    tt = np.arange(n) / SR
    w = sum(a * np.sin(2 * np.pi * f * (k + 1) * tt) for k, a in enumerate(harm))
    e = np.ones(n)
    ai = max(1, int(attack * SR))
    e[:ai] = np.linspace(0, 1, ai)
    if decay:
        e *= np.exp(-tt / decay)
    rel = min(n, int(0.02 * SR))
    e[-rel:] *= np.linspace(1, 0, rel)
    return amp * w * e


def midi(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x, a):
    y = np.empty_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc += a * (v - acc)
        y[i] = acc
    return y


def add(buf, clip, at):
    i = int(at * SR)
    if i >= len(buf) or i + len(clip) <= 0:
        return
    j = min(len(buf), i + len(clip))
    buf[max(0, i):j] += clip[max(0, -i):j - i]


rng = np.random.default_rng(7)


def noise(dur):
    return rng.standard_normal(int(dur * SR))


# ---------------------------------------------------------------- music
BPM = 116
BEAT = 60 / BPM
# I - V - vi - IV in C, a bouncy pluck melody over a bass that walks on the beat
CHORDS = [(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [60, 64, 69]), (41, [60, 65, 69])]
MELODY = [72, 74, 76, 79, 76, 74, 72, 74, 76, 74, 71, 72, 69, 72, 74, 72]


def pluck(m, dur, amp):
    return tone(midi(m), dur, amp, harm=(1.0, 0.35, 0.12), decay=0.18)


def bell(m, dur, amp):
    return tone(midi(m), dur, amp, harm=(1.0, 0.0, 0.25, 0.0, 0.08), decay=0.9)


def theme(start, end, buf, amp=0.5):
    t = start
    k = 0
    while t < end - 0.05:
        bar = int(k // 8) % 4
        root, chord = CHORDS[bar]
        if k % 2 == 0:  # bass on the beat
            add(buf, tone(midi(root), BEAT * 0.9, 0.55 * amp, harm=(1.0, 0.3), decay=0.35), t)
        if k % 4 == 2:  # off-beat chord stab
            for m in chord:
                add(buf, pluck(m, BEAT * 0.6, 0.12 * amp), t)
        mel = MELODY[k % len(MELODY)]
        if k % 8 not in (3, 7):
            add(buf, pluck(mel, BEAT * 0.5, 0.28 * amp), t)
        sh = noise(0.03) * np.exp(-np.arange(int(0.03 * SR)) / (0.006 * SR))  # shaker
        add(buf, 0.05 * amp * sh, t + BEAT / 4)
        t += BEAT / 2
        k += 1


def tape_stop(buf, at, dur=0.45):
    """The music winds down like a tape stopping, ending in silence at `at + dur`."""
    i, n = int(at * SR), int(dur * SR)
    seg = buf[i:i + n * 2].copy()
    pos = np.cumsum(np.linspace(1.0, 0.0, n))  # read speed falls from 1 to 0
    out = np.interp(pos, np.arange(len(seg)), seg) * np.linspace(1, 0.2, n)
    buf[i:i + n] = out
    buf[i + n:] = 0.0


def frozen_pad(start, end, buf, amp=0.05):
    tt = np.arange(int((end - start) * SR)) / SR
    w = sum(np.sin(2 * np.pi * midi(m) * tt) for m in (84, 88, 91, 95))
    w *= 0.6 + 0.4 * np.sin(2 * np.pi * 0.35 * tt)
    e = np.minimum(1, tt / 0.8) * np.minimum(1, (tt[-1] - tt) / 0.6)
    add(buf, amp * w * e / 4, start)


def lullaby(start, end, buf, amp=0.22):
    notes = [76, 79, 84, 79, 77, 81, 84, 81, 76, 79, 83, 79]
    t, k = start, 0
    while t < end - 0.3:
        add(buf, bell(notes[k % len(notes)], 1.2, amp), t)
        t += 0.42
        k += 1


# ---------------------------------------------------------------- SFX
def sfx_alarm(dur):
    out = np.zeros(int(dur * SR))
    t = 0.0
    while t < dur - 0.07:
        add(out, tone(2100, 0.06, 0.25, harm=(1.0, 0.3, 0.2)), t)
        t += 0.11
    return out


def sfx_thump(amp=0.6):
    n = noise(0.12)
    return amp * lp(n, 0.06) * np.exp(-np.arange(len(n)) / (0.025 * SR)) * 4


def sfx_whoosh(amp=0.3, dur=0.35):
    n = noise(dur)
    tt = np.arange(len(n)) / len(n)
    out = np.zeros_like(n)
    acc = 0.0
    for i in range(len(n)):
        a = 0.02 + 0.2 * np.sin(np.pi * tt[i]) ** 2
        acc += a * (n[i] - acc)
        out[i] = acc
    return amp * out * np.sin(np.pi * tt) * 3


def sfx_tick(amp=0.25):
    return tone(3200, 0.012, amp, harm=(1.0, 0.5)) + 0.3 * amp * noise(0.012)


def sfx_ding(amp=0.35):
    return bell(88, 1.4, amp)


def sfx_hit(amp=0.6):
    body = tone(70, 0.35, amp, harm=(1.0, 0.4), decay=0.09)
    crack = lp(noise(0.08), 0.5) * np.exp(-np.arange(int(0.08 * SR)) / (0.012 * SR)) * amp * 0.6
    body[: len(crack)] += crack
    return body


def sfx_snap(amp=0.7, dry=False):
    n = int(0.06 * SR)
    clk = noise(0.06) * np.exp(-np.arange(n) / (0.004 * SR))
    clk = clk - lp(clk, 0.3)  # keep it bright
    return amp * clk * (0.5 if dry else 1.0)


def sfx_freeze(amp=0.5):
    dur = 1.1
    tt = np.arange(int(dur * SR)) / SR
    f = 220 * np.exp(-tt * 2.2) + 40
    ph = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(ph) * np.exp(-tt / 0.5)
    shimmer = sum(np.sin(2 * np.pi * midi(m) * tt) for m in (96, 100, 103)) * np.exp(-tt / 0.6) * 0.15
    return amp * (body + shimmer)


def sfx_fizzle(amp=0.2):
    n = noise(0.35)
    return amp * lp(n, 0.3) * np.exp(-np.arange(len(n)) / (0.08 * SR))


def rain(dur, amp=0.08):
    n = noise(dur)
    r = n - lp(n, 0.08)  # hiss
    drops = np.zeros_like(n)
    for _ in range(int(dur * 40)):
        add_at = rng.integers(0, len(n) - 400)
        drops[add_at:add_at + 400] += np.sin(np.arange(400) / 6) * np.exp(-np.arange(400) / 60) * 0.3
    return amp * (r + drops)


def engine(dur, amp=0.07):
    tt = np.arange(int(dur * SR)) / SR
    return amp * (np.sin(2 * np.pi * 52 * tt) + 0.5 * np.sin(2 * np.pi * 104 * tt)) * (0.8 + 0.2 * np.sin(2 * np.pi * 7 * tt))


def snore(amp=0.05):
    dur = 1.4
    tt = np.arange(int(dur * SR)) / SR
    return amp * lp(noise(dur), 0.03) * 6 * np.sin(np.pi * tt / dur) ** 2


# ---------------------------------------------------------------- mouth curve
def mouth_curve(x, sr):
    hop = sr / FPS
    vals = []
    for k in range(int(len(x) / hop) + 1):
        seg = x[int(k * hop): int((k + 1) * hop)]
        vals.append(float(np.sqrt(np.mean(seg ** 2))) if len(seg) else 0.0)
    v = np.array(vals)
    if v.max() > 0:
        v = v / np.percentile(v[v > 0], 90)
    v = np.clip((v - 0.12) / 0.88, 0, 1)
    # quantise a little so the mouth reads as shapes, not jitter
    return [round(float(a), 2) for a in v]


def lufs_norm(src, dst, target=-14.0):
    subprocess.run([str(FFMPEG), "-v", "error", "-y", "-i", str(src), "-af",
                    f"loudnorm=I={target}:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", str(dst)], check=True)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    cfg = json.load(open(ROOT / "cartoon" / "lines.json", encoding="utf-8"))
    global lines_by_id
    lines_by_id = {}
    lines = []
    for l in cfg["lines"]:
        x, sr = load_line(l["id"])
        l = dict(l, dur=len(x) / sr, pauses=pauses(x, sr))
        lines.append(l)
        lines_by_id[l["id"]] = l
    t, ev, sc, total = build_timeline(lines)
    nframes = int(np.ceil(total * FPS))

    # voice track + mouth curve
    voice = np.zeros(int(total * SR) + SR)
    mouth = [0.0] * nframes
    for l in lines:
        x, sr = load_line(l["id"])
        x48 = np.interp(np.arange(int(len(x) * SR / sr)) * sr / SR, np.arange(len(x)), x)
        x48 /= max(1e-6, np.abs(x48).max())
        add(voice, 0.8 * x48, t[l["id"]])
        f0 = int(round(t[l["id"]] * FPS))
        for k, a in enumerate(mouth_curve(x, sr)):
            if 0 <= f0 + k < nframes:
                mouth[f0 + k] = max(mouth[f0 + k], a)

    # music
    music = np.zeros_like(voice)
    theme(0.0, ev["freeze"] + 0.6, music, amp=0.55)
    tape_stop(music, ev["freeze"] - 0.05)
    frozen_pad(ev["freeze"] + 0.2, sc["nap"], music)
    lullaby(sc["nap"], sc["twist"] - 0.1, music)
    end_m = np.zeros_like(voice)
    for k, m in enumerate([72, 76, 79, 84]):
        add(end_m, bell(m, 2.0, 0.25), t["L12"] + d_end(lines) + 0.15 + k * 0.12)
    music += end_m

    # duck music under the voice
    env = np.convolve(np.abs(voice), np.ones(2400) / 2400, mode="same")
    duck = np.where(env > 0.01, 0.45, 1.0)
    duck = np.convolve(duck, np.ones(4800) / 4800, mode="same")
    music *= duck

    # sfx
    fx = np.zeros_like(voice)
    add(fx, sfx_alarm(ev["slap"]), 0.0)
    add(fx, sfx_thump(0.5), ev["slap"])
    add(fx, sfx_whoosh(0.18, 0.4), ev["sitUp"])
    add(fx, sfx_whoosh(0.25, 0.3), ev["swat"] - 0.1)
    # dial ratchet: one tick each time a wedge edge passes the pointer, using the exact
    # easing the picture uses (Cartoon.tsx spinRot: R * (1 - (1 - t)^3), R = 1170 deg)
    R = 1170.0
    span = ev["land"] - ev["swat"]
    for k in range(1, int(R // 60) + 1):
        tk = 1 - (1 - 60 * k / R) ** (1 / 3)
        add(fx, sfx_tick(0.24 - 0.08 * tk), ev["swat"] + tk * span)
    add(fx, sfx_ding(0.3), ev["land"])
    add(fx, sfx_hit(0.55), ev["stamp"])
    add(fx, rain(ev["freeze"] - sc["street"] + 0.05, 0.09), sc["street"])
    add(fx, engine(ev["freeze"] - sc["street"], 0.06), sc["street"])
    add(fx, sfx_snap(0.8), ev["snap"])
    add(fx, sfx_freeze(0.45), ev["freeze"])
    add(fx, tone(1400, 0.12, 0.12, harm=(1.0,), decay=0.05), ev["poke"] + 0.25)  # poke blip
    for s in (sc["nap"] + 0.4, ev["nap2"] + 0.1, ev["nap3"] + 0.2):
        add(fx, snore(0.05), s)
    add(fx, sfx_whoosh(0.12, 0.4), ev["stretch"])
    # the failed snaps must sound as crisp as the one that worked: the joke is that nothing happens
    add(fx, sfx_snap(0.8), ev["fail1"])
    add(fx, sfx_fizzle(0.3), ev["fail1"] + 0.04)
    add(fx, sfx_snap(0.9), ev["fail2"])
    add(fx, sfx_fizzle(0.36), ev["fail2"] + 0.04)
    add(fx, sfx_tick(0.3), t["L10"] + 1.9)
    add(fx, sfx_ding(0.2), ev["title"] + 0.2)

    mix = voice * 1.0 + music * 0.55 + fx * 0.8
    mix /= max(1e-6, np.abs(mix).max()) / 0.9
    raw = OUT / "mix_raw.wav"
    sf.write(raw, np.stack([mix, mix], axis=1)[: int(total * SR)], SR)
    lufs_norm(raw, OUT / "mix.wav")

    data = {
        "fps": FPS,
        "frames": nframes,
        "scenes": [{"id": s, "from": int(round(sc[s] * FPS))} for s in SCENES],
        "lines": [{"id": l["id"], "text": l["text"], "from": int(round(t[l["id"]] * FPS)),
                   "frames": int(round(l["dur"] * FPS))} for l in lines],
        "events": {k: int(round(v * FPS)) for k, v in ev.items()},
        "mouth": mouth,
    }
    DATA.parent.mkdir(parents=True, exist_ok=True)
    json.dump(data, open(DATA, "w", encoding="utf-8"))
    print(json.dumps({k: data[k] for k in ("frames", "scenes", "events")}))
    print("lines", [(l["id"], l["from"], l["frames"]) for l in data["lines"]])
    print("L8 pauses", lines_by_id["L8"]["pauses"], "L2 pauses", lines_by_id["L2"]["pauses"])


def d_end(lines):
    return [l for l in lines if l["id"] == "L12"][0]["dur"]


lines_by_id = {}

if __name__ == "__main__":
    main()
