import React from "react";
import { P } from "./palette";

// PIP: the neighbourhood pigeon. Lavender-grey, one white wing, green neck shimmer, faces left.
// Turns up somewhere in every episode. Origin = body centre, ~170 wide.
export const Pip: React.FC<{ flap?: number; blink?: boolean }> = ({ flap = 0, blink = false }) => {
  const w = Math.sin(flap) * 46;
  return (
    <g>
      <path d="M 44 -8 L 92 -22 L 88 14 Z" fill="#7E79A8" />
      <g transform={`translate(6 -12) rotate(${w + 10})`}>
        <path d="M 0 0 Q 30 -86 84 -40 Q 46 -6 0 0 Z" fill="#9C97C4" />
      </g>
      <ellipse cx={0} cy={0} rx={54} ry={40} fill="#A7A3C9" />
      <ellipse cx={6} cy={12} rx={36} ry={24} fill="#C9C6E3" />
      <circle cx={-46} cy={-30} r={27} fill="#8F8AB8" />
      <ellipse cx={-36} cy={-10} rx={17} ry={11} fill="#6FC3A0" opacity={0.85} />
      {blink ? (
        <path d="M -62 -36 Q -55 -32 -48 -36" stroke={P.ink} strokeWidth={3} fill="none" strokeLinecap="round" />
      ) : (
        <>
          <circle cx={-55} cy={-36} r={7} fill="#F6EFE3" />
          <circle cx={-56} cy={-36} r={3.5} fill={P.ink} />
        </>
      )}
      <path d="M -71 -32 L -90 -25 L -71 -20 Z" fill="#E8A33D" />
      <g transform={`translate(4 -10) rotate(${-w})`}>
        <path d="M 0 0 Q 40 -70 78 -22 Q 40 4 0 0 Z" fill="#F1EFFA" />
      </g>
      <path d="M -10 38 L -14 56 M 12 38 L 8 56" stroke="#E8A33D" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

// A hurrying commuter with a coffee (a one-off extra, not part of the cast).
// Origin = between the feet, ~520 tall, faces left. stride = run phase (radians).
export const Commuter: React.FC<{ stride?: number; spill?: number }> = ({ stride = 0, spill = 0 }) => {
  const a = Math.sin(stride) * 28;
  return (
    <g>
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 22} -150) rotate(${s * a})`}>
          <rect x={-18} y={0} width={36} height={140} rx={16} fill="#3A3F55" />
          <ellipse cx={-10} cy={146} rx={30} ry={13} fill="#24252E" />
        </g>
      ))}
      <rect x={-70} y={-360} width={140} height={230} rx={50} fill="#3E7C6B" />
      <rect x={-12} y={-356} width={24} height={110} fill="#EDEDED" />
      <path d="M -12 -356 L 0 -300 L 12 -356 Z" fill="#C2413A" />
      {/* briefcase arm (back) */}
      <g transform={`translate(54 -330) rotate(${-a * 0.8 - 10})`}>
        <rect x={-14} y={0} width={28} height={130} rx={14} fill="#356C5D" />
        <rect x={-34} y={124} width={66} height={50} rx={8} fill="#7A4B2E" />
      </g>
      {/* coffee arm (front, raised) */}
      <g transform={`translate(-54 -330) rotate(${110 + a * 0.3})`}>
        <rect x={-14} y={0} width={28} height={120} rx={14} fill="#356C5D" />
        <circle cx={0} cy={124} r={17} fill="#E2B48C" />
        <g transform="translate(0 140) rotate(-110)">
          <path d="M -20 -26 L 20 -26 L 15 26 L -15 26 Z" fill="#F7F1E6" />
          <rect x={-22} y={-34} width={44} height={10} rx={4} fill="#E85D4A" />
        </g>
      </g>
      {/* the spill: coffee leaving the cup (frozen mid-air later) */}
      {spill > 0 ? (
        <g fill="#7B4A2A" opacity={0.95}>
          <path d={`M -150 -420 Q ${-170 - 30 * spill} ${-470 - 40 * spill} ${-130 - 20 * spill} ${-500 - 50 * spill} Q -110 -460 -150 -420 Z`} />
          <circle cx={-168 - 36 * spill} cy={-520 - 46 * spill} r={9} />
          <circle cx={-120 - 30 * spill} cy={-540 - 60 * spill} r={6} />
          <circle cx={-190 - 20 * spill} cy={-480 - 30 * spill} r={5} />
        </g>
      ) : null}
      {/* head */}
      <circle cx={0} cy={-430} r={70} fill="#E2B48C" />
      <path d="M 40 -470 Q 76 -440 62 -398 L 70 -400 Q 84 -450 50 -486 Z" fill="#9C9CA6" />
      <path d="M -66 -446 Q -74 -420 -60 -400" stroke="#9C9CA6" strokeWidth={10} fill="none" strokeLinecap="round" />
      <g stroke={P.ink} strokeWidth={5} fill="none">
        <circle cx={-36} cy={-436} r={17} />
        <circle cx={6} cy={-436} r={17} />
        <line x1={-19} y1={-436} x2={-11} y2={-436} />
      </g>
      <circle cx={-36} cy={-436} r={5} fill={P.ink} />
      <circle cx={6} cy={-436} r={5} fill={P.ink} />
      <ellipse cx={-20} cy={-392} rx={13} ry={9} fill={P.mouth} />
    </g>
  );
};
