# Hushwork Production Playbook

Version 1, 2026-12-12. This is the rulebook every automated episode follows. **Part 2, `PLAYBOOK-pipeline.md`, covers idea selection, packaging-first, research/fact-checking, publishing, analytics, penalties and monetisation (including the YPP thresholds that rise on 1 Feb 2027).** Source notes are in this folder: `hooks_scripts_pacing.md`, `visual_style_and_policy.md`, `audio_and_captions.md`, `thumbnails_titles_identity.md`, `algorithm_and_channels.md`, `frame_study_observations.md`, `pacing_measurements.md` and `gap_closure_2026-12.md`.

**Owner's goal:** "Visuals, audio, content — a major priority in every video build. Videos should seem as though a real person has made them."

That goal is reached by **being** made by someone with a point of view, not by pretending. Hushwork has a real owner, real numbers and real decisions. The playbook's job is to put those on screen and in the script.

### Label key (every rule carries one)
- **[DATA]**: measured on a stated sample. It may be correlational or come from a vendor; caveats are given inline.
- **[EXPERT]**: a named practitioner's opinion. Most sell courses, tools or services, which is noted where relevant.
- **[POLICY]**: YouTube's own rule or official guidance.
- **[INFERENCE]**: our reasoning from the above. Treat it as a hypothesis to test against our own analytics.

### Evidence warning
Very little here is causal. YouTube publishes no retention or pacing benchmarks, so almost every number in this space is a creator or vendor rule of thumb (`hooks_scripts_pacing.md`). Our own pacing data covers 5 videos and only their first 60 s, and intros are denser than bodies. Use these rules as defaults. **After 10 episodes, our own retention graphs overrule anything here.**

---

## 1. Content and script rules

### 1.1 What every episode must contain
| # | Rule | Label / why |
|---|---|---|
| C1 | **One real artefact per minute.** Examples: a real screenshot of our Studio, a real API number, a real source document with the sentence highlighted, a real error or failed render. | [INFERENCE] from the frame study (proof on screen in every top channel sampled) plus the policy's "minimal narrative / generic template" examples. Real artefacts are the strongest "a person made this" signal we have. |
| C2 | **At least 3 first-person decisions with a reason**, e.g. "I chose to post on Fridays because…, and I might be wrong." | [EXPERT] Blackman: viewers must "know what they're waiting for", which needs a point of view. [POLICY] The 2026 reporting says safe content adds "personal experience, unique examples, analysis, or a conclusion" (gap_closure §6). |
| C3 | **At least 1 honest imperfection**: a mistake, an unknown, a number that went down, a test that failed. Never staged. | [DATA, survey] Animoto 2026: "lack of emotional tone" (51%) is a top AI giveaway. [EXPERT/trade] Digiday 2026: "messiness" is in demand. |
| C4 | **At least 1 opinion the viewer could disagree with**, stated calmly and with a reason. | [INFERENCE] Generic, hedge-everything scripts are the template feel the policy describes. Galloway: "tension from expertise claims". |
| C5 | **Specifics over generalities.** Exact numbers, dates, tool names and versions, file names. Ban "many", "a lot", "some experts say" unless a citation follows. | [INFERENCE] Specificity is what a template can't fake. |
| C6 | **Sources on screen.** Show the source when quoting a study or number: page title, outlet, date, with the sentence highlighted (Sunny V2 pattern). List all sources in the description. | [ours, frame study] Sunny V2 and ColdFusion do this; it reads as visible research. |
| C7 | **No financial advice and no expert persona.** The narrator never claims credentials and never tells viewers what to do with money. It reports what happened to us and what sources say. | [POLICY] The July 2026 category "AI personas on sensitive topics (health, finance, legal)" makes money videos non-monetisable when an AI persona advises. |
| C8 | **Never invent.** No fake numbers, screenshots, quotes, results or "a viewer told me". Estimates are said out loud as estimates. | [Owner rule] Honesty is the brand. |
| C9 | **Vary across episodes.** Use a different opening type, different scene-type mix, a new metaphor set and a new music seed or key each time. No two consecutive episodes share the same hook type. | [POLICY] "minimal variation across videos" and "template" are named non-monetisable patterns. |

### 1.2 Voice of the script (written for Kokoro)
- **Length:** 1,300–1,800 words for 8–12 min. [EXPERT/vendor] 8–15 min is the common explainer range. [EXPERT] Blackman: the core idea must justify the length, or retention sags. If the idea is thin, make it 6 min.
- **Rate:** measured final narration of **150–165 wpm** including pauses. Check it as total words ÷ VO minutes. [DATA] Rodero 2015 (n=200, radio news): recall was best at 170–190 wpm, and 150 wpm felt slow. [DATA] Audiobook norm is 150–160 wpm, with ~165 wpm self-selected. Our calm brand sits at the low end, but **don't go below 145**: slow plus flat is the TTS failure mode.
- **Sentences:** average 10–16 words, maximum 25. **Vary length on purpose.** In every paragraph, put at least one sentence of ≤ 6 words next to one of ≥ 18 words. [DATA] Interspeech 2025: reduced pitch variation lowered naturalness. For Kokoro, sentence-length and punctuation variety is our only pitch-variety lever (it ignores SSML). [INFERENCE]
- **Allowed:** contractions, "you" addressed to one viewer, "I" for the channel owner's decisions, and short honest reactions ("That surprised me.", "I didn't expect that.").
- **Banned:** "Hey guys", "welcome back", "in this video", "without further ado", "let's dive in", "game-changer", "unlock", "skyrocket", "secret", ALL CAPS, emoji, parentheses, and dashes used as brackets. Fake disfluencies ("um") are also banned, because they pretend a human performance that didn't happen.
- **Spell numbers as spoken**: "three point five percent", "twelve hundred". Expand abbreviations ("Mr." → "Mister") so Kokoro doesn't pause after the period. [search, TTS docs]
- **Causality test (but / therefore):** read the beat list. Every joint must be "but" or "therefore", never "and then". [EXPERT] Parker & Stone (NYU 2014).

### 1.3 Structure: segments of setup → tension → payoff
[EXPERT] Blackman's loop: every segment gets a **setup** (a question or problem), **tension** (new information that builds understanding without giving the answer away) and a **payoff**. Close one loop and open the next immediately, with no limbo between them.

Write in this order: **payoffs first** (what do we actually know or have?), then setups, then the hook, then tension. [EXPERT, secondary source]

| Part | Time (10-min video) | Words | Rule |
|---|---|---|---|
| Hook | 0:00–0:30 | 70–80 | See §2. |
| Segment 1 | 0:30–2:00 | ~220 | The **strongest** segment goes 1st or 2nd, not last. [EXPERT] MrBeast guide: minutes 1–3 decide who stays. |
| Re-hook A | ~2:30–3:00 | 1–3 lines | Reveal a real number, pay off a mini-loop, or open the bigger question. [EXPERT] MrBeast doc: re-engagement at ~3 and ~6 min. |
| Segments 2–4 | 3:00–8:00 | ~220 each | Each is a chapter of 60–120 s. Each payoff tees up the next setup ("…therefore the obvious fix is X. But X broke something else."). |
| Re-hook B | ~6:00 | 1–3 lines | Same as Re-hook A. |
| Final payoff | last ~60 s | — | Closes the hook's open loop **for real**. |
| Exit | ≤ 15 s after the payoff | ≤ 35 | One specific **live** video (never a draft, private, scheduled or planned one; owner rule, Dec 2026) plus the reason to watch it; if none is live, end on the payoff. No recap, no "that's it for today", no sign-off. [EXPERT] Blackman: outros cause end drops. MrBeast: "don't signal the end". |

- **4–6 chapters.** The first starts at 0:00, there are at least 3, and each is at least 10 s. [POLICY] Name each chapter after the question it answers. [INFERENCE: no data on chapter titles]
- **Mini-payoffs every 60–90 s** so a viewer always has something just closed and something just opened. [EXPERT]
- **Open loops must close.** An unclosed loop is clickbait and breaks the honesty rule.
- **Don't over-explain.** Once a point is clear, move on. Blackman's "too much too soon" case showed padding lost viewers.

---

## 2. Hook template, second by second

Packaging promise, title, thumbnail and first 30 s are **one unit**. [POLICY, YouTube product team via SEJ] YouTube's "Intro" key moment is the share of viewers still watching at 0:30. A high number "suggests the opening matched the title and thumbnail". [POLICY]

| Seconds | Job | Words | Visual | Audio | Source |
|---|---|---|---|---|---|
| **0.0–0.5** | No logo, no black frame. The first frame is already the most polished image in the video. | 0 | A real artefact, mid-motion (dashboard number, graph, document) | Music already playing at bed level, or a soft hit on frame 0 | [EXPERT] MrBeast doc: "good lighting at the start". [DATA] vidIQ: skip logos/greetings |
| **0.5–7** | **Confirm the click.** Restate the title/thumbnail promise in concrete terms, with a real number where possible. This is Kallaway step 1, the context lean. | 15–18 | Zoom to the exact thing the thumbnail promised | Voice starts by 0.5 s | [EXPERT] DiGiovanni: "first seven seconds… confirming the click". Galloway: context in ~7 s |
| **7–12** | **Interjection.** "But…", "Here's the thing.", "Except…". This is Kallaway step 2. | 2–6 | Visual change (beat 2), held on one word | Brief music dip or a 300–500 ms silence before the line | [EXPERT] Kallaway |
| **12–20** | **Snapback.** The on-topic, unexpected angle: what the video will actually reveal. Kallaway step 3. | 20–25 | Beat 3: a contrasting visual (before/after, a number that contradicts) | — | [EXPERT] Kallaway |
| **20–30** | **Stakes + end condition.** Why it matters to *you*, and what "done" looks like by the end ("By the end you'll see the exact settings, and whether they worked."). | 20–25 | Beat 4–5: a preview of the payoff, blurred or partial (an honest tease) | Music settles to the body bed | [EXPERT] DiGiovanni: tell viewers the end condition. Galloway: new hook by ~30 s |
| **≤ 0:30** | The first segment starts. No "before we start". | — | — | — | [DATA, vendor] 1of10/vidIQ |

**Alignment rule:** at every moment of the hook, the **visual, the on-screen text (3–5 words) and the spoken line point at the same single idea**. [EXPERT] Kallaway.

**Short test:** if the first 30 s couldn't stand alone as a Short, rewrite it. [EXPERT] Galloway, secondary source.

**Targets:** ≥ 60% still watching at 0:30 is acceptable, ≥ 70% is good, < 50% means rewrite the hook type. [DATA, vendor heuristics, no published dataset] Compare against our own trailing 10 videos once they exist. [POLICY: YouTube's recommended baseline]

### Example hooks adapted honestly to our niche
These are written for Hushwork and use only claims we could make truthfully. Replace the bracketed numbers with real API figures.

**Building in public (result-first):**
> "This channel is [N] days old and has [X] subscribers. Every one of its videos was made by a script on a schedule. *(context)* But the number I keep staring at isn't subscribers. *(interjection)* It's this one: [Y] percent of people leave in the first thirty seconds, and I think I know why. *(snapback)* By the end, you'll see the exact change I made, and the graph from the week after. *(end condition)*"

**Algorithm, Plainly (problem-first):**
> "YouTube showed my last video to [N] people, then stopped. Most advice says that means the video was bad. But YouTube's own growth team says something different, and it changes what a new channel should do next. I'll show you their words, on screen, and what I'm changing because of them."

**Autopsy (cold open on a real source):**
> "In July, YouTube put three kinds of videos on a list that can't earn money. One of them describes a lot of faceless channels. Here's the thing: it isn't the AI part. It's something you can check on your own channel in about a minute."

**Calm tutorial (time promise):**
> "This is the whole thumbnail I use, built from code, in about ninety seconds. But the part that took me three weeks to get right is one setting most people never touch."

**Banned hook moves:** restating the title with nothing new (Blackman's "false start"), fake stakes, "you won't believe", any number we can't show.

---

## 3. Pacing rules (from our measurements)

**Our data** (`pacing_measurements.md`, first 60 s of 5 videos): the time between new visual looks is **4.6 s** for Magnates, **4.0 s** for E'Calm, **5.5 s** for Kurzgesagt, **~3.5–4 s** for ColdFusion, and **~1.7 s** for Sunny V2. Sunny V2 is footage-heavy and its beat metric counts fast camera moves. Still share runs 3–24% in the animated channels and 64% in screen-recording channels. Rhythm varies: holds of up to 22 s alternate with bursts of 1-second cuts. [DATA, n=5, intro only]

| ID | Rule | Label |
|---|---|---|
| P1 | **New visual beat every 3.5–5.5 s on average.** A beat is any strong change of look: new scene, new element entering, zoom to a new region, chart state change, a highlighted line. Hard cap: **no single look held > 8 s** unless it is a deliberate "hold" (P4). | [DATA] |
| P2 | **Tighter in the first 60 s:** 2.5–4 s per beat. Loosen to 4–6 s after 2:00. | [DATA] intro measurements; [EXPERT] MrBeast doc (longer explanations OK after minute 6) |
| P3 | **Constant motion within a beat.** Something always moves: camera push 2–6% per beat, drift 10–30 px, particles, a cursor, a counter. Target still share **< 15%** for animated scenes. Exception: real screenshots may hold still for up to 3 s while being read, then zoom. | [DATA] Magnates 3%, Kurzgesagt 24%, ColdFusion 21% |
| P4 | **Vary the rhythm.** At least once per chapter, use a **hold** of 8–20 s: one continuous slow camera move during a reflective passage, with no cuts. At least **2 bursts per video**: 4–6 beats in 4–6 s at a key reveal or a list. Never a metronome. | [DATA] Kurzgesagt: a 22 s move, then 6 cuts in 5 s |
| P5 | **Beats follow the script, not a timer.** Every beat starts on a word or phrase onset (from TTS timings). One visual idea per sentence or clause. | [EXPERT] Kurzgesagt: "VO sets the timing for the animation". Blackman: "pace of new problems", not pace of editing |
| P6 | **Scene types:** never more than 2 consecutive scenes of the same type; at least 6 different types per video; ≥ 25% of runtime on real screens or real data. | [Owner rule] + [INFERENCE] |
| P7 | **Long narration blocks are split.** Any scene with > 20 narration words (≈ 8 s) must contain ≥ 2 internal sub-beats, such as an element reveal, a zoom target change or a highlight. | [ours] audit: ep01 has 32-word scenes ≈ 13 s on one layout |
| P8 | Transitions: hard cuts with motion for most beats; a **dissolve or wipe of 10–15 frames** at chapter changes only. | [DATA] frame study (ColdFusion dissolves, animated channels cut) |

**Question raised:** is 3.5–5.5 s right for a *calm* channel? Kurzgesagt (calm, 5.5 s) and ColdFusion (calm narrator, ~4 s) say yes: calm is a property of the **audio and motion easing**, not of slow cutting. [INFERENCE]

---

## 4. Visual style spec (Remotion, 1920×1080, 30 fps)

### 4.1 Identity
- **Palette** (from README, unchanged): slate `#1E2430`, deep `#141922`, card `#262E3D`, sage `#A8C3A0`, cream `#F4F1EA`, amber `#E8A33D`, muted `#8A93A6`. One accent per frame: amber for "the number that matters", sage for "good/true". Red only for real declines. [INFERENCE] Bold, consistent colour fields are what commentators credit Kurzgesagt with; no numeric colour rule exists.
- **Type:** Fraunces 800 for titles and punch words; Inter 600/800 for UI and labels; Inter 400 for body. Two families maximum.
- **Mascot ("Hush")** as the recurring cast. [EXPERT/obs] CGP Grey and Kurzgesagt use a recurring character as the "face". Spec: a single rounded body with 1 accent shape, 2 colours + amber, big eyes, closed-mouth default, 6 poses (point, shrug, think, celebrate, look-at-screen, facepalm), and a line weight ≥ 8 px at 1280 wide. Use it in ≤ 20% of beats. It reacts; it doesn't lecture (C7).

### 4.2 Layout
- **Safe area:** keep text ≥ 96 px from the edges and out of the bottom 150 px (player bar). Leave the bottom-right **last 20 s** free for end-screen elements. [INFERENCE from broadcast 90% title-safe + YouTube overlays]
- **Max on-screen words per beat:** 12 (punch: 2–4). Text that must be read needs **≥ 1 s + 0.3 s per word** on screen after it finishes animating. [search] Guides say a 2–5 word title needs ~1 s+ plus animation time; "when in doubt, slow down". Exact per-word figure is [INFERENCE].
- **Depth:** 3–5 layers per scene (background gradient, far particles, midground shapes, subject, foreground glints). Parallax speeds proportional to 1/distance: for layer distances 1 : 2 : 4 : 8, use speeds 1 : 0.5 : 0.25 : 0.125. [INFERENCE from geometry; no tutorial gives ratios] Add a soft radial glow (opacity 0.15–0.3) behind the focal element and a vignette of 10–20%.

### 4.3 Motion tokens (copy into `theme.ts`)
| Token | Frames @30 fps | Easing | Use | Source |
|---|---|---|---|---|
| `enterSmall` | 6–9 | `Easing.bezier(0, 0, 0.35, 1)` | labels, icons | [EXPERT/standard] SAP Fiori ease-out; web.dev 200–500 ms |
| `enterLarge` | 12–18 | `Easing.bezier(0.05, 0.7, 0.1, 1)` | panels, screenshots | [standard] Material 3 emphasized decelerate |
| `exit` | 4–6 | `Easing.bezier(0.3, 0, 1, 1)` (ease-in) | anything leaving | [standard] exits faster than entrances (Fluent, GitLab UX) |
| `move` | 15–30 | `Easing.inOut(Easing.cubic)` | repositioning, zoom target change | [INFERENCE] |
| `camera` | whole beat | linear or very gentle in-out | push/drift | [INFERENCE] only linear allowed |
| `stagger` | 2–4 per item | — | list items, icons | [search] 0.05–0.15 s common |
| `overlap` | child +2–3 | — | sub-parts settle after the parent | [EXPERT] overlapping action |
| `springUI` | `{damping: 20}` → 90% at 12 f, 99% at 20 f, **0% overshoot** | — | premium UI pieces | **[code]** measured on remotion 4.0.290 |
| `springSoft` | `{damping: 15}` → 90% at 9 f, **2.8% overshoot** | — | cards, numbers landing | **[code]** |
| `springPop` | `{damping: 10}` (default) → **16% overshoot** | — | mascot only | **[code]** |

Notes: `damping: 200` (used in Episode.tsx) behaves the same as 20 in Remotion 4.0.290 (measured: identical curves), so it's fine. Never use linear easing on elements entering or leaving. [standard] Avoid bounce on text. [INFERENCE: calm brand]

### 4.4 Real screens (our strongest human signal)
- Capture real Studio/channel pages at 2× (3840 px wide). Never fabricate UI. Never edit numbers in a screenshot.
- Sequence: show the full screen for **≥ 1.5 s**, then a 20–30 frame ease-in-out zoom to the focus box, then a highlight box drawn around the exact number, then optionally the cursor moving to it (it should move in an arc, not a straight line, and click with a 14-frame ripple).
- Blur everything not discussed if it contains personal data (emails, other channels' private info).
- **Source documents:** show the page with the quoted sentence highlighted in amber, the rest at 40% opacity or blurred, plus the URL/outlet/date in small text. [ours] Sunny V2 pattern.

### 4.5 What to avoid (looks templated or cheap)
Ken Burns over stills; keyword-matched stock; the same scene sequence every episode; captions as the main visual; text-only slides back to back; uniform scene durations; photoreal AI imagery (also triggers YouTube's automatic AI label, §10). [POLICY] examples + [INFERENCE]

---

## 5. Audio spec

### 5.1 Voice generation (Kokoro, `af_heart`)
Facts verified in kokoro-onnx 0.6.1 source: output is **24 kHz**; ≤ 510 phonemes per pass; `speed` 0.5–2.0; `create(..., sentence_pause=0.25, clause_pause=0.1, trim=True)`; `create_timed()` gives phoneme timings if the model exports durations; `continuous=True` keeps prosody across joins. **[code]**

| ID | Rule | Label |
|---|---|---|
| V1 | Generate **per sentence**, joining sentences within a paragraph with our own pauses. Use `continuous=True` instead if `kokoro.has_timings` is true, because it keeps prosody running across joins. | [code] + [search: TTS docs, "split multi-idea sentences"] |
| V2 | **Pauses** (inserted silence, after trimming each clip): sentence 280–380 ms; paragraph/beat change 550–800 ms; before a reveal or key number 800–1200 ms; after a question 450–600 ms. Add **±15% random jitter** to every pause. | [INFERENCE] Natural timing variety; perception research names timing/rhythm as naturalness cues [search, arXiv 2512.09221] |
| V3 | **Speed** 0.92–1.0 base; vary per paragraph within ±0.04, e.g. slightly slower for the payoff line. Never outside 0.88–1.05. | [INFERENCE] Stay near the trained rate. [code] range 0.5–2.0 |
| V4 | **Emphasis** comes from writing, not tags: put the key word last in a short sentence ("The number was twelve."), or give it its own sentence. Use misaki `[word](/IPA/)` only to fix mispronunciations (brand names, "Kokoro", "Remotion"). | [code/README] Kokoro ignores SSML |
| V5 | Keep a `pronunciations.json` of fixes; listen to every new proper noun once. | [INFERENCE] |
| V6 | QA: re-generate any sentence with a clipped ending, a run-on into the next word, or rising intonation on a statement. | [INFERENCE] known TTS artefacts |

### 5.2 Voice processing (ffmpeg)
Resample to 48 kHz first. [POLICY] YouTube recommends 48 kHz. Then apply:
```
aresample=48000:resampler=soxr,
highpass=f=80,
equalizer=f=300:t=q:w=1.0:g=-2.5,
equalizer=f=4000:t=q:w=1.2:g=2,
acompressor=threshold=-20dB:ratio=2.5:attack=10:release=120:knee=6,
deesser=i=0.3
```
- High-pass at 80 Hz; −2.5 dB at 300 Hz; +2 dB presence at 3–5 kHz; 2.5:1 compression for 3–4 dB of gain reduction; light de-ess. [EXPERT] Rode, zZounds, Envato voice-EQ guides, in `audio_and_captions.md`.
- Optional **room tone** under the voice at −60 to −55 dBFS (pink noise, low-passed at 6 kHz). Generated audio is "generated in silence", and a hint of room keeps pauses from feeling like digital black. [search: TTS post-processing guides] Make this an A/B test; don't add reverb above 5% wet.
- Normalise the voice stem to **−16 LUFS** before mixing.

### 5.3 Music
| ID | Rule | Label |
|---|---|---|
| M1 | Instrumental only; pads, soft keys or slow arps; little energy in 1–4 kHz (the speech band). | [EXPERT/vendor] Soundstripe; [INFERENCE] masking |
| M2 | **Structure follows chapters:** generate per chapter, with a change of chord set, instrumentation or density at each chapter start (that is the "chapter card" in audio). Drop out entirely for 1–2 s before the biggest reveal, then return. | [EXPERT] TechSmith: intro/outro and tempo changes set pace; [INFERENCE] |
| M3 | Tempo 70–95 BPM. Our generator is at 72; vary 68–90 per episode via seed. | [vendor] 90–115 BPM (a music seller) vs our calm brand; disagreement recorded |
| M4 | Never the same seed, key and progression in two consecutive episodes. | [POLICY] variation |
| M5 | The hook has music at full bed level from frame 0; no silent cold open. | [INFERENCE] |
| M6 | Music is never the main focus, so the AI-music disclosure trigger doesn't apply (§10). | [POLICY] |

### 5.4 SFX
- Whoosh (0.3–0.6 s) only on **chapter changes and big scene changes**. Soft click on cursor clicks. Soft hit on reveals of key numbers.
- Budget: **≤ 1 accent per 10–20 s** of narration, **≤ 2 SFX within any 1 s**, and risers ≤ 2 per video. [EXPERT] Krotos and Overseer: overuse is the main failure; "SFX carry events".
- Place transients in **narration gaps ≥ 150 ms**, using TTS timings. Never on a stressed word. [INFERENCE]
- Low-pass generated SFX at ~8 kHz for the calm brand. [INFERENCE]

### 5.5 Mix levels and master
| Stem | Level | Label |
|---|---|---|
| Voice | −16 LUFS stem; voice peaks reference = 0 dB relative | [INFERENCE] |
| Music under voice | **−20 dB relative to voice** (≈ −36 LUFS short-term while speaking) | [EXPERT] Storyblocks 18–22 dB; vendor 20–25 dB |
| Music with no voice (intro, chapter gaps, outro) | rise to −24 to −20 LUFS, 300–500 ms ramps | [INFERENCE] |
| Ducking | sidechain, voice keys music: ratio 4, attack 20–50 ms, release 600–1000 ms; **do not swell in gaps < 700 ms** | [EXPERT] Sound On Sound: attack 15–20 ms, release 600–700 ms. [search] ffmpeg cookbook |
| Whoosh/hit | −18 to −12 dB relative to voice peak | [EXPERT/low authority] |
| Clicks/pops | −24 to −20 dB relative to voice | [INFERENCE] |
| Room tone | −60 to −55 dBFS | [INFERENCE] |
| **Master** | **−14 LUFS integrated (accept −15 to −13.5), true peak ≤ −1.0 dBTP**, 48 kHz stereo, AAC 384 kbps | [EXPERT] Ian Shepherd; [search] YouTube turns loud down, never quiet up; [POLICY] 48 kHz / 384 kbps |

Ducking + master in ffmpeg (a starting point; tune by ear once):
```
[music][voice]sidechaincompress=threshold=0.03:ratio=4:attack=30:release=800:makeup=1[ducked];
[voice][ducked][sfx]amix=inputs=3:normalize=0[mix];
[mix]loudnorm=I=-14:TP=-1.0:LRA=9:print_format=json   # pass 1: measure; pass 2: apply measured values
```
**Disagreement recorded:** AES TD1008 says speech at −18 LUFS for audio-only streaming; podcasts use −16; YouTube's reference is ~−14. We choose −14 because YouTube won't raise us and we sit beside loud videos. Revisit if viewers comment "too loud".

---

## 6. Caption spec (burned in, 1920×1080)
| Item | Value | Label |
|---|---|---|
| Font | Inter 600, 56–62 px; line box ≈ 8% of height (86 px) | [EXPERT] BBC 8% guideline |
| Lines | **1 preferred, max 2; ≤ 42 characters per line**; bottom-heavy | [EXPERT/standard] Netflix TTSG |
| Chunk | phrase of 3–8 words broken at natural phrase boundaries; never split article+noun, adjective+noun, a name, or verb+auxiliary | [standard] Netflix |
| Timing | from TTS timings; ≥ 0.8 s and ≤ 6 s each; ≤ 20 characters/s; 2-frame gap | [standard] Netflix 20 cps; min/max are convention |
| Position | baseline 90–110 px above the bottom, centred, inside the 90% safe area; move up when lower-thirds are on screen | [EXPERT] |
| Look | white `#F4F1EA` on a 65% black box, 14 px padding, 10 px radius; or a 3 px dark stroke + soft shadow | [INFERENCE] ≥ 4.5:1 contrast |
| Highlight | optional active-word colour change to amber; **no bounce, no scale** | [DATA] arXiv 2307.05870: highlighted captions "too distracting" for everyday viewing; ACM 2021: single-word display fragments attention |
| Also | upload an SRT/VTT track with exact narration text | [INFERENCE] |

---

## 7. Thumbnail rules (1280×720)
| ID | Rule | Label |
|---|---|---|
| T1 | **0–3 words**, ≤ 10 characters if possible; Fraunces/Inter 800; main word cap height **150–200 px** | [DATA] 1of10 (300K videos, no per-finding n); vidIQ 500 breakouts: 52% use 0–3 words |
| T2 | **One subject at ~⅓ of the frame** (the mascot, or one real number, or one real screenshot detail); text on the opposite third | [DATA] vidIQ thumbnail study; [POLICY] YouTube: rule of thirds, "as large as possible" |
| T3 | Dark slate field with **one** saturated accent (amber) + cream text; overall image brightness mid-high (a bright subject, not a dim image); avoid YouTube red/white/black as the dominant colours | [DATA] 1of10: dark thumbnails underperform; vidIQ: 56% high contrast. Reconciliation is [INFERENCE] |
| T4 | **Mascot** with a readable closed-mouth expression, same corner position each time; a small sage "hush" mark top-left | [EXPERT/vendor] mascot = face substitute (no CTR data exists); [DATA anecdote] MrBeast closed-mouth test |
| T5 | **Real proof object** for Building-in-Public: a cropped, real Studio number (honest even if small: "0", "41", "Day 12") | [ours] E'Calm/Jack Craig show real analytics; [Owner rule] honesty |
| T6 | Thumbnail and title **complement, never repeat** (thumbnail = emotion/object, title = context/promise) | [EXPERT, secondary] |
| T7 | Pass the **shrink test**: render 168×94 and 120 px previews plus a grayscale version; every word must be readable | [EXPERT] mobile legibility guides |
| T8 | Run **Test & Compare** (up to 3 variants, judged by watch-time share). Variants must differ boldly, e.g. mascot+number vs screenshot+word. Expect "inconclusive" at low impressions | [POLICY] YouTube Help 16391400 |

**Questioned:** faces "win" (vidIQ: 69% of breakouts) vs "no overall face effect" (1of10 2025). Both are correlational and skewed to big channels. We can't use a real face honestly, so the mascot is our bet. Test it against a no-mascot version on 3 videos.

---

## 8. Title rules
| ID | Rule | Label |
|---|---|---|
| N1 | **30–55 characters**, key words first; series tags last ("… | Day 12") | [DATA, conflicting] 1of10: ≤ 30 chars best; AIR/Overseer: breakout median 55–58 and no effect. Choose the overlap. [POLICY] key words first |
| N2 | **Curiosity + specificity** frame: about 60% of top titles in Jake Thomas's catalogue use curiosity; time frame ("30 days") ~1.5x, "Inside X" ~2.5x, "Do not / stop" ~2x | [DATA, survivorship] Creator Hooks catalogue; [DATA, observational] vidIQ 4M titles |
| N3 | Avoid ending on a question (0.82x) and "I was wrong" framing (< 0.5x) | [DATA, observational] vidIQ |
| N4 | Every number in a title is real and visible in the first 30 s | [Owner rule] + [POLICY] "accurately represents the video" |
| N5 | Write 10 candidates (one per frame: curiosity, time, inside, warning, specific number, contrarian, transformation-only-if-true…), pick by "would our viewer click, and does the video pay it off in 30 s?" | [EXPERT] Jake Thomas process |

Honest examples: "I Let a Script Run My YouTube Channel for 30 Days" · "Inside a YouTube Channel With No Human Editor" · "Don't Automate YouTube Before Reading This Policy" · "YouTube Showed My Video to 40 People. Then Stopped." (use only with real numbers).

---

## 9. Shorts (brand-new channel)
| ID | Rule | Label |
|---|---|---|
| S1 | **3 Shorts per long-form** (≈ 6/week, ≈ 25/month), not 1/day | [DATA, vendor] Metricool: long-form lift at ~5/month, gone above ~35; AIR: 25–40% of uploads safe in education. Changes content-plan.md's "1/day" |
| S2 | Each Short is a **standalone** 25–50 s idea from one long video, with a **Related video** link to it | [POLICY] YouTube Jul 2026 related-video guide |
| S3 | Short structure: payoff-led text hook in 1 s (3–5 words) → 1 reason → 1 real artefact → verbal pointer in the **last 5 s** ("the full test is linked above") | [POLICY] last-5-s CTA guidance; [EXPERT] Kallaway ~4 s value window |
| S4 | The linked long video's **first 5–10 s deliver what the Short promised** | [POLICY] |
| S5 | Vertical 1080×1920 re-layout, not a crop: captions in the middle third, text ≥ 64 px, keep clear of the right-side buttons and bottom 20% | [INFERENCE] platform UI |
| S6 | Judge Shorts by **related-video clicks and long-form views**, not subscribers | [DATA] vidIQ: mostly-long-form channels hit 1K subs at a median 46 uploads vs 90 for mostly-Shorts (methodology unseen) |
| S7 | Never delete-and-repost a Short | [POLICY, 2023] may be treated as spam |
| S8 | Shorts use the same human-feel and honesty rules; no AI persona advice | [POLICY] |

---

## 10. Policy compliance checklist (every episode)
**[POLICY]** sources: YPP inauthentic content (Jul 2025 rename; Jul 16 2026 clarification by Matt Halprin), Help 14328491 (GenAI disclosure), the May 2026 automatic-label update. Details and quotes are in `gap_closure_2026-12.md` §6.

- [ ] **Distinct thesis**: this episode's core question is not a re-skin of a previous one (compare with `published.json` titles).
- [ ] **Not template-made**: hook type, scene mix, metaphors and music differ from the last 2 episodes.
- [ ] **Human element present**: C1–C4 satisfied (real artefacts, decisions, imperfection, opinion).
- [ ] **No AI persona on money/health/legal**: no credentials claimed, no "you should invest/spend/charge", only "here's what happened to us / what the source says".
- [ ] **Not distressing or manipulative**: no fake drama or invented crisis.
- [ ] **No reused content**: third-party material only as short excerpts or screenshots with our commentary on top; permission doesn't cure reuse.
- [ ] **No photoreal AI imagery** (YouTube now auto-labels it and the label can't be removed); no C2PA "AI-generated" manifests from tools.
- [ ] **AI-label question ("Altered or synthetic content") = "No"**, unless the video shows real people, or realistic synthetic scenes (e.g. AI footage of a real place, events that didn't happen), or AI-generated music as the **main** focus. Code-rendered animation, our own screenshots, AI-assisted scripts, a TTS narrator over non-realistic animation, and a generated background bed don't trigger it. The narrator case isn't explicitly listed by YouTube; this is our reading. If YouTube auto-labels anyway, contest it in Studio only if the label is clearly wrong.
- [ ] Made for kids: **No**.

---

## 11. Human-feel checklist (score ≥ 10/12 to publish)
1. [ ] Opens on a real artefact, not a title card.
2. [ ] ≥ 1 real artefact per minute (C1).
3. [ ] ≥ 3 first-person decisions with reasons (C2).
4. [ ] ≥ 1 honest imperfection (C3).
5. [ ] ≥ 1 calm opinion someone could disagree with (C4).
6. [ ] Every claim with a number shows its source on screen (C6).
7. [ ] Sentence lengths vary (a ≤ 6-word and an ≥ 18-word sentence in each paragraph).
8. [ ] Pauses vary (jittered); no two adjacent pauses identical.
9. [ ] Music changes at least at every chapter, and drops out once before the main reveal.
10. [ ] Rhythm varies: ≥ 1 hold of 8–20 s and ≥ 2 bursts.
11. [ ] Zero banned phrases (§1.2).
12. [ ] A listener can't predict the next scene type from the last three.

---

## 12. Pre-publish QA checklist (automatable items marked ⚙)
**Script**
- [ ] ⚙ Word count 1,300–1,800 (or justified shorter); ⚙ average sentence ≤ 16 words, max ≤ 25; ⚙ no banned phrases.
- [ ] Hook follows §2; title promise is confirmed by 0:07.
- [ ] Every open loop closes; every number is real (cross-check against API JSON / sources list).

**Audio**
- [ ] ⚙ Final loudness −15 to −13.5 LUFS integrated; ⚙ true peak ≤ −1.0 dBTP; ⚙ 48 kHz stereo.
- [ ] ⚙ Measured narration rate 150–165 wpm.
- [ ] ⚙ No narration word overlapped by an SFX transient; ⚙ SFX density within budget.
- [ ] Listen through once at 1× with headphones: no clipped words, no mispronounced names, no music swelling in short gaps.

**Visuals**
- [ ] ⚙ Mean beat interval 3.5–5.5 s (2.5–4 s in the first 60 s); ⚙ no look held > 8 s except marked holds; ⚙ still share < 15% (run `research/analyzer.js`-style frame diffing on the render).
- [ ] ⚙ ≤ 2 consecutive same-type scenes; ⚙ ≥ 6 scene types.
- [ ] No text in the bottom 150 px or within 96 px of edges; captions ≤ 42 chars/line, ≤ 2 lines.
- [ ] Every screenshot is real and unedited; personal data blurred.

**Packaging**
- [ ] Thumbnail: ≤ 3 words, shrink test at 168×94 and 120 px passes, grayscale legible, mascot corner consistent.
- [ ] Title 30–55 chars, key words first, every number real.
- [ ] Description: hook line, chapters (0:00 first, ≥ 3, each ≥ 10 s), sources list, schedule line.
- [ ] Policy checklist §10 done; AI label set per §10.

**After publish (log in `published.json`)**
- [ ] At 48 h and 30 days, record: impressions, CTR, % at 0:30, average % viewed, and the top dip timestamp plus what was on screen there. [POLICY] YouTube: don't judge CTR right after upload; compare with your last 10 similar videos. [DATA] vidIQ: early long-form medians are ~180–270 views at 30 days, so judge on 30–90 day windows.

---

## 13. Open questions (to answer with our own data)
1. Mascot thumbnail vs real-screenshot thumbnail: Test & Compare on 3 videos.
2. 150 vs 165 wpm effect on % at 0:30 and average % viewed.
3. Room tone on or off: comment sentiment ("robotic", "AI voice") per video.
4. Does a 1-second music dropout before reveals show as a retention bump or dip?
5. Shorts cadence 3 vs 5 per long video: related-video clicks per Short.
6. A TTS narrator over animation: does YouTube ever auto-label us? Record it if it happens.
