"""Build a finished Hushwork episode from a storyboard.

Usage: python make_episode.py storyboards/NN-slug.json OUT_DIR

Storyboard format: see storyboards/01-day-one.json. Each scene has a "type"
(title, statement, list, number, dashboard, flow, calendar, outro), the fields
that type needs, an optional "section" (becomes a chapter), and "narration"
(spoken by the Kokoro voice and shown as captions).

Writes OUT_DIR/<slug>.mp4, OUT_DIR/<slug>-thumb.png and OUT_DIR/chapters.txt.

The picture is rendered muted; tools/mix.py then builds the soundtrack from the
same timeline (voice processing, music ducked under speech, SFX cues, two-pass
loudnorm to -14 LUFS / -1 dBTP, 48 kHz) and muxes it in. The measured loudness
is written to OUT_DIR/audio_report.json.
"""
import json
import math
import os
import shutil
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
STUDIO = HERE.parent / "studio"
sys.path.insert(0, str(HERE))

from mix import build as mix_audio  # noqa: E402
from music import SR as MUSIC_SR, track  # noqa: E402
from tts import speak  # noqa: E402

FPS = 30

# SFX levels after the voice is normalised to -16 LUFS (playbook 5.4/5.5):
# whoosh/hit about -18 to -12 dB under the voice peak, clicks about -24 to -20 dB.
SFX_VOLUME = {"whoosh": 0.2, "hit": 0.16, "click": 0.1}


def click_frame(frames):
    """Frame where the cursor clicks in a `screen` scene (shared with scenes.tsx)."""
    zoom_start = min(frames * 0.45, 70)
    return int(round(max(16, zoom_start - 8)))


def sfx_cues(scenes):
    cues, start = [], 0
    for i, sc in enumerate(scenes):
        if i > 0 and sc.get("section"):
            cues.append({"file": "sfx/whoosh.wav", "frame": start, "volume": SFX_VOLUME["whoosh"]})
        if sc["type"] == "screen" and sc.get("focus"):
            sc["clickAt"] = click_frame(sc["frames"])
            cues.append({"file": "sfx/click.wav", "frame": start + sc["clickAt"], "volume": SFX_VOLUME["click"]})
        if sc["type"] == "punch":
            cues.append({"file": "sfx/hit.wav", "frame": start, "volume": SFX_VOLUME["hit"]})
        if sc.get("stamp"):  # same frame rule as beats.tsx Stamp
            at = sc["stamp"].get("at", round(sc["frames"] * 0.45))
            cues.append({"file": "sfx/hit.wav", "frame": start + at, "volume": SFX_VOLUME["hit"]})
        start += sc["frames"]
    return cues


def image_size(path):
    from PIL import Image

    with Image.open(path) as im:
        return im.size


def ts(seconds):
    s = int(seconds)
    return f"{s // 60}:{s % 60:02d}"


def main(board_path, out_dir):
    board = json.load(open(board_path, encoding="utf-8"))
    slug = Path(board_path).stem
    out = Path(out_dir)
    out.mkdir(parents=True, exist_ok=True)
    pub = STUDIO / "public"
    vo = pub / "vo"
    if vo.exists():
        shutil.rmtree(vo)
    vo.mkdir(parents=True)

    scenes, chapters, t = [], [], 0.0
    voice = board.get("voice", "af_heart")
    for i, sc in enumerate(board["scenes"]):
        sc = dict(sc)
        text = sc.pop("narration", "").strip()
        if text:
            wav = vo / f"{i:03d}.wav"
            dur = speak(text, str(wav), voice=voice, speed=board.get("speed", 0.92))
            sc["audio"] = f"vo/{i:03d}.wav"
            sc["caption"] = text
            secs = dur + 0.25 + sc.pop("pause", 0.55)
        else:
            secs = sc.pop("seconds", 3.0)
        sc["frames"] = max(60, math.ceil(secs * FPS))
        if sc.get("type") == "screen":
            # real pixel size from the file: a wrong storyboard aspect crops the image and
            # makes the focus box miss its target, so never trust a hand-typed one
            sc["srcW"], sc["srcH"] = image_size(pub / sc["image"])
            sc.pop("aspect", None)
        if sc.get("section") and (not chapters or chapters[-1][1] != sc["section"]):
            chapters.append((t, sc["section"]))
        t += sc["frames"] / FPS
        scenes.append(sc)
        print(f"[{i + 1}/{len(board['scenes'])}] {sc['type']} {sc['frames'] / FPS:.1f}s", flush=True)

    import soundfile as sf
    from sfx import make as make_sfx

    make_sfx(pub / "sfx")

    sf.write(str(pub / "music.wav"), track(t + 1, board.get("music_seed", 1)), MUSIC_SR)
    thumb_data = dict(board["thumbnail"])
    if thumb_data.get("image"):
        thumb_data["srcW"], thumb_data["srcH"] = image_size(pub / thumb_data["image"])
    episode = {"fps": FPS, "music": "music.wav", "sfx": sfx_cues(scenes), "scenes": scenes,
               "thumbnail": thumb_data}
    (STUDIO / "src" / "episode.json").write_text(json.dumps(episode, indent=1), encoding="utf-8")

    npx = "npx.cmd" if os.name == "nt" else "npx"
    video = out / f"{slug}.mp4"
    silent = out / f"{slug}-picture.mp4"
    thumb = out / f"{slug}-thumb.png"
    conc = os.environ.get("RENDER_CONCURRENCY", "2")
    subprocess.run([npx, "remotion", "render", "Episode", str(silent.resolve()), "--log=error", "--muted",
                    f"--concurrency={conc}", "--timeout=180000"], cwd=STUDIO, check=True)
    report = mix_audio(STUDIO / "src" / "episode.json", pub, silent, video)
    (out / "audio_report.json").write_text(json.dumps(report, indent=1), encoding="utf-8")
    silent.unlink()
    if not report["ok"]:
        print("WARNING: loudness outside -15..-13.5 LUFS / -1 dBTP, see audio_report.json", flush=True)
    subprocess.run([npx, "remotion", "still", "Thumbnail", str(thumb.resolve()), "--log=error"], cwd=STUDIO, check=True)

    lines = [f"{ts(s)} {name}" for s, name in chapters]
    if lines:
        lines[0] = "0:00 " + chapters[0][1]
    (out / "chapters.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("DONE", video, f"{t / 60:.1f} min")
    print("\n".join(lines))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
