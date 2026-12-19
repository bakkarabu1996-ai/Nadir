# Hooks, Script Structure and Retention Pacing for Faceless YouTube Explainers

Research date: 2026-12-12. Source-quality legend used below: **[OFFICIAL]** = YouTube's own help pages; **[PRIMARY]** = the practitioner speaking in their own words (interview transcript, leaked internal doc, own newsletter); **[VENDOR]** = tool-company blog (vidIQ, 1of10, AIR, etc.), often unsourced numbers; **[OPINION]** = practitioner heuristic, not data. Claims older than 2024 are flagged **(pre-2024)**.

Overall caveat: almost every hard number in this space (70% at 30 s, "a cut every 3-5 s", etc.) is a creator/vendor rule of thumb. YouTube itself publishes no benchmark; it tells you to compare against similar-length videos and your own last 10 videos.

---

## Q1. Hooks: what happens in the first 5 / 15 / 30 seconds, named hook structures, what kills retention, and what "good" intro retention is

### Takeaway
The converging practitioner timeline is: confirm the click (match title/thumbnail promise) within ~7 s, give only the minimum context by ~15 s, and open a *new* question/hook by ~15-30 s so the viewer has a reason to stay past the thumbnail's question. "Good" intro retention is roughly 60-70%+ still watching at 30 s (vendor benchmarks, not official); the biggest single drop on almost every video happens before 0:30. Every effective hook type in the sources works without hype: result-first, problem-first, question, cold open on the payoff, stakes.

### Cited Findings

**Official definition / what YouTube says**
- [OFFICIAL] YouTube's retention report "Intro" key moment = % of viewers still watching after the first 30 seconds. A high number "suggests the opening matched the title and thumbnail". YouTube's suggested fixes: make the title/thumbnail reflect the content more accurately and experiment with different styles for the first 30 s. Key moments only show for videos >= 60 s with >= 100 views; data takes 1-2 days. — [YouTube Help: Measure key moments for audience retention](https://support.google.com/youtube/answer/9314415?hl=en)
- [OFFICIAL] YouTube publishes no target percentage; it offers comparison against "all YouTube videos of similar length" and "typical retention" of your 10 most recent similar-length videos. — [YouTube Help](https://support.google.com/youtube/answer/9314415?hl=en)

**Benchmarks for "good" intro retention (all non-official)**
- [VENDOR, data current to June 2026] vidIQ: aim to keep **>= 60%** at 30 s; strong hooks **> 65%**. Example graph fell **95% -> ~65%** before 0:30. Long-form average % viewed: ~30% is a realistic target for a 6-9 min video; platform averages are "low-to-mid 20s"; vidIQ's own long-form averages 30.3% over 16.5M views; Shorts 73.6% (don't compare). — [vidIQ: YouTube Audience Retention](https://vidiq.com/blog/post/increase-audience-retention-youtube/)
- [VENDOR, Sep 2025, no sources given] 1of10: **> 70%** at 30 s is "solid", **> 80%** exceptional; **< 50% in the first 10-15 s** = failing hook. Graph diagnosis: steep drop 0:00-0:10 = weak hook; flattening after 0:30 = strong start; a second drop = slow build-up or irrelevant B-roll. — [1of10: How to Hook Viewers in the First 30 Seconds](https://1of10.com/blog/how-to-hook-viewers-in-the-first-30-seconds-of-a-youtube-video)
- [VENDOR roundup, attributed to Paddy Galloway, unverified] Galloway has seen 60-70% of viewers gone in the first 10 s when the title/thumbnail promise isn't shown; keep the whole intro under ~45 s; "drip-feed" context. Treat as secondhand. — [becomeviral.com roundup](https://becomeviral.com/blog/how-to-hook-viewers-in-the-first-10-seconds)
- [PRIMARY, leaked internal doc, believed written ~2022 (pre-2024)] MrBeast production guide: the first minute is where the most viewers leave; example: **21M of 60M clickers left in the first minute**, which the doc says was actually better than platform average. — [Alexander Jarvis memo summary](https://www.alexanderjarvis.com/memo-how-to-succeed-in-mrbeast-production/); [Simon Willison](https://simonwillison.net/2024/Sep/15/how-to-succeed-in-mrbeast-production/); dating per [Tubefilter](https://www.tubefilter.com/2024/09/17/mrbeast-internal-production-guide-leaked-key-points/)
- [PRIMARY case data, pre-2024] George Blackman retention review: a ~8-min video where the full payoff arrived in the first 30 s had **~45% of viewers leave in the first 30 s** and **14.9%** average viewed. — [George Blackman, Retention Review #2 (Nov 2022)](https://georgeblackman.substack.com/p/retention-review-2-payoff-outro-core)

**Second-by-second timelines**
- [PRIMARY] Nick DiGiovanni (via Colin and Samir compilation, Aug 2026): "the first seven seconds of a video is about confirming the click"; make it personal in the next ~10 s; introduce a new hook by ~15-30 s; tell viewers the end condition ("A to Z") so they know what completes the video. — [Transcript Desk: The YouTube Playbook in 37 Minutes](https://thetranscriptdesk.substack.com/p/the-youtube-playbook-in-37-minutes)
- [PRIMARY] Paddy Galloway (2025 Colin and Samir interview transcript): establish context in about **7 s**, introduce a new hook by about **30 s** with a promise of payoff; keep context lean and flow straight into the first story beat; for a 10-min video spend **20-30% of effort on the first minute**; after the thumbnail's question is answered, introduce a new question. Also the "multi-question intro": pose several questions, promise answers. — [Transcript Desk: The New Rules of YouTube (2025)](https://thetranscriptdesk.substack.com/p/the-new-rules-of-youtube-2025-edited)
- [VENDOR] 1of10 script timing: **0:00-0:05** attention grab, **0:05-0:15** promise, **0:15-0:30** stakes/context; hook 5-10 s; any branded intro only after 5-10 s and under 5 s, or none. — [1of10](https://1of10.com/blog/how-to-hook-viewers-in-the-first-30-seconds-of-a-youtube-video)
- [VENDOR] vidIQ: deliver the hook within the first **15 s**; skip logos and generic greetings; start mid-action and state the payoff early. — [vidIQ](https://vidiq.com/blog/post/increase-audience-retention-youtube/)
- [PRIMARY, ~2022] MrBeast guide: first minute must match title/thumbnail expectations and front-load the most interesting material; "have good lighting at the start" (in motion-graphics terms: the first frames should be the most visually polished). — [Jarvis memo summary](https://www.alexanderjarvis.com/memo-how-to-succeed-in-mrbeast-production/)

**Named hook structures with example lines**
- [VENDOR] 1of10's eight: (1) Big Reveal/Result — "This is what happens when you code for 24 hours straight."; (2) Cold Open teasing the payoff — "I almost gave up halfway through this challenge…"; (3) Relatable Question; (4) Problem up front — "Most creators fail before they ever hit 1,000 subs. Here's why."; (5) Best-moment clip then backtrack; (6) Pattern interrupt; (7) Stakes/conflict — "I gave myself 24 hours to turn $1 into $1,000…"; (8) Immediate CTA/resource. — [1of10](https://1of10.com/blog/how-to-hook-viewers-in-the-first-30-seconds-of-a-youtube-video)
- [PRIMARY] Galloway's multi-question intro (megalodon example) and "tension from expertise claims" — a viewer may click/stay to test whether they believe you. — [Transcript Desk 2025](https://thetranscriptdesk.substack.com/p/the-new-rules-of-youtube-2025-edited)
- [PRIMARY, pre-2024] Blackman "False Start": a hook that just restates the title adds no value; viewers skipped the first 10 s (spike at 0:10 where the first real point began). Fix: open with an interesting metaphor or visually engaging moment. Exception: for outlandish premises, re-affirming the promise is useful. — [George Blackman, 5 Retention-Killing Mistakes (Oct 2022)](https://georgeblackman.substack.com/p/5-retention-killing-youtube-mistakes)

**What kills the first 30 s**
- Long greetings ("Hey guys, welcome back…"), logo animations/theme music, context before any reason to care, delayed payoff of what the title teased. — [1of10](https://1of10.com/blog/how-to-hook-viewers-in-the-first-30-seconds-of-a-youtube-video); [vidIQ](https://vidiq.com/blog/post/increase-audience-retention-youtube/)
- [PRIMARY, pre-2024] "Bland Start": opening on an obvious point makes viewers assume the whole video is dull; move needed-but-basic context later. — [Blackman Oct 2022](https://georgeblackman.substack.com/p/5-retention-killing-youtube-mistakes)
- [PRIMARY, pre-2024] Paying off the whole premise in the first 30 s with nothing new after (gas-pump example, 45% gone by 0:30). — [Blackman Nov 2022](https://georgeblackman.substack.com/p/retention-review-2-payoff-outro-core)
- [OFFICIAL] Mismatch between packaging and opening is YouTube's own first-listed cause of a weak Intro metric. — [YouTube Help](https://support.google.com/youtube/answer/9314415?hl=en)

### Inferences
- Pipeline rule candidates: (a) line 1 must restate/confirm the title-thumbnail promise in concrete terms within <= 7 s (~15-18 words at 150 wpm); (b) <= 15 s of context (~35-40 words); (c) by 0:30 at the latest, open a second, unanswered question that the video will close later; (d) no logo/greeting/"in this video" preamble before the hook; channel sting, if any, <= 2-3 s and after ~0:10. (d) is consistent with all sources; (a)-(c) combine DiGiovanni + Galloway + 1of10.
- Calm, honest hook types that fit Hushwork: Result-first ("I posted 20 videos with zero face on camera. Here's the retention graph."), Problem-first, Specific Question, Cold open on a real data point/graph, Contrarian-but-true claim backed by a number shown on screen. Avoid fake stakes; "stakes" can be honest (time, money, effort actually spent).
- Target to log per video: % retained at 30 s. Reasonable thresholds: < 50% = rewrite hook template; 60-65% = acceptable; 70%+ = good. Compare against the channel's own trailing average once it exists (YouTube's own recommended baseline).

### Gaps
- No YouTube-published benchmark for intro retention; all percentages are vendor/creator heuristics. 1of10's 70/80% numbers come with no stated dataset.
- Galloway's "60-70% gone in 10 s" and "<45 s intro" come from a secondary roundup only; not verified in his own words.
- No data found specific to TTS-voiced faceless intros vs. human-voiced.

---

## Q2. Pacing: seconds-per-visual-change, pattern interrupts, B-roll/graphic change frequency; what named practitioners say

### Takeaway
There is no rigorous public study of cut frequency on YouTube; the widely quoted "change the visual every 3-5 seconds" is vendor folklore (3-5 s mainly for Shorts/fast content; 5-10 s is the more common long-form recommendation). The more defensible principle, from MrBeast's guide and George Blackman, is that pacing is about how often something *new* happens (new problem, new information, new visual idea), not raw cut speed — plus scheduled "re-engagements" at roughly the 3-minute and 6-minute marks.

### Cited Findings
- [VENDOR, no study cited] Range of recommended visual-change intervals: 3-5 s for "most educational content" (one faceless guide citing vague "creator studies"); 3-5 s in Shorts and **5-10 s in long-form** (another); 5-7 s (another); every 20-30 s for talking-head; small visual resets every 10-20 s in the intro, wider once hooked. One vendor claims an analysis of 5,000 faceless Shorts: scene change every 2-3 s -> 82% retention vs. 71% at 4-5 s (study not identified — treat as unverified). — search summary of [fluxnote faceless retention 2026](https://fluxnote.io/guides/faceless-channel-retention-strategies-2026), [faceless.so](https://faceless.so/blog/7-video-pattern-interrupts-that-boost-retention), [AIR retention editing](https://air.io/en/youtube-hacks/advanced-retention-editing-cutting-patterns-that-keep-viewers-past-minute-8), [gofaceless](https://www.gofaceless.ai/en/blog/optimize-video-engagement-pattern-breaks.md)
- [VENDOR] "How MrBeast uses pattern interrupts every 4 seconds" — an outside analysis, not a figure from MrBeast's own guide. — [livecounts.io](https://livecounts.io/blog/youtube/how-mrbeast-uses-pattern-interrupts-every-4-seconds)
- No academic or platform study measuring average shot length on YouTube was found (searches returned only whole-video-length studies). — see Gaps.
- [PRIMARY, ~2022] MrBeast guide: minutes 3-6 use "quick scene changes" and highly stimulating content; "No dull moments in videos"; "You can't fake intensity". Scheduled **re-engagement at ~3:00 and ~6:00** (a spectacle/twist that advances the story). After minute 6, viewers are invested, so longer explanations can live there. — [Jarvis memo summary](https://www.alexanderjarvis.com/memo-how-to-succeed-in-mrbeast-production/)
- [PRIMARY, Aug 2026 compilation] MrBeast: for longer videos add a side story and re-engagement around the halfway point; twist at 3 min and 6 min. — [Transcript Desk: YouTube Playbook](https://thetranscriptdesk.substack.com/p/the-youtube-playbook-in-37-minutes)
- [PRIMARY] George Blackman (scriptwriter): "it's not necessarily about like pace of editing, it's pace of new problems"; don't leave the audience in limbo between segments — resolve one problem and set up the next. — [Transcript Desk: YouTube Playbook](https://thetranscriptdesk.substack.com/p/the-youtube-playbook-in-37-minutes)
- [PRIMARY] Paddy Galloway gave no specific cut-rate rules in the 2025 interview beyond front-loading the first minute and avoiding context dumps. — [Transcript Desk 2025](https://thetranscriptdesk.substack.com/p/the-new-rules-of-youtube-2025-edited)
- [VENDOR] Pattern interrupts list: B-roll, on-screen graphics, music changes, lower-thirds, camera-angle switches; cut long pauses, rambling setup and dead air. — [vidIQ](https://vidiq.com/blog/post/increase-audience-retention-youtube/). Faceless-specific interrupts: before/after comparisons, screenshots, diagrams, quick demonstrations; an interrupt should support the idea, not compete with it. — [faceless.so](https://faceless.so/blog/7-video-pattern-interrupts-that-boost-retention)
- [OFFICIAL] Retention "spikes" can mean a segment was engaging *or* unclear (people rewound); "dips" mean skipping/leaving. — [YouTube Help](https://support.google.com/youtube/answer/9314415?hl=en)
- [PRIMARY-ish, secondary summaries] Johnny Harris writes script and visual direction simultaneously (color-coded visual notes), 3-4 week research phase with a 60-80 page research doc, 3-4 day writing blocks; outside analysis describes his style as layering/compounding animation where every overlay serves the story. No pacing numbers from Harris himself. — [Johnny Harris on How I Write (David Perell), summary](https://podwise.ai/episodes/3299864); [Medium analysis](https://medium.com/@LMK_writing/how-johnny-harris-mastered-visual-storytelling-on-youtube-343ddf9160ec)

### Inferences
- Suggested code-level rule (derived, not sourced as a single number): for long-form motion-graphic explainers, a meaningful visual change every **~4-8 s** (new element animating in, zoom/pan, new diagram state), with a **full scene change every ~15-30 s** or at every new idea; tighter (~3-5 s) in the first 30-60 s. This sits inside the vendor range while honoring Blackman's "new problem" principle. Calibrate with the channel's own retention dips.
- Tie visual changes to script beats (one visual state per sentence or clause) rather than a fixed timer — this is how "pace of new problems" translates to an automated renderer, and avoids decorative interrupts that "compete with the idea".
- Calm-tone-compatible interrupts: a number counting up, a chart redrawing, a map zoom, a color/scene change at chapter breaks, a brief silence/music drop before a key reveal. No need for whooshes, zoom-punches or shock SFX.
- Schedule re-engagement beats at ~2:30-3:00 and ~6:00 (MrBeast), or every ~60-90 s in a 8-12 min explainer (see Q3).

### Gaps
- No public, methodologically documented study of cut frequency vs. retention for long-form YouTube.
- Found no primary pacing statements from Jake Tran, Magnates Media editors, Kurzgesagt, CGP Grey, Wendover, ColdFusion, Business Casual, Economics Explained or Sunny V2 within the tool budget; any numbers attributed to them would need to come from direct shot-counting of their videos.
- The leaked MrBeast guide is ~2022 and built for high-budget live-action spectacle; its pacing advice transfers as principle, not as numbers.

---

## Q3. Script structure: open loops, story arcs, re-hooks, chapters, ideal length for new channels, WPM (incl. TTS), writing-for-voice, endings

### Takeaway
Structure each video as: confirmed promise -> lean context -> escalating segments, each closing one question and opening the next (open loops / "new problem"), with re-engagement beats around 3 and 6 minutes, and an abrupt ending right after the final payoff plus a single next-video CTA. Write ~150 wpm (measured narration commonly runs 150-170; AI voices tend to run fast), in short one-idea sentences, contractions, active voice and second person. For length, most sources point to roughly 8-15 minutes for long-form explainers, but the guidance is that the core idea must justify the length — padding causes dips.

### Cited Findings

**Arcs, open loops, re-hooks**
- [PRIMARY, ~2022] MrBeast segment roles: 0-1 min confirm promise; 1-3 min stop telling, start showing, "crazy progression"; ~3 min re-engagement; 3-6 min most exciting material ("if they watch the first half, they very likely finish"); ~6 min second re-engagement; 6-end longer explanations OK. "Stair stepping": stakes rise as the video goes deeper; hide the result until the end. "The simpler the better." — [Jarvis memo summary](https://www.alexanderjarvis.com/memo-how-to-succeed-in-mrbeast-production/)
- [PRIMARY] Galloway: after the thumbnail's question is answered, introduce a new question so viewers keep watching; "puzzle lists" — sequence points so each builds toward a complete picture rather than random tips; lists under ~10 items, each unique. — [Transcript Desk 2025](https://thetranscriptdesk.substack.com/p/the-new-rules-of-youtube-2025-edited)
- [PRIMARY] Blackman: pace of new problems; resolve one, set up the next. Try Guys: three-act structure (act-one break, act-two low point, payoff). Linus Sebastian: "control the scope", "load up the learning outcomes", "plan for flow", "plan for the payoff". — [Transcript Desk: YouTube Playbook](https://thetranscriptdesk.substack.com/p/the-youtube-playbook-in-37-minutes)
- [PRIMARY, pre-2024] Blackman "Too Much Too Soon": a list segment whose whole point was made in its first sentence became padding and lost viewers — once a point is clear, cut. "Overwhelm": retention held ~60% until a final point pitched beyond the audience's level, then dropped. — [Blackman Oct 2022](https://georgeblackman.substack.com/p/5-retention-killing-youtube-mistakes)
- [PRIMARY, pre-2024] Mini-payoffs throughout and stakes reminders in the first ~2 min; filler words hurt pacing ("guys" said 62 times in 8 min). — [Blackman Nov 2022](https://georgeblackman.substack.com/p/retention-review-2-payoff-outro-core)
- [VENDOR] Open loops = mini cliffhangers throughout, each buying a little more attention. — [1of10 storytelling techniques](https://1of10.com/blog/storytelling-techniques-top-youtubers-use-to-keep-viewers-hooked)

**Chapters**
- [OFFICIAL — from YouTube's chapters help page; not re-fetched this session] Chapter requirements: first timestamp must be 0:00, at least 3 timestamps in ascending order, each chapter at least 10 s long. — [YouTube Help: Video chapters](https://support.google.com/youtube/answer/9884579)
- No source found with data on optimal chapter count or chapter-title style for retention.

**Length for new/small channels**
- [VENDOR] vidIQ: "There is no universal ideal video length"; shorter videos usually retain a higher %, but a 30-min video at 35% can deliver more watch time than a 4-min video at 80%; compare to similar-length videos on your own channel. — [vidIQ](https://vidiq.com/blog/post/increase-audience-retention-youtube/); [vidIQ best length](https://vidiq.com/fr/blog/post/best-youtube-video-length)
- [VENDOR data, 2025-Mar 2026, 18,080 channels / 4.5M videos, correlational, metric = engagement rate not retention] Smallest tier studied (100K-1M monthly views): Tech 20-30 min 4.18% vs 10-20 min 4.00%; Business/Finance 10-20 min 7.40% (1-2 hr 10.79%); How-to 10-20 min 3.94% / 20-30 min 3.95%. In mid tiers, 10-20 min is consistently at or near the top. No education-niche data. — [AIR Media-Tech, length by niche](https://air.io/en/audience-growth/ideal-youtube-video-length-by-niche-data-from-18000-channels)
- [VENDOR] Other guides cite 7-15 min as the 2025 norm; 8+ min allows mid-roll ads. — search summary of [Descript](https://www.descript.com/blog/article/how-long-should-a-youtube-video-be) / [creator-hero](https://www.creator-hero.com/blog/how-long-should-a-youtube-video-be)
- [INDUSTRY data, Little Dot Studios 2026 whitepaper via Tubefilter, 800+ managed channels] Average length of popular videos fell ~35 -> ~28 min (Dec 2024 -> May 2025); after a Jan 2025 algorithm change, ultra-long viewing fell >90% within three months; average algorithmically suggested video length ~80 -> ~40 min. Big-channel data, not small-channel. — [Tubefilter](https://tubefilter.com/2026/02/12/little-dot-youtube-video-length-whitepaper-viewer-habits-2026)
- [PRIMARY, ~2022] MrBeast average video length ~818 s (13:37) over last 100 videos; two near-identical videos, the one with ~1:38 more average view duration got 120M vs 45M views. — [Jarvis memo summary](https://www.alexanderjarvis.com/memo-how-to-succeed-in-mrbeast-production/)
- [PRIMARY, pre-2024] Core-concept test: ask whether the idea justifies the length; an 8-min video with a 30-s idea got 14.9% average viewed. — [Blackman Nov 2022](https://georgeblackman.substack.com/p/retention-review-2-payoff-outro-core)

**Words per minute (human and TTS)**
- [VENDOR] 150 wpm is the common planning default (~1,500 words per 10 min). Ranges cited: 125-150 wpm of finished video; 160-180 for straight voiceover; tutorials 130-145; conversational 150-165. One vendor's sample of 53 long-form voiceovers: median **166.5 wpm**. AI voices often run faster — consider lowering wpm in the generator. Best practice: time a real draft read and adjust. — search summary of [Typecast WPM guide](https://typecast.ai/learn/words-per-minute-voice-over-script-length/), [overseeros](https://www.overseeros.com/blog/youtube-script-length-word-count), [syllaby](https://syllaby.io/blog/voiceover-pacing-silence-trimming-retention-editing/)

**Writing for voice**
- [PRACTITIONER/education guides] One idea per sentence; if it needs a comma to hold together, split it; broadcast average <= ~20 words per sentence but vary length (more short sentences); use contractions; address one listener in second person and don't switch person; active voice, present tense, everyday words; avoid parentheses, brackets and dashes (they confuse the ear); read aloud. — [The eLearning Coach](https://theelearningcoach.com/elearning_design/the-art-of-writing-great-voice-over-scripts/); [Christy Tucker](https://www.christytuckerlearning.com/voice-over-scripts-writing-style-tips/); [OER Media Writing: Writing for the ear](https://human.libretexts.org/Courses/Southern_Illinois_University/The_OER_Guide_to_Media_Writing/07%3A_Writing_for_Audiovisual_Media/7.01%3A_Writing_for_the_ear); [Rules of Writing for the Ear (PDF)](https://www.pathstoliteracy.org/sites/pathstoliteracy.perkinsdev1.org/files/Rules_of_Writing_for_the_Ear2.pdf)

**Endings / outro**
- [PRIMARY, ~2022] MrBeast: "Don't ever signal the end of the video"; endings "must always be abrupt" with a satisfying payoff. — [Jarvis memo summary](https://www.alexanderjarvis.com/memo-how-to-succeed-in-mrbeast-production/)
- [PRIMARY] Try Guys: "once they see the big reveal at the end, the video is over." DiGiovanni: state the end condition up front so the ending feels complete. — [Transcript Desk: YouTube Playbook](https://thetranscriptdesk.substack.com/p/the-youtube-playbook-in-37-minutes)
- [PRIMARY, pre-2024] Blackman: retention can fall sharply in the final 15 s; outro = one CTA pointing to another video, then stop; no recap or closing reflection. A ~2-min repetitive outro produced a visible drop on an otherwise flat graph. — [Blackman Oct 2022](https://georgeblackman.substack.com/p/5-retention-killing-youtube-mistakes); [Blackman Nov 2022](https://georgeblackman.substack.com/p/retention-review-2-payoff-outro-core)
- [VENDOR] End screens: YouTube minimum 5 s (max 20 s per YouTube's own rules); creators find 15-20 s practical; > ~25 s of end-screen-only content drives drop-off; a steep fall in the last 20 s means the end screen gets few impressions. — search summary of [TubeMilestone end-screen CTR](https://tubemilestone.com/blog/youtube-end-screen-ctr), [uppbeat](https://uppbeat.io/blog/youtube-growth/youtube-analytics/youtube-audience-retention)

### Inferences
- Script template the LLM can follow (for an ~8-12 min, ~1,300-1,800 word script at ~150 wpm):
  1. 0:00-0:07 (~15-18 words): concrete promise matching title/thumbnail; often a real number or result.
  2. 0:07-0:20: minimal context; why the viewer should care.
  3. ~0:20-0:30: open loop #1 — a question the video will answer near the end ("…but the part that actually mattered was something I didn't expect").
  4. Body: 4-6 segments (= chapters), each 60-120 s; each starts with a question/problem and ends by resolving it and teeing up the next ("pace of new problems"). Put the strongest segment second (minutes ~1-4), not last.
  5. Re-engagement beats near ~3:00 and ~6:00: a reveal, a surprising real number, or a payoff of a mini-loop.
  6. Final payoff closes open loop #1, then one sentence pointing to a specific next video; end within ~10-15 s of the payoff. No recap, no "that's it for today", no sign-off. Set end screen ~15-20 s overlaid on the last lines rather than a dead outro card.
- TTS: write to ~145-150 wpm and verify by measuring rendered audio duration / word count; if the voice runs 165+, either slow the rate or trim words. Insert short pauses (sentence breaks) before reveals rather than SSML-heavy drama.
- Voice rules for the LLM: avg sentence <= ~15-20 words, max ~25; one idea per sentence; contractions on; "you" addressed to one viewer; no parentheticals/dashes/brackets; numbers written as they should be spoken; no filler ("guys", "basically", "so yeah").
- Chapters: 4-6 chapters, each >= 10 s (YouTube rule); titles as the question or claim the segment resolves (an inference; no data found on title style).
- Honest/calm fit: every technique above (open loops, re-hooks via real numbers, abrupt endings) works without exaggeration; open loops must be genuinely closed later or they become clickbait.

### Gaps
- No data on optimal number of chapters or chapter-title wording.
- No length data specific to brand-new channels (< 1K subs); AIR's "small" tier is 100K-1M monthly views and measures engagement rate, not retention. Education niche not covered.
- No quantified data on how often re-hooks should occur in an 8-12 min explainer beyond MrBeast's 3-/6-minute marks; the "every 60-90 s" figure is an inference.
- No study found comparing retention of TTS vs. human narration, or on what TTS wpm performs best.
- End-screen duration limits (5-20 s) are stated from general knowledge of YouTube's rules and vendor pages, not re-verified on YouTube's help page this session.
