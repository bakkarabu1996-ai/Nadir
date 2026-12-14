# Hushwork — daily research run

A scheduled cloud session follows this file every morning. Same role and honesty
rules as `AUTOMATION.md` (read its "Your role" and "Rules" sections first): you are
the channel's senior editor; research is how we leave nothing to chance.
Never invent facts or numbers. Every claim you record gets a source URL and the
date you checked it. If you can't verify something, write "unverified" next to it.

## Every day (≈ 30–60 min)
1. `git pull`. Read `production-board.md`, `published.json`, `content-plan.md`,
   `research/PLAYBOOK.md` (skim) and yesterday's note in `research/daily/`.
2. **Our numbers.** If YT_* env vars are set, run `python tools/yt_check.py` (or
   the API: channels.list / videos.list part=statistics) and record subscribers,
   views, and each video's views in today's note. Never print credentials.
   From video 3 on, note anything that changed and what it suggests (playbook R6).
3. **Platform watch.** Web-search YouTube's official sources (YouTube blog,
   Creator Insider, YouTube Help "what's new", policy updates) for the last 7 days:
   algorithm, monetisation, AI/synthetic-content labels, reused-content policy,
   Shorts. Record anything that changes how we make or package videos, and update
   `research/PLAYBOOK.md` if a rule must change (say so in the commit message).
4. **What's working in our niche.** Search for recent (last 30 days) high-performing
   videos on faceless YouTube / YouTube growth / automation: titles, thumbnail
   patterns, formats, lengths, hooks, what the comments ask for. Note patterns, not
   copies: we copy formats, never wording. Add strong ideas to `content-plan.md`.
5. **Prepare the next episodes.** Work on the top non-Ready items of
   `production-board.md` until the board has at least 2 **Ready** packages ahead of
   the next publish date. For each, write its package under "## Packages" and tick
   the checklist honestly: angle + score, claim ledger with sources, data for every
   graphic, 10+ titles with the pick, 3 thumbnail concepts with focus target,
   hook, chapter outline, graphic plan (≥ 45% data scenes), competitor check (top 5
   existing videos on the topic, what they miss). Fix or cut any unsourced claim in
   existing drafts (`scripts/`).
6. **Quality backlog.** If research shows something top channels do that our studio
   can't yet (a graphic type, transition, sound design), add it to
   `research/studio-backlog.md` with an example and why it helps retention.
7. Write `research/daily/YYYY-MM-DD.md` (sources listed), commit, push to the same
   branch. Final message: board status (which episodes are Ready), our numbers,
   any platform change that matters, anything that needs the owner (e.g. a fresh
   2× Studio screenshot, a decision).

## Don'ts
- Packages and scripts never mention videos that aren't live (drafts, private,
  scheduled, planned). Check `python tools/live_videos.py` before referencing one.
- Don't build or upload videos here (that's `AUTOMATION.md`).
- Don't change the publish schedule or published.json.
- Don't mark a package Ready with any unticked box.
