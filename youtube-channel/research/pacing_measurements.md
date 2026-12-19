# Measured pacing (own measurement, Dec 2026)

Method: a script in the YouTube page seeks the video every 0.1 s (3 frames at 30 fps), downsamples each frame to 48x27 greyscale and computes the mean absolute pixel difference between samples.
- **Hard cut** = a difference spike > max(40, 2.5 x local median).
- **medianMotion** = typical frame-to-frame change (0 = frozen; ~10+ = constant camera/graphic motion).
- **stillShare** = share of 0.1 s steps with almost no change (< 1.5).
- Crossfades and soft transitions may be under-counted.

| Channel / video | Window | Hard cuts | Avg shot (s) | Median motion | Still share | Notes |
|---|---|---|---|---|---|---|
| MagnatesMedia, "YouTube Is A Game…" (71 min) | 0–60 s | 12 | 4.6 | 10.3 | 3% | Picture almost never still: constant camera drift, flicker, glow |
| E'Calm, "$30,000/month Faceless Channel" (16 min) | 0–60 s | 14 | 4.0 | 0.1 | 64% | Long static screen-recording holds, then bursts of cuts every 1–2 s (35–47 s) |
| Kurzgesagt, "This AI Company Has No Shame" | 0–60 s | 10 | 5.5 | 2.5 | 24% | Opens with one continuous 22 s animated camera move, then a burst of 6 cuts in 5 s (32.6–36.9 s) |
| ColdFusion, "Volkswagen is in Serious Crisis" (23 min) | 0–60 s | 2 hard | — | 4.2 | 21% | Uses dissolves/pans, not hard cuts. "Visual change" metric (frame differs strongly from the last distinct look): about 15–18 distinct visual beats in 60 s after merging changes < 0.6 s apart = a new look about every 3.5–4 s |

| Sunny V2, "The Unexpected Flop Of Lazarbeam's Video Game" (9:20) | 0–60 s | 15 hard jumps | — | — | 12% | "Visual beat" metric (merged < 0.6 s): 35 beats in 60 s = a new look every ~1.7 s. Gameplay footage + charts + documents; a 12 s hold at 12.5–24.4 s (likely a chart/document being read) |

Note: the "beat" metric (frame differs strongly from the last distinct look, changes < 0.6 s apart merged) also counts big camera moves and fast footage, so it reads higher than a pure cut count.

## Takeaways so far
1. A new visual "beat" every ~3.5–5.5 s is consistent across very different premium channels (Magnates 4.6, E'Calm 4.0, Kurzgesagt 5.5, ColdFusion ~4). The commonly quoted "every 2 s" is not what these channels do in long-form.
2. Within a beat, the picture is rarely frozen in the premium animated channels (still share 3–24%): constant slow camera moves, drifting particles, light flicker. Screen-recording channels (E'Calm) hold still for long periods but use bursts.
3. Rhythm varies: long holds (up to 20 s for one continuous animated move) alternate with rapid bursts of 1-second cuts at key moments. Variation itself is the technique, not a fixed metronome.
4. Hard cuts vs dissolves: news/documentary style (ColdFusion) uses dissolves and slow pans; animated/YouTube-meta styles use hard cuts with motion.
