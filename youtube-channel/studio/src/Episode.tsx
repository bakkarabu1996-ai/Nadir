import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, SANS } from "./theme";
import type { EpisodeData, Scene } from "./types";
import { SceneView } from "./scenes";

const FADE = 12;

const Background: React.FC = () => {
  const f = useCurrentFrame();
  const blob = (x: number, y: number, r: number, color: string, speed: number, phase: number) => {
    const dx = Math.sin(f / speed + phase) * 120;
    const dy = Math.cos(f / (speed * 1.3) + phase) * 80;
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
          opacity: 0.35,
        }}
      />
    );
  };
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 30% 20%, ${C.slate}, ${C.slateDeep})`, overflow: "hidden" }}>
      {blob(350, 300, 380, C.sage, 140, 0)}
      {blob(1600, 800, 420, C.amber, 170, 2)}
      {blob(1300, 150, 300, "#5B7A9A", 120, 4)}
      {/* fine grain */}
      <AbsoluteFill
        style={{
          opacity: 0.06,
          backgroundImage:
            "repeating-linear-gradient(0deg, #fff 0 1px, transparent 1px 3px), repeating-linear-gradient(90deg, #fff 0 1px, transparent 1px 3px)",
        }}
      />
    </AbsoluteFill>
  );
};

const Captions: React.FC<{ text: string; frames: number }> = ({ text, frames }) => {
  const f = useCurrentFrame();
  // Split narration into short chunks and spread them by character length.
  const words = text.split(/\s+/);
  const chunks: string[] = [];
  let cur: string[] = [];
  for (const w of words) {
    cur.push(w);
    if (cur.join(" ").length > 42 || /[.?!,;:]$/.test(w)) {
      chunks.push(cur.join(" "));
      cur = [];
    }
  }
  if (cur.length) chunks.push(cur.join(" "));
  const totalChars = chunks.reduce((s, c) => s + c.length, 0) || 1;
  const usable = frames - 10;
  let acc = 0;
  let idx = chunks.length - 1;
  for (let i = 0; i < chunks.length; i++) {
    acc += (chunks[i].length / totalChars) * usable;
    if (f < acc) {
      idx = i;
      break;
    }
  }
  return (
    <div
      style={{
        position: "absolute",
        bottom: 70,
        width: "100%",
        textAlign: "center",
        fontFamily: SANS,
        fontWeight: 600,
        fontSize: 40,
        color: C.cream,
        textShadow: "0 2px 12px rgba(0,0,0,0.6)",
      }}
    >
      <span style={{ background: "rgba(20,25,34,0.55)", padding: "8px 22px", borderRadius: 14 }}>{chunks[idx]}</span>
    </div>
  );
};

const SceneShell: React.FC<{ scene: Scene; index: number; count: number }> = ({ scene, index, count }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(f, [0, FADE, scene.frames - FADE, scene.frames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lift = spring({ frame: f, fps, config: { damping: 200 } });
  return (
    <AbsoluteFill style={{ opacity }}>
      {scene.audio ? <Audio src={staticFile(scene.audio)} /> : null}
      <AbsoluteFill style={{ transform: `translateY(${(1 - lift) * 30}px)` }}>
        <SceneView scene={scene} />
      </AbsoluteFill>
      {scene.section ? (
        <div style={{ position: "absolute", top: 60, left: 90, fontFamily: SANS, fontWeight: 600, fontSize: 24, letterSpacing: 4, color: C.sage }}>
          {scene.section.toUpperCase()}
        </div>
      ) : null}
      {scene.caption ? <Captions text={scene.caption} frames={scene.frames} /> : null}
      <div style={{ position: "absolute", top: 54, right: 90, fontFamily: SANS, fontSize: 22, color: C.muted }}>
        {index + 1} / {count}
      </div>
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
      {data.music ? <Audio src={staticFile(data.music)} volume={0.13} /> : null}
      {data.scenes.map((s, i) => {
        const from = start;
        start += s.frames;
        return (
          <Sequence key={i} from={from} durationInFrames={s.frames}>
            <SceneShell scene={s} index={i} count={data.scenes.length} />
          </Sequence>
        );
      })}
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 6, width: `${(f / durationInFrames) * 100}%`, background: C.amber }} />
      <div style={{ position: "absolute", bottom: 26, left: 90, fontFamily: SANS, fontWeight: 600, fontSize: 22, color: C.sage, opacity: 0.8 }}>
        Hushwork
      </div>
    </AbsoluteFill>
  );
};
