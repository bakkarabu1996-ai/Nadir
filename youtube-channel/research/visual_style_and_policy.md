# Visual Style (Premium vs Cheap Motion Graphics) and YouTube Inauthentic-Content / AI Policy

Research date: 2026-12-12. Scope: concrete design rules for a Remotion (React, 1920x1080, 30 fps) pipeline, plus YouTube's 2025–2026 monetisation rules on inauthentic, mass-produced and AI content.

Note on evidence quality: good primary sources exist for the YouTube policy and for Kurzgesagt's process. The search did **not** find primary sources (interviews, style guides) for the exact visual rules of CGP Grey, Magnates Media, ColdFusion, Wendover, Business Casual, Economics Explained or Sunny V2. Search results on those channels were mostly Fiverr gig listings, which are marketing, not evidence. The motion-timing numbers below come from published UI motion systems (Microsoft Fluent, SAP Fiori, web.dev, NN/g), which work as a proxy for video motion graphics. Most channel-specific "rules" are marked as Inferences.

---

## 1. What premium faceless channels' visuals share (depth, lighting, palette, type, icons, mascots, charts/maps, camera, transitions, easing, timing, safe areas, text limits)

### Takeaway
The documented common thread is not one look. It is a **consistent, purpose-built visual language** that is synced to narration and carries a visual metaphor for each idea. Kurzgesagt's is flat 2D vector art with some 3D, quirky recurring characters, and an original score. Johnny Harris-style maps are built from layered vector country outlines in After Effects with GEOlayers, using camera moves and masked reveals. Documentary editors describe the target feel as "slow, intentional, cinematic" and "distraction-free motion that supports the story". For timing, motion-system standards point to 200–500 ms ease-outs for entrances (about 6–15 frames at 30 fps), shorter exits, and longer durations only for big or travelling elements.

### Cited Findings
**Kurzgesagt (style)**
- Kurzgesagt describes its visuals as "playful, vibrant, vector-based". It combines "classic 2D flat animation with 3D elements", uses vector illustration, pixel-based illustration and infographics, and has "quirky and relatable characters" (e.g. mitochondria, brown dwarfs). — [Kurzgesagt: Our video process](https://kurzgesagt.org/youtube/)
- The narrator's (Steve's) voiceover "sets the timing for the animation team". Each video gets a specifically composed soundtrack (Epic Mountain). — [Kurzgesagt: Our video process](https://kurzgesagt.org/youtube/)
- After the script, the team sketches the video, "trying to think of visual metaphors and transitions between ideas". On average about 200 panels are illustrated in Adobe Illustrator and animated in After Effects, with Cinema 4D used experimentally. — [Kottke summary of "How to Make a Kurzgesagt Video in 1200 Hours"](https://kottke.org/20/02/how-to-make-a-kurzgesagt-video-in-just-1200-hours); [Gigazine](http://gigazine.net/gsc_news/en/20200217-science-animation-making/)
- Wikipedia summarises the style as "minimalistic animated educational content using flat and 3D design style". Secondary commentary adds "bold color fields, a consistent cast of illustrated birds". — [Wikipedia: Kurzgesagt](https://www.Wikipedia.org/wiki/Kurzgesagt); [Arts at Michigan](https://artsatmichigan.umich.edu/ink/2019/09/27/simple-bright-beautiful-the-work-of-kurzgesagt)

**CGP Grey**
- CGP Grey's face has never been shown. He represents himself with a stick figure with glasses, which makes a minimal recurring avatar the channel's identity. — [Wikipedia mirror: CGP Grey](https://wikiwand.com/en/articles/CGP_Grey)

**Johnny Harris-style maps**
- Harris's maps are mainly made in After Effects. Older assets were prepared in Illustrator as a layered file of country outlines, and his advanced workflow uses the GEOlayers plugin. — [aescripts: How Johnny Harris makes maps](https://aescripts.com/learn/how-johnny-harris-makes-maps); [aescripts: Making maps for Johnny Harris – Volcanoes](https://aescripts.com/learn/making-maps-for-johnny-harris---volcanoes)
- Tutorials recreating the look use a dark fill with a dotted effect, camera movement, depth of field, path-following lines, and dynamic masking reveals. — [Recapio digest of DaVinci tutorial](https://recapio.com/digest/making-maps-that-ll-impress-johnny-harris-davinci-resolve-fusion-motion-graphics-tutorial-pt-1-by-sw); [Adobe community thread on mask reveals](https://community.adobe.com/t5/after-effects-discussions/how-does-johnny-harris-do-this-mask-reveal-animation-in-after-effects/td-p/15191636)

**Documentary/"Fern-style" faceless look (marketing sources, low evidentiary weight)**
- Editors selling this style list 3D maps, archival footage, text animations, animated charts, timelines, statistics, evidence boards, kinetic typography, and "one consistent motion language". They describe it as "slow, intentional, and cinematic" and as "minimal, smooth, distraction free motion that supports the story instead of overpowering it". — [Fiverr listings (example)](https://fiverr.com/foxeshy/fern-style-3d-documentary-editing-for-faceless-channels); [Fiverr (bilawal_visuals)](https://fiverr.com/bilawal_visuals/edit-high-retention-faceless-youtube-documentaries)

**Motion timing and easing (UI motion standards used as a proxy)**
- Ease-outs and ease-ins should run 200–500 ms. Bounce and elastic eases should run longer, 800–1200 ms. — [web.dev: Choosing the right easing](https://web.dev/articles/choosing-the-right-easing?hl=en)
- Objects leaving the screen or subtle animations: 100–200 ms. Objects entering, or motion meant to direct attention: 200–400 ms. Avoid going past 400 ms (UI context). — [Perforce/GitLab UX guide: Animation](https://perforce.com/manuals/gitswarm-ee/development/ux_guide/animation.html)
- Microsoft Fluent standard durations are 250 / 167 / 83 ms. For entering objects it recommends a "Fast Out, Slow In" curve, cubic-bezier(0, 0, 0, 1). — [Microsoft Learn: Timing and easing](https://learn.microsoft.com/en-us/windows/apps/design/motion/timing-and-easing)
- SAP Fiori's ease-out is cubic-bezier(0, 0, 0.35, 1), with small moves at 150–250 ms. — [SAP Fiori: Motion design](https://www.sap.com/design-system/fiori-design-web/v1-120/foundations/visual/motion-design)
- Duration should scale with object size and travel distance (100–500 ms). — [Workday Canvas: Motion tokens](https://canvas.workday.com/tokens/motion)
- A modal moving into view: 200–300 ms. — [NN/g: Animation duration](https://nngroup.com/articles/animation-duration)

**Remotion implementation primitives**
- `spring()` defaults are mass 1, damping 10, stiffness 100, overshootClamping false. Raising damping removes the bounce, and overshootClamping: true stops overshoot. `durationInFrames` stretches the spring to an exact length, and `delay` offsets the start in frames. — [Remotion docs: spring()](https://www.remotion.dev/docs/spring)

### Inferences
These are implementable rules synthesised from the findings above. Unless noted, they are not sourced to a specific channel.

- **Frame timings at 30 fps** (converted from the ms standards above):
  - Small element entrances: 6–9 frames (200–300 ms).
  - Large panels or full-screen elements: 9–15 frames (300–500 ms).
  - Exits: about 4–6 frames (100–200 ms), i.e. exits faster than entrances.
  - Bouncy or character "pop" moves: 24–36 frames (800–1200 ms).
  - Stagger lists by about 2–4 frames per item. This is an inference; no source gives a stagger value.
- **Easing**: use strong ease-out curves for entrances: `Easing.bezier(0, 0, 0.35, 1)` (SAP) or `(0, 0, 0, 1)` (Fluent). Use ease-in for exits. Never use linear, except for slow camera drifts or continuous rotation. For Remotion springs, use damping of about 15–20 with `overshootClamping` for "premium, no wobble" UI pieces, and keep the default bounce for mascot or character pops. These specific damping values are an inference, not a Remotion recommendation.
- **Sync to voice**: Kurzgesagt's rule that narration drives animation timing maps directly onto a pipeline. Generate word-level timestamps from TTS or VO and key every visual beat to a word or phrase start.
- **One visual metaphor per idea, with a change of visual every few seconds**: Kurzgesagt sketches "visual metaphors and transitions between ideas" before illustrating. A pipeline should plan scenes as metaphors, not as keyword-matched stock or AI images.
- **Depth without 3D**: "flat with 3D elements" can be approximated in code. Use 3–5 parallax layers (foreground, subject, midground, background, sky/gradient) that move at different rates during slow camera pushes. Add soft radial glows behind focal objects and a slight vignette. This is an inference: no source gives specific parallax ratios or glow values.
- **Palette**: limit each video or series to a fixed brand palette, roughly 1 background family, 1–2 accents and neutrals, applied consistently. "Bold color fields" and a consistent identity are what commentators credit to Kurzgesagt. No sourced numeric colour rules were found.
- **Recurring character/avatar**: both Kurzgesagt (birds, anthropomorphised cells) and CGP Grey (stick figure with glasses) use recurring characters. A pipeline should own a simple, consistent mascot. This also helps show "original creative identity" under the policy (Section 4).
- **Maps**: build from vector country/region outlines (e.g. TopoJSON → SVG paths). Animate dashed path-following lines, masked region reveals and camera push-ins, and use a dark or low-contrast base with highlighted regions. This mirrors the documented Johnny Harris/GEOlayers approach.
- **Safe areas / text limits**: no authoritative 2024–2026 source was found in this session. Broadcast convention (title-safe ≈ 90% of frame, action-safe ≈ 93%) and YouTube player overlays (bottom progress bar, end screens in the last 5–20 s) suggest keeping text at least about 96 px from the edges and out of the bottom ~150 px. Treat this as unverified convention.

### Gaps
- No primary-source style guides or interviews were found for Magnates Media, ColdFusion, Wendover, Business Casual, Economics Explained or Sunny V2. Their shared traits (e.g. archival footage plus animated maps, dark cinematic grading, serif/condensed titles) could not be cited.
- Kurzgesagt's colour rules and depth/lighting principles were not found in text form. The CERN Kurzgesagt talk PDF ([indico.cern.ch](https://indico.cern.ch/event/914586/sessions/348932/attachments/2160174/3644471/Kurzgesagt.pdf)) exceeded the fetch size limit and may contain them.
- There is no sourced data on font choices, font sizes, words-per-screen limits, screen-recording zoom/cursor conventions, or transition types for these channels.
- CGP Grey's animation tools and workflow are undocumented in the sources found.

---

## 2. Kurzgesagt's and CGP Grey's documented production process and style principles

### Takeaway
Kurzgesagt's process is documented. Writing is the bottleneck, and each video takes roughly 1,200 hours: research with expert review, about a dozen script drafts, about 200 sketches, 8–12 weeks of illustration (2–3 illustrators), 8–12 weeks of animation (2–3 animators), and a custom score. Their style is flat 2D vector with 3D elements, vibrant colour, recurring characters, and VO-led timing. CGP Grey's process is essentially undocumented beyond his faceless stick-figure persona.

### Cited Findings
- A video takes roughly 1,200 hours. Writing is the bottleneck. — [Kottke](https://kottke.org/20/02/how-to-make-a-kurzgesagt-video-in-just-1200-hours)
- The process is research (books, papers, expert consultation, a per-video sourcesheet), then script (about a dozen drafts), then sketch and visual metaphors, then vector/pixel illustration and infographics, then VO (which sets animation timing), then 2D flat plus 3D animation, then a custom music and SFX score. — [Kurzgesagt: Our video process](https://kurzgesagt.org/youtube/)
- About 200 sketches. Illustration takes 8–12 weeks with 2–3 illustrators, and animation 8–12 weeks with 2–3 animators. Hundreds to thousands of parts are imported into After Effects. The team runs 2–4 productions in parallel. Tools are Illustrator, After Effects and Cinema 4D, with narration recorded on a Neumann TLM103. — [Gigazine](http://gigazine.net/gsc_news/en/20200217-science-animation-making/)
- CGP Grey has never shown his face and uses a stick figure with glasses. — [Wikiwand: CGP Grey](https://wikiwand.com/en/articles/CGP_Grey)

### Inferences
- The premium signal comes mostly from **pre-production**: research depth, script iteration, and visual-metaphor planning. Rendering polish comes second. An automated pipeline should spend its "compute budget" on script quality and per-scene metaphor design, plus a reusable, hand-designed component library (characters, icons, map kit, chart kit). It should not generate one-off visuals per keyword.
- The reusable library is legitimate. YouTube explicitly allows shared intros and outros and series formats as long as each video's core content is distinct (see Section 4).

### Gaps
- There is no text source for Kurzgesagt's colour, lighting and "flat design with depth" rules. A design talk may exist only in video form.
- Claims that CGP Grey redrafts scripts "for over a year" come from a low-quality profile site ([yespress.io](https://yespress.io/cgp-grey)) and are unverified.

---

## 3. What looks cheap / "AI slop" and gets skipped

### Takeaway
YouTube's own policy text names the cheap patterns: image slideshows or scrolling text with minimal narrative, "AI-generated content made with generic or unoriginal templates giving the impression of mass production", near-identical videos with minimal variation, and AI clips stitched together without a narrative arc. Kapwing's late-2025 study estimates that 21–33% of a new user's YouTube feed is slop or brainrot. Its examples show slop is defined by formulaic repetition and photoreal AI footage.

### Cited Findings
- Non-monetisable examples include "Image slideshows or scrolling text with minimal narrative, commentary, or educational value"; "Similar or repetitive content with low educational value, commentary, narratives, or minimal variation across videos"; and "AI-generated content made with generic or unoriginal templates giving the impression of mass production". — [YouTube Help: YPP monetization policies](https://support.google.com/youtube/answer/1311392)
- The July 2026 clarification adds "AI clips stitched together without a narrative arc", repeated disturbing themes without a cohesive story, and "the same scenario repeated with the same outcome". — [Tubefilter, 13 Jul 2026](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/)
- Kapwing's AI Slop Report (28 Nov 2025, data as of Oct 2025):
  - 21% of the first 500 Shorts shown to a new account were AI-generated and 33% were "brainrot", giving an estimated 21–33% of the feed.
  - 278 of 15,000 trending channels produced only AI slop.
  - Top slop channel: Bandar Apna Dost, with 2.07B views and an estimated $4.25M per year.
  - Recurring traits: photoreal AI animals, near-identical setups, franchise mashups.
  - Caveats: Kapwing is a video-tool company, and classification was by manual review. — [Kapwing](https://www.kapwing.com/blog/ai-slop-report-the-global-rise-of-low-quality-ai-videos/); [TechSpot](https://www.techspot.com/news/110735-over-21-youtube-now-ai-slop-report.html)
- YouTube's Matt Halprin describes the target as "content farming", meaning low-quality videos made solely to earn revenue: "the same technology really enables great stuff, but it also enables stuff that's kind of content farming." — [TechCrunch, 20 Jul 2026](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)

### Inferences
- The "cheap" checklist to avoid follows from the policy examples and the slop profile:
  - Ken Burns pans over AI stills, which is functionally an "image slideshow".
  - Stock-footage montages loosely keyword-matched to the script.
  - The same template, layout, music bed and pacing in every video.
  - Generic robotic TTS reading text with no perspective.
  - Photoreal AI footage that is incoherent between shots.
  - Uniform scene durations.
  - Captions as the main visual.
- Code-rendered, designed motion graphics (charts, maps, diagrams, characters) are structurally the opposite of "image slideshow" content. This is a strong compliance and quality position, provided each video has a distinct narrative and the visuals vary meaningfully between videos.

### Gaps
- No quantitative retention data was found that compares Ken Burns AI-image slideshows, TTS voices, or stock montages with designed motion graphics. Claims that these "get skipped" rest on policy text and commentary, not measured retention.
- No creator-commentary sources (e.g. specific YouTubers critiquing slop) were captured in this session.

---

## 4. YouTube policy: inauthentic content, AI, synthetic disclosure, and "significant original value"

### Takeaway
On **15 July 2025**, YouTube renamed the YPP "repetitious content" policy to **"inauthentic content"**. The aim was to clarify that it covers repetitive or mass-produced content; the reused-content policy was unchanged. YouTube's Creator Liaison (Rene Ritchie) called it a "minor update".

On **16 July 2026**, YouTube clarified the policy into three non-monetisable categories, explained by Matt Halprin on Creator Insider:
1. generic, repetitive or template-based content;
2. unsatisfying, off-putting or distressing content;
3. AI personas presenting as human experts on sensitive topics (health, finance, legal).

A channel with "too much" of any of these cannot monetise. Using AI is not itself disqualifying. Separately, the "altered or synthetic" label is required only for realistic content that could mislead: real people saying or doing things they didn't, altered real events or places, realistic scenes that never happened, or AI music that is the main focus. Scripts, AI-assisted animation, unrealistic content and cloning your own voice do not need disclosure.

### Cited Findings
**July 2025 rename**
- The policy was renamed on July 15, 2025 from "repetitious" to "inauthentic content", to "better clarif[y] this includes content that is repetitive or mass-produced". The reused content policy is unchanged. The page section is titled "Generic or Repetitive Content": "Generic or repetitive content includes content that looks like it's made with a template". — [YouTube Help 1311392](https://support.google.com/youtube/answer/1311392)
- Allowed: shared intros and outros if the main content differs, and series or review formats if each video has a distinct storyline, focus or concept. — [YouTube Help 1311392](https://support.google.com/youtube/answer/1311392)
- Reused content: "channels that repurpose content that's already on YouTube or another online source" without meaningful original commentary, modifications or value. This applies even with the original creator's permission. — [YouTube Help 1311392](https://support.google.com/youtube/answer/1311392)
- Rene Ritchie (Creator Liaison) called it a "minor update" to longstanding YPP policies. It is not a platform ban; it affects monetisation. — [TechCrunch, 9 Jul 2025](https://techcrunch.com/2025/07/09/youtube-prepares-crackdown-on-mass-produced-and-repetitive-videos-as-concern-over-ai-slop-grows); [Search Engine Journal](https://www.searchenginejournal.com/youtube-targets-mass-produced-content-in-monetization-update/550337/)
- YouTube clarified there is no blanket AI ban: AI use for editing, production or scripting does not automatically affect eligibility. — [eWeek](https://www.eweek.com/news/youtube-responds-to-ai-concerns/)

**July 2026 clarification**
- It rolled out July 16, 2026 to all YPP members as a clarification, "not a new policy". The three categories are generic/repetitive/template; off-putting/distressing (channels dedicated to it are removed from YPP whether or not AI was used); and AI personas on sensitive topics. Halprin: "Any YouTube channel that has too much of any of these three types of content will not be able to monetize." — [TechCrunch, 20 Jul 2026](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)
- AI persona examples: an AI "doctor" promoting wellness remedies, an AI "podcast host" giving financial tips, an AI "lawyer" giving legal advice. That is, content that "presents itself as a human expert providing advice to viewers". Tutorials that reproduce content already common on the platform may also count as generic. — [Tubefilter](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/); [TechCrunch](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)
- Halprin indicated that AI helping creators make more high-quality, original content is something YouTube wants to encourage in YPP. — [TechCrunch, 20 Jul 2026](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)
- Sources disagree on enforcement wording. Tubefilter describes demonetisation of AI-expert channels, while TechCrunch says channels dedicated to distressing content are removed from YPP. — [Tubefilter](https://www.tubefilter.com/2026/07/13/youtube-inauthentic-content-monetization-policy-update/) vs [TechCrunch](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/)

**Altered or synthetic disclosure**
- Disclosure is required when content:
  - "Makes a real person appear to say or do something they didn't do";
  - "Alters footage of a real event or place";
  - "Generates a realistic scene that didn't actually occur";
  - "Creates music that's the main focus of the video".
  - Examples: AI music; "AI generated extra footage of a real place"; making a real person look arrested. — [YouTube Help 14328491](https://support.google.com/youtube/answer/14328491)
- Disclosure is not required for:
  - unrealistic content ("someone riding a unicorn through a fantastical world");
  - "using generative AI tools to create or improve a video outline, script";
  - "Cloning one's own voice to create voice overs or dubs";
  - "Using an AI-generated or altered animation of a missile in a fully animated video";
  - beauty filters, sharpening and upscaling. — [YouTube Help 14328491](https://support.google.com/youtube/answer/14328491)
- Penalty for repeated non-disclosure: YouTube may apply the label manually, remove content, or suspend the channel from YPP. — [YouTube Help 14328491](https://support.google.com/youtube/answer/14328491)

### Inferences
- **Compliance checklist for a faceless, AI-assisted, code-animated channel:**
  1. Each video has a distinct thesis, storyline and research base. Keep a per-video sourcesheet, as Kurzgesagt does. Never publish variants of the same script or scenario with swapped nouns.
  2. Visuals are designed motion graphics (charts, maps, diagrams, characters) driven by the narrative, not image slideshows, scrolling text or Ken Burns stills.
  3. Reusable components and branding are fine (YouTube explicitly allows shared intros and outros and series). Vary scene composition, metaphors, music cues and structure per video so videos are not "interchangeable".
  4. Narration carries commentary, analysis or perspective (original value), not text read from other sources. If you use TTS, write the script for it, add editorial point of view, and avoid any persona posing as a credentialed doctor, lawyer or financial advisor. Do not present advice as coming from an AI "expert".
  5. Stay off "distressing for views" content, such as animals in distress or fake deaths.
  6. Avoid reused third-party clips without transformative commentary. Permission does not cure reused content.
  7. **Altered/synthetic label**: answer "No" for fully animated, stylised or code-rendered motion graphics, AI-assisted scripts, and the creator's own cloned voice (all explicitly exempt). Answer **"Yes"** if a video includes:
     - realistic depictions of real people doing or saying things they did not;
     - realistic AI footage of real places or events, or realistic scenes that never happened;
     - AI-generated music that is the main focus.
     This matches the channel's existing memory rule ("No unless real people are used") but is slightly broader. Realistic fake scenes of real places, and AI music as the main focus, also trigger the label.
  8. Keep the upload cadence sustainable and quality-gated. "Mass production" is judged by sameness and low value across the channel, and a channel is assessed on whether it has "too much" of such content.
- A synthetic third-party voice used as a neutral narrator is not explicitly addressed in the disclosure page. Only own-voice cloning is listed as exempt. Since narration of an animated explainer doesn't make a real person appear to say something, it most likely falls outside the disclosure triggers. That is an inference, not stated policy.

### Gaps
- The exact current Help Center wording of the July 2026 three-category version was not fetched directly. The 1311392 page as fetched still showed the 2025 "Generic or Repetitive Content" framing, and the 2026 details come from Tubefilter and TechCrunch.
- No official numeric threshold exists for "too much" inauthentic content or for "minimal variation".
- No official YouTube statement specifically addressing "faceless channels" or third-party AI voices as such was found. Commentary ([invideo](https://invideo.io/blog/youtube-kills-ai-faceless-channels/)) argues faceless channels are fine if not repetitive, but it is a vendor blog.
