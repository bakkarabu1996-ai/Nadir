// Data / info-graphic scenes. Every value shown must be real (AUTOMATION.md honesty rules);
// quoted numbers carry a `source`, shown bottom-left.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SANS, SERIF } from "./theme";

const PANEL: React.CSSProperties = {
  background: "rgba(20,25,34,0.82)",
  borderRadius: 28,
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "0 40px 120px rgba(0,0,0,0.5)",
};

const sp = (f: number, fps: number, delay = 0, damping = 18) => spring({ frame: f - delay, fps, config: { damping, mass: 0.8 } });
const fmt = (v: number) => (Math.abs(v) >= 100 ? Math.round(v).toLocaleString("en-GB") : (Math.round(v * 10) / 10).toLocaleString("en-GB"));
// count-up that lands on the exact value
const countUp = (f: number, value: number, from: number, to: number) => {
  const t = interpolate(f, [from, to], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const v = value * (1 - Math.pow(1 - t, 3));
  return t >= 1 ? value : Number.isInteger(value) ? Math.round(v) : v;
};

export const SourceTag: React.FC<{ source?: string }> = ({ source }) => {
  const f = useCurrentFrame();
  if (!source) return null;
  return (
    // bottom-right corner, clear of captions (centre) and of every scene's panels
    <div style={{ position: "absolute", right: 90, bottom: 84, textAlign: "right", fontFamily: SANS, fontSize: 20, color: C.muted, opacity: interpolate(f, [10, 24], [0, 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), letterSpacing: 0.5 }}>
      Source: {source}
    </div>
  );
};

const Heading: React.FC<{ text?: string; delay?: number }> = ({ text, delay = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!text) return null;
  const s = sp(f, fps, delay, 22);
  return (
    <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 64, color: C.cream, marginBottom: 44, opacity: s, transform: `translateY(${(1 - s) * 24}px)`, textAlign: "center", maxWidth: 1600, textWrap: "balance" }}>
      {text}
    </div>
  );
};

// ---------- Horizontal bars ----------
export const Bars: React.FC<{ heading: string; bars: { label: string; value: number }[]; unit?: string; highlight?: number; frames: number }> = ({ heading, bars, unit = "", highlight, frames }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = Math.max(...bars.map((b) => b.value), 1);
  const gap = Math.max(8, Math.floor((frames * 0.5) / Math.max(1, bars.length)));
  const rowH = bars.length > 4 ? 78 : 100;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", paddingBottom: 90 }}>
      <Heading text={heading} />
      <div style={{ ...PANEL, padding: "44px 56px", width: 1500, opacity: sp(f, fps, 0, 20) }}>
        {bars.map((b, i) => {
          const d = 10 + i * gap;
          const p = interpolate(f, [d, d + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const e = 1 - Math.pow(1 - p, 3);
          const hl = highlight === undefined ? i === bars.findIndex((x) => x.value === max) : i === highlight;
          const col = hl ? C.amber : C.sage;
          return (
            <div key={i} style={{ display: "flex", alignItems: "center", height: rowH, opacity: Math.min(1, p * 3) }}>
              <div style={{ width: 360, fontFamily: SANS, fontWeight: 600, fontSize: 34, color: C.cream, paddingRight: 24, textAlign: "right", lineHeight: 1.1 }}>{b.label}</div>
              <div style={{ flex: 1, height: rowH * 0.56, background: "rgba(255,255,255,0.05)", borderRadius: 12, position: "relative" }}>
                <div style={{ width: `${(b.value / max) * 100 * e}%`, height: "100%", borderRadius: 12, background: `linear-gradient(90deg, ${col}99, ${col})`, boxShadow: hl ? `0 0 30px ${col}88` : undefined }} />
              </div>
              <div style={{ width: 200, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: hl ? C.amber : C.cream, paddingLeft: 24 }}>
                {fmt(countUp(f, b.value, d, d + 30))}{unit}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Stat tiles ----------
export const Stats: React.FC<{ heading?: string; stats: { value: number; label: string; prefix?: string; suffix?: string }[]; frames: number }> = ({ heading, stats, frames }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gap = Math.max(8, Math.floor((frames * 0.4) / Math.max(1, stats.length)));
  const w = stats.length <= 2 ? 620 : stats.length === 3 ? 470 : 380;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", paddingBottom: 90 }}>
      <Heading text={heading} />
      <div style={{ display: "flex", gap: 36 }}>
        {stats.map((s, i) => {
          const d = 8 + i * gap;
          const p = sp(f, fps, d, 15);
          return (
            <div key={i} style={{ ...PANEL, width: w, height: 330, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", opacity: p, transform: `translateY(${(1 - p) * 60}px)`, borderTop: `6px solid ${i % 2 ? C.sage : C.amber}` }}>
              <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: stats.length >= 4 ? 96 : 120, color: i % 2 ? C.sage : C.amber, lineHeight: 1 }}>
                {s.prefix ?? ""}{fmt(countUp(f, s.value, d + 4, d + 40))}{s.suffix ?? ""}
              </div>
              <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 32, color: C.cream, marginTop: 22, textAlign: "center", padding: "0 24px", lineHeight: 1.2 }}>{s.label}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Waffle grid: `filled` of `total` ----------
export const Waffle: React.FC<{ heading: string; total: number; filled: number; label?: string; frames: number }> = ({ heading, total, filled, label, frames }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = Math.max(1, Math.min(100, total));
  const cols = Math.min(n, 10);
  const cell = n <= 10 ? 120 : n <= 20 ? 96 : n <= 50 ? 66 : 50;
  const per = Math.max(1, Math.floor((frames * 0.45) / n));
  const fillStart = 10 + n * Math.min(per, 2) + 6;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", paddingBottom: 90 }}>
      <Heading text={heading} />
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${cell}px)`, gap: cell * 0.18 }}>
        {new Array(n).fill(0).map((_, i) => {
          const appear = sp(f, fps, 10 + i * Math.min(per, 2), 16);
          const lit = i < filled ? interpolate(f, [fillStart + i * per, fillStart + i * per + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
          return (
            <div
              key={i}
              style={{
                width: cell,
                height: cell,
                borderRadius: cell * 0.18,
                transform: `scale(${appear})`,
                background: lit > 0 ? `rgba(232,163,61,${0.25 + 0.75 * lit})` : "rgba(255,255,255,0.06)",
                border: `2px solid ${lit > 0 ? C.amber : "rgba(255,255,255,0.14)"}`,
                boxShadow: lit > 0.5 ? `0 0 24px rgba(232,163,61,${0.5 * lit})` : undefined,
              }}
            />
          );
        })}
      </div>
      {label ? (
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 44, color: C.cream, marginTop: 46, opacity: sp(f, fps, fillStart + filled * per, 20) }}>
          <span style={{ color: C.amber }}>{filled}</span> of {total} {label}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- Timeline ----------
export const Timeline: React.FC<{ heading: string; points: { when: string; what: string }[]; highlight?: number; frames: number }> = ({ heading, points, highlight, frames }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const W = 1560;
  const n = points.length;
  const gap = Math.max(10, Math.floor((frames * 0.65) / Math.max(1, n)));
  const line = interpolate(f, [8, 8 + gap * n], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", paddingBottom: 90 }}>
      <Heading text={heading} />
      <div style={{ position: "relative", width: W, height: 380 }}>
        <div style={{ position: "absolute", left: 0, top: 170, height: 6, width: W, background: "rgba(255,255,255,0.08)", borderRadius: 3 }} />
        <div style={{ position: "absolute", left: 0, top: 170, height: 6, width: W * line, background: `linear-gradient(90deg, ${C.sage}, ${C.amber})`, borderRadius: 3, boxShadow: `0 0 16px ${C.amber}` }} />
        {points.map((p, i) => {
          const x = n === 1 ? W / 2 : (i / (n - 1)) * (W - 160) + 80;
          const d = 8 + i * gap;
          const s = sp(f, fps, d, 14);
          const hl = i === (highlight ?? n - 1);
          const up = i % 2 === 0;
          return (
            <div key={i} style={{ position: "absolute", left: x - 170, width: 340, top: 0, height: 380, opacity: s }}>
              <div style={{ position: "absolute", left: 170 - 20, top: 153, width: 40, height: 40, borderRadius: "50%", background: hl ? C.amber : C.slate, border: `5px solid ${hl ? C.amber : C.sage}`, transform: `scale(${s})`, boxShadow: hl ? `0 0 30px ${C.amber}` : undefined }} />
              <div style={{ position: "absolute", width: 340, textAlign: "center", textWrap: "balance", top: up ? 40 : 222, transform: `translateY(${(1 - s) * (up ? 20 : -20)}px)` }}>
                <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 30, color: hl ? C.amber : C.sage, letterSpacing: 1 }}>{p.when}</div>
                <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 30, color: C.cream, marginTop: 8, lineHeight: 1.2 }}>{p.what}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- A vs B ----------
export const Compare: React.FC<{ heading?: string; left: { title: string; items: string[] }; right: { title: string; items: string[] }; winner?: "left" | "right"; frames: number }> = ({ heading, left, right, winner, frames }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rows = Math.max(left.items.length, right.items.length);
  const gap = Math.max(8, Math.floor((frames * 0.55) / Math.max(1, rows * 2)));
  const col = (side: { title: string; items: string[] }, which: "left" | "right", base: number) => {
    const win = winner === which;
    const s = sp(f, fps, base, 18);
    return (
      <div style={{ ...PANEL, width: 700, padding: "36px 44px", opacity: s, transform: `translateX(${(1 - s) * (which === "left" ? -80 : 80)}px)`, border: win ? `3px solid ${C.amber}` : PANEL.border, boxShadow: win ? `0 0 60px rgba(232,163,61,0.35), ${PANEL.boxShadow}` : PANEL.boxShadow }}>
        <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 52, color: win ? C.amber : C.cream, marginBottom: 26 }}>{side.title}</div>
        {side.items.map((it, i) => {
          const p = sp(f, fps, base + 10 + i * gap * 2, 18);
          return (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", marginBottom: 20, opacity: p, transform: `translateY(${(1 - p) * 16}px)` }}>
              <div style={{ width: 14, height: 14, borderRadius: 4, background: win ? C.amber : C.sage, marginTop: 16, marginRight: 20, flexShrink: 0 }} />
              <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 36, color: C.cream, lineHeight: 1.25 }}>{it}</div>
            </div>
          );
        })}
      </div>
    );
  };
  const vs = sp(f, fps, 6, 10);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", paddingBottom: 90 }}>
      <Heading text={heading} />
      <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
        {col(left, "left", 4)}
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 40, color: C.slateDeep, background: C.cream, width: 90, height: 90, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${vs})`, flexShrink: 0 }}>VS</div>
        {col(right, "right", 4 + gap)}
      </div>
    </AbsoluteFill>
  );
};

// ---------- Progress ring ----------
export const Progress: React.FC<{ heading: string; value: number; max: number; label?: string; suffix?: string; frames: number }> = ({ heading, value, max, label, suffix = "", frames }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const R = 210, SW = 34;
  const frac = Math.max(0, Math.min(1, value / Math.max(1e-9, max)));
  const t = interpolate(f, [10, Math.min(frames - 15, 70)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const e = 1 - Math.pow(1 - t, 3);
  const circ = 2 * Math.PI * R;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", paddingBottom: 90 }}>
      <Heading text={heading} />
      <div style={{ position: "relative", width: R * 2 + SW * 2, height: R * 2 + SW * 2, opacity: sp(f, fps, 0, 20) }}>
        <svg width={R * 2 + SW * 2} height={R * 2 + SW * 2} style={{ transform: "rotate(-90deg)" }}>
          <circle cx={R + SW} cy={R + SW} r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={SW} />
          <circle cx={R + SW} cy={R + SW} r={R} fill="none" stroke={C.amber} strokeWidth={SW} strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - frac * e)} style={{ filter: `drop-shadow(0 0 14px ${C.amber})` }} />
        </svg>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
          <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 130, color: C.cream, lineHeight: 1 }}>{fmt(countUp(f, value, 10, Math.min(frames - 15, 70)))}{suffix}</div>
          {suffix === "%" && max === 100 ? null : <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 32, color: C.muted, marginTop: 10 }}>of {fmt(max)}{suffix}</div>}
        </div>
      </div>
      {label ? <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 42, color: C.cream, marginTop: 34, opacity: sp(f, fps, 30, 20) }}>{label}</div> : null}
    </AbsoluteFill>
  );
};

// ---------- Before → after ----------
export const Delta: React.FC<{ heading?: string; from: { value: number; when: string }; to: { value: number; when: string }; prefix?: string; suffix?: string; unit?: string; frames: number }> = ({ heading, from, to, prefix = "", suffix = "", unit, frames }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = sp(f, fps, 6, 16);
  const arrow = interpolate(f, [22, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const b = sp(f, fps, 34, 13);
  const pct = from.value !== 0 ? ((to.value - from.value) / Math.abs(from.value)) * 100 : null;
  const up = to.value >= from.value;
  const big = (v: number, col: string, p: number, start: number) => (
    <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 150, color: col, lineHeight: 1, opacity: p, transform: `translateY(${(1 - p) * 40}px)` }}>
      {prefix}{fmt(start < 0 ? v : countUp(f, v, start, start + 36))}{suffix}
    </div>
  );
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column", paddingBottom: 90 }}>
      <Heading text={heading} />
      <div style={{ display: "flex", alignItems: "center", gap: 60 }}>
        <div style={{ textAlign: "center" }}>
          {big(from.value, C.cream, a, -1)}
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 34, color: C.muted, marginTop: 16, opacity: a }}>{from.when}</div>
        </div>
        <svg width={180} height={80} style={{ opacity: arrow }}>
          <path d={`M10 40 L${10 + 150 * arrow} 40`} stroke={C.amber} strokeWidth={12} strokeLinecap="round" />
          <path d="M130 14 L166 40 L130 66" fill="none" stroke={C.amber} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={arrow > 0.9 ? 1 : 0} />
        </svg>
        <div style={{ textAlign: "center" }}>
          {big(to.value, C.amber, b, 34)}
          <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 34, color: C.muted, marginTop: 16, opacity: b }}>{to.when}</div>
        </div>
      </div>
      {pct !== null && frames > 60 ? (
        <div style={{ marginTop: 40, fontFamily: SANS, fontWeight: 800, fontSize: 40, color: up ? C.sage : "#E2725B", opacity: sp(f, fps, 60, 20) }}>
          {up ? "▲" : "▼"} {Math.abs(Math.round(pct)).toLocaleString("en-GB")}%{unit ? ` ${unit}` : ""}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------- Chapter card ----------
export const ChapterCard: React.FC<{ number: number; title: string }> = ({ number, title }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = sp(f, fps, 4, 20);
  const line = interpolate(f, [8, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <div style={{ position: "absolute", fontFamily: SERIF, fontWeight: 800, fontSize: 620, color: "rgba(244,241,234,0.05)", lineHeight: 1, transform: `scale(${1.15 - 0.15 * s})` }}>
        {String(number).padStart(2, "0")}
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 30, letterSpacing: 10, color: C.amber, opacity: s }}>CHAPTER {number}</div>
      <div style={{ width: 520 * line, height: 4, background: `linear-gradient(90deg, transparent, ${C.amber}, transparent)`, margin: "26px 0" }} />
      <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 104, color: C.cream, textAlign: "center", maxWidth: 1500, lineHeight: 1.05, textWrap: "balance", opacity: s, transform: `translateY(${(1 - s) * 30}px)` }}>{title}</div>
    </AbsoluteFill>
  );
};

// ---------- Source / citation card ----------
export const SourceCard: React.FC<{ publisher: string; quote: string; date?: string; url?: string }> = ({ publisher, quote, date, url }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = sp(f, fps, 0, 18);
  const words = quote.split(" ");
  const hlFrom = 14;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 90 }}>
      <div style={{ ...PANEL, width: 1380, padding: "56px 70px", opacity: s, transform: `translateY(${(1 - s) * 50}px) rotate(${(1 - s) * -1.5}deg)`, background: "rgba(244,241,234,0.96)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 30 }}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 34, color: C.slateDeep, letterSpacing: 1 }}>{publisher.toUpperCase()}</div>
          {date ? <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 26, color: "#6B7280" }}>{date}</div> : null}
        </div>
        <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: quote.length < 90 ? 58 : 48, color: C.slateDeep, lineHeight: 1.3 }}>
          {words.map((w, i) => {
            const p = interpolate(f, [hlFrom + i * 2, hlFrom + i * 2 + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <span key={i} style={{ backgroundImage: `linear-gradient(transparent 58%, rgba(232,163,61,${0.55 * p}) 58%)`, marginRight: "0.25em" }}>
                {w}
              </span>
            );
          })}
        </div>
        {url ? <div style={{ fontFamily: SANS, fontSize: 24, color: "#6B7280", marginTop: 30 }}>{url}</div> : null}
      </div>
    </AbsoluteFill>
  );
};
