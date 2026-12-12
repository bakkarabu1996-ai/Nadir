# Audio Mixing, Sound Design, AI Voiceover and Captions for Faceless Explainers

Researched 2026-12-12. Scope: specs for an automated pipeline (Kokoro TTS, procedural music, generated SFX, Remotion render). Many numeric norms in this area are practitioner conventions rather than published standards. Each finding below is marked by source quality where that matters.

## 1. Loudness, levels, ducking, voice processing, music norms

### Takeaway
Master the final mix to about -14 LUFS integrated with true peak at or below -1 dBTP. YouTube turns loud content down toward roughly -14 but does not turn quiet content up, so going quieter only loses level. Put the music bed about 18-22 dB under the voice, or duck it by about 12-18 dB under speech. Use an attack of about 15-20 ms and a release of about 600-700 ms or longer. For voice, high-pass at 80-100 Hz and compress gently at 2:1 to 3:1.

### Cited Findings
- YouTube's recommended upload audio: AAC-LC (or Opus), stereo, **48 kHz** sample rate, 384 kbps for stereo and 128 kbps for mono. — [YouTube Help: Recommended upload encoding settings](https://support.google.com/youtube/answer/1722171)
- -14 LUFS is the commonly cited YouTube reference level. YouTube does **not** turn quieter content up ("not all of them turn quieter music up – for example YouTube & TIDAL"). Ian Shepherd recommends a true peak no higher than **-1 dBTP** and short-term loudness no higher than about -10 LUFS at the loudest moments, which typically lands between -11 and -14 LUFS integrated. The article is dated 2017 but is still widely referenced. — [Production Advice (Ian Shepherd), "How loud?"](https://productionadvice.co.uk/how-loud/)
- Youlean's streaming reference lists YouTube at max **-14 LUFS integrated, -1 dBTP**. A Sweetwater/Guitar Center retailer guide gives a range of -13 to -15 LUFS with a -1 dB peak ceiling. — [Youlean](https://youlean.co/?p=26839); [Guitar Center Riffs](https://www.guitarcenter.com/riffs/gear-tips/recording/how-to-master-for-streaming-gear-tip); [Sweetwater](https://www.sweetwater.com/insync/how-to-master-audio-for-youtube/)
- A file that peaks at exactly 0 dB can clip after MP3/AAC encoding. This is the rationale for the -1 dBTP ceiling. — [audio.com, "What are LUFS"](https://audio.com/blog/what-are-lufs)
- Caveat: YouTube has no official help page that states -14 LUFS. The figure is derived from measurements such as "Stats for nerds" content loudness. — inferred from the absence of an official source in searches; see Gaps.
- **Ducking settings (Sound On Sound):** low ratio of about **2:1**, "medium fast attack (maybe 15 or 20 ms)", and a "really slow release… as much as 600 or 700 ms" so the music does not swell in short pauses between phrases. Even **1-2 dB** of ducking noticeably improves clarity in a music mix context. — [Sound On Sound, "Duck Tales"](https://www.soundonsound.com/techniques/duck-tales)
- Storyblocks suggests music roughly **18-22 dB below dialogue** as a baseline and about **-18 dB** as a starting duck amount for auto-ducking. — [Storyblocks tutorial](https://www.storyblocks.com/resources/tutorials/how-to-balance-audio-premiere-pro)
- Freepik describes about -12 dB of ducking as subtle and about -18 dB as noticeable. — [Freepik blog](https://www.freepik.com/blog/how-to-use-auto-ducking-in-premiere-pro-for-clean-professional-audio)
- Hold time keeps ducking engaged after the trigger stops and prevents gain "chatter". — [Apple Logic Pro docs](https://help.apple.com/logicpro/mac/9.1.6/en/logicpro/effects/chapter_4_section_5.html)
- **Voice EQ/compression:** high-pass at **80 Hz**, or 80-100 Hz. Compression ratio **2:1 to 3:1** for voiceover, or 2:1 to 4:1 for podcast vocals. Keep gain reduction modest at about 3-4 dB. Cut 250-400 Hz slightly to reduce boxiness. Use a gentle presence boost at 1-4 kHz, or 2-6 kHz depending on the source, with "air" at 5-8 kHz. Set the de-esser between 4 and 12 kHz. — [Rode podcast processing guide](https://rode.com/en/blog/all/audio-processing-and-fx-for-podcasting); [zZounds voiceover mixing](https://blog.zzounds.com/2018/08/29/how-to-mix-voiceover-audio/); [Envato Tuts+ voice EQ](https://music.tutsplus.com/a-master-guide-to-voice-equalization-how-to-apply-eq-to-voice-recordings--cms-25184t); [Podcastle](https://podcastle.ai/blog/how-to-eq-voice-for-podcast)
- **Background music and learning:** cognitive-load theory (Mayer, Sweller) predicts that background music distracts, and empirical results are mixed. In one medical instructional-video study, music hurt performance on the easier video and had no effect on the harder one. Learners with higher working memory capacity coped better with music. — [Frontiers/PMC review, "Influence of Background Music on Learning"](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5671572/); [PMC9438891](https://pmc.ncbi.nlm.nih.gov/articles/PMC9438891); [Moreno & Mayer 2000](https://tecfa.unige.ch/tecfa/teaching/methodo/Moreno_Mayer00.pdf)
- A sound-design skill file (low authority) suggests a music bed about 18-20 dB under dialogue, with dialogue peaking around -12 dB and integrated at -16 to -14 LUFS. — [kolbo sound-design SKILL.md](https://unpkg.com/@kolbo/mcp@1.153.1/skills/sound-design/SKILL.md)

### Inferences
- Pipeline defaults: render the final mix at 48 kHz stereo, then apply a two-pass `ffmpeg loudnorm` (EBU R128) with I=-14, TP=-1.0 and LRA of about 7-11. Accept any result between -15 and -13.5 LUFS. Never exceed -1 dBTP.
- Voice stem: Kokoro outputs at 24 kHz and needs resampling to 48 kHz (see Gaps). Apply HPF at 80 Hz, a -2 to -3 dB cut around 300 Hz, +2 dB with a wide shelf or bell at 3-5 kHz, and 2.5:1 compression for 3-4 dB of gain reduction (attack about 10 ms, release about 100 ms). Add a light de-ess at 6-8 kHz. Normalize the voice stem to about -16 LUFS before mixing so the summed mix lands near -14 after loudnorm.
- Music stem: place the bed at about -32 to -36 LUFS while voice is active, which is roughly 18-20 dB under the voice. Duck it a further 6-10 dB under speech if it has been brought up between sections, or set it statically at -18 to -20 dB relative to voice and use sidechain ducking: threshold set so speech triggers it, ratio 2:1 to 4:1, attack 15-20 ms, hold 200-300 ms, release 600-1000 ms. A deterministic pipeline can skip a compressor and use a gain envelope built from Kokoro segment timestamps, with 150-300 ms fades and no rise in gaps shorter than about 700 ms. Between sections or in intros with no voice, raise the music to about -20 to -24 LUFS.
- Calm-explainer music: the research favors unobtrusive, lyric-free, low-density beds (pads, soft piano, slow arpeggios) that stay out of the 1-4 kHz speech band. I found no reliable tempo study. 70-100 BPM is a practitioner convention, not a sourced figure.

### Gaps
- No official YouTube Help page publishes "-14 LUFS". The figure comes from third-party measurement and convention. The 2017 Production Advice article is the most authoritative practitioner source located. The BBC/EBU R128 primary documents were not fetched.
- No primary-source study on tempo or genre norms for explainer background music was found.
- Kokoro's native 24 kHz output rate comes from model knowledge (Kokoro-82M) and was not confirmed by a fetched source in this session. Verify it in the pipeline.

## 2. Sound design: whooshes, risers, hits, UI clicks, ambient beds

### Takeaway
Treat SFX as markers for meaningful events: a scene change, a key reveal, data appearing. Do not attach them to every cut or text animation. Keep them well under the voice, roughly 12-18 dB below dialogue for whooshes, and make sure none masks a word. Practitioner sources consistently say overuse is the main failure.

### Cited Findings
- Role separation: "Voice Carries Meaning. Music Carries Emotion. SFX Carry Events." When two layers do the same job aggressively, they compete. — [Overseer OS, YouTube sound design](https://www.overseeros.com/blog/youtube-sound-design)
- A common failure is putting whooshes on "every transition, text appearance, or zoom". Restraint is advised. — [Krotos Studio, "What is sound design in video editing"](https://krotos.studio/blog/what-is-sound-design-in-video-editing)
- Krotos gives ambience at about -18 to -12 below dialogue. The source writes the unit as LUFS, but relative dB is presumably meant. — [Krotos Studio](https://krotos.studio/blog/what-is-sound-design-in-video-editing)
- One low-authority skill file puts whoosh SFX around -18 to -12 dB relative to dialogue, with durations of about 400-500 ms. — [kolbo sound-design SKILL.md](https://unpkg.com/@kolbo/mcp@1.153.1/skills/sound-design/SKILL.md)
- A motion studio comparison of explainer videos with and without sound design lists loud music as a common mistake and says the VO must stay clear throughout. — [Motion The Agency](https://www.motiontheagency.com/blog/sound-design-for-explainer-videos)
- Commercial SFX libraries sell dedicated "explainer video" whoosh packs: airy, low-end, thin metallic, bubble-hit and pitch-bend whooshes. This reflects established genre conventions. — [Artlist explainer SFX pack](https://artlist.io/sfx/pack/explainer-video/5063)

### Inferences
- Default SFX budget for a calm explainer is one transition whoosh per scene or section change, plus at most about 1 accent (soft hit, click or pop) per 10-20 s of narration, tied to on-screen reveals. Avoid stacking more than 2 SFX within 1 s. Do not use risers more than once or twice per video, for example before the key reveal or the outro.
- Levels: whooshes and hits peak around -18 to -12 dB relative to voice peak, and soft UI clicks and pops sit around -20 to -24 dB. Place an ambient bed (room tone, soft noise) at -30 dB or lower relative to voice, or drop it if music is present. Duck or avoid SFX that overlap a stressed word. Shift transient SFX into narration gaps of 150 ms or more, using the TTS timestamps.
- Keep whooshes short (0.3-0.6 s). Low-pass or soften generated SFX for a "calm" brand, because harsh high-frequency transients fatigue listeners more than music does.
- Sanity check for "too much": if muting the SFX track changes perceived clarity of the voice, the SFX are too loud. If a viewer can name more than one SFX per sentence, the SFX are too frequent. This heuristic is not sourced.

### Gaps
- No quantitative data, from studies or creator analytics, was found on SFX frequency per minute or on the effect of SFX on retention. Premium channels such as Kurzgesagt are known for bespoke sound design, but no source documenting their specific levels or density was located.

## 3. AI voiceover: perception, naturalness, pacing, Kokoro tips

### Takeaway
Listeners in 2025 studies cannot reliably tell good AI voices from human ones, but consumers say they distrust undisclosed AI audio. YouTube's July 2025 "inauthentic content" monetization rule targets mass-produced, repetitive narration, not AI voices as such. Aim for about 150-170 wpm narration, shorter sentences, and punctuation-driven pauses. Generate per sentence or paragraph (under about 500 characters per Kokoro call) and insert explicit silences in the pipeline.

### Cited Findings
- Max Planck (Oct 2025): listeners identified human voices correctly 86% of the time but AI voices only 55% of the time, which is near chance. Human voices were still rated more attractive and socially appealing. — [Max Planck Society](https://www.mpg.de/25710881/how-attractive-do-ai-voices-sound)
- PLOS One (Sep 2025): voice clones were "realistic but not (yet) hyperrealistic". — [PMC12459763](https://pmc.ncbi.nlm.nih.gov/articles/PMC12459763/)
- Adobe Express consumer survey (US, n=850): nearly 3 in 4 believe brands should disclose AI voice or music, and 58% would trust a brand less if it used AI voices in ads. A Feb 2026 edition reported 56% less likely to buy. This is ad- and marketing-focused and not about video watch time. — [Adobe Express, AI audio consumer trust](https://www.adobe.com/express/learn/blog/ai-audio-consumer-trust)
- YouTube YPP update (effective July 15, 2025): "repetitious content" was renamed "inauthentic content" to cover mass-produced or repetitive videos. Examples include slideshows with the same narration and narrated stories with superficial differences. YouTube said it is a clarification, not a ban on AI or faceless channels. — [TechCrunch](https://techcrunch.com/2025/07/09/youtube-prepares-crackdown-on-mass-produced-and-repetitive-videos-as-concern-over-ai-slop-grows); [Social Media Today](https://www.socialmediatoday.com/news/youtube-clarifies-monetization-update-inauthentic-repeated-content/752892/); [Plagiarism Today](https://www.plagiarismtoday.com/2025/07/08/youtube-targets-inauthentic-content/)
- Speaking rate: Rodero (2015, *Media Psychology*, n=200, radio news) found the best recall at **170-190 wpm**. 150 wpm felt slow and lost attention, while 230 wpm caused overload. — [Journalist's Resource](https://journalistsresource.org/?p=48675)
- Audiobook convention is about 150-160 wpm, with listeners' self-selected comfortable rate about 165 wpm. Comprehension holds up to about 25% speed-up and drops significantly near 50%. — [Psychology Today](https://psychologytoday.com/au/blog/small-talk-and-big-questions/202307/is-speed-listening-right-for-you)
- Kokoro reportedly responds to punctuation but ignores SSML, emotion tags and ALL CAPS. Prosody reportedly degrades in chunks over about 500 characters, so split at paragraph boundaries. The `speed` parameter ranges from 0.5 to 2.0 with 1.0 as default. This comes from a third-party guide and is unverified. — [deAPI Kokoro guide](https://deapi.ai/blog/kokoro-tts-guide-how-to-control-41-voices-with-nothing-but-punctuation)
- PyKokoro documents a `speed` setting, automatic boundary pauses, and a `pause_variance` option so pauses are not identical in length. — [PyKokoro docs](https://pykokoro.readthedocs.io/); [Advanced features](https://pykokoro.readthedocs.io/en/stable/advanced_features.html)
- General TTS: periods produce longer pauses than commas, and short sentences give punchier delivery. — [Inworld TTS best practices](https://docs.inworld.ai/tts/best-practices/generating-speech); [Smallest.ai](https://docs.smallest.ai/models/documentation/best-practices/tts-best-practices)
- Abbreviations such as "Mr." can trigger false sentence-end pauses, so expand them before synthesis. — [Zilliz FAQ](https://zilliz.com/ai-faq/how-do-tts-systems-handle-punctuation-and-formatting-cues.md)

### Inferences
- Target 155-170 wpm effective rate, including pauses, for a calm explainer. Measure it as total words divided by final VO duration and adjust Kokoro `speed` within 0.9-1.1 rather than at extremes.
- Script rules for TTS: average 12-18 words per sentence, with a maximum of about 25. Use one idea per sentence. Expand numbers, units and abbreviations ("3.5%" becomes "three point five percent"). Replace parentheticals with separate sentences. Use em-dashes or commas for micro-pauses.
- Synthesize sentence by sentence and concatenate with explicit inserted silences. Suggested values: about 250-350 ms after a sentence, about 600-900 ms at paragraph or beat changes, and about 1.0-1.5 s before a section reveal. Add ±15% random jitter so pauses do not sound mechanical, in line with PyKokoro's pause_variance concept. Trim leading and trailing silence on each clip first.
- To stay safely outside "inauthentic content", vary script structure, visuals and hooks across episodes, and avoid reusing the same narration template. The AI voice itself is not the policy trigger.
- Disclosure: consumer surveys favor transparency. The user's existing channel rule (answer the AI-label question "No" unless real people are depicted) is a separate YouTube altered-content question and is unaffected by this.

### Gaps
- No study or reliable dataset measures audience retention for AI-voiced vs human-voiced YouTube channels. Only perception and survey data exist. Channel-level A/B testing would be needed.
- No official Kokoro documentation on punctuation-to-pause mapping was found. The deAPI claims need empirical checking against the voice used.

## 4. On-screen / burned-in captions

### Takeaway
Evidence that captions help comes mainly from sound-off, feed and ad viewing: Verizon/Publicis found 80% more likely to finish with captions, and Facebook found +12% view time. No rigorous long-form YouTube study exists. Phrase-level captions are safer than single-word karaoke for dense explainer content. Broadcast specs give implementable numbers: line height about 8% of video height, at most 2 lines, at most 42 characters per line, about 160-180 wpm or at most 17-20 characters per second, text within the 90% title-safe area, and a bottom-heavy line split at natural phrase breaks.

### Cited Findings
- Verizon Media / Publicis (2019): about 80% of consumers more likely to watch an entire video when captions are available, and 69% watch with sound off in public. Sound-off share is reported inconsistently across secondary sources. — [3Play Media summary](https://www.3playmedia.com/blog/verizon-media-and-publicis-media-find-viewers-want-captions/); [Streaming Media](https://www.streamingmedia.com/Articles/News/Online-Video-News/80-of-Video-Caption-Users-Arent-Hearing-Impaired-Finds-Verizon-131860.aspx)
- Facebook internal study: captions boosted video view time by about 12% on average (feed and ad video). A 3Play-linked test showed a 7.32% increase in views on captioned videos. — [3Play Media, studies](https://www.3playmedia.com/blog/studies-find-captions-improve-engagement)
- Keyword-highlight and time-synchronized captions (arXiv 2023) were useful for learning but "too distracting" for everyday viewing, and most users preferred standard captions. — [arXiv 2307.05870](https://arxiv.org/abs/2307.05870)
- DHH viewers preferred 6- and 12-word caption lines over single-word display, because single words split attention between caption and video (ACM 2021). — [par.nsf.gov](https://par.nsf.gov/servlets/purl/10253921)
- CBC/CanChild (2024): children preferred karaoke-style captions, but style had no significant effect on comprehension. — [Kidscreen](https://kidscreen.com/?p=213880)
- Vendor claim that word-by-word captions raise completion by about 15% on educational content has no methodology and should be discounted. — [BlitzCut](https://blitzcutai.com/blog/animated-captions-vs-static-captions)
- **Netflix (English US) Timed Text Style Guide:** at most **42 characters per line**, at most **2 lines**. Reading speed at most **20 characters/second** for adults and 17 for children. Keep text on one line unless it exceeds 42 characters. Break after punctuation, before conjunctions and prepositions. Never split article+noun, adjective+noun, first+last name, or verb+auxiliary/negation. Prefer a bottom-heavy shape and avoid one or two words on the top line. — [Netflix Partner Help](https://partnerhelp.netflixstudios.com/hc/en-us/articles/217350977-English-USA-Timed-Text-Style-Guide)
- **BBC (via secondary summaries; primary page could not be fetched):** reading speed **160-180 wpm** (about 0.33-0.375 s per word, about 15 cps). Line length is about **68% of 16:9 frame width** rather than a fixed character count. For 16:9 online content, text fits a **line height of 8% of active video height**. — [Clevercast BBC summary](https://clevercast.com/bbc-subtitling-guidelines); [Subtitle Toolset reading-speed guide](https://subtitle-toolset.pages.dev/guides/subtitle-reading-speed/); [BBC CSUN talk "How big should subtitles be?"](https://bbc.github.io/csun/how_big_should_subtitles_be/index.html) (the talk questions whether 8% is large enough for some screens)
- Safe area: keep subtitle text within the SMPTE title-safe area (**90% width x 90% height**, centered). Another source recommends the middle 80% of width for portrait mobile. A low-authority developer page puts typical mobile bottom margins at 5-8% of frame height. — [Opus Clip caption placement](https://www.opus.pro/blog/video-caption-design-placement); [CapCut vertical subtitle tips](https://www.capcut.com/create/vertical-video-subtitles-placement-tips); [video-use safe-zones](https://instagit.com/browser-use/video-use/subtitle-safe-zones-mobile-video-margin-calculation.md)
- Size captions proportionally rather than in points or pixels. White-on-black is cited (vendor claim) as the most readable. — [convertaudiototext styling guide](https://convertaudiototext.com/blog/subtitle-styling-best-practices)

### Inferences
- Remotion spec for 1920x1080:
  - **Font:** a bold-weight sans (Inter, Roboto or similar) with line height about 8% of height, so about 86 px line box and about 58-64 px font size. Go larger (about 9-10%) if mobile is the main audience.
  - **Lines:** at most 2 lines of at most 42 characters each, and prefer 1 line. Keep the block within about 68-80% of frame width, centered.
  - **Position:** baseline of the bottom line at about 8-10% of height above the bottom edge (about 90-110 px), inside the 90% title-safe area. Move captions up when lower-third graphics occupy the bottom.
  - **Contrast:** white (#FFFFFF) text on a semi-opaque dark box (black at 60-75% opacity, 12-16 px padding, 8-12 px radius), or a 3-4 px dark stroke plus a soft shadow when no box is used. Check that the result meets at least 4.5:1 contrast against the busiest background.
  - **Timing:** use Kokoro or forced-alignment word timestamps. Make each caption event a phrase of about 3-8 words, broken by Netflix rules, shown for at least about 0.8-1.0 s and at most about 6-7 s, at no more than 17-20 cps. With narration at 155-170 wpm (about 14-16 cps), captions stay within limits when synced to speech. Leave a 2-frame gap between consecutive events.
  - **Highlight style:** phrase-level captions with an optional subtle active-word highlight (color change or opacity, no bounce or scale). This fits a calm brand better than single-word pop-in, which studies found distracting or fragmenting for dense content.
- Also upload a proper SRT/VTT caption track alongside burned-in text, because YouTube indexes uploaded captions. Burned-in text gives sound-off viewers style control but cannot be turned off. The SEO benefit of uploaded captions is an inference here and was not sourced in this session.

### Gaps
- No controlled study measures burned-in caption effects on retention for long-form YouTube (8-20 min). The evidence comes from Shorts, ads, feeds or education settings.
- The primary BBC subtitle guidelines page could not be fetched (bbc.co.uk blocked, GitHub mirror 404), so BBC figures come from secondary summaries.
- Netflix minimum and maximum durations and frame gaps live in a separate "Subtitle Timing Guidelines" document that was not fetched. The 0.8-1.0 s minimum, about 7 s maximum and 2-frame gap given above are conventional values, not verified here.
