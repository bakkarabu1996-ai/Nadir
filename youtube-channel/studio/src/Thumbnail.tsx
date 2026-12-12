import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { HushIcon } from "./scenes";
import { C, SANS, SERIF } from "./theme";

type Thumb = { big: string; small: string; tag?: string; image?: string };

export const Thumbnail: React.FC<{ thumb: Thumb }> = ({ thumb }) => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 25% 30%, #2B3446, ${C.slateDeep})`, overflow: "hidden" }}>
    <div style={{ position: "absolute", right: -120, bottom: -160, width: 620, height: 620, borderRadius: "50%", background: C.amber, filter: "blur(150px)", opacity: 0.35 }} />
    <div style={{ position: "absolute", left: -100, top: -120, width: 460, height: 460, borderRadius: "50%", background: C.sage, filter: "blur(130px)", opacity: 0.3 }} />
    {thumb.image ? (
      <>
        <div
          style={{
            position: "absolute",
            right: -60,
            top: 120,
            width: 780,
            height: 440,
            borderRadius: 22,
            overflow: "hidden",
            transform: "rotate(-4deg)",
            boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
            border: `6px solid ${C.cream}`,
          }}
        >
          <Img src={staticFile(thumb.image)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "30% 20%" }} />
        </div>
        <svg width={260} height={200} style={{ position: "absolute", left: 430, top: 330 }} viewBox="0 0 260 200">
          <path d="M20 170 Q120 170 200 60" fill="none" stroke={C.amber} strokeWidth={20} strokeLinecap="round" />
          <path d="M150 55 L215 40 L215 108" fill="none" stroke={C.amber} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </>
    ) : null}
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 70px" }}>
      {thumb.tag ? (
        <div style={{ alignSelf: "flex-start", background: C.sage, color: C.slateDeep, fontFamily: SANS, fontWeight: 800, fontSize: 34, padding: "8px 22px", borderRadius: 12, marginBottom: 10 }}>
          {thumb.tag.toUpperCase()}
        </div>
      ) : null}
      <div style={{ fontFamily: SERIF, fontWeight: 800, fontSize: thumb.big.length <= 4 ? 340 : thumb.big.length <= 10 ? 170 : 120, lineHeight: 0.9, color: C.amber, textShadow: "0 10px 40px rgba(0,0,0,0.5)" }}>
        {thumb.big}
      </div>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 72, color: C.cream, marginTop: 10, maxWidth: thumb.image ? 560 : 900, lineHeight: 1.05, textShadow: "0 6px 24px rgba(0,0,0,0.6)" }}>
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
