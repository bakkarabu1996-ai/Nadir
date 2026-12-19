"""Wait for the episode 1 render, then upload it (public) with thumbnail and chapters."""
import json
import subprocess
import sys
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = Path(r"C:\Users\bakka\OneDrive\Documents\Hushwork\remake")
VIDEO, THUMB = OUT / "01-day-one.mp4", OUT / "01-day-one-thumb.png"
TOKEN = Path(r"C:\Users\bakka\OneDrive\Documents\Hushwork\api\token.json")

# Thumbnail is rendered after the video finishes, so wait for it (and a stable size).
while not THUMB.exists():
    time.sleep(30)
time.sleep(20)

ep = json.loads((ROOT / "studio" / "src" / "episode.json").read_text(encoding="utf-8"))
t, chapters = 0.0, []
for sc in ep["scenes"]:
    if sc.get("section"):
        chapters.append(f"{int(t) // 60}:{int(t) % 60:02d} {sc['section']}")
    t += sc["frames"] / ep["fps"]
chapters[0] = "0:00 " + chapters[0].split(" ", 1)[1]

meta = {
    "title": "I'm Starting a Faceless YouTube Channel From Zero. Here's Day 1.",
    "description": "This channel has zero subscribers. Starting today, I'm documenting how to build a "
    "faceless YouTube channel from nothing — with real numbers, real mistakes, and no hype.\n\n"
    + "\n".join(chapters) + "\n\nNew videos every Tuesday and Friday.",
    "tags": ["faceless youtube channel", "start a youtube channel", "youtube automation", "ai youtube",
             "small youtuber", "building in public", "youtube growth", "hushwork"],
    "privacy": "public",
    "made_for_kids": False,
    "ai_used": False,
}
meta_path = OUT / "meta.json"
meta_path.write_text(json.dumps(meta, indent=1, ensure_ascii=False), encoding="utf-8")

r = subprocess.run([sys.executable, str(ROOT / "tools" / "upload.py"), str(VIDEO), "--meta", str(meta_path),
                    "--thumbnail", str(THUMB), "--token", str(TOKEN)], capture_output=True, text=True)
print(r.stdout, r.stderr)
vid = next((l.split()[1] for l in r.stdout.splitlines() if l.startswith("VIDEO_ID")), None)
if vid:
    pj = ROOT / "published.json"
    data = json.loads(pj.read_text(encoding="utf-8"))
    data[0].update({"video_id": vid, "replaced": "yFgXrAS3XUo", "publish_at": time.strftime("%Y-%m-%d")})
    pj.write_text(json.dumps(data, indent=1), encoding="utf-8")
    subprocess.run(["git", "add", "published.json"], cwd=ROOT)
    subprocess.run(["git", "commit", "-m", f"Episode 1 remake uploaded: {vid}"], cwd=ROOT)
    subprocess.run(["git", "pull", "--rebase"], cwd=ROOT)
    subprocess.run(["git", "push"], cwd=ROOT)
print("DONE", vid)
