import React from "react";
import { P } from "./palette";

// JUNO: the hero of One Power a Day. Drawn once, here; every episode uses this component.
// Origin (0,0) is between the feet; the figure is ~620 units tall at scale 1 (head centre y -440).
// Angles are degrees away from the body: 0 = arm hanging down, 90 = straight out, 170 = up.
export type JunoProps = {
  outfit?: "hoodie" | "pj";
  legs?: boolean; // false when sitting in bed (legs under the blanket)
  mouth?: number; // 0..1 from the voice
  shape?: "smile" | "flat" | "o" | "grin";
  eyes?: "open" | "closed" | "wide" | "sleepy" | "happy";
  brows?: "neutral" | "up" | "worried";
  blink?: boolean;
  look?: [number, number]; // pupil offset, -1..1
  armL?: number;
  armR?: number;
  elbowR?: number; // extra bend of the right forearm
  fingerR?: boolean; // index finger up (counting "one", snapping)
  walk?: number; // phase in radians; undefined = standing still
  sweat?: number; // 0..1
  tilt?: number; // head tilt, degrees
};

const Arm: React.FC<{ side: -1 | 1; angle: number; bend?: number; finger?: boolean; sleeve: string; cuff: string }> = ({ side, angle, bend = 0, finger, sleeve, cuff }) => {
  // side -1 = Juno's right (viewer's left)... we use viewer space: -1 = left of screen
  const rot = side === -1 ? angle : -angle;
  return (
    <g transform={`translate(${side * 92} -300) rotate(${rot})`}>
      <rect x={-23} y={-10} width={46} height={92} rx={23} fill={sleeve} />
      <g transform={`translate(0 76) rotate(${side === -1 ? bend : -bend})`}>
        <rect x={-21} y={-8} width={42} height={78} rx={21} fill={sleeve} />
        <rect x={-22} y={52} width={44} height={16} rx={8} fill={cuff} />
        <circle cx={0} cy={84} r={25} fill={P.skin} />
        {finger ? <rect x={-7} y={88} width={14} height={36} rx={7} fill={P.skin} /> : null}
      </g>
    </g>
  );
};

export const Juno: React.FC<JunoProps> = ({
  outfit = "hoodie",
  legs = true,
  mouth = 0,
  shape = "smile",
  eyes = "open",
  brows = "neutral",
  blink = false,
  look = [0, 0],
  armL = 12,
  armR = 12,
  elbowR = 0,
  fingerR = false,
  walk,
  sweat = 0,
  tilt = 0,
}) => {
  const top = outfit === "hoodie" ? P.hoodie : P.pj;
  const shade = outfit === "hoodie" ? P.hoodieShade : P.pjStripe;
  const swing = walk === undefined ? 0 : Math.sin(walk) * 22;
  const bob = walk === undefined ? 0 : Math.abs(Math.cos(walk)) * -10;
  const eyeState = blink && eyes !== "closed" ? "closed" : eyes;
  const browTilt = brows === "worried" ? 14 : brows === "up" ? -4 : 0;
  const browLift = brows === "up" ? -14 : brows === "worried" ? -6 : 0;
  const px = look[0] * 9;
  const py = look[1] * 9;
  const open = Math.max(0, Math.min(1, mouth));
  return (
    <g transform={`translate(0 ${bob})`}>
      {/* legs */}
      {legs ? (
        <g>
          {[-1, 1].map((s) => (
            <g key={s} transform={`translate(${s * 40} -160) rotate(${s * swing})`}>
              <rect x={-25} y={0} width={50} height={140} rx={24} fill={P.pants} />
              <ellipse cx={s * 6 + 8} cy={148} rx={42} ry={20} fill={P.shoe} />
              <rect x={s * 6 - 32} y={156} width={80} height={9} rx={4} fill={P.sole} />
            </g>
          ))}
        </g>
      ) : null}
      {/* back arm (left) */}
      <Arm side={-1} angle={armL + (walk === undefined ? 0 : -swing * 0.8)} sleeve={top} cuff={shade} />
      {/* body */}
      <path d="M -88 -330 Q -100 -330 -104 -300 L -112 -170 Q -114 -140 -84 -140 L 84 -140 Q 114 -140 112 -170 L 104 -300 Q 100 -330 88 -330 Z" fill={top} />
      {outfit === "hoodie" ? (
        <>
          <rect x={-58} y={-240} width={116} height={56} rx={22} fill={shade} />
          <path d="M -60 -334 Q 0 -290 60 -334" stroke={shade} strokeWidth={14} fill="none" strokeLinecap="round" />
          <line x1={-18} y1={-318} x2={-22} y2={-268} stroke={P.sole} strokeWidth={6} strokeLinecap="round" />
          <line x1={18} y1={-318} x2={22} y2={-268} stroke={P.sole} strokeWidth={6} strokeLinecap="round" />
        </>
      ) : (
        <>
          {[-290, -250, -210, -170].map((y) => (
            <rect key={y} x={-104} y={y} width={208} height={14} fill={shade} opacity={0.9} />
          ))}
        </>
      )}
      {/* front arm (right) */}
      <Arm side={1} angle={armR + (walk === undefined ? 0 : swing * 0.8)} bend={elbowR} finger={fingerR} sleeve={top} cuff={shade} />
      {/* head */}
      <g transform={`rotate(${tilt} 0 -360)`}>
        <circle cx={10} cy={-590} r={56} fill={P.hair} />
        <ellipse cx={8} cy={-548} rx={44} ry={15} fill={P.hoodie} />
        <ellipse cx={0} cy={-478} rx={124} ry={96} fill={P.hair} />
        <circle cx={-110} cy={-440} r={22} fill={P.skin} />
        <circle cx={110} cy={-440} r={22} fill={P.skin} />
        <circle cx={0} cy={-440} r={110} fill={P.skin} />
        {/* curly hairline */}
        {[-92, -62, -30, 2, 34, 66, 94].map((x, i) => (
          <circle key={x} cx={x} cy={-520 + Math.abs(x) * 0.42 + (i % 2) * 6} r={30} fill={P.hair} />
        ))}
        {/* cheeks + nose */}
        <ellipse cx={-70} cy={-398} rx={17} ry={10} fill={P.cheek} opacity={0.45} />
        <ellipse cx={70} cy={-398} rx={17} ry={10} fill={P.cheek} opacity={0.45} />
        <ellipse cx={0} cy={-412} rx={9} ry={6} fill={P.skinShade} />
        {/* eyes */}
        {[-1, 1].map((s) => {
          const cx = s * 40;
          if (eyeState === "closed") return <path key={s} d={`M ${cx - 22} -440 Q ${cx} -426 ${cx + 22} -440`} stroke={P.ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
          if (eyeState === "happy") return <path key={s} d={`M ${cx - 22} -436 Q ${cx} -458 ${cx + 22} -436`} stroke={P.ink} strokeWidth={7} fill="none" strokeLinecap="round" />;
          const ry = eyeState === "wide" ? 36 : eyeState === "sleepy" ? 18 : 30;
          const rx = eyeState === "wide" ? 30 : 26;
          return (
            <g key={s}>
              <ellipse cx={cx} cy={-442} rx={rx} ry={ry} fill={P.white} />
              <circle cx={cx + px} cy={-440 + py} r={eyeState === "wide" ? 11 : 14} fill={P.ink} />
              <circle cx={cx + px + 5} cy={-446 + py} r={4.5} fill={P.white} />
              {eyeState === "sleepy" ? <rect x={cx - 30} y={-470} width={60} height={26} fill={P.skin} /> : null}
            </g>
          );
        })}
        {/* brows */}
        {[-1, 1].map((s) => (
          <rect key={s} x={s * 40 - 22} y={-492 + browLift} width={44} height={10} rx={5} fill={P.hair}
            transform={`rotate(${-s * browTilt} ${s * 40} ${-487 + browLift})`} />
        ))}
        {/* mouth */}
        {open < 0.08 ? (
          shape === "o" ? (
            <ellipse cx={0} cy={-378} rx={12} ry={14} fill={P.mouth} />
          ) : shape === "flat" ? (
            <path d="M -20 -380 L 20 -380" stroke={P.ink} strokeWidth={7} strokeLinecap="round" />
          ) : shape === "grin" ? (
            <path d="M -32 -388 Q 0 -350 32 -388 Z" fill={P.mouth} stroke={P.ink} strokeWidth={3} strokeLinejoin="round" />
          ) : (
            <path d="M -26 -386 Q 0 -362 26 -386" stroke={P.ink} strokeWidth={7} fill="none" strokeLinecap="round" />
          )
        ) : (
          <g>
            <path
              d={`M ${-22 - 8 * open} -388 Q 0 ${-386 + 4} ${22 + 8 * open} -388 Q ${16 + 6 * open} ${-388 + 12 + 34 * open} 0 ${-388 + 14 + 36 * open} Q ${-16 - 6 * open} ${-388 + 12 + 34 * open} ${-22 - 8 * open} -388 Z`}
              fill={P.mouth}
            />
            <ellipse cx={0} cy={-388 + 8 + 28 * open} rx={12 + 4 * open} ry={4 + 6 * open} fill={P.tongue} />
          </g>
        )}
        {sweat > 0 ? (
          <path d="M 118 -500 Q 132 -470 118 -456 Q 104 -470 118 -500 Z" fill="#8FD3FF" opacity={sweat} />
        ) : null}
      </g>
    </g>
  );
};
