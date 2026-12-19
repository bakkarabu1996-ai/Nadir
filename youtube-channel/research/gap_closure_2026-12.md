# Gap closure, overnight research pass (2026-12-12)

This pass tried to close the "Gaps" listed at the end of each notes file.

**Access limits (be honest about them).** This session's network policy blocked direct page fetches to support.google.com, techcrunch.com, tubefilter.com, substack.com, remotion.dev, huggingface.co, socialblade.com, m3.material.io and most other sites (proxy HTTP 403 / DNS refusal). So:
- Everything below marked **[search]** comes from web-search result summaries, which quote the page but are not a full read. Treat exact wording as "near-verbatim, re-check before quoting publicly".
- Everything marked **[code]** was verified by reading the actual source code of the package we use (downloaded from PyPI / npm, which the policy allows). This is the strongest evidence in this file.
- **[ours]** = our own measurements or audit of our own pipeline.

Labels used in the playbook: **DATA** (measured, with a sample), **EXPERT** (a named practitioner's opinion), **POLICY** (YouTube's own rule), **INFERENCE** (our reasoning).

---

## 1. Human-made feel vs "AI-made" feel

### What viewers say gives AI away
- Animoto *State of Video 2026* (US consumer + marketer survey; vendor; sample size not in the snippet): viewers named **robotic gestures (67%)**, **unnatural voices (55%)** and **lack of emotional tone (51%)** as the giveaways; ~36% say an AI-generated video would lower their opinion of the brand. Note: the widely repeated "83% can spot AI videos" is a misreading; Animoto's own wording is that 83% have *watched a video they suspected* was AI. **[search]** — [Animoto](https://animoto.com/state-of-video), [BusinessWire release, Jan 21 2026](https://www.businesswire.com/news/home/20260121875037/en/83-of-Consumers-Can-Spot-AI-Videos-36-Say-It-Lowers-Brand-Trust-According-to-Animotos-New-Report)
- Pew: 76% of US adults say it is extremely/very important to be able to tell whether media was made by AI; 53% are not confident they can. **[search, via Kapwing compilation]** — [Kapwing stats](https://www.kapwing.com/resources/55-ai-generated-video-statistics-disclosure-detection-and-trust/)
- Deloitte (Mar 2026): ~40% of US media fans would accept AI-created content if clearly labelled. **[search]** — same compilation.

### What science says makes synthetic speech sound unnatural
- Interspeech 2025 (Bakkouche et al.): **reduced pitch (F0) variation lowered naturalness ratings** for AI voice clones; prosody is "key to perceived naturalness". **[search]** — [ISCA archive](https://www.isca-archive.org/interspeech_2025/bakkouche25_interspeech.html)
- Recent perception work: listeners rely mainly on **prosody** and **spontaneous-speech phenomena such as disfluencies**; prosodic **timing, rhythm and fine pitch control** correlate with perceived naturalness. **[search]** — [arXiv 2512.09221](https://arxiv.org/pdf/2512.09221v1)
- Max Planck (Oct 2025, already in audio notes): people identify AI voices only ~55% of the time (near chance) but still rate human voices more attractive. So the risk is less "detected as AI" and more "felt as flat".

**Implication (INFERENCE):** for Kokoro, the levers we actually control are (1) pitch/energy variety (achieved by sentence variety and punctuation, not tags, since Kokoro ignores SSML), (2) pause *rhythm* that varies, (3) not-too-even pacing. We should not fake disfluencies ("um") — that would be inventing a human performance, which conflicts with our honesty rule. We can use *honest* spontaneity: plain asides, admitted uncertainty, short reactions ("That surprised me." / "I don't know yet.").

### What the market says about authenticity in 2026
- Digiday (2026): after an oversaturation of AI content, creator "authenticity and messiness" are in high demand; "hyper-specific" beats "hodgepodge", niche beats "spray and pray", "posting less" listed as in. Trade press, opinion. **[search]** — [Digiday](https://digiday.com/media/after-an-oversaturation-of-ai-generated-content-creators-authenticity-and-messiness-are-in-high-demand/), [Digiday in/out 2026](https://digiday.com/media/digidays-extensive-guide-to-whats-in-and-out-for-creators-in-2026/)
- TNW (Jun 15 2026) and Hollywood Reporter: faceless creators report being caught in the slop crackdown; some commentary claims YouTube's systems favour visible human faces. **This is an allegation, not a YouTube statement**; YouTube says it is "agnostic to what tools" are used (Halprin, below). **[search]** — [TNW](https://thenextweb.com/news/youtube-ai-slop-crackdown-faceless-creators-collateral-damage), [THR](https://www.hollywoodreporter.com/business/digital/faceless-creators-youtube-ai-damage-1236617586/)

**Disagreement recorded:** "the algorithm prefers faces" (TNW/THR, unproven) vs YouTube's stated tool-neutrality. vidIQ's thumbnail study (faces in 69% of breakouts) is correlational and mostly big channels; 1of10 found faces matter mainly for 200K+ channels. Our position: we can't add a face honestly (no host), so we compensate with the other authenticity signals: real screens, real numbers, first-person decisions, admitted mistakes, visible sources, and a consistent mascot. If the face-preference rumour is true, it is a cost we accept rather than hire a fake host.

### Concrete human-feel signals (from our frame study + sources)
1. **Proof on screen**: real dashboards, real documents with the exact sentence highlighted (Sunny V2 pattern, our frame study). [ours]
2. **First-person decisions with reasons** ("I chose X because Y; it might be wrong"). Galloway's "tension from expertise claims" and Blackman's "know what you're waiting for" both need a point of view. [EXPERT]
3. **Specificity**: exact numbers, dates, filenames, tool versions, the actual mistake. Vague = templated feel. YouTube's own examples of non-monetisable content are "generic", "template", "minimal variation" (policy section 6). [POLICY → INFERENCE]
4. **Imperfection that is true**: showing a failed render, a flat retention graph, a wrong guess from last episode. Never staged.
5. **Variation between episodes**: different structure, metaphors, music, opening type. Policy targets "minimal variation across videos".

---

## 2. Script craft (named writers)

Note on conflicts of interest: Blackman sells scriptwriting services/courses; Jake Thomas sells Creator Hooks Pro; Kallaway sells a course/community; Galloway is a paid consultant; 1of10 and vidIQ sell tools. None of their numbers are independent research.

### George Blackman — setup → tension → payoff, per segment
- Framework is **per segment, not per video**: each segment has a setup, a tension stage (teaching new information that builds understanding *without* revealing the payoff), and a payoff; one write-up says roughly **every 1–2 minutes**, and warns against gaps between one payoff and the next setup. **[search, secondary write-ups]** — [Write With AI](https://writewithai.substack.com/i/142862792/setup-tension-payoff), [vidpros interview](https://vidpros.com/insiders/george-blackman-youtube-scriptwriting/)
- Blackman, in his own words (podcast clip): the audience needs to know "pretty much at all times what it is they're waiting around for next." **[search]** — [Creator Science](https://podcast.creatorscience.com/george-blackman/)
- Writing order attributed to him: **write the payoffs first**, then setups, then the hook, then the tension. **[search, secondary]**
- Diagnostic: a retention dip → ask "was the setup weak? was there tension? did the payoff land?" **[search, secondary]**
- "Five to seven loops in a 10–15 min video" appears in one blog, not confirmed from Blackman. **[search, unverified]** — [Humble&Brag](https://humbleandbrag.com/blog/how-to-write-a-youtube-script)

### Kallaway — three-step hook (built for short-form, transfers to long-form openings)
1. **Context lean**: make the topic unmistakable and get the viewer nodding (common ground, pain point, surprising fact).
2. **Scroll-stop interjection**: one contrasting word/line — "But", "However", "Here's the thing".
3. **Contrarian snapback**: an on-topic turn to an unexpected angle; "the bigger the contrast, the bigger the snap".
- Example (his): the Vegas Sphere has the biggest screen ever built… "But get this" — the screen is the least impressive part.
- **Alignment rule**: the visual, the on-screen text and the spoken line must point at the **same single idea**; viewers read image + text first, then hear, then look back to confirm. Text hook ~3–5 words; spoken hook 2–4 short lines.
- Kallaway's "initial value" window: ~4 s on short-form vs ~1–2 min on YouTube long-form.
- All **[search, third-party transcript summaries]** — [sozai transcript](https://sozai.app/transcript/create-irresistible-hooks-blow-content/), [recapio](https://recapio.com/digest/how-to-create-a-killer-hook-impossible-to-skip-by-kallaway), [Write With AI](https://writewithai.substack.com/p/this-youtube-hook-formula-generates)

### Jake Thomas (Creator Hooks) — titles, not scripts
- He is a **title** specialist, not a scriptwriter. In his catalogue of high-performing titles: **curiosity ~60–61%**, desire 46%, fear/negativity 40% (408 titles; ~1,000 in a later episode). Process: write ~10 titles by running the topic through each "factor" (curiosity, negativity, list, authority…), then pick. **[search, podcast show notes]** — [Creator Science ep 2](https://podcast.creatorscience.com/jake-thomas-2/), [MWQHJ ep 390](https://mywifequitherjob.com/episode390/)
- Caveat: a catalogue of winners has survivorship bias — we don't know how many curiosity titles flopped.

### Paddy Galloway — additions this pass
- Proxy test: if the first ~30 s of a long video could stand alone as a Short, the intro probably has enough standalone power. Cautions against over-reacting to micro retention dips. **[search, third-party summary]** — [youtubesummary](https://youtubesummary.com/summary/AX3dEGjBg6w)

### Parker & Stone — "but / therefore" (story causality)
- Beats should connect with "but" or "therefore", never "and then". From their 2014 NYU talk. **[search]** — [Perell](https://perell.com/note/but-therefore-rule/), [No Film School](https://nofilmschool.com/2015/04/tony-zhou-storytelling-video-essay-f-fake-therefore-but-and-then)
- Fits Blackman's "pace of new problems": every "but" is a new problem, every "therefore" a payoff that tees up the next.

---

## 3. Motion design (code-ready)

### Verified from Remotion source (remotion@4.0.290, the version in studio/package.json) **[code]**
- `spring()` defaults: **mass 1, damping 10, stiffness 100**. The code computes the damping ratio as **ζ = damping / (2·√(stiffness·mass))**. So the default is ζ = 0.5 (clearly bouncy). **Critical damping (no overshoot) is damping = 20** at stiffness 100, mass 1. Our studio already uses `damping: 200` (ζ = 10, heavily overdamped: slow, no bounce) for scene entrances and 15–18 (ζ 0.75–0.9, a hint of settle) for list items.
- `@remotion/transitions@4.0.290` exists with presentations **fade, slide, wipe, flip, clock-wipe, none** and timings `springTiming` / `linearTiming` (TransitionSeries). Not installed in studio yet.

### Easing references **[search]**
- Material 3 "emphasized decelerate" = `cubic-bezier(0.05, 0.7, 0.1, 1)`; M3 duration tokens run 50 ms (short1) to 1000 ms (extra-long4); an M3 example uses 650 ms for a long emphasized move. — [token table](https://unpkg.com/@epa-wg/cem-theme@0.0.14/dist/lib/tokens/cem-timing.xhtml), [Material customization](https://material.io/design/motion/customization.html)
- Stagger: common range **0.05–0.15 s** between items (1.5–4.5 frames at 30 fps); "animation plus delay equals waiting", so delays must sequence meaning. — search summary of motion-principles guides
- Overlapping action: offset child layers by a few frames so parts don't stop together. — [Adobe animation principles](https://www.adobe.com/in/creativecloud/roc/blog/video/animation-principles.html)
- From earlier notes: entrances 200–500 ms ease-out, exits faster (100–200 ms) — web.dev, Fluent, SAP.

### Kinetic text **[search]**
- No validated seconds-per-word rule exists; guides say a 2–5 word title needs **~1 s or more plus animation time**, "when in doubt, slow down", per-word reveals only for short phrases, per-line for long ones; high velocities hurt retention. — [cursa](https://cursa.app/en/page/text-animation-for-readability-kinetic-type-without-overcomplication), [advids](https://advids.co/insights/the-cognitive-load-paradox-why-engaging-animation-reduces-comprehension-and-how-to-fix-it)

### Parallax **[INFERENCE from geometry]**
No tutorial gives ratios. Physics does: with a camera translating sideways, on-screen shift is proportional to 1/distance. So layers at relative distances 1 : 2 : 4 : 8 move at 1 : ½ : ¼ : ⅛ of the foreground speed. Use that rather than arbitrary multipliers.

---

## 4. Audio

### Kokoro, verified from kokoro-onnx 0.6.1 source **[code]**
- `SAMPLE_RATE = 24000` (confirmed; earlier notes had it only from memory).
- `MAX_PHONEME_LENGTH = 510` per model pass; longer input is split at sentence marks `.!?…` first, then clause marks `,;:`, then words.
- `speed` must be **0.5–2.0** (raises an error otherwise).
- `create()` now takes **`sentence_pause=0.25`** and **`clause_pause=0.1`** seconds (defaults) and trims silence between batches; `trim=True` default.
- `create_timed()` returns **phoneme timings** (useful for caption sync and putting SFX in gaps), but only if the ONNX model exposes a duration output ("export one with scripts/export.py"). Our `kokoro-v1.0.int8.onnx` may not — check `kokoro.has_timings`.
- `continuous=True` synthesises overlapping windows so **prosody runs across joins** (~1.4× cost), also needs the timings model.
- Pronunciation control via misaki: inline `[word](/IPA/)` with `ˈ` primary and `ˌ` secondary stress. **[GitHub README, fetched]** — [misaki](https://github.com/hexgrad/misaki)
- Still unverified (Hugging Face blocked): af_heart's quality grade, voice list grades.

### Loudness **[search]**
- YouTube turns loud content down toward its reference and **does not turn quiet content up**; Stats-for-nerds "content loudness" negative = no change. — [Production Advice](https://productionadvice.co.uk/stats-for-nerds/)
- AES TD1008 (2021): **speech -18 LUFS**, mixed content -17 LUFS as a compromise — but this is for *audio-only streaming*, not YouTube video. — [Telos](https://docs.telosalliance.com/docs/understanding-loudness-for-streaming-audio), [Production Advice TD1008](https://productionadvice.co.uk/td1008/)
- **Disagreement:** -14 LUFS (YouTube reference, music-mastering convention) vs -16 (podcast/Apple) vs -18 (AES speech). For a voice-led YouTube video watched next to loud videos, -14 avoids being the quietest thing in the session; YouTube won't turn us up. Many YouTube explainers sit -14 to -16. Decision: **-14 LUFS integrated, -1 dBTP**, voice-led. (INFERENCE)

### Ducking with ffmpeg **[search]**
- `sidechaincompress` with music as main input, voice as sidechain; cookbook starting point `threshold=0.02:ratio=4:attack=200:release=1000`; tighter `ratio=8:attack=50:release=500`. Then `amix` voice + ducked music. — [ffmpeg cookbook](https://ffmpeg-cookbook.pages.dev/en/articles/audio-ducking/), [ffmpeg-user list](https://lists.ffmpeg.org/pipermail/ffmpeg-user/2018-August/040933.html)

### Music for explainers **[search, vendor blogs]**
- Instrumental only under narration; steady, simple, no heavy bass/solos; one vendor gives 90–115 BPM and music 20–25 dB under VO (a music seller — treat as a starting point). Use music changes at section starts; tempo/feel changes set pace. — [Soundstripe](https://www.soundstripe.com/blogs/best-music-for-explainer-videos-on-youtube), [Foxi Music](https://www.foximusic.com/blog/?p=849), [TechSmith](https://www.techsmith.com/blog/?p=195899)
- Our `music.py` is 72 BPM Am9–Fmaj7–Cmaj7–G6 lo-fi **[code, ours]**. 72 BPM is below the vendor range; fine for "calm", but one loop for the whole video is exactly the "same music bed every video" pattern we flagged.

### TTS naturalness tips **[search, vendor docs]**
- Punctuation drives pacing; repeating punctuation does not lengthen a pause; split multi-idea sentences; add small leading silence; post-process: normalise, gentle soft-knee compression, optional room tone / very low reverb (5–10% wet). — [Inworld](https://docs.inworld.ai/tts/best-practices/generating-speech), [ElevenLabs blog](https://elevenlabs.io/en/blog/how-to-make-text-to-speech-sound-less-robotic), [dev.to](https://dev.to/ezinne_anne/why-your-ai-voiceovers-sounds-robotic-and-how-to-fix-them-4ga3)

---

## 5. Thumbnails / titles — additions
- No rigorous mascot-vs-face CTR study exists. A vendor "test" (240 thumbnails, 60 faceless channels: AI-made 3.2% vs human-optimised templates 8.7% CTR, "73% of variance from contrast") is unverifiable — [virvid](https://virvid.ai/blog/ai-thumbnails-faceless-channels-ctr-test-2026). Do not rely on it.
- Building-in-public example: a founder's zero-subscriber meditation channel reported CTR going from <1% to >4% after thumbnail updates (single self-report). — [Tiny Empires guest post](https://tinyempires.substack.com/p/starting-a-youtube-channel-for-founders)
- YouTube Test & Compare picks winners by **watch-time share**, not CTR (already in notes).

---

## 6. Policy — what we could confirm this pass

### Inauthentic content (YPP)
- July 2025: "repetitious content" renamed "inauthentic content"; examples given by YouTube: "channels that upload narrated stories with only superficial differences between them and channels that upload slideshows that all have the same narration". **[search, near-verbatim]**
- July 16 2026 clarification, explained by **Matt Halprin (VP Trust & Safety)** on Creator Insider. Three non-monetisable categories: (1) generic, repetitive or template-based content with little variation between videos; (2) emotionally manipulative / distressing / "off-putting" content (e.g. staged animal rescues), whether or not AI is used; (3) **AI personas discussing sensitive topics like health, finance or legal issues**. Quotes reported: YouTube is "agnostic to what any tools that are used to create the content"; "There's no change in our underlying policy at all. I'm not here today to announce any kind of a new policy"; "AI can actually allow people to make a lot of videos". **[search]** — [Engadget](https://www.engadget.com/2226445/youtube-explains-ai-slop-policy-why-some-creators-wont-get-paid/), [Gizmodo](https://gizmodo.com/youtube-cracks-down-on-off-putting-content-and-ai-slop-2000787956), [Social Samosa](https://www.socialsamosa.com/news-2/youtube-rules-inauthentic-content-amid-ai-generated-video-concerns-12183810), [TechCrunch](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)
- Reported advice to stay safe: add a human element — "your own voiceover, personal experience, unique examples, analysis, or a conclusion". **[search, secondary]**
- Exact current Help Center wording of page 1311392 still **not read directly** (blocked).

**Relevance to Hushwork:** category (3) is the one to watch. Our topic touches money (RPM, monetisation). We must never present the narrator as a human financial expert or give financial advice. We report our own numbers and cite sources; we say "this is what happened to us", not "do this to earn".

### Altered or synthetic disclosure (Help 14328491, now titled "Disclosing use of GenAI content")
- Not required: "non-realistic content that's made with AI, or edits to realistic content that are minor"; examples: "someone riding a unicorn through a fantastical world", "green screen used to depict someone floating in space", "color adjustment or lighting filters". YouTube's 2024 launch post lists "Clearly unrealistic content, such as animation". Earlier fetch (previous research pass) also listed "using generative AI tools to create or improve a video outline, script" and "Cloning one's own voice to create voice overs or dubs" as not requiring disclosure. **[search]** — [YouTube Help](https://support.google.com/youtube/answer/14328491), [YouTube Blog](https://blog.youtube/news-and-events/disclosing-ai-generated-content)
- Required: real person appearing to say/do what they didn't; altered footage of real events/places; realistic scene that didn't occur (e.g. "a tornado moving toward a real town"); AI-generated music (as main focus); "AI generated extra footage of a real place".
- **New since last pass (May 2026):** YouTube now **applies "Made with AI" labels automatically** in three cases: content made with YouTube's own GenAI tools, content carrying **C2PA** metadata saying it was AI-made, and content its systems flag as photorealistic AI; labels from its own tools and from C2PA cannot be removed by the creator; a wrong label can be contested in Studio. Long-form shows the label below the player; Shorts as an overlay. **[search]** — [YouTube Blog](https://blog.youtube/news-and-events/improving-ai-labels-viewers-creators/), [Help 15447836](https://support.google.com/youtube/answer/15447836?hl=en), [TNW](https://thenextweb.com/news/youtube-will-now-automatically-label-ai-generated-videos-whether-creators-disclose-them-or-not)
- **Unresolved:** a *third-party* synthetic voice narrating an animated explainer is not addressed in the help text we could see. Only "cloning one's own voice" is named as exempt. Our reading: narration over non-realistic animation does not make a real person appear to say anything, so the label is not triggered (INFERENCE, same as last pass).

---

## 7. Shorts — additions
- YouTube official (Jul 14 2026): attach **Related video** links from Shorts; the long video's **first 5–10 s must deliver the Short's hook**. **[search]** — [YouTube Blog](https://blog.youtube/creator-and-artist-stories/youtube-related-videos-traffic-guide/)
- Shorts can be **up to 3 minutes** (square/vertical); copyrighted music caps at 60 s. **[search]** — [YouTube Help 15424877](https://support.google.com/youtube/answer/15424877)
- Metricool (2026): channels posting ~5 Shorts/month averaged 8,789 views per long-form video (~46% above typical); the lift disappeared above ~35 Shorts/month. Correlational, vendor. **[search]** — [Metricool](https://metricool.com/how-to-grow-on-youtube/)
- AIR (18,000 channels): in business/education niches, Shorts at **25–40% of uploads** didn't hurt; claims target Shorts→long-form conversion 0.5–1% vs typical 0.04% (vendor selling the fix). **[search]** — [AIR](https://air.io/en/audience-growth/do-youtube-shorts-help-your-long-form-videos-grow-data-from-18000-channels)
- vidIQ (video, via Rosetta): mostly-long-form channels reached 1K subs at a **median 46 uploads vs 90 for mostly-Shorts** (200K channels created 2025); methodology not visible. **[search]** — [Rosetta/vidIQ](https://rosetta.to/u/vidiq/the-fastest-way-to-1k-subs-in-2026)
- **Disagreement:** content-plan.md says "1 Short/day" (~30/month). Metricool's data says the long-form lift plateaus/vanishes above ~35/month and AIR says 25–40% of uploads; vidIQ says Shorts-heavy channels take ~2x the uploads to 1K. Our new default: **3 Shorts per long-form (~6/week max, ~25/month)**, each tied to a long video by Related-video link. Revisit with our own data at 60 days.

---

## 8. Subscriber-count verification (algorithm_and_channels.md)
Social Blade and YouTube channel pages are blocked for this session; counts below come from tracker snapshots found by search. **[search]**

| Channel | Previous note | This pass | Source/date |
|---|---|---|---|
| Fireship | ~4.1–4.34M | **~4.33M**, +20K/28 days, 864 videos | vidIQ, 2026-11-13 |
| Two Minute Papers | 1.5–1.84M (conflict) | **~1.84M**, 1,108 videos (resolves conflict: 1.5M was stale) | vidIQ, 2026-11-08 |
| AI Explained | 222K–460K (conflict) | **~436K**, 154 videos | SpeakRJ, 2026-07-18 (416K undated on youtubers.me) |
| Sunny V2 | not found | **~4.4M**, 267 videos (our frame study said 4.4M — confirmed) | Vidanalyze 2026-10-03; Social Blade 4.42M undated |
| Make Money Matt | ~946K undated | **~959K**, 24.2M views (video count inconsistent between sources: 170 vs 261) | developereducators.com, Aug 2026 |
| E'Calm (@emmiescalm) | 91K (frame study, read from channel page) | **not found** in any tracker; keep the first-hand 91K | — |

Links: [vidIQ Fireship](https://vidiq.com/youtube-stats/channel/@fireship/), [vidIQ Two Minute Papers](https://vidiq.com/youtube-stats/channel/@twominutepapers/), [SpeakRJ AI Explained](https://www.speakrj.com/audit/report/UCNJ1Ymd5yFuUPtn21xtRbbw/youtube), [Vidanalyze SunnyV2](https://vidanalyze.com/channel/sunnyv2), [developereducators Make Money Matt](https://developereducators.com/channel/makemoneymatt/)

---

## 9. Audit of our own pipeline against the findings **[ours, code]**
| Area | Now (studio/ + tools/) | Gap |
|---|---|---|
| Visual beats | 1 scene = 1 narration block; ep01 has 28 scenes for 431 words; longest block 32 words ≈ 13 s on one layout | Beats > 5.5 s with only a slow push. Need sub-beats inside long scenes |
| Constant motion | scene push 1.0→1.06 + drift 18 px; particles | OK; keep |
| Music | one 72 BPM loop, static `volume={0.12}` (≈ -18 dB) in Remotion, no ducking | No ducking, no section changes, same bed every episode |
| Loudness | make_episode.py has **no loudnorm**; old build_video.py used I=-16 TP=-1.5 | Final mix loudness unknown; add 2-pass loudnorm to -14 / -1 dBTP |
| Sample rates | Kokoro 24 kHz, music/SFX 44.1 kHz, YouTube wants 48 kHz | Resample all stems to 48 kHz |
| TTS | whole scene text in one `create()` call, speed 0.92, fixed 0.25 s + 0.55 s pause | Sentence-level control + varied pauses |
| SFX | whoosh at 0.2 on section starts only | Fine; add soft accents at reveals, sparingly |
| Captions | burned in from scene narration text | Check line length ≤ 42 chars, phrase chunks |
