# Hushwork — automated episode runbook

A scheduled cloud session follows this file to make and schedule one episode.
Channel: Hushwork (@hushworkyt). Credentials come from env vars
YT_CLIENT_ID / YT_CLIENT_SECRET / YT_REFRESH_TOKEN — never print them.

## Rules (from the owner)
- **Honesty is the brand.** Never invent numbers, screenshots, quotes or results.
  For "Building in Public" episodes use only real figures from the API
  (`channels.list part=statistics`, `videos.list part=statistics`). For "Autopsy"
  episodes use only facts you verified by web search, and say plainly when
  something is an estimate. If you can't verify enough, pick a different topic.
- **AI label (`ai_used`) = false** unless the video shows or imitates real people.
- Calm tone, no hype, no clickbait claims. Original wording only — never copy
  another creator's script or titles.
- Not made for kids.
- **Style:** animated motion graphics (Remotion, `studio/`), Kokoro voice
  `af_heart`, generated lo-fi music. Never fall back to plain text slides or the
  old Piper voice. Vary scene types — never more than two `statement` scenes in a row.

## What top videos in this niche do (copy the format, never the claims)
Studied the most-viewed faceless-YouTube videos (e.g. E'Calm, 100k–1M views):
- **Hook in the first 5 seconds:** open on a real screen (dashboard, channel page)
  zoomed onto the key number, then a `punch` line. No logo intro.
- **Real screens beat abstract slides:** use `screen` scenes with real screenshots
  (our own Studio/channel via the browser or API data rendered as `dashboard`),
  zooming to a `focus` box. Save to `studio/public/screens/`.
- **Change the visual every 3–8 seconds;** use `punch` (big 2–4 word text) for key moments.
- **Captions always on** (built in).
- **Thumbnail:** screenshot tilted on the right + one huge number + ≤ 5 words + arrow
  (`thumbnail.image`). High contrast, readable on a phone.
- **Titles:** curiosity + a specific number, but only true numbers. Never income
  we haven't earned.

## Steps
1. `git pull`. Read `content-plan.md` and `published.json`. Pick the next title
   from "First 20 videos" not yet in published.json (skip ones needing data you
   can't get honestly; say why in the final message).
2. Write `scripts/NN-slug.md` (same format as `scripts/01-day-one.md`, ~900–1300
   words, 6–9 min) and `storyboards/NN-slug.json` (same format as
   `storyboards/01-day-one.json`). Every scene: a visual `type` with short
   on-screen text (≤ 12 words) + `narration`. Scene types: title, statement
   (with `highlight` words), list (≤ 4 items), number (count-up), dashboard
   (only real numbers), flow (2–4 steps), calendar, outro, screen (real
   screenshot + `focus` [x,y,w,h] 0–1 + `aspect` w/h), punch (2–4 words, optional blurred `image`). Put a `section`
   on the first scene of each chapter (4–6 chapters). Set a new `music_seed`.
   Thumbnail: `big` = one number or ≤ 2 words, `small` ≤ 5 words, optional `tag`.
3. Build:
   ```
   sudo apt-get install -y ffmpeg >/dev/null 2>&1 || true
   pip install kokoro-onnx soundfile numpy google-api-python-client google-auth
   (cd studio && npm ci)
   export REMOTION_CHROME=/opt/pw-browsers/chromium   # if Remotion can't download its browser
   python tools/make_episode.py storyboards/NN-slug.json out/
   ```
   Output: `out/NN-slug.mp4`, `out/NN-slug-thumb.png`, `out/chapters.txt`.
4. Write `out/meta.json`: title, description (hook line, blank line, the
   chapters from chapters.txt, blank line, "New videos every Tuesday and Friday."),
   tags (6–10), `privacy` "private", `publish_at` = next Tuesday or Friday 17:00
   Europe/London as RFC3339 UTC, `made_for_kids` false, `ai_used` false.
5. Upload: `python tools/upload.py out/NN-slug.mp4 --meta out/meta.json --thumbnail out/NN-slug-thumb.png`.
6. Append `{"n": NN, "title": ..., "video_id": ..., "publish_at": ...}` to
   `published.json`; commit script, storyboard and published.json (not out/),
   push to the same branch.
7. Final message: title, link, scheduled publish time, anything that went wrong.
