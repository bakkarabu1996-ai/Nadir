# Hushwork Playbook, Part 2: the whole pipeline (idea → publish → learn → monetise)

Version 1, 2026-12-14. Part 1 (`PLAYBOOK.md`) covers how an episode is *made*: script, hook, pacing, visuals, audio, captions and packaging. This part covers everything around it.

Same label key: **[DATA]** measured (sample/caveat inline), **[EXPERT]** named practitioner opinion (most sell tools, courses or consulting), **[POLICY]** YouTube's own rule or guidance, **[INFERENCE]** our reasoning.

**Access note:** direct page fetches are still blocked in this environment. Sources were read through search-result summaries, so wording is near-verbatim. Re-check any exact number on the live page before quoting it publicly.

---

## 0. The fact that changes our plan: YPP thresholds rise on 1 Feb 2027

- **[POLICY]** Announced Aug 2026, effective **1 February 2027**. New applicants need **1,000 subscribers plus either 8,000 qualified public watch hours in the past 365 days, or 20M qualified Shorts views in the past 90 days**. The current requirement is 4,000 hours or 10M Shorts views. Existing partners keep their status but must accept the new terms by 31 Jan 2027. — [YouTube Help 12843009](https://support.google.com/youtube/answer/12843009?hl=en-IN), [YouTube Community blog](https://support.google.com/youtube/blog/451804019/updates-to-the-youtube-partner-program-new-earning-opportunities-changes-to-eligibility), [9to5Google](https://9to5google.com/?p=725423), [Digital Trends](https://www.digitaltrends.com/movies/youtube-just-doubled-the-grind-before-creators-can-start-making-ad-money/)
- Reported but **less certain** (third-party guides): an ongoing "active channel" standard (e.g. 2 long-form or 5 Shorts uploads per 90 days, with a 90-day grace period), and a **10M Shorts views / 90 days floor to earn Shorts revenue**. — [creatorchecks](https://creatorchecks.com/guides/youtube-partner-program-2027-changes/), [OutlierKit](https://outlierkit.com/resources/youtube-partner-program-changes-2027/). Verify on the Help page before planning around them.
- The lower **500-subscriber fan-funding tier** (memberships, Super Thanks; no ad revenue) still exists where the expanded YPP is available. — [vidIQ](https://vidiq.com/blog/post/monetize-youtube-guide/) [search]

**What it means for Hushwork [INFERENCE]:**
- The channel started 12 Dec 2026 with 0 subscribers. Reaching 4,000 hours in 7 weeks is not realistic, so **plan for the new 8,000-hour bar**.
- 8,000 h = 480,000 minutes. At an average view duration of 3 min, that's **~160,000 long-form views in a rolling 12 months** (~13,300/month). At 4 min, ~120,000.
- For scale: vidIQ's median *first* long-form upload gets ~180 views at 30 days, and only ~30% of channels posting 52+ videos reach even 1,000 subs within a year (`algorithm_and_channels.md` §2).
- **Conclusions:**
  - Ad revenue is a 12–24-month goal at best. Don't design the channel around it.
  - Watch time per viewer matters more than ever, so longer, genuinely useful long-form (10–15 min where the idea earns it) beats 6-min videos for this bar.
  - Shorts views do **not** count toward the 8,000 hours.
  - Honest early income options are fan funding at 500 subs and the planned free-then-paid "Quiet Channel Kit" (README). Both need trust first.
- **Content opportunity:** "YouTube just doubled the monetisation bar. Here's what it means for a channel that's 3 weeks old" is a timely, honest, data-backed Algorithm-Plainly episode. We are the case study.

---

## 1. Topic and idea selection

| ID | Rule | Label / why |
|---|---|---|
| I1 | **Proven topic, new angle.** Start from ideas that already worked for someone (an outlier), then add our angle: our real data, our test, our honest result. | [EXPERT] Galloway (secondary): take ideas already proven on YouTube and make them better; adapt formats from other niches; ~1 original idea per 3 videos. — [Colin & Samir notes](https://www.colinandsamir.com/resources/the-new-rules-of-youtube-from-paddy-galloway), [Medium summary](https://medium.com/@ammarsheikhs/meet-the-godfather-of-youtube-strategy-paddy-galloway-interview-fcfc652bec2c) |
| I2 | **Find outliers:** a video's views ÷ the channel's **median** views (not mean, which one viral hit inflates). ≥ 3× = outlier, ≥ 5× strong, ≥ 10× rare. Ignore channels with < 10 videos (tiny baselines give fake 20× scores). Confirm the pattern on ≥ 3 channels before trusting it. | [EXPERT/vendor] vidIQ, OverseerOS, OutlierKit. — [vidIQ outliers](https://vidiq.com/blog/post/vidiq-outliers-tool/), [OverseerOS reliability](https://www.overseeros.com/blog/youtube-outlier-reliability-study). No independent validation of thresholds |
| I3 | **Copy the pattern, never the video.** Extract the frame (e.g. "X vs Y", time-boxed test, "inside X"), not the title or script. | [POLICY] reused/inauthentic content; [Owner rule] original wording |
| I4 | **Search-first for the first ~20 videos.** Prefer topics people type into YouTube ("how to …", "why my … ", "is … worth it") that stay relevant (evergreen). Search is where a channel with no history competes on the video alone. | [EXPERT/vendor, mostly agreeing] Smash Balloon, Stormy, BossWallah. **Dissent:** a vidIQ episode says small channels should design for browse instead. — [Smash Balloon](https://smashballoon.com/youtube-algorithm-for-small-channels/), [Stormy](https://stormy.ai/blog/youtube-search-vs-browse-traffic), [vidIQ/Rosetta](https://rosetta.to/u/vidiq/small-channels-become-big-channels-when-they-do-this). We do both: searchable topic + browse-grade packaging |
| I5 | **Validate demand with YouTube's own data:** Studio → Analytics → Inspiration/Research tab shows searches with low/medium/high popularity for the last 28 days and flags **content gaps** (searches with too few good results). Also check YouTube search autocomplete. | [POLICY] — [YouTube Help 11962757](https://support.google.com/youtube/answer/11962757). Feature naming varies (Inspiration/Research/Trends); data sparse for tiny channels |
| I6 | **Honesty filter:** only pick topics where we can show real data or a real test, or verify the facts. If we can't, skip it (already in AUTOMATION). | [Owner rule] |
| I7 | **Score each idea 1–5** on demand (I5), outlier proof (I2), our unfair angle (real data we own), packaging ease (§2), and the watch-time potential needed for the 8,000-h bar (§0). Make the highest total; record scores in the script file so we can later check whether scores predicted results. | [INFERENCE] |

**Questioned:** the outlier method has survivorship bias. We see winners, not the 100 similar videos that flopped. That's why I2 asks for the pattern on ≥ 3 channels and I7 scores several factors.

---

## 2. Packaging before production

| ID | Rule | Label |
|---|---|---|
| K1 | **Title + thumbnail are designed before the script.** If no honest, clickable title/thumbnail pair exists, the idea is dropped. | [EXPERT] Galloway via Creator Science host: "if an idea can't be given a clickable title and thumbnail… we scrap it." — [Creator Science](https://podcast.creatorscience.com/paddy-galloway/) |
| K2 | **Write 10–20 title variants** and **3 thumbnail concepts**; pick 1 title + 1 thumbnail, and keep 2 runner-ups for Test & Compare. | [EXPERT] 10–20 variations (Galloway recap, secondary — [Marketing Examined](https://marketing-examined.beehiiv.com/p/paddy-galloway-part-2-version)); Jake Thomas ~10 titles |
| K3 | **Honest curiosity:** the package opens a question the video *answers in its first 30 s* and keeps paying off. No claim we can't show. | [POLICY] misleading metadata is spam (§7); YouTube: titles must "accurately represent the video" |
| K4 | **The first 30 s are part of the package** (Part 1 §2). Write the hook right after the package, before the body. | [POLICY/EXPERT] YouTube product team treats title + thumbnail + first 30 s as one unit |

---

## 3. Research, fact-checking and script workflow

| ID | Rule | Label |
|---|---|---|
| R1 | **Claim ledger:** every factual sentence gets a row with claim, source URL, date, and primary or secondary. Prefer primary sources (YouTube Help, the study itself, the API). | [EXPERT] PBS FRONTLINE-style practice: keep a fact-checking document or annotated script; trace each claim to the original evidence; record what remains uncertain. — [documentary.org](https://documentary.org/feature/no-spin-zone-how-journalistic-documentaries-check-their-facts), [DocumentaryTube](https://www.documentarytube.com/blog/how-documentary-filmmakers-research-and-fact-check-a-story/) |
| R2 | **Publish the sources** in the description ("Sources:" list). | [EXPERT/obs] Kurzgesagt keeps a per-video source sheet; Wild Visualizer publishes theirs with every video; Phil Edwards praised for sharing sources. — `visual_style_and_policy.md` §2, [search summary](https://wildvisualizer.com/conversation/wildchat/108738) |
| R3 | **Script and visuals are written together:** each script line carries its visual note (scene type, real artefact, highlight). | [EXPERT] Johnny Harris writes script and visual direction simultaneously, with colour-coded notes for visuals and fact-checking. — [podwise](https://podwise.ai/dashboard/episodes/3299864) |
| R4 | **Independent check:** a separate pass (a fresh model session or the owner) re-verifies every ledger row before build, without reading the script's reasoning first. | [EXPERT] "fact-checking should be done by someone somewhat independent of the piece" (search summary) |
| R5 | **Order of work:** idea score (I7) → package (K1–K2) → claim ledger (R1) → payoffs → setups → hook → tension (Part 1 §1.3) → visual notes (R3) → human-feel check (Part 1 §11) → fact re-check (R4) → build. | [INFERENCE] combining Galloway + Blackman + documentary practice |
| R6 | **Retention-based rewriting** (from video 3 on): before writing, open the last video's retention graph. Mark the biggest dip and what was on screen and being said. Write one sentence on "why" using Blackman's questions: weak setup, no tension, or a missing payoff? Apply that fix to the new script. | [EXPERT] Blackman diagnostic; [POLICY] YouTube key-moments report |

---

## 4. Production
Covered in Part 1 (`PLAYBOOK.md` §§3–6) and implemented in `studio/` + `tools/`.

**Tooling note [INFERENCE]:** successful faceless channels split into (a) screen-recording + voiceover (AI tool channels) and (b) designed motion graphics + narration (documentary explainers) (`algorithm_and_channels.md` §6). Our code pipeline is (b) with real screens from (a). That mix is our identity, so keep both.

---

## 5. Publishing

| ID | Rule | Label |
|---|---|---|
| U1 | **Upload time barely matters; consistency does.** Publish Tue/Fri 17:00 Europe/London (current schedule). Revisit only when Studio's "When your viewers are on YouTube" has enough data. | [DATA, vendor] vidIQ, ~40M videos: the best–worst upload-hour gap shrinks to "within a few percent" by day 30. [EXPERT] Creator Insider (via Uppbeat): long-term, time of day "doesn't really matter". Studies on "best hour" disagree with each other (SocialPilot 2–4 pm weekdays; Iconosquare 5–8 pm weekends; Buffer Sunday 10 am, engagement not views). — [vidIQ](https://vidiq.com/blog/post/best-time-publish-video-youtube/), [Uppbeat](https://uppbeat.io/blog/creator-questions/when-is-the-best-time-to-post-your-videos), [Buffer](https://buffer.com/resources/best-time-to-post-on-youtube/) |
| U2 | **Metadata priority: title > thumbnail > description >>> tags.** Tags are only for misspellings and alternate names (5–10 tags). | [POLICY] YouTube Help: tags help find content, but title, thumbnail and description "are more important pieces of metadata for your video's discovery". — [YouTube Help 146402](https://support.google.com/youtube/answer/146402?hl=en-GB) |
| U3 | **Description:** line 1 = the promise in plain search words (shows in search); then chapters; then "Sources:"; then one line on how the video was made ("Made by a small automated pipeline; numbers are real"); then the schedule line. 0–3 hashtags maximum. | [POLICY] chapters rules; [INFERENCE] transparency line; hashtags' SEO value disputed ([Search Engine Land](https://searchengineland.com/guide/youtube-hashtags) vs [Similarweb](https://similarweb.com/blog/marketing/content-marketing/youtube-tags)); YouTube "looks unfavorably" on excessive hashtags ([Yoast](https://yoast.com/youtube-tags/)) |
| U4 | **Chapters:** 0:00 first, ≥ 3, each ≥ 10 s, named after the question each answers. | [POLICY] |
| U5 | **Captions file:** upload an SRT/VTT of the exact narration (we have it), on top of burned-in captions. | [INFERENCE] accuracy + accessibility; YouTube's auto-captions can mishear names |
| U6 | **End screen** over the last 15–20 s (allowed 5–20 s): 1 specific **live** video + subscribe (never a draft/private/scheduled one). Keep the bottom-right clear in the render. **Cards:** at most 1, in the last 20%, only when the narration names the linked video. | [POLICY] end-screen rules; [EXPERT] cards in last 20% ([Search Engine Land](https://searchengineland.com/guide/youtube-cards)); end-screen click-rate benchmarks (~1.5%) are unverified vendor numbers |
| U7 | **Playlists by pillar** (Building in Public, Autopsies, Calm Tutorials, Algorithm Plainly) so watch sessions continue. | [INFERENCE] supports returning viewers (§6) |
| U8 | **Pinned comment:** a real question to viewers, or a correction if we got something wrong. Never "sub for sub". | [INFERENCE]; [POLICY] sub4sub is spam |
| U9 | **Test & Compare** on every long video with the 2 runner-up packages from K2. Leave it running until it reports; don't edit mid-test. | [POLICY] winner = watch-time share; editing stops the test — [YouTube Help 16391400](https://support.google.com/youtube/answer/16391400) |
| U10 | **Premieres:** no evidence either way on reach; skip them (they delay the start of real data). | [INFERENCE]; no source found |
| U11 | **Community posts:** 1 per long video (poll or behind-the-scenes screenshot), once the tab is available. Reach to non-subscribers is uncertain; treat posts as a loyalty tool, not discovery. | [EXPERT/vendor, conflicting] — [TubeMilestone](https://tubemilestone.com/blog/youtube-community-posts); reach claims unverified |
| U12 | **Multi-language audio — later, not now.** YouTube says creators who added multi-language tracks saw **> 25% of watch time from non-primary languages**. YouTube's own auto-dubbing exists and is on by default for eligible channels (review dubs before they go live). Kokoro can also voice other languages, which avoids auto-dub artefacts. Start once English videos show retention ≥ 35% average viewed. | [POLICY/DATA, YouTube's own figure, 2025] — [YouTube Blog: auto dubbing explained](https://blog.youtube/creator-and-artist-stories/youtube-auto-dubbing-explained/), [Help 15569972](https://support.google.com/youtube/answer/15569972). Our threshold is [INFERENCE]: a weak video dubbed is still weak |
| U13 | **Shorts from every long video** (Part 1 §9): 3 per long video, Related-video link, posted on the days between long uploads. | [POLICY] related-video guide |
| U14 | **Hype:** viewers can "Hype" channels under 500K subs (3 free hypes/week); it only affects ranking on the **Explore** leaderboard, not recommendations. Nice to have; never beg for it. | [POLICY/news] — [TechCrunch Aug 2025](https://techcrunch.com/2025/08/26/youtubes-hype-feature-that-boosts-smaller-creators-launches-globally) |

---

## 6. After publishing: what to watch and when

| When | Look at | Do | Label |
|---|---|---|---|
| **0–2 h** | Nothing actionable. Early CTR is inflated by the most loyal viewers. | Reply to comments (C-rule below). **Don't** change title or thumbnail. | [POLICY] YouTube: early high CTR "often comes from your most loyal core audience" — [Help 16767369](https://support.google.com/youtube/answer/16767369) |
| **24 h** | Studio → video → "First 24 hours" vs typical performance; **Home and Suggested CTR** (only if impressions are above our average); % still watching at 0:30. | Log in `published.json`. If 0:30 retention < 50%, note the hook type as failing. | [POLICY] — [Help 12340300](https://support.google.com/youtube/answer/12340300), [RouteNote](https://routenote.com/blog/youtube-add-a-first-24-hours-option-to-video-analytics/) |
| **7 d** | Traffic sources (search vs browse vs suggested vs Shorts), retention graph dips, new vs returning viewers. Test & Compare result. | If Test & Compare is inconclusive and CTR is in our bottom third, swap to a **boldly different** package (one variable: title *or* thumbnail). | [POLICY]; [EXPERT] change one variable at a time |
| **30 d** | Views vs our trailing median; average % viewed; subs gained per 1,000 views; watch hours (toward 8,000/365 d). | Retention-based rewrite notes feed the next script (R6). | [DATA] vidIQ: early long-form medians ~180–270 views at 30 days, so compare to our own median, not to big channels |
| **90 d** | Search traffic on older videos (evergreen check). | Refresh packaging on videos with impressions but low CTR. | [POLICY] YouTube encourages updating older thumbnails |

**Comments [POLICY + EXPERT]:** reply to every genuine comment in the first days. YouTube says replies show you're listening ([Help 9482367](https://support.google.com/youtube/answer/9482367)). A ranking boost is **not** established: the oft-cited "hearts in the first hour → +22% comments" study couldn't be verified. Replies come from the channel; the narrator persona doesn't give advice (Part 1 C7). Never invent replies or seed fake comments.

**Returning viewers [POLICY]:** Studio splits new / casual / regular viewers. Mostly-returning means a consistent format; mostly-new means topic-driven reach. Track the ratio monthly. Series (Building in Public monthly numbers) and pillar playlists are our tools for returning viewers. — [Help 10246996](https://support.google.com/youtube/answer/10246996), [Help 13615784](https://support.google.com/youtube/answer/13615784)

**Shorts → long-form funnel:** measure related-video clicks per Short and long-form views that came from Shorts (Part 1 §9). If a Short over-performs, its topic is a candidate for the next long video (Shorts as a cheap topic test). [INFERENCE]

---

## 7. What gets new channels penalised (avoid all)

| Risk | Rule | Label |
|---|---|---|
| **Misleading metadata** | Title, thumbnail or description that tricks viewers about what the video is → spam policy. | [POLICY] — [Spam policy 2801973](https://support.google.com/youtube/answer/2801973) |
| **Sub4sub / incentivised engagement** | Never offer subs, likes or views in exchange. Spam subscribers get removed from counts anyway. | [POLICY] spam + [fake engagement policy](https://support.google.com/youtube/answer/3399767) |
| **Fake engagement** | No bought views/subs, no "view exchange" groups, no comment pods. | [POLICY] |
| **Reused content** | No third-party clips without transformative commentary; permission doesn't cure it. | [POLICY] YPP |
| **Inauthentic content** | Template-made, repetitive, minimal variation; AI persona advising on money/health/legal. | [POLICY] Jul 2025 / Jul 2026 (Part 1 §10) |
| **Strikes** | 3 strikes in 90 days = termination; a single severe case or a channel "dedicated to a violation" can be terminated outright. | [POLICY] |
| **Deleting/re-uploading** | Don't delete and re-post underperforming videos (especially Shorts). | [POLICY, 2023 Shorts guidance] |

---

## 8. Growth milestones (realistic, with sources)

| Milestone | What the data says | Label |
|---|---|---|
| First 10 long videos | median ~180 → ~270 views at 30 days; best of first 10 median ~1,950 | [DATA] vidIQ, 448K channels |
| 1,000 subs | 0.20% (0 videos) … **8.65% with 12–51 videos … 30.77% with 52+ videos** in a year. Mostly-long-form channels reached it at a median **46 uploads** vs 90 for mostly-Shorts. | [DATA] vidIQ 32.9M channels (correlational); 46/90 figure from a vidIQ video, methodology unseen |
| 500 subs | fan-funding tier (where available) | [POLICY] |
| 1,000 subs + 8,000 h / 365 d | full YPP for applicants from 1 Feb 2027 | [POLICY] |

**Our plan [INFERENCE]:**
- 2 long videos/week = 104 a year, which puts us in the 52+ cohort by month 6.
- Judge by our own 30-day medians and watch hours, not subscriber count.
- Expect one outlier to carry most results; it typically arrives after 10–30 uploads.

---

## 9. Open questions to answer with our data
1. Do search-first topics (I4) out-earn browse-style topics on 90-day views for us?
2. Does the idea score (I7) predict 30-day views? Correlate after 20 videos.
3. Test & Compare: how often is the result conclusive at our impression levels?
4. At what point do multi-language tracks pay off (U12)?
5. Does the published sources list change comments' trust language ("finally someone honest" vs "AI slop")? Code the comments monthly.
