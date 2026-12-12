"""Build a finished Hushwork episode from a storyboard.

Usage: python make_episode.py storyboards/NN-slug.json OUT_DIR

Storyboard format: see storyboards/01-day-one.json. Each scene has a "type"
(title, statement, list, number, dashboard, flow, calendar, outro), the fields
that type needs, an optional "section" (becomes a chapter), and "narration"
(spoken by the Kokoro voice and shown as captions).

Writes OUT_DIR/<slug>.mp4, OUT_DIR/<slug>-thumb.png and OUT_DIR/chapters.txt.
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

from music import track  # noqa: E402
from tts import speak  # noqa: E402

FPS = 30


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
        if sc.get("section") and (not chapters or chapters[-1][1] != sc["section"]):
            chapters.append((t, sc["section"]))
        t += sc["frames"] / FPS
        scenes.append(sc)
        print(f"[{i + 1}/{len(board['scenes'])}] {sc['type']} {sc['frames'] / FPS:.1f}s", flush=True)

    import soundfile as sf
    from sfx import make as make_sfx

    make_sfx(pub / "sfx")

    sf.write(str(pub / "music.wav"), track(t + 1, board.get("music_seed", 1)), 44100)
    episode = {"fps": FPS, "music": "music.wav", "scenes": scenes, "thumbnail": board["thumbnail"]}
    (STUDIO / "src" / "episode.json").write_text(json.dumps(episode, indent=1), encoding="utf-8")

    npx = "npx.cmd" if os.name == "nt" else "npx"
    video = out / f"{slug}.mp4"
    thumb = out / f"{slug}-thumb.png"
    conc = os.environ.get("RENDER_CONCURRENCY", "2")
    subprocess.run([npx, "remotion", "render", "Episode", str(video.resolve()), "--log=error",
                    f"--concurrency={conc}", "--timeout=180000"], cwd=STUDIO, check=True)
    subprocess.run([npx, "remotion", "still", "Thumbnail", str(thumb.resolve()), "--log=error"], cwd=STUDIO, check=True)

    lines = [f"{ts(s)} {name}" for s, name in chapters]
    if lines:
        lines[0] = "0:00 " + chapters[0][1]
    (out / "chapters.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("DONE", video, f"{t / 60:.1f} min")
    print("\n".join(lines))


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
