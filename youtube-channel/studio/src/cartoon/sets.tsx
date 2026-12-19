import React from "react";
import { P, DISPLAY } from "./cast/palette";

// Reusable sets and props for One Power a Day. Juno's bedroom and her street recur every episode.

export const rand = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// analog clock; hour/minute are the time shown, sec = seconds-hand angle in degrees
export const ClockFace: React.FC<{ r: number; hour: number; minute: number; sec?: number; face?: string; rim?: string }> = ({ r, hour, minute, sec, face = "#FFF8EC", rim = P.ink }) => {
  const ha = ((hour % 12) + minute / 60) * 30;
  const ma = minute * 6;
  return (
    <g>
      <circle r={r} fill={face} stroke={rim} strokeWidth={r * 0.12} />
      {Array.from({ length: 12 }).map((_, k) => (
        <rect key={k} x={-r * 0.03} y={-r * 0.86} width={r * 0.06} height={r * (k % 3 === 0 ? 0.16 : 0.09)} fill={rim} transform={`rotate(${k * 30})`} />
      ))}
      <rect x={-r * 0.05} y={-r * 0.5} width={r * 0.1} height={r * 0.56} rx={r * 0.05} fill={rim} transform={`rotate(${ha})`} />
      <rect x={-r * 0.035} y={-r * 0.74} width={r * 0.07} height={r * 0.8} rx={r * 0.035} fill={rim} transform={`rotate(${ma})`} />
      {sec !== undefined ? <rect x={-r * 0.012} y={-r * 0.78} width={r * 0.024} height={r * 0.9} fill="#E85D4A" transform={`rotate(${sec})`} /> : null}
      <circle r={r * 0.07} fill="#E85D4A" />
    </g>
  );
};

export const AlarmClock: React.FC<{ hour: number; minute: number; ring?: number }> = ({ hour, minute, ring = 0 }) => (
  <g>
    {[-1, 1].map((s) => (
      <g key={s} transform={`rotate(${s * 32}) translate(0 -78)`}>
        <path d="M -30 6 Q 0 -34 30 6 Z" fill="#E85D4A" />
        <rect x={-5} y={-36} width={10} height={14} rx={4} fill={P.ink} />
      </g>
    ))}
    <rect x={-5} y={-102} width={10} height={30} rx={5} fill={P.ink} />
    {[-1, 1].map((s) => (
      <rect key={s} x={s * 40 - 7} y={50} width={14} height={30} rx={6} fill={P.ink} transform={`rotate(${s * -22} ${s * 40} 50)`} />
    ))}
    <circle r={74} fill="#E85D4A" />
    <ClockFace r={58} hour={hour} minute={minute} rim={P.ink} />
    {ring > 0 ? (
      <g stroke={P.ink} strokeWidth={7} strokeLinecap="round" opacity={ring}>
        {[-1, 1].map((s) => (
          <g key={s}>
            <line x1={s * 104} y1={-70} x2={s * 132} y2={-92} />
            <line x1={s * 112} y1={-30} x2={s * 146} y2={-34} />
            <line x1={s * 106} y1={10} x2={s * 134} y2={26} />
          </g>
        ))}
      </g>
    ) : null}
  </g>
);

// Juno's bedroom (1920x1080). Drawn in two parts so the hero can sit between bed and blanket.
export const BedroomBack: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="bwall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFE5C6" />
        <stop offset="1" stopColor="#F8C59C" />
      </linearGradient>
      <radialGradient id="bsun" cx="0.78" cy="0.28" r="0.6">
        <stop offset="0" stopColor="#FFF6D8" stopOpacity="0.9" />
        <stop offset="1" stopColor="#FFF6D8" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x={-400} y={-200} width={2720} height={1480} fill="url(#bwall)" />
    {/* wallpaper dots */}
    {Array.from({ length: 70 }).map((_, k) => (
      <circle key={k} cx={-300 + (k % 14) * 180 + ((Math.floor(k / 14) % 2) * 90)} cy={40 + Math.floor(k / 14) * 170} r={9} fill="#F4B88C" opacity={0.55} />
    ))}
    {/* window */}
    <rect x={1330} y={150} width={380} height={380} rx={22} fill="#FFFFFF" />
    <rect x={1350} y={170} width={340} height={340} rx={12} fill="#BFE3F5" />
    <circle cx={1600} cy={260} r={58} fill="#FFE07A" />
    <ellipse cx={1440} cy={430} rx={90} ry={30} fill="#FFFFFF" opacity={0.9} />
    <ellipse cx={1500} cy={410} rx={60} ry={28} fill="#FFFFFF" opacity={0.9} />
    <rect x={1515} y={170} width={10} height={340} fill="#FFFFFF" />
    <rect x={1350} y={335} width={340} height={10} fill="#FFFFFF" />
    <path d="M 1300 120 Q 1350 330 1300 560 L 1390 560 Q 1360 330 1400 120 Z" fill="#EF6F5E" />
    <path d="M 1740 120 Q 1690 330 1740 560 L 1650 560 Q 1680 330 1640 120 Z" fill="#EF6F5E" />
    <rect x={1280} y={108} width={480} height={18} rx={9} fill="#B5533F" />
    <rect x={-400} y={-200} width={2720} height={1480} fill="url(#bsun)" />
    {/* framed doodle: a lightning bolt */}
    <rect x={120} y={210} width={190} height={230} rx={10} fill="#5B4B8A" />
    <rect x={138} y={228} width={154} height={194} rx={6} fill="#FFF8EC" />
    <path d="M 226 260 L 180 340 L 214 340 L 196 398 L 250 312 L 214 312 L 236 260 Z" fill="#F6A93B" />
    {/* floor + rug */}
    <rect x={-400} y={880} width={2720} height={400} fill="#B97A56" />
    {Array.from({ length: 16 }).map((_, k) => (
      <rect key={k} x={-400 + k * 180} y={880} width={4} height={400} fill="#A86B49" />
    ))}
    <ellipse cx={960} cy={980} rx={620} ry={70} fill="#7FC4B8" />
    <ellipse cx={960} cy={980} rx={540} ry={52} fill="#9DD5CB" />
    {/* nightstand */}
    <rect x={300} y={650} width={270} height={240} rx={16} fill="#E9A04E" />
    <rect x={288} y={636} width={294} height={30} rx={12} fill="#D98B3A" />
    <rect x={325} y={700} width={220} height={70} rx={10} fill="#D98B3A" />
    <circle cx={435} cy={735} r={9} fill="#7A4B2E" />
    {/* headboard */}
    <path d="M 600 880 L 600 520 Q 600 420 700 420 L 1240 420 Q 1340 420 1340 520 L 1340 880 Z" fill="#6C5BA8" />
    <path d="M 640 880 L 640 540 Q 640 466 712 466 L 1228 466 Q 1300 466 1300 540 L 1300 880 Z" fill="#7D6CBC" />
    {/* pillow */}
    <rect x={650} y={600} width={300} height={130} rx={60} fill="#FFFFFF" />
    <path d="M 690 640 Q 800 610 910 640" stroke="#E7E1F5" strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

// lump = 0..1 (1 = someone lying under it)
export const Blanket: React.FC<{ lump: number }> = ({ lump }) => {
  const h = 70 * lump;
  return (
    <g>
      <path d={`M 590 890 L 590 730 Q 700 ${712 - h} 860 ${716 - h} Q 1040 ${724 - h * 0.6} 1200 712 Q 1300 706 1350 728 L 1350 890 Z`} fill="#4FB3A3" />
      <path d={`M 590 760 Q 700 ${742 - h} 860 ${746 - h} Q 1040 ${754 - h * 0.6} 1200 742 Q 1300 736 1350 758`} stroke="#3E9A8C" strokeWidth={14} fill="none" />
      {[680, 820, 960, 1100, 1240].map((x, k) => (
        <g key={x} transform={`translate(${x} ${820 + (k % 2) * 30})`}>
          <path d="M -16 0 L 0 -16 L 16 0 L 0 16 Z" fill="#FFD86B" opacity={0.9} />
        </g>
      ))}
      <rect x={580} y={862} width={780} height={30} rx={10} fill="#3E9A8C" />
    </g>
  );
};

// The street outside (world coordinates, ~2600 wide). Bus stop, clock post, shops.
export const StreetBack: React.FC<{ sec?: number; frozen?: boolean }> = ({ sec }) => (
  <g>
    <defs>
      <linearGradient id="ssky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8FA3C4" />
        <stop offset="1" stopColor="#C4CFDD" />
      </linearGradient>
    </defs>
    <rect x={-600} y={-400} width={3800} height={1300} fill="url(#ssky)" />
    {/* clouds */}
    {[[-200, 120], [500, 70], [1200, 140], [1900, 90], [2500, 130]].map(([x, y], k) => (
      <g key={k} fill="#B4C0D3">
        <ellipse cx={x} cy={y} rx={200} ry={50} />
        <ellipse cx={x + 90} cy={y - 30} rx={110} ry={48} />
        <ellipse cx={x - 80} cy={y - 18} rx={90} ry={38} />
      </g>
    ))}
    {/* far buildings */}
    {Array.from({ length: 16 }).map((_, k) => {
      const w = 180 + rand(k) * 120;
      const h = 260 + rand(k + 40) * 260;
      const x = -500 + k * 240;
      return <rect key={k} x={x} y={700 - h} width={w} height={h} fill="#9AA6BE" />;
    })}
    {/* shopfront row */}
    {Array.from({ length: 9 }).map((_, k) => {
      const x = -460 + k * 420;
      const cols = ["#E58B6B", "#F2C46D", "#8DBF9E", "#C79BD8", "#7FB3D9"];
      const c = cols[k % cols.length];
      return (
        <g key={k}>
          <rect x={x} y={300} width={400} height={400} fill={c} />
          <rect x={x} y={300} width={400} height={26} fill="#000" opacity={0.08} />
          {[0, 1, 2].map((j) => (
            <rect key={j} x={x + 40 + j * 118} y={350} width={84} height={110} rx={8} fill="#E9F0F8" opacity={0.85} />
          ))}
          <rect x={x + 30} y={520} width={340} height={180} rx={6} fill="#384257" />
          <rect x={x + 44} y={534} width={200} height={152} rx={4} fill="#A9C6DA" opacity={0.8} />
          <rect x={x + 262} y={534} width={94} height={166} rx={4} fill="#2C3445" />
          <path d={`M ${x + 20} 486 L ${x + 380} 486 L ${x + 400} 520 L ${x} 520 Z`} fill={k % 2 ? "#F4F1EA" : "#E85D4A"} />
        </g>
      );
    })}
    {/* back sidewalk, road, front sidewalk */}
    <rect x={-600} y={700} width={3800} height={64} fill="#B8BCC8" />
    <rect x={-600} y={760} width={3800} height={200} fill="#5A5F6E" />
    {Array.from({ length: 20 }).map((_, k) => (
      <rect key={k} x={-560 + k * 200} y={852} width={110} height={12} rx={6} fill="#E8E2C9" opacity={0.85} />
    ))}
    <rect x={-600} y={956} width={3800} height={14} fill="#8D92A0" />
    <rect x={-600} y={968} width={3800} height={300} fill="#C9CDD6" />
    {Array.from({ length: 22 }).map((_, k) => (
      <rect key={k} x={-600 + k * 180} y={968} width={4} height={300} fill="#B6BAC4" />
    ))}
    {/* puddles */}
    <ellipse cx={1720} cy={1032} rx={130} ry={18} fill="#9FB2CC" opacity={0.8} />
    <ellipse cx={420} cy={1050} rx={100} ry={14} fill="#9FB2CC" opacity={0.8} />
    {/* clock post on the far pavement (8:14, the moment time stops) */}
    <g transform="translate(1460 0)">
      <rect x={-11} y={330} width={22} height={410} fill="#2F4B7C" />
      <rect x={-28} y={724} width={56} height={18} rx={6} fill="#2F4B7C" />
      <g transform="translate(0 280)">
        <ClockFace r={66} hour={8} minute={14} sec={sec} rim="#2F4B7C" />
      </g>
    </g>
    {/* lamp post */}
    <g transform="translate(-180 0)">
      <rect x={-10} y={420} width={20} height={560} fill="#2F4B7C" />
      <path d="M -10 430 Q -10 400 40 400 L 80 400" stroke="#2F4B7C" strokeWidth={14} fill="none" />
      <path d="M 60 396 L 110 396 L 100 430 L 70 430 Z" fill="#2F4B7C" />
    </g>
  </g>
);

export const BusStop: React.FC = () => (
  <g>
    <rect x={-9} y={-380} width={18} height={380} fill="#2F4B7C" />
    <circle cx={0} cy={-400} r={56} fill="#E85D4A" stroke="#FFFFFF" strokeWidth={8} />
    <text x={0} y={-384} textAnchor="middle" fontFamily={DISPLAY} fontWeight={700} fontSize={46} fill="#FFFFFF">
      12
    </text>
  </g>
);

export const Bench: React.FC = () => (
  <g>
    <rect x={-250} y={-150} width={500} height={26} rx={10} fill="#C9773F" />
    <rect x={-250} y={-200} width={500} height={22} rx={10} fill="#C9773F" />
    <rect x={-250} y={-96} width={500} height={30} rx={10} fill="#D98B4E" />
    {[-210, 210].map((x) => (
      <g key={x}>
        <rect x={x - 10} y={-210} width={20} height={210} fill="#3A3F55" />
        <rect x={x - 40} y={-70} width={80} height={14} rx={6} fill="#3A3F55" />
      </g>
    ))}
  </g>
);

export const Zzz: React.FC<{ f: number; x: number; y: number; scale?: number; color?: string }> = ({ f, x, y, scale = 1, color = "#FFFFFF" }) => (
  <g>
    {[0, 1, 2].map((k) => {
      const t = ((f + k * 18) % 54) / 54;
      return (
        <text
          key={k}
          x={x + t * 70 * scale + Math.sin(t * 6 + k) * 10}
          y={y - t * 150 * scale}
          fontFamily={DISPLAY}
          fontWeight={700}
          fontSize={(34 + k * 6 + t * 26) * scale}
          fill={color}
          stroke={P.ink}
          strokeWidth={3 * scale}
          paintOrder="stroke"
          opacity={Math.sin(Math.PI * t)}
        >
          z
        </text>
      );
    })}
  </g>
);
