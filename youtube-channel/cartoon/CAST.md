# One Power a Day: series bible

**Premise.** Every morning Juno gets one superpower, picked at random by the Dial. It lasts until midnight. Every episode has one power, one theme, one hook, one story, and one twist about that power's limits.

**Run time.** 30–60 s for tests and Shorts. Full episodes can run longer using the same beat sheet.

## The cast

Every character is drawn once, in `studio/src/cartoon/cast/`. Episodes import those files and never redraw a character. Colours live in `cast/palette.ts`; never pick a colour by eye.

| Character | File | Look (never changes) | Personality | Job in every episode |
|---|---|---|---|---|
| **Juno** (hero) | `Juno.tsx` | Brown skin; dark curly hair in a high puff with a yellow scrunchie; big round eyes; yellow hoodie with white drawstrings, navy trousers, orange-red trainers. Blue striped pyjamas at home. | Curious, a bit lazy, always looking for the shortcut. Narrates in first person. | Speaks every line. Finds the loophole in the power, then gets caught by it. |
| **Biscuit** | `Biscuit.tsx` | Round orange tabby with a cream chest; right ear folded; half-shut grumpy eyes. | Permanently unimpressed. | Swats the Dial every morning, which starts the spin. Reacts to the chaos without caring. |
| **The Dial** | `Dial.tsx` | A purple wheel on a stand with six coloured powers and a small mint screen face (two eyes). | Excitable, a little nervous, a bit smug. | Picks the power. It's magic, so it's the only thing the power never affects. |
| **Gus** | `Bus.tsx` | Bus driver of the teal number 12: navy cap, grey moustache, always mid-yawn. | Never in a hurry. | Shows up every episode, usually in the background of the street. |
| **Pip** | `Extras.tsx` | Lavender-grey pigeon with one white wing, a green neck shimmer and an orange beak. | Nosy. | Hides somewhere in every episode, a running "spot Pip" game for viewers. |

One-off extras (the commuter with the coffee, etc.) live in `Extras.tsx` and never get a name or a second appearance.

## Sets

Every episode reuses the same sets so the world stays familiar.
- **Juno's bedroom** (`BedroomBack`, `Blanket`): purple bed, teal blanket, a nightstand holding the red alarm clock and the Dial, a window with coral curtains, a framed lightning bolt.
- **The street** (`StreetBack`): coloured shopfronts, the number 12 bus stop, a clock post on the far pavement, a bench, puddles.

## The Dial's six powers (clockwise from the top)
Fly, Invisible, Super strength, Talk to animals, Pause time, Shrink. The wheel can be re-skinned to carry new powers. Each episode's pick is announced with the purple-bordered stamp.

## Beat sheet (every episode)
1. **Cold open (0–6 s):** the alarm rings, Juno sits up and says the hook: "Every morning, I get one superpower. Just one. And it only lasts until midnight." The hook line stays the same every episode.
2. **The spin (6–10 s):** Biscuit swats the Dial, it ticks round, lands, and the stamp slams down.
3. **The fun (10–20 s):** Juno uses the power to fix one small, relatable annoyance, such as being late, the rain or a queue. Keep it specific and visual.
4. **The escalation (20–24 s):** she overdoes it.
5. **The twist (24–30 s):** the power's hidden limit bites, with a sound gag and a close-up.
6. **Sign-off:** "Tomorrow, I spin again." plus a tag line that pays off the twist, then the end card: ONE POWER A DAY, "Day N · POWER".

## Production rules
- Every timing comes from the voice: `cartoon/build.py` measures each line and places events around it, so a re-voice keeps the gags in sync.
- Lip-sync comes from each line's own loudness, frame by frame. Juno's mouth only moves on her own lines while she's on screen.
- Everything audible is made in code: Kokoro voice (af_bella), original music in C major at 116 bpm, and synthesised sound effects. No samples, no copyright exposure.
- When a power changes the world, only the world changes. Juno always stays in full colour (in Pause Time, the world desaturates and tints purple while she doesn't).
- Original characters and sets only. Never imitate an existing show's characters, look or catchphrases.
