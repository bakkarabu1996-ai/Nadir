import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, SANS, SERIF } from "./theme";
import type { Scene } from "./types";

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

const Statement: React.FC<{ text: string; highlight?: string[] }> = ({ text, highlight = [] }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");
  const hl = highlight.map((h) => h.toLowerCase());
  const size = text.length < 50 ? 92 : text.length < 100 ? 74 : 60;
  return (
    <Center>
      <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: size, lineHeight: 1.2, color: C.cream, maxWidth: 1550 }}>
        {words.map((w, i) => {
          const p = spring({ frame: f - i * 3, fps, config: { damping: 16 } });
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
      <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: 96, color: C.cream, marginTop: 30, opacity: s, textAlign: "center", maxWidth: 1500 }}>{text}</div>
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

const Screen: React.FC<{ image: string; focus?: [number, number, number, number]; label?: string; frames: number; aspect?: number }> = ({ image, focus, label, frames, aspect = 16 / 9 }) => {
  const f = useCurrentFrame();
  const W = aspect > 2 ? 1700 : 1500, H = Math.round(W / aspect); // framed screen size
  const z = focus ? Math.min(2.2, 0.9 / Math.max(focus[2], focus[3])) : 1.15;
  const t = interpolate(f, [20, Math.max(40, frames * 0.55)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const e = t * t * (3 - 2 * t);
  const scale = 1 + (z - 1) * e;
  const cx = focus ? focus[0] + focus[2] / 2 : 0.5;
  const cy = focus ? focus[1] + focus[3] / 2 : 0.5;
  const tx = (0.5 - cx) * W * (scale - 1) / scale * e * 1.0;
  const ty = (0.5 - cy) * H * (scale - 1) / scale * e * 1.0;
  const box = focus ? interpolate(f, [frames * 0.55, frames * 0.55 + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const s = useSpring(0, 20);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          width: W,
          height: H,
          borderRadius: 22,
          overflow: "hidden",
          boxShadow: "0 40px 120px rgba(0,0,0,0.55)",
          border: "1px solid rgba(255,255,255,0.08)",
          transform: `translateY(${(1 - s) * 60}px) scale(${0.94 + 0.06 * s})`,
          opacity: s,
          position: "relative",
          background: "#0f0f0f",
        }}
      >
        <div style={{ width: W, height: H, transform: `scale(${scale}) translate(${tx}px, ${ty}px)`, transformOrigin: "50% 50%" }}>
          <Img src={staticFile(image)} style={{ width: W, height: H, objectFit: "cover", objectPosition: "top" }} />
          {focus ? (
            <div
              style={{
                position: "absolute",
                left: focus[0] * W - 8,
                top: focus[1] * H - 8,
                width: focus[2] * W + 16,
                height: focus[3] * H + 16,
                border: `5px solid ${C.amber}`,
                borderRadius: 14,
                opacity: box,
                boxShadow: `0 0 0 9999px rgba(10,12,18,${0.45 * box})`,
              }}
            />
          ) : null}
        </div>
      </div>
      {label ? (
        <div style={{ position: "absolute", top: 120, left: 210, background: C.amber, color: C.slateDeep, fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: "10px 26px", borderRadius: 14, opacity: useSpring(10) }}>
          {label}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const Punch: React.FC<{ text: string; image?: string }> = ({ text, image }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: f, fps, config: { damping: 11, mass: 0.6 } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      {image ? (
        <Img src={staticFile(image)} style={{ position: "absolute", width: "110%", height: "110%", objectFit: "cover", filter: "blur(18px) brightness(0.45)" }} />
      ) : null}
      <div
        style={{
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: text.length < 14 ? 170 : text.length < 26 ? 120 : 90,
          letterSpacing: -2,
          textTransform: "uppercase",
          color: C.cream,
          textAlign: "center",
          maxWidth: 1600,
          lineHeight: 1.0,
          transform: `scale(${1.25 - 0.25 * p})`,
          opacity: p,
          textShadow: "0 12px 50px rgba(0,0,0,0.6)",
        }}
      >
        {text.split(" ").map((w, i, a) => (
          <span key={i} style={{ color: i === a.length - 1 ? C.amber : C.cream }}>
            {w}
            {i < a.length - 1 ? " " : ""}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const SceneView: React.FC<{ scene: Scene }> = ({ scene }) => {
  switch (scene.type) {
    case "screen":
      return <Screen image={scene.image} focus={scene.focus} label={scene.label} frames={scene.frames} aspect={scene.aspect} />;
    case "punch":
      return <Punch text={scene.text} image={scene.image} />;
    case "title":
      return <Title title={scene.title} kicker={scene.kicker} />;
    case "statement":
      return <Statement text={scene.text} highlight={scene.highlight} />;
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
