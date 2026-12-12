"""Original calm lo-fi background track, generated from code (no samples, no copyright).

Usage: python music.py SECONDS out.wav [seed]
"""
import sys

import numpy as np
import soundfile as sf

SR = 48000  # YouTube recommends 48 kHz
BPM = 72
BEAT = 60 / BPM


def note(m):
    return 440.0 * 2 ** ((m - 69) / 12)


# Am9 - Fmaj7 - Cmaj7 - G6 (MIDI), each held for 2 bars
PROG = [[57, 60, 64, 67, 71], [53, 57, 60, 64, 69], [48, 55, 59, 64, 67], [55, 59, 62, 64, 71]]


def env(n, a, r):
    e = np.ones(n)
    ai, ri = int(a * SR), int(r * SR)
    e[:ai] = np.linspace(0, 1, ai)
    e[-ri:] *= np.linspace(1, 0, ri)
    return e


def pad(freqs, dur):
    t = np.arange(int(dur * SR)) / SR
    out = np.zeros_like(t)
    for f in freqs:
        for det in (-0.12, 0.0, 0.12):
            ff = f * 2 ** (det / 12)
            out += 0.6 * np.sin(2 * np.pi * ff * t) + 0.15 * np.sin(4 * np.pi * ff * t)
    return out * env(len(t), 1.2, 1.5) / (len(freqs) * 3)


def keys(f, dur):
    t = np.arange(int(dur * SR)) / SR
    tone = np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t) + 0.08 * np.sin(6 * np.pi * f * t)
    return tone * np.exp(-t * 2.6) * env(len(t), 0.005, 0.05)


def kick():
    t = np.arange(int(0.35 * SR)) / SR
    f = 110 * np.exp(-t * 18) + 45
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)


def hat(rng):
    n = int(0.08 * SR)
    x = rng.standard_normal(n)
    x = np.diff(x, prepend=0)  # crude high-pass
    return x * np.exp(-np.arange(n) / SR * 60) * 0.25


def reverb(x):
    out = x.copy()
    for d, g in ((0.031, 0.5), (0.047, 0.42), (0.071, 0.35), (0.113, 0.28), (0.197, 0.2)):
        k = int(d * SR)
        y = np.zeros_like(x)
        y[k:] = x[:-k] * g
        out += y
    return out


def add(mix, s, x):
    if s >= len(mix):
        return
    x = x[: len(mix) - s]
    mix[s:s + len(x)] += x


def track(seconds, seed=1):
    rng = np.random.default_rng(seed)
    n = int(seconds * SR) + SR
    mix = np.zeros(n)
    chord_len = 8 * BEAT
    t0, ci = 0.0, 0
    while t0 < seconds:
        chord = PROG[ci % len(PROG)]
        s = int(t0 * SR)
        p = pad([note(m) for m in chord], chord_len + 1.5) * 0.5
        add(mix, s, p)
        # arpeggio, eighth notes, gently varied
        for k in range(16):
            if rng.random() < 0.25:
                continue
            m = chord[[0, 2, 4, 3, 1, 3, 4, 2][k % 8]] + 12
            st = int((t0 + k * BEAT / 2) * SR)
            kk = keys(note(m), 1.2) * (0.16 + 0.06 * rng.random())
            add(mix, st, kk)
        # soft beat
        for b in range(8):
            bs = int((t0 + b * BEAT) * SR)
            if b % 4 in (0, 2) and t0 > 4 * BEAT:
                kk = kick() * 0.35
                add(mix, bs, kk)
            hs = int((t0 + b * BEAT + BEAT / 2) * SR)
            hh = hat(rng)
            add(mix, hs, hh)
        t0 += chord_len
        ci += 1
    mix = reverb(mix)[: int(seconds * SR)]
    fade = int(3 * SR)
    mix[:fade] *= np.linspace(0, 1, fade)
    mix[-fade:] *= np.linspace(1, 0, fade)
    mix /= np.max(np.abs(mix)) + 1e-9
    stereo = np.stack([mix, np.roll(mix, int(0.012 * SR))], axis=1) * 0.8
    return stereo


if __name__ == "__main__":
    secs = float(sys.argv[1])
    sf.write(sys.argv[2], track(secs, int(sys.argv[3]) if len(sys.argv) > 3 else 1), SR)
