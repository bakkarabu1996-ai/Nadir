import React from "react";
import { P } from "./palette";

// BISCUIT: Juno's cat. Orange, round, permanently unimpressed, right ear folded.
// Biscuit is the one who swats the Dial every morning. Origin = bottom centre, ~260 tall sitting.
export type BiscuitProps = {
  pose?: "sit" | "loaf";
  eyes?: "grumpy" | "closed" | "open";
  mouth?: "w" | "yawn";
  tail?: number; // wag phase (radians); fixed value = frozen
  paw?: number; // 0..1 right paw raised (swat)
};

export const Biscuit: React.FC<BiscuitProps> = ({ pose = "sit", eyes = "grumpy", mouth = "w", tail = 0, paw = 0 }) => {
  const loaf = pose === "loaf";
  const hy = loaf ? -110 : -175; // head centre
  const wag = Math.sin(tail) * 14;
  return (
    <g>
      {/* tail */}
      <g transform={`translate(${loaf ? 90 : 62} ${loaf ? -40 : -30}) rotate(${wag})`}>
        <path d="M 0 0 Q 70 -10 64 -80 Q 60 -112 36 -110" stroke={P.cat} strokeWidth={26} fill="none" strokeLinecap="round" />
        <path d="M 52 -96 Q 46 -110 36 -110" stroke={P.catShade} strokeWidth={26} fill="none" strokeLinecap="round" />
      </g>
      {/* body */}
      {loaf ? (
        <ellipse cx={0} cy={-52} rx={108} ry={54} fill={P.cat} />
      ) : (
        <>
          <ellipse cx={0} cy={-72} rx={78} ry={74} fill={P.cat} />
          <ellipse cx={0} cy={-62} rx={44} ry={54} fill={P.catLight} />
        </>
      )}
      {/* stripes on the back */}
      {[-30, 0, 30].map((x) => (
        <rect key={x} x={x - 6 + (loaf ? 20 : 0)} y={loaf ? -104 : -138} width={12} height={28} rx={6} fill={P.catShade} />
      ))}
      {/* front paws */}
      <ellipse cx={-26} cy={-10} rx={24} ry={14} fill={P.catLight} />
      <g transform={`translate(26 -10) rotate(${-120 * paw}) translate(0 ${-30 * paw})`}>
        <ellipse cx={0} cy={0} rx={24} ry={14 + 18 * paw} fill={P.catLight} />
      </g>
      {/* head */}
      <g transform={`translate(${loaf ? -60 : 0} ${hy})`}>
        <path d="M -52 -30 L -46 -88 L -10 -50 Z" fill={P.cat} />
        <path d="M -44 -42 L -42 -74 L -20 -50 Z" fill={P.catNose} opacity={0.6} />
        {/* the folded right ear */}
        <path d="M 14 -52 L 56 -64 L 50 -26 Z" fill={P.catShade} />
        <circle cx={0} cy={0} r={62} fill={P.cat} />
        {[-14, 0, 14].map((x) => (
          <rect key={x} x={x - 4} y={-60} width={8} height={22} rx={4} fill={P.catShade} />
        ))}
        <ellipse cx={0} cy={22} rx={30} ry={22} fill={P.catLight} />
        {/* eyes */}
        {[-1, 1].map((s) =>
          eyes === "closed" ? (
            <path key={s} d={`M ${s * 24 - 13} -4 Q ${s * 24} 6 ${s * 24 + 13} -4`} stroke={P.ink} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <g key={s}>
              <ellipse cx={s * 24} cy={-4} rx={14} ry={eyes === "open" ? 16 : 13} fill="#F4F1C2" />
              <ellipse cx={s * 24} cy={-2} rx={4} ry={eyes === "open" ? 12 : 9} fill={P.ink} />
              {eyes === "grumpy" ? <rect x={s * 24 - 16} y={-22} width={32} height={14} fill={P.cat} /> : null}
            </g>
          ),
        )}
        {/* nose + mouth */}
        <path d="M -7 12 L 7 12 L 0 20 Z" fill={P.catNose} />
        {mouth === "yawn" ? (
          <ellipse cx={0} cy={36} rx={13} ry={17} fill={P.mouth} />
        ) : (
          <path d="M -12 26 Q -6 32 0 24 Q 6 32 12 26" stroke={P.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
        )}
        {/* whiskers */}
        {[-1, 1].map((s) => (
          <g key={s} stroke={P.ink} strokeWidth={3} strokeLinecap="round" opacity={0.7}>
            <line x1={s * 34} y1={20} x2={s * 76} y2={12} />
            <line x1={s * 34} y1={28} x2={s * 76} y2={32} />
          </g>
        ))}
      </g>
    </g>
  );
};
