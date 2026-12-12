import React from "react";
import {
  AbsoluteFill,
  Audio,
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

// ---------- Background: deep space with glowing perspective grid, particles, light rays ----------
const Particles: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <>
      {new Array(70).fill(0).map((_, i) => {
        const x = random(`x${i}`) * 1920;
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

const Grid: React.FC = () => {
  const f = useCurrentFrame();
  const shift = (f * 1.2) % 80;
  return (
    <div style={{ position: "absolute", left: -600, right: -600, bottom: -40, height: 560, perspective: 600, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: "rotateX(72deg)",
          transformOrigin: "50% 100%",
          backgroundImage: `linear-gradient(rgba(168,195,160,0.35) 2px, transparent 2px), linear-gradient(90deg, rgba(168,195,160,0.35) 2px, transparent 2px)`,
          backgroundSize: "80px 80px",
          backgroundPosition: `0 ${shift}px`,
          maskImage: "linear-gradient(to top, black 10%, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to top, black 10%, transparent 85%)",
        }}
      />
    </div>
  );
};

const Background: React.FC = () => {
  const f = useCurrentFrame();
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
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 35%, #243049 0%, ${C.slate} 45%, #0B0F16 100%)`, overflow: "hidden" }}>
      {blob(350, 280, 400, C.sage, 140, 0, 0.3)}
      {blob(1600, 780, 440, C.amber, 170, 2, 0.32)}
      {blob(1250, 120, 320, "#4F6FA0", 120, 4, 0.4)}
      {/* slow light rays from the top */}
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
      <Grid />
      <Particles />
      {/* vignette + grain */}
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
    <div style={{ position: "absolute", bottom: 92, width: "100%", textAlign: "center", fontFamily: SANS, fontWeight: 700, fontSize: 58, lineHeight: 1.25 }}>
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
  const x = interpolate(f, [0, 14], [-700, 2400], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const o = interpolate(f, [0, 4, 14], [0, 0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: -200,
        left: x,
        width: 260,
        height: 1500,
        transform: "rotate(18deg)",
        background: "linear-gradient(90deg, transparent, rgba(244,241,234,0.55), rgba(232,163,61,0.45), transparent)",
        filter: "blur(30px)",
        opacity: o,
      }}
    />
  );
};

const SceneShell: React.FC<{ scene: Scene; index: number }> = ({ scene, index }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(f, [0, FADE, scene.frames - FADE, scene.frames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enter = spring({ frame: f, fps, config: { damping: 200 } });
  // constant slow camera push-in, alternating drift direction
  const push = interpolate(f, [0, scene.frames], [1.0, 1.06]);
  const dir = index % 2 === 0 ? 1 : -1;
  const drift = interpolate(f, [0, scene.frames], [0, 18 * dir]);
  const blurIn = interpolate(f, [0, FADE], [10, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity }}>
      {scene.audio ? <Audio src={staticFile(scene.audio)} /> : null}
      <AbsoluteFill
        style={{
          transform: `translateX(${drift}px) translateY(${(1 - enter) * 30}px) scale(${push * (0.96 + 0.04 * enter)})`,
          filter: blurIn > 0.1 ? `blur(${blurIn}px)` : undefined,
        }}
      >
        <SceneView scene={scene} />
      </AbsoluteFill>
      {scene.section ? (
        <div
          style={{
            position: "absolute",
            top: 56,
            left: 90,
            display: "flex",
            alignItems: "center",
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 24,
            letterSpacing: 5,
            color: C.sage,
            opacity: interpolate(f, [6, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <div style={{ width: 40, height: 3, background: C.amber, marginRight: 16 }} />
          {scene.section.toUpperCase()}
        </div>
      ) : null}
      {scene.caption ? <Captions text={scene.caption} frames={scene.frames} /> : null}
      {index > 0 ? <Sweep /> : null}
    </AbsoluteFill>
  );
};

export const Episode: React.FC<{ data: EpisodeData }> = ({ data }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  let start = 0;
  return (
    <AbsoluteFill>
      <Background />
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
        return (
          <Sequence key={i} from={from} durationInFrames={s.frames}>
            <SceneShell scene={s} index={i} />
          </Sequence>
        );
      })}
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 6, width: `${(f / durationInFrames) * 100}%`, background: `linear-gradient(90deg, ${C.sage}, ${C.amber})`, boxShadow: `0 0 16px ${C.amber}` }} />
      <div style={{ position: "absolute", top: 50, right: 90, fontFamily: SANS, fontWeight: 800, fontSize: 24, color: C.cream, opacity: 0.55, letterSpacing: 1 }}>
        HUSHWORK
      </div>
    </AbsoluteFill>
  );
};
