# Hushwork — automated episode runbook

A scheduled cloud session follows this file to make and schedule one episode.
Channel: Hushwork (@hushworkyt). Credentials come from env vars
YT_CLIENT_ID / YT_CLIENT_SECRET / YT_REFRESH_TOKEN — never print them.

## Rules (from the owner)
- **Honesty is the brand.** Never invent numbers, screenshots, quotes or results.
  For "Building in Public" episodes use only real figures from the API
  (`channels.list part=statistics`, `videos.list part=statistics`). For "Autopsy"
  episodes use only facts you verified by web search, and say so plainly when
  something is an estimate. If you can't verify enough, pick a different topic.
- **AI label (`ai_used`) = false** unless the video shows or imitates real people.
- Calm tone, no hype, no clickbait claims. Original wording only — never copy
  another creator's script or titles.
- Not made for kids.

## Steps
1. `git pull`. Read `content-plan.md` and `published.json` (create it as `[]` if
   missing). Pick the next title from "First 20 videos" not yet in published.json
   (skip ones that need data you can't get honestly; note why in the log).
2. Write `scripts/NN-slug.md` in the same format as `scripts/01-day-one.md`
   (title, length ~6–9 min / ~900–1200 words, tags, description with chapter
   timestamps, then `---` and `## [m:ss] Section` blocks with `*(Visual: ...)*` notes).
3. Build the video:
   ```
   sudo apt-get install -y ffmpeg fonts-dejavu-core >/dev/null || true
   pip install piper-tts pillow google-api-python-client google-auth
   python tools/build_video.py scripts/NN-slug.md voices/en_GB-alan-medium.onnx out/
   ```
   Then make a thumbnail (1280x720 PNG, slate #1E2430 background, one big amber
   #E8A33D word or number, small cream subtitle, sage hush icon) with Pillow,
   following `tools/build_art.py`'s style.
4. Fix chapter timestamps in the description to match the built video (ffprobe
   per-section durations). First chapter must be 0:00; at least 3 chapters, each ≥10 s.
5. Write `out/meta.json`: title, description, tags, `privacy` "private",
   `publish_at` = the next Tuesday or Friday 17:00 Europe/London as RFC3339 UTC,
   `made_for_kids` false, `ai_used` false.
6. Upload: `python tools/upload.py out/NN-slug.mp4 --meta out/meta.json --thumbnail out/thumb-NN.png`.
7. Append `{"n": NN, "title": ..., "video_id": ..., "publish_at": ...}` to
   `published.json`, commit script + published.json (not the mp4), push.
8. Final message: title, link, scheduled publish time, and anything that went wrong.
