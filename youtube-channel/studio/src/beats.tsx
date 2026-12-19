import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SANS } from "./theme";

// Rubber stamp for a verdict beat ("REJECTED", "FIRST VIEW"). Slams in, settles, stays.
// pos = centre of the stamp in frame pixels (1920x1080); default top-right. Put it in empty space
// next to what it labels, never over text: check the QA still.
export const Stamp: React.FC<{ text: string; at?: number; frames: number; pos?: [number, number] }> = ({ text, at, frames, pos }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = at ?? Math.round(frames * 0.45);
  const p = spring({ frame: f - start, fps, config: { damping: 11, stiffness: 180, mass: 0.6 } });
  if (f < start) return null;
  const shake = f - start < 8 ? Math.sin((f - start) * 2.4) * (8 - (f - start)) * 0.6 : 0;
  return (
    <div style={{ position: "absolute", ...(pos ? { left: pos[0], top: pos[1] } : { right: 170, top: 170 }), transform: `${pos ? "translate(-50%, -50%) " : ""}translate(${shake}px, ${shake * 0.4}px) rotate(-7deg) scale(${interpolate(p, [0, 1], [1.7, 1])})`,
      opacity: interpolate(f - start, [0, 3], [0, 1], { extrapolateRight: "clamp" }) }}>
      <div style={{ fontFamily: SANS, fontWeight: 900, fontSize: 64, letterSpacing: 4, color: C.amber, padding: "10px 30px",
        border: `7px solid ${C.amber}`, borderRadius: 14, background: "rgba(20,25,34,0.82)", boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
        textShadow: "0 0 1px rgba(0,0,0,0.3)" }}>
        {text.toUpperCase()}
      </div>
    </div>
  );
};

// "BENCHMARK 2/3" with progress dots, top-left, for list chapters.
export const Counter: React.FC<{ label: string; n: number; of: number }> = ({ label, n, of }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [4, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", top: 50, left: 90, opacity: o, fontFamily: SANS }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
        <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: 5, color: C.sage }}>{label.toUpperCase()}</span>
        <span style={{ fontWeight: 900, fontSize: 44, color: C.cream }}>{n}</span>
        <span style={{ fontWeight: 700, fontSize: 26, color: C.muted }}>/{of}</span>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        {Array.from({ length: of }, (_, i) => (
          <div key={i} style={{ width: i + 1 === n ? 34 : 14, height: 6, borderRadius: 3, background: i + 1 <= n ? C.amber : "rgba(244,241,234,0.18)" }} />
        ))}
      </div>
    </div>
  );
};

// Struck-out old idea, shown before the statement replaces it.
export const Strike: React.FC<{ text: string; frames: number }> = ({ text }) => {
  const f = useCurrentFrame();
  const line = interpolate(f, [12, 24], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const lift = interpolate(f, [26, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "relative", display: "inline-block", fontFamily: SANS, fontWeight: 800, fontSize: 40, letterSpacing: 3,
      color: C.muted, opacity: 1 - 0.45 * lift, marginBottom: 30, transform: `scale(${1 - 0.12 * lift})` }}>
      {text.toUpperCase()}
      <div style={{ position: "absolute", left: -6, top: "52%", height: 6, width: `calc(${line}% + 12px)`, background: C.amber, borderRadius: 3 }} />
    </div>
  );
};
