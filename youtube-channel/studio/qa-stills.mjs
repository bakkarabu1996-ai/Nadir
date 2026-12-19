// Renders one still per scene (after its animation has settled) plus the thumbnail, for visual QA.
// Usage (from studio/): node qa-stills.mjs <out_dir>
// Reads src/episode.json (written by tools/make_episode.py). Used by tools/qa_visual.py.
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import fs from "fs";
import path from "path";

const out = path.resolve(process.argv[2] ?? "qa");
fs.mkdirSync(out, { recursive: true });
const ep = JSON.parse(fs.readFileSync("src/episode.json", "utf8"));
const browserExecutable = process.env.REMOTION_CHROME || undefined;

const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") });
const comp = await selectComposition({ serveUrl, id: "Episode", browserExecutable });
let start = 0;
const shots = [];
ep.scenes.forEach((sc, i) => {
  let at = Math.max(0, sc.frames - 14); // after entry animations, before the fade-out
  if (sc.type === "screen") {
    const zoomStart = Math.min(sc.frames * 0.45, 70);
    at = Math.min(sc.frames - 12, Math.round(zoomStart + Math.max(30, sc.frames * 0.3) + 6)); // full zoom
  }
  shots.push({ i, type: sc.type, frame: start + at });
  start += sc.frames;
});
for (const s of shots) {
  const file = path.join(out, `scene-${String(s.i).padStart(3, "0")}-${s.type}.png`);
  await renderStill({ composition: comp, serveUrl, output: file, frame: s.frame, browserExecutable });
  process.stdout.write(`still ${s.i} ${s.type}\n`);
}
const th = await selectComposition({ serveUrl, id: "Thumbnail", browserExecutable });
await renderStill({ composition: th, serveUrl, output: path.join(out, "thumbnail.png"), frame: 0, browserExecutable });
fs.writeFileSync(path.join(out, "shots.json"), JSON.stringify(shots, null, 1));
console.log("STILLS DONE", shots.length);
