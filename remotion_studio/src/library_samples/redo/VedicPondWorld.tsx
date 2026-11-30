/**
 * Vedic pond: the water itself (far bank mirrored softly, ripples), the earth banks round it, the near bank where
 * the camera stands, and the pond's life. All ground-locked, so water, banks, ghat and child move as one world.
 */
import React, { useId } from "react";
import { hash, noise1 } from "../../cinematic/core/anim";
import { Sparrow } from "../../cinematic/life/VillageLife";
import {
  PondFishRings,
  PondKingfisher,
  PondReflection,
  PondWaterSurface,
} from "../../ghibli_pipeline/episode04/Ep04PondLife";
import { FieldBanana } from "../batch2/FieldBanana";
import { FieldLeafMass } from "../batch2/FieldLeafMass";
import { FlowerPatch } from "../batch2/FieldLife";
import { FieldMangoTree } from "../batch2/FieldTree";
import { CoconutPalm } from "../Sample01Dressing";
import { LilyCluster, ReedClump, WaterHyacinth } from "../SampleLife";
import { GrassTuft } from "../SampleNature";
import { SvgBambooClump } from "../SvgMidGround";
import { Pankouri, Rajhans } from "./VedicPondBirds";
import { VedicPondMandar } from "./VedicPondMandar";
import { FAR_WATER_Y, farShore, VedicPondFarBank } from "./VedicPondFarBank";
import { GHAT, GhatReflectionShape } from "./VedicPondGhat";

type Pt = [number, number];

/** Smooth line through points (quadratic through midpoints). */
const smooth = (p: Pt[]) => {
  let d = `M ${p[0][0]} ${p[0][1]}`;
  for (let i = 1; i < p.length - 1; i++) {
    const mx = (p[i][0] + p[i + 1][0]) / 2;
    const my = (p[i][1] + p[i + 1][1]) / 2;
    d += ` Q ${p[i][0]} ${p[i][1]} ${mx} ${my}`;
  }
  const last = p[p.length - 1];
  return `${d} L ${last[0]} ${last[1]}`;
};

/** Left bank edge: from the far shore it curves forward and round to the near bank. */
const LEFT_EDGE: Pt[] = [
  [-900, 668], [-230, 664], [20, 686], [170, 724], [196, 770], [96, 820], [122, 872], [260, 916], [450, 956],
  [640, 976], [900, 972], [1010, 950], [1130, 946], [1500, 944], [1900, 946], [2800, 946],
];
/** Right bank edge: from the far shore down to the back of the ghat. */
const RIGHT_EDGE: Pt[] = [[2800, 662], [2020, 656], [1800, 674], [1700, 704], [1590, 722], [1520, 750], [1450, 766], [1400, 790]];

const RIPPLE_SPOTS = [
  { x: 610, y: 826, w: 120, s: 1.1 }, { x: 410, y: 766, w: 90, s: 0.85 }, { x: 905, y: 790, w: 100, s: 0.9 },
  { x: 1120, y: 692, w: 90, s: 0.55 }, { x: 330, y: 692, w: 80, s: 0.55 },
];

/* ------------------------------------------------------------------------------------------------------------ */
/* Water                                                                                                        */
/* ------------------------------------------------------------------------------------------------------------ */

export const VedicPondWater: React.FC<{ f: number }> = ({ f }) => {
  const uid = `vpw${useId().replace(/:/g, "")}`;
  const shore = Array.from({ length: 54 }, (_, i) => {
    const x = -900 + i * 70;
    return `${x} ${farShore(x).toFixed(1)}`;
  }).join(" L ");
  const pond = `M ${shore} L 2810 1120 L -900 1120 Z`;
  return (
    <g>
      <defs>
        <clipPath id={`${uid}-clip`}>
          <path d={pond} />
        </clipPath>
        <linearGradient id={`${uid}-body`} gradientUnits="userSpaceOnUse" x1={0} y1={FAR_WATER_Y} x2={0} y2={960}>
          <stop offset="0%" stopColor="#b4ccb8" />
          <stop offset="30%" stopColor="#8db5a4" />
          <stop offset="66%" stopColor="#6a9c8a" />
          <stop offset="100%" stopColor="#46796a" />
        </linearGradient>
        <linearGradient id={`${uid}-sheen`} gradientUnits="userSpaceOnUse" x1={0} y1={700} x2={0} y2={880}>
          <stop offset="0%" stopColor="#a6d6ea" stopOpacity={0} />
          <stop offset="55%" stopColor="#a6d6ea" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#a6d6ea" stopOpacity={0} />
        </linearGradient>
        <filter id={`${uid}-soft`} x="-30%" y="-120%" width="160%" height="340%">
          <feGaussianBlur stdDeviation="6 2.5" />
        </filter>
      </defs>
      <g clipPath={`url(#${uid}-clip)`}>
        <rect x={-900} y={FAR_WATER_Y - 14} width={3710} height={490} fill={`url(#${uid}-body)`} />
        <PondWaterSurface lifeF={f} x0={-900} x1={2800} bottom={1000} farReflection={false} mist={0} glints cloudShadows={false} ripples={false} skyReflections={false} />
        {/* the far bank, its house and trees, mirrored and broken by the ripples */}
        <PondReflection waterY={FAR_WATER_Y + 1} lifeF={f} x0={-420} x1={2320} depth={236} fadeOut={170} opacity={0.66} tint="#4c7a66" tintAmount={0.3} darken={0.95} ripple={5.5} blur={1.1} seed={5}>
          <VedicPondFarBank f={f} />
        </PondReflection>
        {/* the clear sky and its white cumulus lying on the still water */}
        <rect x={-900} y={700} width={3700} height={180} fill={`url(#${uid}-sheen)`} />
        <g filter={`url(#${uid}-soft)`} opacity={0.24}>
          {[{ x: 620, y: 792, s: 1 }, { x: 960, y: 744, s: 0.62 }, { x: 330, y: 858, s: 0.8 }, { x: 1610, y: 768, s: 0.7 }].map((c, i) => (
            <g key={i} transform={`translate(${c.x + f * 0.12}, ${c.y}) scale(${c.s})`} fill="#f6fbfa">
              <ellipse cx={0} cy={0} rx={120} ry={11} />
              <ellipse cx={-34} cy={8} rx={66} ry={11} />
              <ellipse cx={46} cy={7} rx={54} ry={8} />
              <ellipse cx={-14} cy={16} rx={36} ry={7} />
            </g>
          ))}
        </g>
        {/* the ghat's own broken image */}
        <PondReflection waterY={GHAT.water} lifeF={f} x0={760} x1={1010} depth={64} opacity={0.62} tint="#3f6a58" tintAmount={0.34} ripple={6} seed={11}>
          <GhatReflectionShape />
        </PondReflection>
        {/* ripples only here and there: a few small broken patches, the rest of the water lies still */}
        {RIPPLE_SPOTS.map((r, j) => (
          <g key={j}>
            {Array.from({ length: 7 }, (_, i) => {
              const x = r.x + (hash(j * 13 + i * 3.1) - 0.5) * r.w + Math.sin(f * 0.04 + i + j) * 5;
              const y = r.y + (i - 3) * 4.2;
              const len = (14 + hash(j * 7 + i * 5.3) * 38) * r.s;
              return (
                <path key={i} d={`M ${x - len / 2} ${y} q ${len / 2} ${i % 2 ? -2.4 : 2.4} ${len} 0`} fill="none" stroke={i % 3 ? "#eef8f2" : "#376454"} strokeWidth={1.8 * r.s} strokeLinecap="round" opacity={0.25 + 0.35 * Math.abs(Math.sin(f * 0.05 + i * 1.7 + j))} />
              );
            })}
          </g>
        ))}
      </g>
    </g>
  );
};

/** One dragonfly hovering over the lotus: long ringed tail, big eyes, four clear veined wings. */
const Dragonfly: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
  const px = x + noise1(f * 0.03, 3) * 22;
  const py = y + noise1(f * 0.04, 8) * 9;
  const beat = 0.86 + Math.abs(Math.sin(f * 1.7)) * 0.14;
  return (
    <g transform={`translate(${px}, ${py}) rotate(-12) scale(0.86)`}>
      <ellipse cx={4} cy={30} rx={20} ry={3.4} fill="#1c3a30" opacity={0.2} />
      {[
        { a: -118, l: 34 }, { a: -62, l: 38 }, { a: 118, l: 30 }, { a: 62, l: 34 },
      ].map((w) => (
        <g key={w.a} transform={`translate(${Math.abs(w.a) > 90 ? -3 : 5}, 0) rotate(${w.a}) scale(${beat}, 1)`}>
          <path d={`M 0 0 C ${w.l * 0.3} -7 ${w.l * 0.85} -8 ${w.l} -1 C ${w.l * 0.85} 5 ${w.l * 0.35} 4 0 0 Z`} fill="#eefaff" fillOpacity={0.62} stroke="#27505a" strokeWidth={1} />
          <path d={`M 2 0 L ${w.l - 4} -2`} stroke="#27505a" strokeWidth={0.7} opacity={0.7} />
          <circle cx={w.l - 6} cy={-2.6} r={1.7} fill="#27505a" />
        </g>
      ))}
      <path d="M -2 0 Q -22 3 -42 1" stroke="#14566e" strokeWidth={4.6} fill="none" strokeLinecap="round" />
      {[-10, -18, -26, -34].map((sx) => (
        <path key={sx} d={`M ${sx} -1 l 0 5`} stroke="#9ee0ea" strokeWidth={1.8} />
      ))}
      <ellipse cx={3} cy={0} rx={8} ry={4.8} fill="#1d7488" stroke="#0e3440" strokeWidth={0.9} />
      <circle cx={13} cy={-2.4} r={3.8} fill="#2f9a6a" stroke="#0e3440" strokeWidth={0.8} />
      <circle cx={13} cy={3} r={3.8} fill="#2f9a6a" stroke="#0e3440" strokeWidth={0.8} />
      <circle cx={14.4} cy={-3.4} r={1.1} fill="#eafff4" />
    </g>
  );
};

/** Things floating on and living in the water. Drawn before the banks and the ghat. */
export const VedicPondFloating: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <PondFishRings region={{ x: 640, y: 704, w: 260, h: 60 }} lifeF={f + 40} slots={2} period={90} s={1.2} seed={4} />
    {/* padma and shapla in the shallows */}
    <LilyCluster x={236} y={746} s={1.0} kind="white" />
    <LilyCluster x={300} y={780} s={1.15} kind="pink" />
    <LilyCluster x={196} y={812} s={1.35} kind="white" />
    <LilyCluster x={286} y={846} s={1.2} kind="pink" />
    <LilyCluster x={466} y={920} s={1.35} kind="white" />
    <LilyCluster x={548} y={950} s={1.15} kind="pink" />
    <LilyCluster x={1560} y={698} s={0.74} kind="white" />
    <LilyCluster x={1466} y={716} s={0.82} kind="pink" />
    <LilyCluster x={980} y={668} s={0.5} kind="white" />
    <LilyCluster x={1040} y={674} s={0.46} kind="pink" />
    {/* kochuripana drifting in rafts at the margins */}
    {[
      { x: 236, y: 712, s: 0.86, p: 0 }, { x: 298, y: 702, s: 0.7, p: 20 }, { x: 352, y: 710, s: 0.62, p: 41 }, { x: 262, y: 726, s: 0.92, p: 7 },
      { x: 1052, y: 668, s: 0.46, p: 3 }, { x: 1090, y: 672, s: 0.4, p: 61 }, { x: 560, y: 668, s: 0.44, p: 71 },
      { x: 1462, y: 690, s: 0.66, p: 9 }, { x: 1514, y: 700, s: 0.8, p: 33 }, { x: 1420, y: 704, s: 0.56, p: 12 },
      { x: 300, y: 906, s: 1.2, p: 15 }, { x: 392, y: 926, s: 1.36, p: 27 }, { x: 222, y: 884, s: 1.0, p: 52 },
    ].map((h, i) => (
      <WaterHyacinth key={i} x={h.x} y={h.y} s={h.s} f={f + h.p} />
    ))}
    <Rajhans x={744} y={768} s={1.02} f={f} />
    <Rajhans x={872} y={724} s={0.72} f={f} phase={0.55} />
    <Pankouri x={470} y={722} s={1.0} f={f} />
    <Dragonfly x={404} y={820} f={f} />
  </g>
);

/** The kingfisher on its bamboo stake in the shallows left of the ghat. */
export const VedicPondPerch: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <ellipse cx={515} cy={868} rx={30} ry={5} fill="none" stroke="#e8f6ec" strokeWidth={1.6} opacity={0.65} />
    <path d="M 515 868 q 3 14 -2 28 q 5 12 1 24" stroke="#4a4a28" strokeWidth={7} fill="none" opacity={0.3} strokeLinecap="round" />
    <path d="M 515 869 L 521 760" stroke="#8a6c3a" strokeWidth={10} strokeLinecap="round" />
    <path d="M 518 866 L 524 762" stroke="#c4a466" strokeWidth={3} strokeLinecap="round" />
    <path d="M 516 832 l 10 1 M 519 795 l 10 1" stroke="#5a4220" strokeWidth={3} />
    <PondKingfisher f={f} lifeF={f} perch={{ x: 521, y: 758 }} target={{ x: 590, y: 850 }} s={1.4} />
  </g>
);

/* ------------------------------------------------------------------------------------------------------------ */
/* Banks                                                                                                        */
/* ------------------------------------------------------------------------------------------------------------ */

/** A raised earth bank along `edge`: wet line, cut earth face with clods and roots, grass hanging over the lip. */
const EarthBank: React.FC<{ edge: Pt[]; close: string; lip: (i: number, n: number) => number; seed: number; f: number; wetTo?: number; tuftTo?: number }> = ({ edge, close, lip, seed, f, wetTo = 3000, tuftTo = 3000 }) => {
  const uid = `eb${useId().replace(/:/g, "")}`;
  const top = edge.map((p, i): Pt => [p[0], p[1] - lip(i, edge.length)]);
  const face = `${smooth(edge)} ${close}`;
  const turf = `${smooth(top)} ${close}`;
  /* sample the top edge for grass clumps */
  const along: { x: number; y: number }[] = [];
  for (let i = 0; i < top.length - 1; i++) {
    const [ax, ay] = top[i];
    const [bx, by] = top[i + 1];
    if (Math.max(ax, bx) < -320 || Math.min(ax, bx) > 2150) continue;
    const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / 19));
    for (let k = 0; k < n; k++) along.push({ x: ax + ((bx - ax) * k) / n, y: ay + ((by - ay) * k) / n });
  }
  return (
    <g>
      <defs>
        <clipPath id={`${uid}-wet`}>
          <rect x={-1000} y={500} width={wetTo + 1000} height={900} />
        </clipPath>
        <linearGradient id={uid} gradientUnits="userSpaceOnUse" x1={0} y1={650} x2={0} y2={1100}>
          <stop offset="0%" stopColor="#8cad56" />
          <stop offset="55%" stopColor="#6f9a42" />
          <stop offset="100%" stopColor="#55802f" />
        </linearGradient>
      </defs>
      {/* dark water right under the bank (only where there is water) */}
      <g clipPath={`url(#${uid}-wet)`}>
      <path d={smooth(edge)} fill="none" stroke="#2e5444" strokeWidth={16} opacity={0.34} strokeLinecap="round" />
      <path d={face} fill="#7e7c40" />
      <path d={smooth(edge)} fill="none" stroke="#4e4420" strokeWidth={4} strokeLinecap="round" />
      <path d={smooth(edge.map((p): Pt => [p[0], p[1] + 5]))} fill="none" stroke="#e4f2e4" strokeWidth={1.8} strokeDasharray="38 22 14 30" strokeDashoffset={Math.sin(f * 0.05 + seed) * 12} opacity={0.7} />
      {along.filter((p) => p.x < wetTo).map((p, i) => (
        <g key={`c${i}`}>
          <ellipse cx={p.x + (hash(seed + i) - 0.5) * 20} cy={p.y + 8 + hash(seed + i * 3) * 12} rx={5 + hash(seed + i * 5) * 9} ry={2.5 + hash(seed + i * 7) * 3} fill={i % 3 === 0 ? "#a58c56" : i % 2 ? "#67863a" : "#7a5a34"} opacity={0.75} />
          {hash(seed + i * 11) > 0.72 && <path d={`M ${p.x} ${p.y + 2} q -6 10 -3 20 q 6 6 3 14`} stroke="#5c4226" strokeWidth={1.6} fill="none" opacity={0.7} />}
        </g>
      ))}
      </g>
      <path d={turf} fill={`url(#${uid})`} />
      <path d={smooth(top)} fill="none" stroke="#a3c266" strokeWidth={4} opacity={0.7} strokeLinecap="round" clipPath={`url(#${uid}-wet)`} />
      {along.filter((p) => p.x < tuftTo).map((p, i) => {
        const h = hash(seed * 3 + i);
        const tall = 7 + h * 15;
        const lean = Math.sin(f * 0.045 + i * 0.6) * 1.3;
        return (
          <g key={`g${i}`}>
            <ellipse cx={p.x} cy={p.y + 1} rx={11 + h * 8} ry={4} fill={i % 3 ? "#729a42" : "#88ac52"} />
            {[-2, -1, 0, 1, 2].map((k) => (
              <path
                key={k}
                d={`M ${p.x + k * 3} ${p.y + 2} q ${k * 1.6 + lean} ${-tall * 0.6} ${k * 4 + lean * 2} ${-tall * (1 - Math.abs(k) * 0.22)}`}
                stroke={(i + k) % 3 === 0 ? "#9bc060" : (i + k) % 2 === 0 ? "#6c963c" : "#527a2e"}
                strokeWidth={2}
                fill="none"
                strokeLinecap="round"
              />
            ))}
            {h > 0.55 && <path d={`M ${p.x} ${p.y + 2} q 3 ${tall * 0.5} 8 ${tall * 0.9}`} stroke="#6a903a" strokeWidth={2} fill="none" strokeLinecap="round" />}
          </g>
        );
      })}
    </g>
  );
};

/** Short blades and mottled wash over a stretch of turf. */
const TurfDetail: React.FC<{ x0: number; x1: number; y0: number; y1: number; seed: number; f: number; n: number }> = ({ x0, x1, y0, y1, seed, f, n }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const x = x0 + hash(seed + i * 3.1) * (x1 - x0);
      const t = hash(seed + i * 5.7);
      const y = y0 + t * (y1 - y0);
      const s = 0.6 + t * 0.8;
      const sway = Math.sin(f * 0.04 + i) * 1.4;
      return (
        <path
          key={i}
          d={`M ${x} ${y} q ${-3 * s} ${-8 * s} ${-7 * s + sway} ${-13 * s} M ${x} ${y} q ${s} ${-10 * s} ${1 * s + sway} ${-18 * s} M ${x} ${y} q ${4 * s} ${-7 * s} ${9 * s + sway} ${-12 * s}`}
          stroke={["#4c7229", "#5f8836", "#86aa4c"][i % 3]}
          strokeWidth={1.7 * s}
          fill="none"
          strokeLinecap="round"
          opacity={0.85}
        />
      );
    })}
  </g>
);

const leftLip = (i: number, n: number) => (i < 3 ? 15 : i >= n - 1 ? 3 : 13);

/** Left and near banks, with the left-hand trees. */
export const VedicPondNearBank: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <EarthBank edge={LEFT_EDGE} close="L 2800 1300 L -900 1300 Z" lip={leftLip} seed={81} f={f} wetTo={1010} tuftTo={940} />
    <ellipse cx={-40} cy={880} rx={330} ry={64} fill="#2f4c1c" opacity={0.25} />
    <ellipse cx={560} cy={1044} rx={420} ry={44} fill="#8ab256" opacity={0.32} />
    <ellipse cx={1700} cy={990} rx={330} ry={40} fill="#4a7026" opacity={0.3} />
    <TurfDetail x0={-300} x1={2150} y0={988} y1={1100} seed={85} f={f} n={190} />
    <TurfDetail x0={-300} x1={60} y0={720} y1={960} seed={87} f={f} n={60} />
  </g>
);

/** The earth at the foot of the landing: it rises out of the water and covers the base of the brick. */
export const VedicPondGhatFoot: React.FC<{ f: number }> = ({ f }) => (
  <EarthBank
    edge={[[912, 972], [944, 952], [976, 932], [1030, 920], [1130, 928], [1300, 932], [1480, 928], [1540, 940]]}
    close="L 1500 962 L 1100 966 L 940 978 Z"
    lip={(i, n) => (i < 1 || i >= n - 1 ? 0 : 7)}
    seed={97}
    f={f}
    wetTo={992}
  />
);

/** The right bank rising behind the ghat. Drawn before the ghat. */
export const VedicPondRightBank: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <EarthBank edge={RIGHT_EDGE} close="L 1390 880 L 1500 1010 L 2800 1010 Z" lip={(i, n) => (i >= n - 2 ? 5 : 12)} seed={91} f={f} />
    <TurfDetail x0={1560} x1={2150} y0={750} y1={960} seed={93} f={f} n={110} />
  </g>
);

export const VedicPondRightTrees: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FieldLeafMass x={2080} y={760} w={520} h={190} f={f} seed={511} />
    <SvgBambooClump x={2130} y={790} h={520} f={f} seed={95} />
    <CoconutPalm x={1800} y={742} h={500} f={f} seed={97} lean={-150} />
    <FieldMangoTree x={1900} y={826} s={0.78} f={f} seed={9} flip />
    <FieldBanana x={1646} y={730} h={190} f={f} seed={99} />
    <VedicPondMandar x={1618} y={868} f={f} />
    <FieldBanana x={2010} y={900} h={250} f={f + 41} seed={103} />
    <GrassTuft x={1668} y={792} s={0.62} f={f} seed={131} />
    <GrassTuft x={1850} y={872} s={0.85} f={f} seed={133} />
    <FlowerPatch x={1730} y={816} s={0.5} f={f} seed={19} />
    <ReedClump x={1560} y={736} s={0.75} f={f} seed={7} />
  </g>
);

export const VedicPondLeftTrees: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FieldBanana x={-190} y={760} h={270} f={f} seed={105} />
    <ellipse cx={20} cy={822} rx={210} ry={26} fill="#24380f" opacity={0.28} />
    <FieldMangoTree x={-10} y={820} s={0.86} f={f} seed={5} />
    <FieldBanana x={-170} y={930} h={230} f={f + 31} seed={107} />
    <GrassTuft x={36} y={936} s={1.1} f={f} seed={135} />
    <FlowerPatch x={-60} y={920} s={0.6} f={f} seed={29} />
  </g>
);

/* ------------------------------------------------------------------------------------------------------------ */
/* Near-bank life                                                                                               */
/* ------------------------------------------------------------------------------------------------------------ */

const Butterfly: React.FC<{ x: number; y: number; f: number; seed: number; wing: string }> = ({ x, y, f, seed, wing }) => {
  const dx = noise1(f * 0.022, seed) * 60;
  const dy = noise1(f * 0.029, seed + 7) * 28;
  const flap = 0.35 + Math.abs(Math.sin(f * 0.75 + seed)) * 0.65;
  return (
    <g transform={`translate(${x + dx}, ${y + dy}) rotate(${noise1(f * 0.04, seed + 3) * 18})`}>
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side * flap}, 1)`}>
          <path d="M 0 -2 C 8 -18 22 -16 18 -4 C 16 2 6 2 0 0 Z" fill={wing} stroke="#3a2a12" strokeWidth={0.9} />
          <path d="M 0 1 C 10 2 16 10 9 13 C 4 14 1 8 0 3 Z" fill={wing} stroke="#3a2a12" strokeWidth={0.9} />
        </g>
      ))}
      <ellipse cx={0} cy={1} rx={1.8} ry={8} fill="#2a1c0e" />
    </g>
  );
};

/** Taro (kochu) leaves: broad pointed hearts on bent stalks. */
const Kochu: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={56} ry={9} fill="#1e3010" opacity={0.28} />
    {[
      { a: -58, l: 62, c: "#4a7a30" }, { a: 46, l: 70, c: "#548636" }, { a: -22, l: 92, c: "#5f9440" },
      { a: 18, l: 78, c: "#6ca048" }, { a: -82, l: 44, c: "#6a9a42" }, { a: 78, l: 46, c: "#4f8034" },
    ].map((k, i) => {
      const sway = Math.sin(f * 0.04 + i * 1.7) * 1.4;
      const ex = Math.sin((k.a * Math.PI) / 180) * k.l;
      const ey = -Math.cos((k.a * Math.PI) / 180) * k.l;
      return (
        <g key={i}>
          <path d={`M 0 2 Q ${ex * 0.2} ${ey * 0.75} ${ex} ${ey}`} stroke="#6f8c38" strokeWidth={4} fill="none" />
          <g transform={`translate(${ex}, ${ey}) rotate(${k.a * 1.5 + sway})`}>
            <path d="M 0 -8 C 18 -22 34 -2 22 14 C 15 26 5 32 0 40 C -5 32 -15 26 -22 14 C -34 -2 -18 -22 0 -8 Z" fill={k.c} />
            <path d="M 0 -6 L 0 34 M 0 6 L 16 -4 M 0 6 L -16 -4 M 0 18 L 13 12 M 0 18 L -13 12" stroke="#b6d47e" strokeWidth={1.4} opacity={0.75} fill="none" />
          </g>
        </g>
      );
    })}
  </g>
);

/** Brass-bound clay water pot, standing on the ground. */
const Pot: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={-6} cy={1} rx={34} ry={7} fill="#2c2408" opacity={0.34} />
    <path d="M -10 -44 C -36 -38 -36 -2 -8 0 L 8 0 C 36 -2 36 -38 10 -44 L 9 -52 L -9 -52 Z" fill="#b25a32" />
    <path d="M 8 0 C 36 -2 36 -38 10 -44 C 24 -32 24 -10 8 0 Z" fill="#d27e4a" />
    <path d="M -22 -34 C -30 -24 -28 -12 -20 -6 C -24 -18 -22 -28 -14 -36 Z" fill="#7a3a1e" opacity={0.7} />
    <ellipse cx={0} cy={-53} rx={14} ry={4.5} fill="#c86c40" />
    <ellipse cx={0} cy={-53} rx={9} ry={2.6} fill="#4a2212" />
    <path d="M -29 -22 Q 0 -13 29 -22" stroke="#e8c49a" strokeWidth={2} fill="none" opacity={0.8} />
  </g>
);

export const VedicPondBankLife: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* a small trodden patch at the foot of the ghat, soft-edged, then a few worn spots stepping away */}
    <ellipse cx={1396} cy={962} rx={112} ry={17} fill="#a4a258" opacity={0.7} />
    <ellipse cx={1396} cy={958} rx={82} ry={11} fill="#c4aa74" />
    {[{ x: 1366, y: 988, r: 34 }, { x: 1332, y: 1018, r: 38 }, { x: 1322, y: 1056, r: 44 }].map((st) => (
      <ellipse key={st.y} cx={st.x} cy={st.y} rx={st.r} ry={st.r * 0.28} fill="#b8a468" opacity={0.75} />
    ))}
    {/* grass where the brick meets the earth */}
    {Array.from({ length: 24 }, (_, i) => {
      const x = 1004 + i * 23 + hash(i * 5) * 10;
      if (x > 1322 && x < 1468) return null;
      return <GrassTuft key={i} x={x} y={948 + hash(i * 3) * 6} s={0.3 + hash(i) * 0.2} f={f} seed={120 + i} />;
    })}
    {/* taro (kochu) leaves crowding the right-hand foot of the ghat */}
    <Kochu x={1500} y={946} s={0.95} f={f} />
    <Kochu x={1010} y={948} s={0.55} f={f + 40} />
    <GrassTuft x={1512} y={946} s={0.72} f={f} seed={150} />
    <GrassTuft x={962} y={952} s={0.6} f={f} seed={151} />
    {/* reeds standing in the shallows */}
    <ReedClump x={132} y={884} s={1.15} f={f} seed={3} />
    <ReedClump x={228} y={924} s={0.9} f={f} seed={9} />
    <ReedClump x={150} y={730} s={0.62} f={f} seed={15} />
    <ReedClump x={962} y={976} s={0.6} f={f} seed={21} />
    <Pot x={1560} y={972} s={1.08} />
    <Pot x={1610} y={960} s={0.76} />
    {[
      { x: 40, y: 1040, s: 1.05, seed: 3 }, { x: 330, y: 1058, s: 0.9, seed: 11 }, { x: 610, y: 1010, s: 0.62, seed: 23 },
      { x: 860, y: 1070, s: 0.84, seed: 31 }, { x: 1660, y: 1040, s: 0.95, seed: 41 }, { x: 1890, y: 1070, s: 1.15, seed: 53 },
      { x: 1760, y: 920, s: 0.55, seed: 61 }, { x: -130, y: 980, s: 0.8, seed: 71 },
    ].map((p) => (
      <FlowerPatch key={p.seed} x={p.x} y={p.y} s={p.s} f={f} seed={p.seed} />
    ))}
    {Array.from({ length: 70 }, (_, i) => {
      const x = -260 + hash(i * 4.3 + 7) * 2340;
      const y = 986 + hash(i * 9.7 + 1) * 90;
      if (x > 1270 && x < 1470) return null;
      return (
        <g key={i} transform={`translate(${x}, ${y})`}>
          {[0, 90, 180, 270].map((a) => <ellipse key={a} cy={-3} rx={2} ry={3.2} fill={i % 3 === 0 ? "#f4d35a" : "#f7f0dc"} transform={`rotate(${a})`} />)}
          <circle r={1.6} fill="#d98a1a" />
        </g>
      );
    })}
    <Sparrow x={900} y={1000} s={1.1} lifeF={f} />
    <Sparrow x={1640} y={982} s={1.0} lifeF={f + 37} flip />
    <Butterfly x={720} y={968} f={f} seed={5} wing="#f2c32e" />
    <Butterfly x={1668} y={880} f={f} seed={17} wing="#e8842e" />
  </g>
);
