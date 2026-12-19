import React from "react";
import { AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SANS, SERIF } from "./theme";
import type { Scene } from "./types";
import { Bars, ChapterCard, Compare, Delta, Progress, SourceCard, SourceTag, Stats, Timeline, Waffle } from "./dataScenes";
import { Counter, Stamp, Strike } from "./beats";

const useSpring = (delay = 0, damping = 18) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - delay, fps, config: { damping, mass: 0.8 } });
};

export const HushIcon: React.FC<{ size?: number; color?: string; draw?: number }> = ({ size = 120, color = C.sage, draw = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100">
    <path
      d="M15 45 Q50 80 85 45"
      fill="none"
      stroke={color}
      strokeWidth={7}
      strokeLinecap="round"
      strokeDasharray={100}
      strokeDashoffset={100 * (1 - draw)}
    />
    {[[35, 62, 28, 78], [50, 67, 50, 85], [65, 62, 72, 78]].map(([x1, y1, x2, y2], i) => (
      <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={7} strokeLinecap="round" opacity={draw} />
    ))}
  </svg>
);

const Center: React.FC<{ children: React.ReactNode; pad?: number }> = ({ children, pad = 160 }) => (
  <AbsoluteFill style={{ justifyContent: "center", alignItems: "flex-start", padding: `0 ${pad}px`, flexDirection: "column" }}>
    {children}
  </AbsoluteFill>
);

const Title: React.FC<{ title: string; kicker?: string }> = ({ title, kicker }) => {
  const s = useSpring(4, 22);
  const d = useSpring(0, 30);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <HushIcon size={150} draw={d} />
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 800,
          fontSize: 104,
          color: C.cream,
          textAlign: "center",
          textWrap: "balance",
          maxWidth: 1500,
          lineHeight: 1.08,
          marginTop: 30,
          transform: `scale(${0.9 + 0.1 * s})`,
          opacity: s,
        }}
      >
        {title}
      </div>
      {kicker ? (
        <div style={{ fontFamily: SANS, fontSize: 38, color: C.sage, marginTop: 34, opacity: useSpring(18) }}>{kicker}</div>
      ) : null}
    </AbsoluteFill>
  );
};

const Statement: React.FC<{ text: string; highlight?: string[]; strike?: string; frames?: number }> = ({ text, highlight = [], strike, frames = 90 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  const hl = highlight.map((h) => h.toLowerCase());
  const size = text.length < 50 ? 92 : text.length < 100 ? 74 : 60;
  return (
    <Center>
      {strike ? <Strike text={strike} frames={frames} /> : null}
      <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: size, lineHeight: 1.2, color: C.cream, maxWidth: 1550, textWrap: "balance" }}>
        {words.map((w, i) => {
          const p = spring({ frame: f - (strike ? 30 : 0) - i * 3, fps, config: { damping: 16 } });
          const clean = w.toLowerCase().replace(/[^a-z0-9%]/g, "");
          const isHl = hl.some((h) => h.split(" ").includes(clean));
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                marginRight: "0.28em",
                opacity: p,
                transform: `translateY(${(1 - p) * 26}px)`,
                color: isHl ? C.amber : C.cream,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </Center>
  );
};

const List: React.FC<{ heading: string; items: string[]; frames: number }> = ({ heading, items, frames }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gap = Math.max(12, Math.floor((frames * 0.75) / Math.max(1, items.length)));
  return (
    <Center>
      <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 72, color: C.cream, marginBottom: 50, opacity: useSpring(0) }}>{heading}</div>
      {items.map((it, i) => {
        const p = spring({ frame: f - 10 - i * gap, fps, config: { damping: 18 } });
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", marginBottom: 30, opacity: p, transform: `translateX(${(1 - p) * -60}px)` }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: 18,
                background: C.amber,
                color: C.slateDeep,
                fontFamily: SANS,
                fontWeight: 800,
                fontSize: 34,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 34,
                flexShrink: 0,
              }}
            >
              {i + 1}
            </div>
            <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 50, color: C.cream }}>{it}</div>
          </div>
        );
      })}
    </Center>
  );
};

const NumberScene: React.FC<{ value: number; label: string; prefix?: string; suffix?: string; frames: number }> = ({ value, label, prefix = "", suffix = "", frames }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [8, Math.min(frames - 20, 70)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const eased = 1 - Math.pow(1 - t, 3);
  const shown = Math.round(value * eased).toLocaleString("en-GB");
  const s = useSpring(0, 14);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 300, color: C.amber, lineHeight: 1, transform: `scale(${0.8 + 0.2 * s})` }}>
        {prefix}
        {shown}
        {suffix}
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 52, color: C.cream, marginTop: 20, opacity: useSpring(14) }}>{label}</div>
    </AbsoluteFill>
  );
};

const Dashboard: React.FC<{ channel: string; stats: { label: string; value: string }[] }> = ({ channel, stats }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const card = useSpring(0, 20);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          width: 1300,
          background: "rgba(38,46,61,0.92)",
          borderRadius: 32,
          padding: 60,
          boxShadow: "0 40px 120px rgba(0,0,0,0.45)",
          transform: `translateY(${(1 - card) * 80}px) rotateX(${(1 - card) * 12}deg)`,
          opacity: card,
          border: "1px solid rgba(255,255,255,0.06)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", marginBottom: 50 }}>
          <div style={{ width: 84, height: 84, borderRadius: "50%", background: C.sage, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <HushIcon size={60} color={C.slate} />
          </div>
          <div style={{ marginLeft: 26 }}>
            <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 42, color: C.cream }}>{channel}</div>
            <div style={{ fontFamily: SANS, fontSize: 26, color: C.muted }}>Channel dashboard</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 30 }}>
          {stats.map((st, i) => {
            const p = spring({ frame: f - 14 - i * 8, fps, config: { damping: 16 } });
            return (
              <div key={i} style={{ flex: 1, background: C.slateDeep, borderRadius: 22, padding: "36px 30px", opacity: p, transform: `translateY(${(1 - p) * 30}px)` }}>
                <div style={{ fontFamily: SANS, fontSize: 26, color: C.muted, marginBottom: 12 }}>{st.label}</div>
                <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 86, color: C.amber }}>{st.value}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Flow: React.FC<{ heading?: string; steps: string[]; frames: number }> = ({ heading, steps, frames }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gap = Math.max(14, Math.floor((frames * 0.6) / Math.max(1, steps.length)));
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      {heading ? <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 68, color: C.cream, marginBottom: 80, opacity: useSpring(0) }}>{heading}</div> : null}
      <div style={{ display: "flex", alignItems: "center" }}>
        {steps.map((st, i) => {
          const p = spring({ frame: f - 8 - i * gap, fps, config: { damping: 15 } });
          const arrow = interpolate(f - 8 - i * gap - 10, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <React.Fragment key={i}>
              <div
                style={{
                  background: i === steps.length - 1 ? C.amber : C.card,
                  color: i === steps.length - 1 ? C.slateDeep : C.cream,
                  fontFamily: SANS,
                  fontWeight: 800,
                  fontSize: 44,
                  padding: "44px 52px",
                  borderRadius: 26,
                  transform: `scale(${0.6 + 0.4 * p})`,
                  opacity: p,
                  boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
                }}
              >
                {st}
              </div>
              {i < steps.length - 1 ? (
                <svg width={120} height={40} style={{ margin: "0 10px" }}>
                  <line x1={10} y1={20} x2={10 + 90 * arrow} y2={20} stroke={C.sage} strokeWidth={6} strokeLinecap="round" />
                  <path d="M92 8 L110 20 L92 32" fill="none" stroke={C.sage} strokeWidth={6} strokeLinecap="round" opacity={arrow} />
                </svg>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Calendar: React.FC<{ heading: string; days: string[] }> = ({ heading, days }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 70, color: C.cream, marginBottom: 70, opacity: useSpring(0) }}>{heading}</div>
      <div style={{ display: "flex", gap: 24 }}>
        {week.map((d, i) => {
          const on = days.includes(d);
          const p = spring({ frame: f - 6 - i * 4, fps, config: { damping: 16 } });
          const glow = on ? spring({ frame: f - 40 - i * 4, fps, config: { damping: 12 } }) : 0;
          return (
            <div
              key={d}
              style={{
                width: 180,
                height: 210,
                borderRadius: 26,
                background: on ? `rgba(232,163,61,${0.25 + 0.75 * glow})` : C.card,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                opacity: p,
                transform: `translateY(${(1 - p) * 40}px) scale(${1 + 0.08 * glow})`,
              }}
            >
              <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 40, color: on && glow > 0.5 ? C.slateDeep : C.cream }}>{d}</div>
              {on ? <div style={{ fontFamily: SANS, fontSize: 24, marginTop: 10, color: glow > 0.5 ? C.slateDeep : C.cream, opacity: glow }}>New video</div> : null}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Outro: React.FC<{ text: string; sub?: string }> = ({ text, sub }) => {
  const s = useSpring(0, 20);
  const f = useCurrentFrame();
  const pulse = 1 + 0.03 * Math.sin(f / 8);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <HushIcon size={140} draw={s} />
      <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 96, color: C.cream, marginTop: 30, opacity: s, textAlign: "center", maxWidth: 1500, textWrap: "balance" }}>{text}</div>
      {sub ? (
        <div
          style={{
            marginTop: 50,
            background: C.amber,
            color: C.slateDeep,
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 40,
            padding: "22px 54px",
            borderRadius: 60,
            transform: `scale(${pulse})`,
            opacity: useSpring(20),
          }}
        >
          {sub}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Cursor: React.FC<{ x: number; y: number; click: number }> = ({ x, y, click }) => (
  <>
    {click > 0 && click < 1 ? (
      <div
        style={{
          position: "absolute",
          left: x - 40 * click,
          top: y - 40 * click,
          width: 80 * click,
          height: 80 * click,
          borderRadius: "50%",
          border: `4px solid ${C.amber}`,
          opacity: 1 - click,
        }}
      />
    ) : null}
    <svg width={44} height={44} viewBox="0 0 24 24" style={{ position: "absolute", left: x - 6, top: y - 4, filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.6))", transform: `scale(${click > 0 && click < 0.4 ? 0.85 : 1})` }}>
      <path d="M4 2 L4 19 L8.5 14.5 L11.5 21 L14 20 L11 13.5 L17.5 13.5 Z" fill="#fff" stroke="#111" strokeWidth={1.3} strokeLinejoin="round" />
    </svg>
  </>
);

// Upscaling limit: never show a screenshot bigger than MAX_UP × its real pixels (keeps text sharp).
// tools/qa_visual.py mirrors this maths; keep them in step.
export const MAX_UP = 1.5;
export const screenGeometry = (srcW: number, srcH: number, focus?: [number, number, number, number]) => {
  const aspect = srcW / srcH;
  const maxW = Math.min(1640, srcW * 1.1), maxH = Math.min(820, srcH * 1.1);
  let W = maxW, H = maxW / aspect;
  if (H > maxH) {
    H = maxH;
    W = maxH * aspect;
  }
  W = Math.round(W);
  H = Math.round(H);
  // zoom so the focus box fills ~60% of the frame, capped by the pixels we really have
  const want = focus ? Math.min(2.2, 0.6 / Math.max(focus[2], focus[3])) : 1.08;
  const z = Math.max(1, Math.min(want, (srcW * MAX_UP) / W));
  return { W, H, z };
};

const Screen: React.FC<{ image: string; focus?: [number, number, number, number]; label?: string; frames: number; srcW?: number; srcH?: number; aspect?: number; clickAt?: number; pointAt?: [number, number]; mode?: "app" | "document"; url?: string; redact?: (number | string)[][] }> = ({ image, focus, label, frames, srcW, srcH, aspect = 16 / 9, clickAt: clickAtProp, pointAt, mode, url, redact = [] }) => {
  const f = useCurrentFrame();
  const { W, H, z } = screenGeometry(srcW ?? 1640, srcH ?? Math.round(1640 / aspect), focus);
  const BAR = 44;
  const zoomStart = Math.min(frames * 0.45, 70);
  const t = interpolate(f, [zoomStart, zoomStart + Math.max(30, frames * 0.3)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const e = t * t * (3 - 2 * t);
  const scale = 1 + (z - 1) * e;
  const cx = focus ? focus[0] + focus[2] / 2 : 0.5;
  const cy = focus ? focus[1] + focus[3] / 2 : 0.5;
  // pan the focus towards the centre, but never past the image edge
  const lim = (len: number) => (len / 2) * (1 - 1 / scale);
  const clampPan = (v: number, len: number) => Math.max(-lim(len), Math.min(lim(len), v));
  const panX = clampPan((0.5 - cx) * W * e, W);
  const panY = clampPan((0.5 - cy) * H * e, H);
  const box = focus ? interpolate(f, [zoomStart + 20, zoomStart + 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  // keep the highlighted box above the caption band: if the zoom leaves it low in the frame,
  // the whole window rises with the zoom (its bottom edge shows, like a window being lifted)
  const cardTop = (1080 - (H + BAR)) / 2;
  const boxBottom = focus ? cardTop + BAR + H / 2 + scale * ((focus[1] + focus[3]) * H - H / 2 + panY) + 16 : 0;
  const lift = Math.min(260, Math.max(0, boxBottom - 830));
  const doc = mode === "document";
  const mark = interpolate(f, [zoomStart + 18, zoomStart + 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s = useSpring(0, 20);
  // cursor glides from lower right to the focus point, then clicks
  // the click frame comes from make_episode.py (which also places the click sound in the final mix)
  const clickAt = clickAtProp ?? Math.max(16, zoomStart - 8);
  const ct = interpolate(f, [6, clickAt], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ce = 1 - Math.pow(1 - ct, 3);
  // the pointer stops just outside the highlighted box (never on top of the words it points at);
  // pointAt overrides it with an exact spot in 0–1 image units
  const tipX = pointAt ? pointAt[0] : focus ? Math.min(0.97, focus[0] + focus[2] + 0.01) : 0.5;
  const tipY = pointAt ? pointAt[1] : focus ? Math.min(0.97, cy + focus[3] * 0.1) : 0.5;
  const curX = interpolate(ce, [0, 1], [W * 0.85, tipX * W]) + Math.sin(ce * Math.PI) * 60;
  const curY = interpolate(ce, [0, 1], [H * 0.9, tipY * H]);
  const click = interpolate(f, [clickAt, clickAt + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tilt = interpolate(f, [0, frames], [4, -2]);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", perspective: 2200 }}>
      <div
        style={{
          width: W,
          height: H + BAR,
          borderRadius: 20,
          overflow: "hidden",
          boxShadow: `0 50px 140px rgba(0,0,0,0.65), 0 0 80px rgba(232,163,61,${0.12 + 0.12 * box})`,
          border: "1px solid rgba(255,255,255,0.12)",
          transform: `translateY(${(1 - s) * 80 - lift}px) rotateX(${(1 - s) * 14 + tilt * 0.4}deg) rotateY(${tilt}deg)`,
          opacity: s,
          position: "relative",
          background: "#0f0f0f",
        }}
      >
        <div style={{ height: BAR, background: "#1b1f27", display: "flex", alignItems: "center", padding: "0 18px", gap: 9 }}>
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
            <div key={c} style={{ width: 13, height: 13, borderRadius: "50%", background: c }} />
          ))}
          <div style={{ marginLeft: 20, flex: 1, maxWidth: 560, height: 26, borderRadius: 8, background: "#0f1218", color: C.muted, fontFamily: SANS, fontSize: 15, display: "flex", alignItems: "center", paddingLeft: 14 }}>
            {url ?? "studio.youtube.com"}
          </div>
        </div>
        <div style={{ width: W, height: H, position: "relative", overflow: "hidden" }}>
          <div>
            <div style={{ width: W, height: H, transform: `scale(${scale}) translate(${panX}px, ${panY}px)`, transformOrigin: "50% 50%", position: "relative" }}>
              <Img src={staticFile(image)} style={{ width: W, height: H, objectFit: "fill", filter: doc && focus ? `blur(${5 * box}px) brightness(${1 - 0.45 * box})` : undefined }} />
              {/* frosted blur over things we must not show (e.g. titles of videos that aren't live) */}
              {redact.map((r, k) => (
                // [x,y,w,h] = frosted blur; [x,y,w,h,"#0f0f0f"] = solid patch in the sampled background colour (invisible)
                <div key={`r${k}`} style={{ position: "absolute", left: (r[0] as number) * W, top: (r[1] as number) * H, width: (r[2] as number) * W, height: (r[3] as number) * H, ...(typeof r[4] === "string" ? { background: r[4] } : { backdropFilter: "blur(18px)", WebkitBackdropFilter: "blur(18px)", background: "rgba(22,26,34,0.6)", borderRadius: 8 }) }} />
              ))}
              {doc && focus ? (
                <>
                  {/* the quoted sentence stays sharp; a highlighter sweeps across it */}
                  <Img src={staticFile(image)} style={{ position: "absolute", left: 0, top: 0, width: W, height: H, objectFit: "fill", clipPath: `inset(${focus[1] * H - 6}px ${W - (focus[0] + focus[2]) * W - 6}px ${H - (focus[1] + focus[3]) * H - 6}px ${focus[0] * W - 6}px round 6px)` }} />
                  <div style={{ position: "absolute", left: focus[0] * W - 6, top: focus[1] * H - 6, height: focus[3] * H + 12, width: (focus[2] * W + 12) * mark, background: "rgba(232,163,61,0.16)", borderRadius: 6 }} />
                  <div style={{ position: "absolute", left: focus[0] * W - 6, top: (focus[1] + focus[3]) * H + 4, height: 5, width: (focus[2] * W + 12) * mark, background: C.amber, borderRadius: 3, boxShadow: `0 0 14px ${C.amber}` }} />
                </>
              ) : focus ? (
                <div
                  style={{
                    position: "absolute",
                    left: focus[0] * W - 8,
                    top: focus[1] * H - 8,
                    width: focus[2] * W + 16,
                    height: focus[3] * H + 16,
                    border: `4px solid ${C.amber}`,
                    borderRadius: 12,
                    opacity: box,
                    boxShadow: `0 0 0 9999px rgba(8,10,15,${0.55 * box}), 0 0 30px rgba(232,163,61,${0.8 * box})`,
                  }}
                />
              ) : null}
              {doc ? null : <Cursor x={curX} y={curY} click={click} />}
            </div>
          </div>
        </div>
        {/* glass reflection */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(115deg, rgba(255,255,255,0.07) 0%, transparent 35%)", pointerEvents: "none" }} />
      </div>
      {label ? (
        <div
          style={{
            position: "absolute",
            top: 110,
            left: 150,
            background: C.amber,
            color: C.slateDeep,
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 34,
            padding: "12px 28px",
            borderRadius: 14,
            boxShadow: `0 0 40px rgba(232,163,61,0.5)`,
            transform: `scale(${useSpring(10, 12)})`,
          }}
        >
          {label}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Punch: React.FC<{ text: string; image?: string }> = ({ text, image }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      {image ? (
        <Img src={staticFile(image)} style={{ position: "absolute", width: "115%", height: "115%", objectFit: "cover", filter: "blur(16px) brightness(0.4) saturate(1.2)", transform: `scale(${1 + f / 900})` }} />
      ) : null}
      <div
        style={{
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: text.length < 14 ? 180 : text.length < 26 ? 128 : 92,
          letterSpacing: -3,
          textTransform: "uppercase",
          textAlign: "center",
          maxWidth: 1650,
          lineHeight: 1.0,
          textWrap: "balance",
        }}
      >
        {words.map((w, i) => {
          const p = spring({ frame: f - i * 4, fps, config: { damping: 11, mass: 0.6 } });
          const last = i === words.length - 1;
          return (
            <span
              key={i}
              style={{
                display: "inline-block",
                margin: "0 0.12em",
                color: last ? C.amber : C.cream,
                opacity: p,
                transform: `scale(${1.6 - 0.6 * p}) translateY(${(1 - p) * -20}px)`,
                textShadow: last ? `0 0 40px rgba(232,163,61,0.7), 0 12px 40px rgba(0,0,0,0.6)` : "0 0 30px rgba(244,241,234,0.25), 0 12px 40px rgba(0,0,0,0.6)",
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// Subscriber network: glowing people icons connecting to a central channel node
const Network: React.FC<{ heading?: string; count: number; frames: number }> = ({ heading, count, frames }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nodes = new Array(Math.max(0, Math.min(count, 40))).fill(0).map((_, i) => {
    const a = random(`a${i}`) * Math.PI * 2;
    const r = 260 + random(`r${i}`) * 360;
    return { x: 960 + Math.cos(a) * r * 1.35, y: 540 + Math.sin(a) * r * 0.75, d: 10 + i * Math.max(1, Math.floor((frames * 0.6) / Math.max(1, count))) };
  });
  const core = spring({ frame: f, fps, config: { damping: 14 } });
  const pulse = 1 + 0.05 * Math.sin(f / 6);
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {nodes.map((n, i) => {
          const p = interpolate(f, [n.d, n.d + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return <line key={i} x1={960} y1={540} x2={960 + (n.x - 960) * p} y2={540 + (n.y - 540) * p} stroke={C.sage} strokeOpacity={0.45} strokeWidth={2} />;
        })}
      </svg>
      {nodes.map((n, i) => {
        const p = spring({ frame: f - n.d - 10, fps, config: { damping: 12 } });
        return (
          <div key={i} style={{ position: "absolute", left: n.x - 26, top: n.y - 26, width: 52, height: 52, borderRadius: "50%", background: "rgba(168,195,160,0.18)", border: `2px solid ${C.sage}`, boxShadow: `0 0 24px rgba(168,195,160,0.6)`, transform: `scale(${p})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={28} height={28} viewBox="0 0 24 24"><circle cx={12} cy={8} r={4} fill={C.cream} /><path d="M4 21 C4 15 20 15 20 21 Z" fill={C.cream} /></svg>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 960 - 90, top: 540 - 90, width: 180, height: 180, borderRadius: "50%", background: C.sage, boxShadow: `0 0 90px rgba(168,195,160,0.8), 0 0 0 14px rgba(168,195,160,0.15)`, transform: `scale(${core * pulse})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <HushIcon size={120} color={C.slate} />
      </div>
      {heading ? (
        <div style={{ position: "absolute", top: 120, width: "100%", textAlign: "center", fontFamily: SERIF, fontWeight: 800, fontSize: 68, color: C.cream, textShadow: "0 0 30px rgba(0,0,0,0.6)", opacity: useSpring(0) }}>{heading}</div>
      ) : null}
    </AbsoluteFill>
  );
};

// Line chart that draws itself (use only real data)
const Chart: React.FC<{ heading: string; points: number[]; labels?: [string, string]; unit?: string; frames: number }> = ({ heading, points, labels, unit = "", frames }) => {
  const f = useCurrentFrame();
  const W = 1300, H = 520;
  const max = Math.max(1, ...points);
  const pts = points.map((v, i) => [(i / Math.max(1, points.length - 1)) * W, H - (v / max) * (H - 40)]);
  const d = pts.map((p, i) => `${i ? "L" : "M"}${p[0]},${p[1]}`).join(" ");
  const draw = interpolate(f, [12, Math.max(40, frames * 0.6)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s = useSpring(0, 20);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
      <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 64, color: C.cream, marginBottom: 40, opacity: s }}>{heading}</div>
      <div style={{ background: "rgba(20,25,34,0.85)", borderRadius: 28, padding: "40px 50px 30px", border: "1px solid rgba(255,255,255,0.08)", boxShadow: "0 40px 120px rgba(0,0,0,0.5)", opacity: s, transform: `translateY(${(1 - s) * 60}px)` }}>
        <svg width={W} height={H} style={{ overflow: "visible" }}>
          {[0.25, 0.5, 0.75, 1].map((g) => <line key={g} x1={0} x2={W} y1={H - g * (H - 40)} y2={H - g * (H - 40)} stroke="rgba(255,255,255,0.08)" strokeWidth={2} />)}
          <path d={d} fill="none" stroke={C.amber} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} style={{ filter: `drop-shadow(0 0 12px ${C.amber})` }} />
          {(() => {
            const pk = points.indexOf(Math.max(...points));
            const show = interpolate(draw, [pk / Math.max(1, points.length - 1), Math.min(1, pk / Math.max(1, points.length - 1) + 0.05)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const [px, py] = pts[pk];
            return (
              <g opacity={show}>
                <circle cx={px} cy={py} r={11} fill={C.amber} style={{ filter: `drop-shadow(0 0 12px ${C.amber})` }} />
                <rect x={px - 80} y={py - 78} width={160} height={52} rx={12} fill={C.amber} />
                <text x={px} y={py - 42} textAnchor="middle" fontFamily={SANS} fontWeight={800} fontSize={30} fill={C.slateDeep}>{points[pk].toLocaleString("en-GB")}{unit}</text>
              </g>
            );
          })()}
          {draw >= 1 ? (
            <g>
              <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={14} fill={C.amber} style={{ filter: `drop-shadow(0 0 14px ${C.amber})` }} />
              <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r={14 + 16 * ((f % 30) / 30)} fill="none" stroke={C.amber} strokeOpacity={1 - (f % 30) / 30} strokeWidth={3} />
            </g>
          ) : null}
        </svg>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: SANS, fontSize: 24, color: C.muted, marginTop: 14 }}>
          <span>{labels?.[0]}</span>
          <span />
          <span>{labels?.[1]}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const SceneView: React.FC<{ scene: Scene }> = ({ scene }) => (
  <>
    <SceneBody scene={scene} />
    {"source" in scene ? <SourceTag source={scene.source} /> : null}
    {scene.counter ? <Counter {...scene.counter} /> : null}
    {scene.stamp ? <Stamp text={scene.stamp.text} at={scene.stamp.at} pos={scene.stamp.pos} frames={scene.frames} /> : null}
  </>
);

const SceneBody: React.FC<{ scene: Scene }> = ({ scene }) => {
  switch (scene.type) {
    case "bars":
      return <Bars heading={scene.heading} bars={scene.bars} unit={scene.unit} highlight={scene.highlight} frames={scene.frames} />;
    case "stats":
      return <Stats heading={scene.heading} stats={scene.stats} frames={scene.frames} />;
    case "waffle":
      return <Waffle heading={scene.heading} total={scene.total} filled={scene.filled} label={scene.label} frames={scene.frames} />;
    case "timeline":
      return <Timeline heading={scene.heading} points={scene.points} highlight={scene.highlight} frames={scene.frames} />;
    case "compare":
      return <Compare heading={scene.heading} left={scene.left} right={scene.right} winner={scene.winner} frames={scene.frames} />;
    case "progress":
      return <Progress heading={scene.heading} value={scene.value} max={scene.max} label={scene.label} suffix={scene.suffix} frames={scene.frames} />;
    case "delta":
      return <Delta heading={scene.heading} from={scene.from} to={scene.to} prefix={scene.prefix} suffix={scene.suffix} unit={scene.unit} frames={scene.frames} />;
    case "chapter":
      return <ChapterCard number={scene.number} title={scene.title} />;
    case "source":
      return <SourceCard publisher={scene.publisher} quote={scene.quote} date={scene.date} url={scene.url} />;
    case "screen":
      return <Screen image={scene.image} focus={scene.focus} label={scene.label} frames={scene.frames} srcW={scene.srcW} srcH={scene.srcH} aspect={scene.aspect} clickAt={scene.clickAt} pointAt={scene.pointAt} mode={scene.mode} url={scene.url} redact={scene.redact} />;
    case "punch":
      return <Punch text={scene.text} image={scene.image} />;
    case "network":
      return <Network heading={scene.heading} count={scene.count} frames={scene.frames} />;
    case "chart":
      return <Chart heading={scene.heading} points={scene.points} labels={scene.labels} unit={scene.unit} frames={scene.frames} />;
    case "title":
      return <Title title={scene.title} kicker={scene.kicker} />;
    case "statement":
      return <Statement text={scene.text} highlight={scene.highlight} strike={scene.strike} frames={scene.frames} />;
    case "list":
      return <List heading={scene.heading} items={scene.items} frames={scene.frames} />;
    case "number":
      return <NumberScene value={scene.value} label={scene.label} prefix={scene.prefix} suffix={scene.suffix} frames={scene.frames} />;
    case "dashboard":
      return <Dashboard channel={scene.channel} stats={scene.stats} />;
    case "flow":
      return <Flow heading={scene.heading} steps={scene.steps} frames={scene.frames} />;
    case "calendar":
      return <Calendar heading={scene.heading} days={scene.days} />;
    case "outro":
      return <Outro text={scene.text} sub={scene.sub} />;
  }
};
