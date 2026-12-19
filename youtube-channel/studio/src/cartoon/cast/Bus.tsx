import React from "react";
import { P } from "./palette";

// The number 12 bus, driven by GUS (cap, grey moustache, always mid-yawn).
// Origin = bottom-left of the bus (front is on the left). ~640 wide, ~300 tall.
export const Gus: React.FC<{ yawn?: number }> = ({ yawn = 1 }) => (
  <g>
    <circle cx={0} cy={0} r={46} fill={P.gusSkin} />
    <path d="M -50 -14 Q 0 -70 50 -14 Z" fill={P.gusCap} />
    <rect x={-60} y={-22} width={78} height={14} rx={7} fill={P.gusCap} />
    <path d="M -26 -4 Q -16 2 -6 -4 M 6 -4 Q 16 2 26 -4" stroke={P.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={24} rx={10 + 4 * yawn} ry={6 + 12 * yawn} fill={P.mouth} />
    <path d="M -28 14 Q -14 6 0 12 Q 14 6 28 14 Q 14 20 0 16 Q -14 20 -28 14 Z" fill={P.gusMoustache} />
  </g>
);

export const Bus: React.FC<{ yawn?: number; wheel?: number }> = ({ yawn = 1, wheel = 0 }) => (
  <g>
    <rect x={0} y={-300} width={660} height={250} rx={40} fill="#2EA59A" />
    <rect x={0} y={-130} width={660} height={34} fill="#22857C" />
    {/* windows */}
    <rect x={30} y={-270} width={130} height={110} rx={18} fill="#CDEBF5" />
    <g transform="translate(100 -205)">
      <Gus yawn={yawn} />
    </g>
    {[190, 310, 430, 550].map((x) => (
      <rect key={x} x={x} y={-262} width={96} height={92} rx={14} fill="#CDEBF5" opacity={0.95} />
    ))}
    {/* route sign */}
    <rect x={40} y={-296} width={90} height={22} rx={6} fill="#1D2B3A" />
    <text x={85} y={-279} textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight={700} fontSize={18} fill="#FFC845">12</text>
    {/* lights */}
    <circle cx={14} cy={-80} r={14} fill="#FFE7A3" />
    {/* wheels */}
    {[140, 520].map((x) => (
      <g key={x} transform={`translate(${x} -40) rotate(${wheel})`}>
        <circle r={56} fill="#2B2B33" />
        <circle r={26} fill="#9AA0AE" />
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={15 * Math.cos((a * Math.PI) / 180)} cy={15 * Math.sin((a * Math.PI) / 180)} r={4.5} fill="#5E6472" />
        ))}
        <circle r={7} fill="#5E6472" />
      </g>
    ))}
  </g>
);
