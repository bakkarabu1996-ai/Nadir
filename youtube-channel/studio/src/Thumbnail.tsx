import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { HushIcon } from "./scenes";
import { C, SANS, SERIF } from "./theme";

type Thumb = { big: string; small: string; tag?: string; image?: string; focus?: [number, number, number, number]; srcW?: number; srcH?: number };

// Screenshot card on the right. With `focus`, the image is cropped so the focus box sits
// inside the card, a ring is drawn around it, and the arrow is computed to end on that ring.
const CARD = { left: 560, top: 120, w: 780, h: 440, rot: -4 };

const cardLayout = (t: Thumb) => {
  const sw = t.srcW ?? 1600, sh = t.srcH ?? 900;
  const cover = Math.max(CARD.w / sw, CARD.h / sh);
  if (!t.focus) return { k: cover, left: 0, top: 0, ring: null as null | { x: number; y: number; w: number; h: number } };
  const [fx, fy, fw, fh] = t.focus;
  // aim for the focus box filling ~45% of the card, never below "cover", never > 2× real pixels
  const k = Math.max(cover, Math.min(2, Math.min((0.45 * CARD.w) / (fw * sw), (0.45 * CARD.h) / (fh * sh))));
  const iw = sw * k, ih = sh * k;
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const left = clamp(CARD.w * 0.55 - (fx + fw / 2) * iw, CARD.w - iw, 0);
  const top = clamp(CARD.h / 2 - (fy + fh / 2) * ih, CARD.h - ih, 0);
  const pad = 14;
  return { k, left, top, ring: { x: left + fx * iw - pad, y: top + fy * ih - pad, w: fw * iw + pad * 2, h: fh * ih + pad * 2 } };
};

// card-local point -> thumbnail coordinates (card is rotated about its centre)
const toGlobal = (x: number, y: number) => {
  const a = (CARD.rot * Math.PI) / 180;
  const cx = CARD.w / 2, cy = CARD.h / 2;
  const dx = x - cx, dy = y - cy;
  return { x: CARD.left + cx + dx * Math.cos(a) - dy * Math.sin(a), y: CARD.top + cy + dx * Math.sin(a) + dy * Math.cos(a) };
};

const Arrow: React.FC<{ to: { x: number; y: number } }> = ({ to }) => {
  // starts in the gap right of the big number, above the small text, so it never crosses words
  const from = { x: 360, y: 250 };
  const ctrl = { x: (from.x + to.x) / 2, y: Math.min(from.y, to.y) - 90 };
  // arrowhead along the curve's end tangent
  const tx = to.x - ctrl.x, ty = to.y - ctrl.y;
  const len = Math.hypot(tx, ty) || 1;
  const ux = tx / len, uy = ty / len;
  const head = 46, spread = 0.55;
  const p1 = { x: to.x - head * (ux * Math.cos(spread) - uy * Math.sin(spread)), y: to.y - head * (uy * Math.cos(spread) + ux * Math.sin(spread)) };
  const p2 = { x: to.x - head * (ux * Math.cos(-spread) - uy * Math.sin(-spread)), y: to.y - head * (uy * Math.cos(-spread) + ux * Math.sin(-spread)) };
  return (
    <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.6))" }}>
      <path d={`M${from.x} ${from.y} Q${ctrl.x} ${ctrl.y} ${to.x} ${to.y}`} fill="none" stroke={C.amber} strokeWidth={18} strokeLinecap="round" />
      <path d={`M${p1.x} ${p1.y} L${to.x} ${to.y} L${p2.x} ${p2.y}`} fill="none" stroke={C.amber} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

export const Thumbnail: React.FC<{ thumb: Thumb }> = ({ thumb }) => {
  const L = thumb.image ? cardLayout(thumb) : null;
  const target = L?.ring ? toGlobal(L.ring.x - 10, L.ring.y + L.ring.h / 2) : null;
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 25% 30%, #2B3446, ${C.slateDeep})`, overflow: "hidden" }}>
      <div style={{ position: "absolute", right: -120, bottom: -160, width: 620, height: 620, borderRadius: "50%", background: C.amber, filter: "blur(150px)", opacity: 0.35 }} />
      <div style={{ position: "absolute", left: -100, top: -120, width: 460, height: 460, borderRadius: "50%", background: C.sage, filter: "blur(130px)", opacity: 0.3 }} />
      {thumb.image && L ? (
        <div
          style={{
            position: "absolute",
            left: CARD.left,
            top: CARD.top,
            width: CARD.w,
            height: CARD.h,
            borderRadius: 22,
            overflow: "hidden",
            transform: `rotate(${CARD.rot}deg)`,
            boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
            border: `6px solid ${C.cream}`,
            boxSizing: "content-box",
          }}
        >
          <Img src={staticFile(thumb.image)} style={{ position: "absolute", left: L.left, top: L.top, width: (thumb.srcW ?? 1600) * L.k, height: (thumb.srcH ?? 900) * L.k }} />
          {L.ring ? (
            <div style={{ position: "absolute", left: L.ring.x, top: L.ring.y, width: L.ring.w, height: L.ring.h, border: `7px solid ${C.amber}`, borderRadius: 16, boxShadow: `0 0 0 9999px rgba(8,10,15,0.35), 0 0 30px ${C.amber}` }} />
          ) : null}
        </div>
      ) : null}
      {target ? <Arrow to={target} /> : null}
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 70px" }}>
        {thumb.tag ? (
          <div style={{ alignSelf: "flex-start", background: C.sage, color: C.slateDeep, fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: "8px 22px", borderRadius: 12, marginBottom: 10 }}>
            {thumb.tag.toUpperCase()}
          </div>
        ) : null}
        <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: thumb.big.length <= 4 ? 340 : thumb.big.length <= 10 ? 170 : 120, lineHeight: 0.9, color: C.amber, textShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>
          {thumb.big}
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 72, color: C.cream, marginTop: 10, maxWidth: thumb.image ? 480 : 900, lineHeight: 1.05, textShadow: "0 6px 24px rgba(0,0,0,0.6)" }}>
          {thumb.small}
        </div>
      </AbsoluteFill>
      {!thumb.image ? (
        <div style={{ position: "absolute", top: 40, right: 50 }}>
          <HushIcon size={110} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
