import React from "react";
import {
  AbsoluteFill,
  Audio,
  Easing,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, SANS } from "./theme";
import type { EpisodeData, Scene } from "./types";
import { SceneView } from "./scenes";

const FADE = 9;

// ---------- Continuous canvas: scenes hand over without a dip to background ----------
// The outgoing scene keeps moving for OVL frames past its end while the next one arrives
// (its timing stays locked to the voice). Between data scenes the camera pans along one
// board; in and out of chapter cards it zooms through. The background travels with the
// camera at a slower rate (parallax), so a pan reads as one space, not a slide change.
export const OVL = 12;
const PAN = 280; // px the scenes travel
const PAN_BG = 160; // px the camera moves the background per pan
const ease = (t: number) => Easing.bezier(0.65, 0, 0.35, 1)(Math.max(0, Math.min(1, t)));
type Kind = "none" | "pan" | "zoom";
const transitionInto = (scenes: Scene[], k: number): Kind =>
  k === 0 ? "none" : scenes[k].type === "chapter" || scenes[k - 1].type === "chapter" ? "zoom" : "pan";
const cameraX = (scenes: Scene[], absF: number) => {
  let t = 0;
  let x = 0;
  scenes.forEach((sc, k) => {
    if (transitionInto(scenes, k) === "pan") x += PAN_BG * ease((absF - t) / OVL);
    t += sc.frames;
  });
  return x;
};
const wrap = (v: number, m: number) => ((v % m) + m) % m;

// ---------- Background: deep space with glowing perspective grid, particles, light rays ----------
const Particles: React.FC<{ cam: number }> = ({ cam }) => {
  const f = useCurrentFrame();
  return (
    <>
      {new Array(70).fill(0).map((_, i) => {
        const depth = 0.35 + random(`d${i}`) * 0.9; // nearer particles move more with the camera
        const x = wrap(random(`x${i}`) * 2100 - cam * depth, 2100) - 90;
        const speed = 0.2 + random(`s${i}`) * 0.6;
        const y = 1080 - ((random(`y${i}`) * 1200 + f * speed) % 1200);
        const size = 2 + random(`r${i}`) * 5;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(f / (20 + random(`t${i}`) * 40) + i));
        const col = i % 5 === 0 ? C.amber : i % 3 === 0 ? C.sage : C.cream;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x + Math.sin(f / 60 + i) * 14,
              top: y,
              width: size,
              height: size,
              borderRadius: "50%",
              background: col,
              opacity: 0.55 * tw,
              boxShadow: `0 0 ${size * 3}px ${col}`,
            }}
          />
        );
      })}
    </>
  );
};

// Each chapter gets its own palette + floor motif so long videos don't feel samey.
const LOOKS = [
  { base: "#243049", blobs: [C.sage, C.amber, "#4F6FA0"], motif: "grid" },
  { base: "#2E2740", blobs: ["#B07BC0", C.amber, "#5B4F9A"], motif: "dots" },
  { base: "#1E3A3A", blobs: ["#5FB3A1", C.sage, "#2F6F80"], motif: "rings" },
  { base: "#3A2A22", blobs: [C.amber, "#D9774B", "#7A5A3A"], motif: "lines" },
  { base: "#1F2E4A", blobs: ["#6FA8DC", C.sage, "#34507A"], motif: "grid" },
  { base: "#2B3326", blobs: [C.sage, "#C9B458", "#4E6B45"], motif: "dots" },
] as const;

const Motif: React.FC<{ kind: string; tint: string; cam: number }> = ({ kind, tint, cam }) => {
  const f = useCurrentFrame();
  if (kind === "grid") {
    const shift = (f * 1.2) % 80;
    const side = wrap(-cam * 0.55, 80);
    return (
      <div style={{ position: "absolute", left: -600, right: -600, bottom: -40, height: 560, perspective: 600, overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: "rotateX(72deg)",
            transformOrigin: "50% 100%",
            backgroundImage: `linear-gradient(${tint}59 2px, transparent 2px), linear-gradient(90deg, ${tint}59 2px, transparent 2px)`,
            backgroundSize: "80px 80px",
            backgroundPosition: `${side}px ${shift}px`,
            maskImage: "linear-gradient(to top, black 10%, transparent 85%)",
            WebkitMaskImage: "linear-gradient(to top, black 10%, transparent 85%)",
          }}
        />
      </div>
    );
  }
  if (kind === "dots") {
    return (
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(${tint}40 2px, transparent 2.5px)`,
          backgroundSize: "44px 44px",
          backgroundPosition: `${wrap(f * 0.4 - cam * 0.45, 44)}px ${(f * 0.25) % 44}px`,
          maskImage: "radial-gradient(ellipse at 50% 60%, black 0%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at 50% 60%, black 0%, transparent 75%)",
        }}
      />
    );
  }
  if (kind === "rings") {
    const r0 = (f * 1.5) % 160;
    return (
      <AbsoluteFill
        style={{
          backgroundImage: `repeating-radial-gradient(circle at 50% 120%, transparent 0 ${r0}px, ${tint}2E ${r0}px ${r0 + 2}px, transparent ${r0 + 2}px 160px)`,
          maskImage: "linear-gradient(to top, black 0%, transparent 80%)",
          WebkitMaskImage: "linear-gradient(to top, black 0%, transparent 80%)",
        }}
      />
    );
  }
  // diagonal lines
  return (
    <AbsoluteFill
      style={{
        backgroundImage: `repeating-linear-gradient(135deg, ${tint}1F 0 2px, transparent 2px 64px)`,
        backgroundPosition: `${wrap(f * 0.6 - cam * 0.45, 90)}px 0`,
        maskImage: "radial-gradient(ellipse at 50% 50%, black 0%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at 50% 50%, black 0%, transparent 80%)",
      }}
    />
  );
};

const Background: React.FC<{ look?: number; cam?: number }> = ({ look = 0, cam = 0 }) => {
  const f = useCurrentFrame();
  const L = LOOKS[look % LOOKS.length];
  const blob = (x: number, y: number, r: number, color: string, speed: number, phase: number, op = 0.35) => {
    const dx = Math.sin(f / speed + phase) * 140;
    const dy = Math.cos(f / (speed * 1.3) + phase) * 90;
    return (
      <div
        style={{
          position: "absolute",
          left: x + dx - r,
          top: y + dy - r,
          width: r * 2,
          height: r * 2,
          borderRadius: "50%",
          background: color,
          filter: "blur(140px)",
          opacity: op,
        }}
      />
    );
  };
  const rot = f / 9;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, ${L.base} 0%, ${C.slate} 45%, #0B0F16 100%)`, overflow: "hidden" }}>
      {blob(350, 280, 400, L.blobs[0], 140, look, 0.3)}
      {blob(1600, 780, 440, L.blobs[1], 170, 2 + look, 0.32)}
      {blob(1250, 120, 320, L.blobs[2], 120, 4 + look, 0.4)}
      <div
        style={{
          position: "absolute",
          left: 960 - 1400,
          top: -1400,
          width: 2800,
          height: 2800,
          background: `repeating-conic-gradient(from ${rot}deg at 50% 50%, rgba(244,241,234,0.05) 0deg 4deg, transparent 4deg 18deg)`,
          maskImage: "radial-gradient(circle at 50% 50%, black 0%, transparent 60%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 0%, transparent 60%)",
        }}
      />
      <Motif kind={L.motif} tint={L.blobs[0]} cam={cam} />
      <Particles cam={cam} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.6) 100%)" }} />
      <AbsoluteFill
        style={{
          opacity: 0.05,
          backgroundImage:
            "repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, #fff 0 1px, transparent 1px 3px)",
        }}
      />
    </AbsoluteFill>
  );
};

// Chapter backgrounds cross-fade over BG_FADE frames at each chapter start
const BG_FADE = 20;
const ChapterBackgrounds: React.FC<{ scenes: Scene[]; cam: number }> = ({ scenes, cam }) => {
  const ranges: { from: number; to: number }[] = [];
  let t = 0;
  scenes.forEach((sc, i) => {
    if (i === 0 || sc.section) ranges.push({ from: t, to: t });
    t += sc.frames;
    ranges[ranges.length - 1].to = t;
  });
  return (
    <>
      {ranges.map((r, k) => (
        <Sequence key={k} from={r.from} durationInFrames={r.to - r.from + (k < ranges.length - 1 ? BG_FADE : 0)}>
          <FadeIn on={k > 0}>
            <Background look={k} cam={cam} />
          </FadeIn>
        </Sequence>
      ))}
    </>
  );
};

const FadeIn: React.FC<{ on: boolean; children: React.ReactNode }> = ({ on, children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: on ? interpolate(f, [0, BG_FADE], [0, 1], { extrapolateRight: "clamp" }) : 1 }}>{children}</AbsoluteFill>;
};

// ---------- Karaoke captions: current word lights up ----------
const Captions: React.FC<{ text: string; frames: number }> = ({ text, frames }) => {
  const f = useCurrentFrame();
  const words = text.split(/\s+/).filter(Boolean);
  const chunks: string[][] = [];
  let cur: string[] = [];
  for (const w of words) {
    cur.push(w);
    if (cur.join(" ").length > 38 || (/[.?!;:]$/.test(w)) || (/,$/.test(w) && cur.join(" ").length > 16)) {
      chunks.push(cur);
      cur = [];
    }
  }
  if (cur.length) chunks.push(cur);
  const weight = (w: string) => w.length + 2 + (/[.?!]$/.test(w) ? 6 : /[,;:]$/.test(w) ? 3 : 0);
  const total = words.reduce((s, w) => s + weight(w), 0) || 1;
  const usable = frames - 14;
  let acc = 0;
  let ci = chunks.length - 1;
  let wi = 0;
  let found = false;
  for (let i = 0; i < chunks.length && !found; i++) {
    for (let j = 0; j < chunks[i].length; j++) {
      acc += (weight(chunks[i][j]) / total) * usable;
      if (f < acc) {
        ci = i;
        wi = j;
        found = true;
        break;
      }
    }
  }
  if (!found) wi = chunks[ci].length - 1;
  return (
    <div style={{ position: "absolute", bottom: 112, width: "100%", textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 58, lineHeight: 1.25 }}>
      <span style={{ background: "rgba(11,15,22,0.7)", padding: "10px 28px", borderRadius: 16, boxShadow: "0 10px 30px rgba(0,0,0,0.4)" }}>
        {chunks[ci].map((w, j) => (
          <span
            key={j}
            style={{
              color: j === wi ? "#F6D9A6" : C.cream,
              margin: "0 8px",
            }}
          >
            {w}
          </span>
        ))}
      </span>
    </div>
  );
};

// ---------- Light sweep at each cut ----------
const Sweep: React.FC = () => {
  const f = useCurrentFrame();
  // a soft glint across chapter cards only (a flash on every cut reads as a template)
  const x = interpolate(f, [4, 26], [-500, 2300], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const o = interpolate(f, [4, 12, 26], [0, 0.4, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: -200,
        left: x,
        width: 260,
        height: 1500,
        transform: "rotate(18deg)",
        background: "linear-gradient(90deg, transparent, rgba(244,241,234,0.35), rgba(232,163,61,0.3), transparent)",
        filter: "blur(30px)",
        opacity: o,
      }}
    />
  );
};

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// A scene lives for frames + OVL: [0, frames) is its own time (voice-locked), and
// [frames, frames + OVL) is its exit while the next scene enters on top.
const SceneShell: React.FC<{ scene: Scene; index: number; enterKind: Kind; exitKind: Kind | "end" }> = ({
  scene,
  index,
  enterKind,
  exitKind,
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const T = scene.frames;
  const ein = ease(f / OVL);
  const eout = ease((f - T) / OVL);
  const bump = (t: number) => (t > 0 && t < 1 ? Math.sin(Math.PI * t) : 0); // peaks mid-move
  let x = 0;
  let y = 0;
  let scale = 1;
  let blur = 0;
  let opacity = 1;
  if (enterKind === "none") {
    const enter = spring({ frame: f, fps, config: { damping: 200 } });
    opacity *= interpolate(f, [0, FADE], [0, 1], CLAMP);
    blur += interpolate(f, [0, FADE], [10, 0], CLAMP);
    y += (1 - enter) * 30;
    scale *= 0.96 + 0.04 * enter;
  } else if (enterKind === "pan") {
    x += PAN * (1 - ein);
    opacity *= interpolate(f, [OVL * 0.35, OVL * 0.9], [0, 1], CLAMP);
    blur += 5 * bump(f / OVL);
  } else {
    scale *= 0.84 + 0.16 * ein;
    opacity *= interpolate(f, [OVL * 0.35, OVL * 0.9], [0, 1], CLAMP);
    blur += 9 * (1 - ein);
  }
  if (exitKind === "end") {
    opacity *= interpolate(f, [T - FADE, T], [1, 0], CLAMP);
  } else if (exitKind === "pan") {
    x -= PAN * eout;
    opacity *= interpolate(f, [T, T + OVL * 0.45], [1, 0], CLAMP);
    blur += 5 * bump((f - T) / OVL);
  } else if (exitKind === "zoom") {
    scale *= 1 + 0.28 * eout;
    opacity *= interpolate(f, [T, T + OVL * 0.45], [1, 0], CLAMP);
    blur += 9 * eout;
  }
  // constant slow camera push-in with alternating drift; keeps going through the exit
  const push = 1 + 0.06 * (f / T);
  const dir = index % 2 === 0 ? 1 : -1;
  const drift = 18 * dir * (f / T);
  const capOpacity = f < T ? interpolate(f, [0, 4], [0, 1], CLAMP) : 0;
  return (
    <AbsoluteFill>
      {scene.audio ? <Audio src={staticFile(scene.audio)} /> : null}
      <AbsoluteFill
        style={{
          opacity,
          transform: `translate(${x + drift}px, ${y}px) scale(${push * scale})`,
          filter: blur > 0.1 ? `blur(${blur.toFixed(2)}px)` : undefined,
        }}
      >
        <SceneView scene={scene} />
      </AbsoluteFill>
      {scene.caption && capOpacity > 0 ? (
        <AbsoluteFill style={{ opacity: capOpacity * (exitKind === "end" ? opacity : 1) }}>
          <Captions text={scene.caption} frames={T} />
        </AbsoluteFill>
      ) : null}
      {scene.type === "chapter" && index > 0 ? <Sweep /> : null}
    </AbsoluteFill>
  );
};

// ---------- Roadmap strip (format from the mr miro study) ----------
// Every chapter named along the bottom; the current one bright with its bar filling,
// past ones done, future ones dim. Viewers always know where they are and what's left.
export const chapterRanges = (scenes: Scene[]) => {
  const out: { label: string; from: number; to: number }[] = [];
  let t = 0;
  scenes.forEach((sc, i) => {
    if (i === 0 || sc.section) out.push({ label: sc.tag ?? sc.section ?? "Intro", from: t, to: t });
    t += sc.frames;
    out[out.length - 1].to = t;
  });
  return out;
};

const Roadmap: React.FC<{ scenes: Scene[] }> = ({ scenes }) => {
  const f = useCurrentFrame();
  const chapters = chapterRanges(scenes);
  const show = interpolate(f, [10, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: 90, right: 90, bottom: 16, display: "flex", gap: 18, opacity: show }}>
      {chapters.map((c, i) => {
        const p = Math.max(0, Math.min(1, (f - c.from) / (c.to - c.from)));
        const now = f >= c.from && f < c.to;
        const done = f >= c.to;
        return (
          <div key={i} style={{ flex: `${c.to - c.from} 1 0`, minWidth: 0 }}>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 16, letterSpacing: 3, whiteSpace: "nowrap", marginBottom: 8,
              color: now ? C.cream : done ? C.sage : C.muted, opacity: now ? 0.95 : done ? 0.6 : 0.4 }}>
              <span style={{ color: now ? C.amber : undefined, marginRight: 10 }}>{String(i + 1).padStart(2, "0")}</span>
              {c.label.toUpperCase()}
            </div>
            <div style={{ height: 4, borderRadius: 2, background: "rgba(244,241,234,0.12)", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${p * 100}%`, background: now ? C.amber : C.sage, opacity: now ? 1 : 0.7,
                boxShadow: now ? `0 0 12px ${C.amber}` : undefined }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const Episode: React.FC<{ data: EpisodeData }> = ({ data }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  let start = 0;
  return (
    <AbsoluteFill>
      <ChapterBackgrounds scenes={data.scenes} cam={cameraX(data.scenes, f)} />
      {/* Preview audio only: the final render is muted and tools/mix.py builds the
          real soundtrack (ducking, loudness, 48 kHz) from the same timeline. */}
      {data.music ? <Audio src={staticFile(data.music)} volume={0.12} /> : null}
      {(data.sfx ?? []).map((c, i) => (
        <Sequence key={`sfx${i}`} from={c.frame} durationInFrames={45}>
          <Audio src={staticFile(c.file)} volume={c.volume} />
        </Sequence>
      ))}
      {data.scenes.map((s, i) => {
        const from = start;
        start += s.frames;
        const last = i === data.scenes.length - 1;
        return (
          <Sequence key={i} from={from} durationInFrames={s.frames + (last ? 0 : OVL)}>
            <SceneShell
              scene={s}
              index={i}
              enterKind={transitionInto(data.scenes, i)}
              exitKind={last ? "end" : transitionInto(data.scenes, i + 1)}
            />
          </Sequence>
        );
      })}
      {chapterRanges(data.scenes).length > 1 ? (
        <Roadmap scenes={data.scenes} />
      ) : (
        <div style={{ position: "absolute", bottom: 0, left: 0, height: 6, width: `${(f / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${C.sage}, ${C.amber})`, boxShadow: `0 0 16px ${C.amber}` }} />
      )}
      <div style={{ position: "absolute", top: 50, right: 90, fontFamily: SANS, fontWeight: 800, fontSize: 24, color: C.cream, opacity: 0.55, letterSpacing: 1 }}>
        HUSHWORK
      </div>
    </AbsoluteFill>
  );
};
