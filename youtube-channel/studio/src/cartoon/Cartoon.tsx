import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig, spring } from "remotion";
import data from "./data.json";
import { P, DISPLAY } from "./cast/palette";
import { Juno, JunoProps } from "./cast/Juno";
import { Biscuit } from "./cast/Biscuit";
import { Dial, landingRotation } from "./cast/Dial";
import { Bus } from "./cast/Bus";
import { Pip, Commuter } from "./cast/Extras";
import { AlarmClock, BedroomBack, Blanket, StreetBack, BusStop, Bench, Zzz, rand } from "./sets";

// ONE POWER A DAY, episode 1: "Pause Time". Every timing comes from data.json (cartoon/build.py),
// so the picture, the voice and the sound effects share one clock.

const E = data.events as Record<string, number>;
const SC = Object.fromEntries(data.scenes.map((s) => [s.id, s.from])) as Record<string, number>;
const LN = Object.fromEntries(data.lines.map((l) => [l.id, l])) as Record<string, { from: number; frames: number }>;
const lnA = (id: string) => LN[id].from;
const lnB = (id: string) => LN[id].from + LN[id].frames;

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const prog = (f: number, a: number, b: number) => clamp((f - a) / (b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp(t);
const eo = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
const eio = (t: number) => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const blinkAt = (f: number, seed = 0) => (f + seed * 41) % (86 + seed * 17) < 4;
const mouthAt = (f: number) => (data.mouth as number[])[f] ?? 0;
const breath = (f: number) => 0.012 * Math.sin(f / 13);

const SPIN_R = landingRotation(4, 3); // lands on PAUSE TIME after three full turns (1170 deg)
const spinRot = (f: number) => {
  if (f < E.swat) return 0;
  if (f <= E.land) return SPIN_R * (1 - Math.pow(1 - (f - E.swat) / (E.land - E.swat), 3));
  return SPIN_R + 5 * Math.sin((f - E.land) * 0.9) * Math.exp(-(f - E.land) / 5);
};

const Layer: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({ style, children }) => (
  <AbsoluteFill style={style}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ overflow: "visible" }}>
      {children}
    </svg>
  </AbsoluteFill>
);

const Cam: React.FC<{ cx: number; cy: number; s: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ cx, cy, s, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${960 + dx} ${540 + dy}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>
);

const Hero: React.FC<{ x: number; y: number; s: number; rot?: number; br?: number } & JunoProps> = ({ x, y, s, rot = 0, br = 0, ...p }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s} ${s * (1 + br)})`}>
    <Juno {...p} />
  </g>
);

const Shadow: React.FC<{ x: number; y: number; w: number; o?: number }> = ({ x, y, w, o = 0.18 }) => <ellipse cx={x} cy={y} rx={w} ry={w * 0.16} fill="#000" opacity={o} />;

// hand position of Juno's right arm (no elbow bend) in world space
const handR = (x: number, y: number, s: number, angle: number): [number, number] => {
  const a = (angle * Math.PI) / 180;
  return [x + s * (92 + 160 * Math.sin(a)), y + s * (-300 + 160 * Math.cos(a))];
};

// ---------------------------------------------------------------- 1. bedroom
const Bedroom: React.FC<{ f: number; fps: number }> = ({ f, fps }) => {
  const sit = f < E.sitUp ? 0 : spring({ frame: f - E.sitUp, fps, config: { damping: 10, stiffness: 170 } });
  const ring = f < E.slap ? 1 : 0;
  const shake = f < E.slap ? Math.sin(f * 2.6) * 9 : 0;
  const squash = f >= E.slap ? 1 - 0.22 * Math.exp(-(f - E.slap) / 4) * Math.cos((f - E.slap) * 0.8) : 1;
  // the slap arm (comes out from under the blanket)
  const ext = f < 12 ? 0 : f < 20 ? eo((f - 12) / 8) * 0.85 : f < 28 ? 1 : 1 - eio((f - 28) / 6);
  const phi = ((f < 20 ? 22 : f < 24 ? lerp(22, 44, (f - 20) / 4) : 44) * Math.PI) / 180;
  const L = 425 * ext;
  const piv: [number, number] = [650, 770];
  const hand: [number, number] = [piv[0] - L * Math.sin(phi), piv[1] - L * Math.cos(phi)];
  // Juno
  const talking = (f >= lnA("L1") && f < lnB("L1")) || (f >= lnA("L2") && f < lnB("L2"));
  const finger = f >= 72 && f < 140;
  const armR = finger ? lerp(12, 150, prog(f, 68, 76)) : lerp(150, 12, prog(f, 140, 150));
  const lookClock = f >= 142 && f < 182;
  const push = eio(prog(f, E.sitUp + 4, E.sitUp + 30));
  const cs = lerp(1.04, 1.5, push) + 0.06 * prog(f, E.sitUp + 30, SC.dial);
  const cx = lerp(960, 880, push);
  const cy = lerp(560, 600, push);
  return (
    <Layer>
      <Cam cx={cx} cy={cy} s={cs}>
        <BedroomBack />
        <g transform={`translate(355 636) rotate(${shake}) scale(${2 - squash} ${squash}) translate(0 -80) scale(0.85)`}>
          <AlarmClock hour={7} minute={0} ring={ring} />
        </g>
        <g transform="translate(500 539) scale(0.22)">
          <Dial rot={0} blink={blinkAt(f, 3)} />
        </g>
        <defs>
          <clipPath id="bedclip">
            <rect x={560} y={-400} width={820} height={1285} />
          </clipPath>
        </defs>
        <g clipPath="url(#bedclip)">
        <Hero
          x={870}
          y={860 + 200 * (1 - sit)}
          s={0.68}
          br={breath(f)}
          outfit="pj"
          legs={false}
          mouth={talking ? mouthAt(f) : 0}
          eyes={f < E.sitUp + 16 ? "sleepy" : "open"}
          blink={f > E.sitUp + 16 && blinkAt(f, 1)}
          brows={finger ? "up" : "neutral"}
          look={lookClock ? [-1, -0.3] : [0, 0]}
          tilt={lookClock ? -6 : 0}
          armR={armR}
          fingerR={finger}
        />
        </g>
        {L > 2 ? (
          <g>
            <line x1={piv[0]} y1={piv[1]} x2={hand[0]} y2={hand[1]} stroke={P.pj} strokeWidth={46} strokeLinecap="round" />
            <circle cx={hand[0] + 30 * Math.sin(phi)} cy={hand[1] + 30 * Math.cos(phi)} r={24} fill={P.pjStripe} />
            <circle cx={hand[0]} cy={hand[1]} r={29} fill={P.skin} />
          </g>
        ) : null}
        <Blanket lump={1 - clamp(sit)} />
        <g transform="translate(1235 722) scale(0.8)">
          <Biscuit pose="loaf" eyes={f < 8 || f > 70 ? "closed" : "grumpy"} tail={f * 0.08} />
        </g>
      </Cam>
    </Layer>
  );
};

// ---------------------------------------------------------------- 2. the Dial
const DialScene: React.FC<{ f: number; fps: number }> = ({ f, fps }) => {
  const rot = spinRot(f);
  const speed = Math.abs(spinRot(f) - spinRot(f - 1));
  const frac = (((rot % 60) + 60) % 60) / 60;
  const flap = f > E.swat && f < E.land + 2 ? -22 * clamp(1 - frac / 0.3) * clamp(speed / 6) : 0;
  const paw = f < E.swat - 5 ? 0 : f < E.swat ? eo((f - E.swat + 5) / 5) : 1 - eio((f - E.swat) / 7);
  const landed = f >= E.land;
  const k = landed ? eo((f - E.land) / 10) : 0;
  const stampS = f < E.stamp ? 0 : spring({ frame: f - E.stamp, fps, config: { damping: 9, stiffness: 240 } });
  const shake = f >= E.stamp ? 14 * Math.exp(-(f - E.stamp) / 4) * Math.sin((f - E.stamp) * 2.4) : 0;
  const talking = (f >= lnA("L3") && f < lnB("L3")) || (f >= lnA("L4") && f < lnB("L4"));
  const cs = lerp(1, 1.06, prog(f, SC.dial, SC.street));
  return (
    <Layer>
      <Cam cx={960} cy={540} s={cs} dx={shake} dy={shake * 0.5}>
        <defs>
          <linearGradient id="dwall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFE2C1" />
            <stop offset="1" stopColor="#F7C196" />
          </linearGradient>
        </defs>
        <rect x={-200} y={-200} width={2320} height={1480} fill="url(#dwall)" />
        {Array.from({ length: 48 }).map((_, i) => (
          <circle key={i} cx={-100 + (i % 12) * 190 + (Math.floor(i / 12) % 2) * 95} cy={60 + Math.floor(i / 12) * 220} r={12} fill="#F4B88C" opacity={0.5} />
        ))}
        <path d="M 1180 -40 L 1560 -40 L 1900 900 L 1420 900 Z" fill="#FFF6D8" opacity={0.35} />
        {/* sunburst behind the Dial once it lands */}
        {k > 0 ? (
          <g transform={`translate(860 470) rotate(${(f - E.land) * 0.6})`} opacity={0.55 * k}>
            {Array.from({ length: 16 }).map((_, i) => (
              <path key={i} d="M 0 0 L 1400 -110 L 1400 110 Z" fill={i % 2 ? "#FFE7A3" : "#FFD3E8"} transform={`rotate(${i * 22.5})`} />
            ))}
          </g>
        ) : null}
        <Hero
          x={1560}
          y={1000}
          s={1.05}
          br={breath(f)}
          outfit="pj"
          legs={false}
          mouth={talking ? mouthAt(f) : 0}
          shape={f >= lnB("L4") ? "grin" : "smile"}
          eyes={landed ? "wide" : "open"}
          blink={!landed && blinkAt(f, 2)}
          brows={landed ? "up" : "neutral"}
          look={[-1, landed ? -0.2 : 0.1]}
          tilt={-5}
          armL={landed ? lerp(12, 60, prog(f, E.land, E.land + 6)) : 12}
        />
        {/* nightstand top, in front of Juno */}
        <rect x={-200} y={836} width={2320} height={40} rx={14} fill="#D98B3A" />
        <rect x={-200} y={870} width={2320} height={400} fill="#E9A04E" />
        <g transform="translate(860 470) scale(0.82)">
          <Dial rot={rot} glow={k} face={landed ? "excited" : "idle"} blink={blinkAt(f, 3)} flap={flap} />
        </g>
        {speed > 8
          ? [0.33, 0.66].map((g) => (
              <g key={g} transform="translate(860 470) scale(0.82)" opacity={0.3}>
                <Dial rot={rot - speed * g} face="idle" flap={flap} />
              </g>
            ))
          : null}
        <Shadow x={470} y={876} w={90} />
        <g transform="translate(470 876) scale(1.05)">
          <Biscuit pose="sit" eyes="grumpy" tail={f * 0.1} paw={paw} />
        </g>
        {/* the stamp */}
        {stampS > 0 ? (
          <g transform={`translate(930 730) rotate(-6) scale(${lerp(2.1, 0.92, stampS)})`} opacity={clamp((f - E.stamp) / 3)}>
            <rect x={-330} y={-82} width={660} height={164} rx={30} fill={P.ink} />
            <rect x={-318} y={-70} width={636} height={140} rx={24} fill={P.pause} />
            <text x={0} y={34} textAnchor="middle" fontFamily={DISPLAY} fontWeight={700} fontSize={104} fill="#FFFFFF" letterSpacing={4}>
              PAUSE TIME
            </text>
          </g>
        ) : null}
      </Cam>
      {landed && f < E.land + 7 ? <rect x={0} y={0} width={1920} height={1080} fill="#FFFFFF" opacity={0.6 * (1 - (f - E.land) / 7)} /> : null}
    </Layer>
  );
};

// ---------------------------------------------------------------- street pieces (shared by 3, 4, 5)
const F = E.freeze;
const PIP_X = 520;
const PIP_Y = 300;
const busX = (f: number) => 180 - 120 * Math.pow(prog(Math.min(f, F), SC.street, F), 2);
const commuterX = (f: number) => 1960 - (Math.min(f, F) - SC.street) * 4;
const POKE_DROP: [number, number] = [1262, 742];

const RainLayer: React.FC<{ f: number; from: number; to: number; size: number }> = ({ f, from, to, size }) => {
  const ff = Math.min(f, F);
  const frozen = f >= F;
  return (
    <g>
      {Array.from({ length: to - from }).map((_, j) => {
        const i = from + j;
        const x = -260 + rand(i) * 2700;
        const v = 30 + rand(i + 500) * 14;
        const y = ((rand(i + 1000) * 1300 + v * (ff - SC.street)) % 1300) - 120;
        if (Math.hypot(x - POKE_DROP[0], y - POKE_DROP[1]) < 70) return null;
        return frozen ? (
          <g key={i} transform={`translate(${x} ${y}) scale(${size})`} opacity={0.9}>
            <path d="M 0 -16 C 4 -8 9 -2 9 4 A 9 9 0 0 1 -9 4 C -9 -2 -4 -8 0 -16 Z" fill="#DCE8F7" />
            <circle cx={-3} cy={2} r={2.4} fill="#FFFFFF" />
          </g>
        ) : (
          <line key={i} x1={x} y1={y} x2={x - 5 * size} y2={y - 34 * size} stroke="#E6EEF8" strokeWidth={3 * size} strokeLinecap="round" opacity={0.75} />
        );
      })}
    </g>
  );
};

const StreetWorld: React.FC<{ f: number }> = ({ f }) => {
  const ff = Math.min(f, F);
  const bx = busX(f);
  const yawn = 0.5 + 0.5 * Math.sin((ff - F) * 0.25 + Math.PI / 2);
  const pipX = PIP_X + (F - ff) * 6;
  const pipFlap = (ff - F) * 0.9 + Math.PI / 2;
  return (
    <g>
      <StreetBack sec={(ff - SC.street) * 6} />
      <g transform={`translate(${commuterX(f)} 740) scale(0.5)`}>
        <Commuter stride={ff * 0.5} spill={prog(ff, SC.street + 14, F)} />
      </g>
      <Shadow x={bx + 495} y={930} w={520} o={0.22} />
      <g transform={`translate(${bx} 905) scale(1.5)`}>
        <Bus yawn={yawn} wheel={-(180 - bx) * 2} />
      </g>
      <g transform="translate(1320 968)">
        <BusStop />
      </g>
      <g transform="translate(1700 968)">
        <Bench />
      </g>
      <g transform={`translate(${pipX} ${PIP_Y})`}>
        <Pip flap={pipFlap} />
      </g>
      {f >= F ? (
        <g fill="#F1EFFA">
          <path d={`M ${PIP_X + 70} ${PIP_Y + 60} q 14 -8 26 4 q -14 6 -26 -4 z`} />
        </g>
      ) : null}
      <RainLayer f={f} from={0} to={120} size={1} />
    </g>
  );
};

const freezeStyle = (f: number): React.CSSProperties => {
  const k = f < F ? 0 : eo((f - F) / 8);
  return { filter: `saturate(${1 - 0.6 * k}) brightness(${1 - 0.04 * k}) contrast(${1 - 0.06 * k})` };
};
const FreezeTint: React.FC<{ f: number }> = ({ f }) => {
  const k = f < F ? 0 : eo((f - F) / 8);
  return k > 0 ? <rect x={-1000} y={-1000} width={5000} height={3000} fill="#6E5BD8" opacity={0.15 * k} /> : null;
};

// ---------------------------------------------------------------- 3. the street
const Street: React.FC<{ f: number; fps: number }> = ({ f }) => {
  const s = 0.62;
  // Juno's path
  let x = 1450;
  let walk: number | undefined;
  if (f < 336) {
    x = lerp(2080, 1450, (f - SC.street) / (336 - SC.street));
    walk = f * 0.6;
  } else if (f >= 409 && f < 500) {
    x = lerp(1450, 1130, eio(prog(f, 409, 500)));
    walk = (f - 409) * 0.34;
  } else if (f >= 500) x = 1130;
  const snapUp = f >= 334 && f < 356;
  let armR = snapUp ? lerp(12, 155, prog(f, 334, 340)) : 12;
  let armL = 12;
  if (f >= 352 && f < 404) {
    const o = eo(prog(f, 352, 360)) * (1 - eio(prog(f, 396, 404)));
    armR = lerp(snapUp ? 155 : 12, 78, o);
    armL = 12 + 66 * o;
  }
  const poke = f >= 512 && f < 552;
  if (poke) armR = f < 540 ? lerp(12, 140, eo(prog(f, 512, 523))) : lerp(140, 12, prog(f, 540, 552));
  const talking = ["L5", "L6", "L7"].some((id) => f >= lnA(id) && f < lnB(id));
  const lookAround = f >= 354 && f < 404 ? [Math.sin((f - 354) / 7) * 0.9, -0.2] : f >= 409 && f < 500 ? [-0.6, -0.4] : poke ? [0.7, -0.8] : [0, 0];
  const happy = (f >= F + 2 && f < 352) || f >= 556;
  // camera
  const cx = f < 409 ? 960 : f < 505 ? lerp(960, 900, eio(prog(f, 409, 500))) : lerp(900, 1090, eio(prog(f, 505, 520)));
  const cy = f < 409 ? 540 : f < 505 ? lerp(540, 590, eio(prog(f, 409, 500))) : lerp(590, 700, eio(prog(f, 505, 520)));
  const cs = f < 409 ? 1 : f < 505 ? lerp(1, 1.08, eio(prog(f, 409, 500))) : lerp(1.08, 1.45, eio(prog(f, 505, 520)));
  const hand = handR(1450, 1010, s, 155);
  const popT = f - 524;
  return (
    <AbsoluteFill>
      <Layer style={freezeStyle(f)}>
        <Cam cx={cx} cy={cy} s={cs}>
          <StreetWorld f={f} />
          <FreezeTint f={f} />
        </Cam>
      </Layer>
      <Layer>
        <Cam cx={cx} cy={cy} s={cs}>
          <Shadow x={x} y={1012} w={70} />
          <Hero
            x={x}
            y={1010}
            s={s}
            br={walk === undefined ? breath(f) : 0}
            walk={walk}
            mouth={talking ? mouthAt(f) : 0}
            shape={happy ? "grin" : "smile"}
            eyes={happy && f < 352 ? "happy" : "open"}
            blink={blinkAt(f, 4)}
            brows={f >= F && f < 404 ? "up" : "neutral"}
            look={lookAround as [number, number]}
            armL={armL}
            armR={armR}
            fingerR={snapUp || (poke && f < 540)}
          />
          {/* snap sparkle */}
          {f >= E.snap && f < E.snap + 6 ? (
            <g transform={`translate(${hand[0]} ${hand[1] - 20})`} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round">
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={i} x1={0} y1={-26 - (f - E.snap) * 4} x2={0} y2={-46 - (f - E.snap) * 6} transform={`rotate(${-60 + i * 30})`} />
              ))}
            </g>
          ) : null}
        </Cam>
      </Layer>
      <Layer style={freezeStyle(f)}>
        <Cam cx={cx} cy={cy} s={cs}>
          <RainLayer f={f} from={120} to={150} size={1.7} />
          {/* the raindrop Juno pokes */}
          {f >= F && popT < 0 ? (
            <g transform={`translate(${POKE_DROP[0]} ${POKE_DROP[1]}) scale(2.2)`}>
              <path d="M 0 -16 C 4 -8 9 -2 9 4 A 9 9 0 0 1 -9 4 C -9 -2 -4 -8 0 -16 Z" fill="#DCE8F7" />
              <circle cx={-3} cy={2} r={2.4} fill="#FFFFFF" />
            </g>
          ) : null}
          {popT >= 0 ? (
            <g transform={`translate(${POKE_DROP[0]} ${POKE_DROP[1]})`}>
              {popT < 8 ? <circle r={14 + popT * 6} fill="none" stroke="#FFFFFF" strokeWidth={5 * (1 - popT / 8)} /> : null}
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const a = (i / 6) * Math.PI * 2 + 0.3;
                const d = 16 + 34 * eo(popT / 7);
                return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={6} fill="#DCE8F7" />;
              })}
            </g>
          ) : null}
          <FreezeTint f={f} />
        </Cam>
      </Layer>
      {/* shockwave */}
      {f >= F && f < F + 18 ? (
        <Layer>
          <Cam cx={cx} cy={cy} s={cs}>
            <circle cx={hand[0]} cy={hand[1]} r={2600 * eo((f - F) / 18)} fill="none" stroke="#FFFFFF" strokeWidth={30 * (1 - (f - F) / 18) + 2} opacity={0.85 * (1 - (f - F) / 18)} />
          </Cam>
        </Layer>
      ) : null}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 4. naps
const Nap: React.FC<{ f: number }> = ({ f }) => {
  const s = 0.62;
  const shot = f < E.nap2 ? 0 : f < E.nap3 ? 1 : 2;
  const bx = busX(f);
  const cam =
    shot === 0
      ? { cx: lerp(1700, 1680, prog(f, SC.nap, E.nap2)), cy: 760, s: lerp(1.3, 1.38, prog(f, SC.nap, E.nap2)) }
      : shot === 1
      ? { cx: 620, cy: 470, s: lerp(1.22, 1.28, prog(f, E.nap2, E.nap3)) }
      : { cx: 1560, cy: lerp(800, 720, eio(prog(f, E.nap3, SC.twist))), s: lerp(1.7, 1.12, eio(prog(f, E.nap3, SC.twist))) };
  const br = 0.03 * Math.sin(f / 9);
  let junoEl: React.ReactNode;
  let z: [number, number, number];
  if (shot === 0) {
    junoEl = <Hero x={1905} y={803} s={s} rot={-90} br={br} eyes="closed" shape="o" armL={8} armR={8} />;
    z = [1600, 700, 1];
  } else if (shot === 1) {
    const roof = 905 - 300 * 1.5;
    junoEl = <Hero x={bx + 985} y={roof - 69} s={s} rot={-90} br={br} eyes="closed" shape="o" armL={8} armR={160} />;
    z = [bx + 985 - 273, roof - 150, 1];
  } else {
    junoEl = (
      <g>
        <rect x={1300} y={846} width={170} height={60} rx={30} fill="#FFFFFF" />
        <Hero x={1700} y={831} s={s} rot={-90} br={br} eyes="closed" shape="o" />
        <rect x={1478} y={758} width={250} height={146} rx={70} fill="#E85D4A" />
        <rect x={1478} y={770} width={250} height={20} fill="#C94A3A" opacity={0.6} />
        <path d="M 1500 830 L 1712 830" stroke="#F7EFE6" strokeWidth={6} strokeDasharray="12 10" />
      </g>
    );
    z = [1430, 700, 1.4];
  }
  return (
    <AbsoluteFill>
      <Layer style={freezeStyle(f)}>
        <Cam cx={cam.cx} cy={cam.cy} s={cam.s}>
          <StreetWorld f={f} />
          <FreezeTint f={f} />
        </Cam>
      </Layer>
      <Layer>
        <Cam cx={cam.cx} cy={cam.cy} s={cam.s}>
          {junoEl}
          <Zzz f={f} x={z[0]} y={z[1]} scale={z[2]} />
        </Cam>
      </Layer>
      <Layer style={freezeStyle(f)}>
        <Cam cx={cam.cx} cy={cam.cy} s={cam.s}>
          <RainLayer f={f} from={120} to={150} size={1.7} />
          <FreezeTint f={f} />
        </Cam>
      </Layer>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 5. the twist
const Puff: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) =>
  t >= 0 && t < 16 ? (
    <g transform={`translate(${x} ${y}) scale(2)`} opacity={1 - t / 16}>
      {[[-14, -10, 16], [12, -18, 13], [0, -30, 11]].map(([dx, dy, r], i) => (
        <circle key={i} cx={dx * (1 + t / 8)} cy={dy - t * 2.2} r={r * (0.6 + t / 12)} fill="#B9B3CF" />
      ))}
      {t < 5 ? (
        <g stroke="#FFFFFF" strokeWidth={4} strokeLinecap="round">
          <line x1={-6} y1={-4} x2={-16} y2={-14} />
          <line x1={6} y1={-4} x2={14} y2={-16} />
        </g>
      ) : null}
    </g>
  ) : null;

const Twist: React.FC<{ f: number }> = ({ f }) => {
  const s = 0.62;
  const X = 1150;
  const stretch = f < 728 ? eo(prog(f, E.stretch, E.stretch + 10)) * (1 - eio(prog(f, 716, 728))) : 0;
  const snap1 = f >= E.fail1 - 6 && f < E.fail1 + 12;
  const snap2 = f >= E.fail2 - 5 && f < E.fail2 + 12;
  let armR = 12 + 153 * stretch;
  const armL = 12 + 153 * stretch;
  if (snap1) armR = lerp(12, 155, prog(f, E.fail1 - 6, E.fail1)) - (f > E.fail1 + 6 ? lerp(0, 143, prog(f, E.fail1 + 6, E.fail1 + 12)) : 0);
  if (snap2) armR = lerp(12, 158, prog(f, E.fail2 - 5, E.fail2)) - (f > E.fail2 + 8 ? lerp(0, 146, prog(f, E.fail2 + 8, E.fail2 + 12)) : 0);
  const shakeArm = snap2 && f >= E.fail2 && f < E.fail2 + 8 ? Math.sin(f * 3) * 4 : 0;
  const worried = f >= E.fail2 + 4;
  const talking = ["L9", "L10"].some((id) => f >= lnA(id) && f < lnB(id));
  const push = eio(prog(f, lnA("L10") - 4, lnA("L10") + 14));
  const cam = { cx: X + 20 * push, cy: lerp(760, 735, push), s: lerp(1.45, 2.55, push) + 0.08 * prog(f, lnA("L10") + 14, SC.end) };
  const hand = handR(X, 1010, s, 155);
  const look: [number, number] = f >= E.fail1 + 4 && f < E.fail2 - 4 ? [Math.sin((f - E.fail1) / 3) * 0.9, 0] : worried ? [0, 0] : [0, 0];
  return (
    <AbsoluteFill>
      <Layer style={freezeStyle(f)}>
        <Cam cx={cam.cx} cy={cam.cy} s={cam.s}>
          <StreetWorld f={f} />
          <FreezeTint f={f} />
        </Cam>
      </Layer>
      <Layer>
        <Cam cx={cam.cx} cy={cam.cy} s={cam.s}>
          <Shadow x={X} y={1012} w={70} />
          <Hero
            x={X}
            y={1010}
            s={s}
            br={breath(f)}
            mouth={talking ? mouthAt(f) : 0}
            shape={stretch > 0.3 ? "o" : worried ? "flat" : "smile"}
            eyes={stretch > 0.3 ? "closed" : worried ? "wide" : "open"}
            blink={!worried && blinkAt(f, 5)}
            brows={worried ? "worried" : "neutral"}
            look={look}
            armL={armL}
            armR={armR + shakeArm}
            fingerR={snap1 || snap2}
            sweat={worried ? eo(prog(f, E.fail2 + 6, E.fail2 + 16)) : 0}
            tilt={worried ? 4 : 0}
          />
          <Puff t={f - E.fail1} x={hand[0]} y={hand[1] - 20} />
          <Puff t={f - E.fail2} x={hand[0] + 4} y={hand[1] - 24} />
        </Cam>
      </Layer>
      <Layer style={freezeStyle(f)}>
        <Cam cx={cam.cx} cy={cam.cy} s={cam.s}>
          <RainLayer f={f} from={120} to={150} size={1.7} />
          <FreezeTint f={f} />
        </Cam>
      </Layer>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 6. end card
const OUTLINE = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1], [0.7, -0.7], [-0.7, 0.7]]
  .map(([x, y]) => `${x * 7}px ${y * 7}px 0 ${P.ink}`)
  .concat([`0px 12px 0 ${P.ink}`])
  .join(", ");
const End: React.FC<{ f: number; fps: number }> = ({ f, fps }) => {
  const nervous = f >= lnA("L12") - 4;
  const cs = lerp(1.08, 0.94, eio(prog(f, SC.end, data.frames)));
  const words = ["ONE", "POWER", "A", "DAY"];
  const wordT = [940, 946, 952, 956];
  const chip = f < 966 ? 0 : spring({ frame: f - 966, fps, config: { damping: 12, stiffness: 180 } });
  return (
    <AbsoluteFill>
      <Layer style={freezeStyle(F + 20)}>
        <Cam cx={960} cy={560} s={cs}>
          <rect x={-300} y={-300} width={2520} height={1680} fill="#F7C9A0" />
          {Array.from({ length: 48 }).map((_, i) => (
            <circle key={i} cx={-100 + (i % 12) * 190 + (Math.floor(i / 12) % 2) * 95} cy={60 + Math.floor(i / 12) * 220} r={12} fill="#F4B88C" opacity={0.5} />
          ))}
          <rect x={-300} y={836} width={2520} height={40} rx={14} fill="#D98B3A" />
          <rect x={-300} y={870} width={2520} height={500} fill="#E9A04E" />
          <g transform="translate(1440 876) scale(1.3) translate(0 -80)">
            <AlarmClock hour={8} minute={14} />
          </g>
          <Shadow x={470} y={876} w={90} />
          <g transform="translate(470 876) scale(1.05)">
            <Biscuit pose="sit" eyes="closed" mouth="yawn" tail={1.2} />
          </g>
          <FreezeTint f={F + 20} />
        </Cam>
      </Layer>
      <Layer>
        <Cam cx={960} cy={560} s={cs}>
          {/* the Dial is magic: the only thing still moving */}
          <g transform="translate(960 560) scale(0.7)">
            <Dial rot={SPIN_R + Math.sin(f / 10) * 2} face={nervous ? "nervous" : "idle"} blink={!nervous && blinkAt(f, 3)} glow={0.4} />
          </g>
          {nervous ? <path d="M 1110 230 Q 1124 262 1110 276 Q 1096 262 1110 230 Z" fill="#8FD3FF" opacity={eo(prog(f, lnA("L12"), lnA("L12") + 10))} /> : null}
        </Cam>
        {chip > 0 ? (
          <g transform={`translate(960 985) scale(${chip})`}>
            <rect x={-250} y={-44} width={500} height={88} rx={44} fill={P.ink} />
            <text x={0} y={16} textAnchor="middle" fontFamily={DISPLAY} fontWeight={600} fontSize={44} fill="#FFFFFF" letterSpacing={2}>
              DAY 1 · <tspan fill="#C9B8FF">PAUSE TIME</tspan>
            </text>
          </g>
        ) : null}
      </Layer>
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 52 }}>
        <div style={{ display: "flex", gap: 30, fontFamily: DISPLAY, fontWeight: 700, fontSize: 116, letterSpacing: 2 }}>
          {words.map((w, i) => {
            const sp = f < wordT[i] ? 0 : spring({ frame: f - wordT[i], fps, config: { damping: 10, stiffness: 200 } });
            return (
              <span key={w} style={{ display: "inline-block", transform: `scale(${sp})`, color: ["#FFE7A3", "#FFFFFF", "#FFFFFF", "#B6F2E3"][i], textShadow: OUTLINE }}>
                {w}
              </span>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Cartoon: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  let scene: React.ReactNode;
  if (f < SC.dial) scene = <Bedroom f={f} fps={fps} />;
  else if (f < SC.street) scene = <DialScene f={f} fps={fps} />;
  else if (f < SC.nap) scene = <Street f={f} fps={fps} />;
  else if (f < SC.twist) scene = <Nap f={f} />;
  else if (f < SC.end) scene = <Twist f={f} />;
  else scene = <End f={f} fps={fps} />;
  return (
    <AbsoluteFill style={{ backgroundColor: "#1d1830" }}>
      {scene}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 62%, rgba(20,12,40,0.28) 100%)" }} />
      <Audio src={staticFile("cartoon/mix.wav")} />
    </AbsoluteFill>
  );
};
