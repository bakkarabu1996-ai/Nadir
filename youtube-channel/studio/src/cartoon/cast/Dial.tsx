import React from "react";
import { P, POWERS, DISPLAY } from "./palette";

// THE DIAL: the bedside machine that picks the day's power. It has a little screen face.
// Origin = centre of the wheel; wheel radius 300. `rot` = wheel rotation in degrees.
// Power i sits at the top (under the pointer) when rot ≡ -(i*60+30) (mod 360).
export const landingRotation = (index: number, turns: number) => 360 * turns + (360 - (index * 60 + 30));

const Icon: React.FC<{ id: string }> = ({ id }) => {
  const s = { stroke: P.white, strokeWidth: 9, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (id) {
    case "fly":
      return (
        <g {...s}>
          <path d="M -34 10 Q -10 -30 34 -24 Q 10 -6 18 6 Q -4 0 -34 10 Z" fill={P.white} />
        </g>
      );
    case "invisible":
      return (
        <g {...s}>
          <path d="M -36 0 Q 0 -30 36 0 Q 0 30 -36 0 Z" />
          <circle cx={0} cy={0} r={9} fill={P.white} />
          <line x1={-30} y1={26} x2={30} y2={-26} />
        </g>
      );
    case "strength":
      return (
        <g {...s}>
          <line x1={-26} y1={0} x2={26} y2={0} />
          <rect x={-40} y={-20} width={14} height={40} rx={5} fill={P.white} />
          <rect x={26} y={-20} width={14} height={40} rx={5} fill={P.white} />
        </g>
      );
    case "animals":
      return (
        <g fill={P.white}>
          <ellipse cx={0} cy={10} rx={18} ry={15} />
          {[-24, -9, 9, 24].map((x, i) => (
            <ellipse key={x} cx={x} cy={i === 0 || i === 3 ? -8 : -20} rx={7} ry={9} />
          ))}
        </g>
      );
    case "pause":
      return (
        <g {...s}>
          <circle cx={0} cy={0} r={32} />
          <line x1={0} y1={0} x2={0} y2={-20} />
          <line x1={0} y1={0} x2={14} y2={8} />
        </g>
      );
    default:
      return (
        <g {...s}>
          <path d="M -34 -34 L -12 -12 M -12 -26 L -12 -12 L -26 -12" />
          <path d="M 34 34 L 12 12 M 12 26 L 12 12 L 26 12" />
        </g>
      );
  }
};

const wedge = (i: number, r: number) => {
  const a0 = ((i * 60 - 90) * Math.PI) / 180;
  const a1 = (((i + 1) * 60 - 90) * Math.PI) / 180;
  return `M 0 0 L ${r * Math.cos(a0)} ${r * Math.sin(a0)} A ${r} ${r} 0 0 1 ${r * Math.cos(a1)} ${r * Math.sin(a1)} Z`;
};

export const Dial: React.FC<{ rot: number; glow?: number; face?: "idle" | "excited" | "nervous"; blink?: boolean; flap?: number }> = ({ rot, glow = 0, face = "idle", blink = false, flap = 0 }) => {
  return (
    <g>
      {/* stand */}
      <path d="M -120 290 L -170 420 L 170 420 L 120 290 Z" fill={P.dialRim} />
      <rect x={-210} y={404} width={420} height={36} rx={18} fill={P.dialBody} />
      {/* rim */}
      <circle cx={0} cy={0} r={330} fill={P.dialRim} />
      {Array.from({ length: 24 }).map((_, k) => {
        const a = (k * 15 * Math.PI) / 180;
        return <circle key={k} cx={316 * Math.cos(a)} cy={316 * Math.sin(a)} r={6} fill="#FFE7A3" opacity={0.85} />;
      })}
      {/* wheel */}
      <g transform={`rotate(${rot})`}>
        {POWERS.map((p, i) => (
          <path key={p.id} d={wedge(i, 300)} fill={p.color} stroke={P.dialRim} strokeWidth={6} />
        ))}
        {POWERS.map((p, i) => {
          const a = ((i * 60 + 30 - 90) * Math.PI) / 180;
          return (
            <g key={p.id} transform={`translate(${200 * Math.cos(a)} ${200 * Math.sin(a)}) rotate(${i * 60 + 30}) scale(1.25)`}>
              <Icon id={p.id} />
            </g>
          );
        })}
        <circle cx={0} cy={0} r={54} fill={P.dialRim} />
        <circle cx={0} cy={0} r={30} fill="#FFE7A3" />
      </g>
      {/* glow on the winning wedge (always at the top once landed) */}
      {glow > 0 ? <path d={wedge(0, 300)} transform="rotate(-30)" fill="#FFFFFF" opacity={0.25 * glow} /> : null}
      {/* pointer + face screen */}
      <g transform={`translate(0 -318) rotate(${flap})`}>
        <path d="M -34 -10 L 34 -10 L 0 56 Z" fill="#FFE7A3" stroke={P.dialRim} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <g transform="translate(0 -420)">
        <rect x={-120} y={-64} width={240} height={120} rx={36} fill={P.dialBody} />
        <rect x={-96} y={-44} width={192} height={80} rx={24} fill={P.dialScreen} />
        {face === "excited" ? (
          <g stroke={P.dialRim} strokeWidth={9} fill="none" strokeLinecap="round">
            <path d="M -52 0 L -36 -14 L -20 0" />
            <path d="M 20 0 L 36 -14 L 52 0" />
          </g>
        ) : face === "nervous" ? (
          <g fill={P.dialRim}>
            <circle cx={-36} cy={-6} r={10} />
            <circle cx={36} cy={-6} r={10} />
            <text x={0} y={28} textAnchor="middle" fontFamily={DISPLAY} fontWeight={700} fontSize={34}>?</text>
          </g>
        ) : blink ? (
          <g stroke={P.dialRim} strokeWidth={8} strokeLinecap="round">
            <line x1={-48} y1={-4} x2={-24} y2={-4} />
            <line x1={24} y1={-4} x2={48} y2={-4} />
          </g>
        ) : (
          <g fill={P.dialRim}>
            <rect x={-44} y={-20} width={16} height={30} rx={8} />
            <rect x={28} y={-20} width={16} height={30} rx={8} />
          </g>
        )}
      </g>
    </g>
  );
};
