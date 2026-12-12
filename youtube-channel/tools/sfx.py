"""Original sound effects generated from code: whoosh (cuts), click (cursor), hit (punch text)."""
import sys
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 48000  # YouTube recommends 48 kHz


def _lp(x, a):
    y = np.zeros_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc += a * (v - acc)
        y[i] = acc
    return y


def whoosh(rng):
    n = int(0.55 * SR)
    t = np.arange(n) / n
    noise = rng.standard_normal(n)
    # sweep a simple low-pass from dark to bright and back
    out = np.zeros(n)
    acc = 0.0
    for i in range(n):
        a = 0.02 + 0.25 * np.sin(np.pi * t[i]) ** 2
        acc += a * (noise[i] - acc)
        out[i] = acc
    env = np.sin(np.pi * t) ** 1.5
    out = out * env
    return out / (np.max(np.abs(out)) + 1e-9) * 0.7


def click(rng):
    n = int(0.06 * SR)
    t = np.arange(n) / SR
    tone = np.sin(2 * np.pi * 2400 * t) * np.exp(-t * 180) + 0.5 * rng.standard_normal(n) * np.exp(-t * 400)
    return tone / np.max(np.abs(tone)) * 0.6


def hit(rng):
    n = int(0.7 * SR)
    t = np.arange(n) / SR
    f = 90 * np.exp(-t * 10) + 40
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6)
    shimmer = _lp(rng.standard_normal(n), 0.3) * np.exp(-t * 9) * 0.4
    out = body + shimmer
    return out / np.max(np.abs(out)) * 0.8


def make(out_dir):
    d = Path(out_dir)
    d.mkdir(parents=True, exist_ok=True)
    rng = np.random.default_rng(7)
    for name, fn in (("whoosh", whoosh), ("click", click), ("hit", hit)):
        x = fn(rng)
        sf.write(str(d / f"{name}.wav"), np.stack([x, x], axis=1), SR)


if __name__ == "__main__":
    make(sys.argv[1])
