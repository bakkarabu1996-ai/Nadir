"""Kokoro text-to-speech for Hushwork narration.

Usage: python tts.py "text" out.wav [voice] [speed]
Default voice af_heart (warm, natural), speed 0.92 (calm pace).
"""
import sys
from pathlib import Path

import soundfile as sf
from kokoro_onnx import Kokoro

VOICES = Path(__file__).resolve().parent.parent / "voices"
_k = None


def speak(text, out, voice="af_heart", speed=0.92):
    global _k
    if _k is None:
        _k = Kokoro(str(VOICES / "kokoro-v1.0.int8.onnx"), str(VOICES / "voices-v1.0.bin"))
    samples, sr = _k.create(text, voice=voice, speed=speed, lang="en-us")
    sf.write(out, samples, sr)
    return len(samples) / sr


if __name__ == "__main__":
    a = sys.argv[1:]
    print(speak(a[0], a[1], *(a[2:3] or []), *(map(float, a[3:4]) or [])))
