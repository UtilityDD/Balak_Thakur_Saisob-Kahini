/**
 * DhekiShedLife — yard props for the pounding shed under the mango.
 * A paddy basket, a straw heap, a broom, and mixed Bengal flowers
 * (jui, shiuli, aparajita, tagar). Props and plants only. No people.
 * The open bamboo shed, the posts and the wooden dheki belong to
 * DhekiShedArch. The mango belongs to DhekiShedMid. VillageYardLife
 * (butterflies, sparrows, the extra flower pass) is added by the sample.
 *
 * `y` is the ground line (ROOM_GROUND when the sample calls this).
 * This component is not translated: every x below is world x.
 * Arch origin is world x 160, so a local arch x is world x − 160.
 * Bases sit on the ground. Local y = 0 is that line; negative is up.
 *
 * Nothing enters world x 560–1260. Charu is at the lever, world (780, y),
 * and Balak stands clear of the pestle, world (1140, y). Seed 151 only
 * changes breeze phase. Positions stay put. The basket, the heap and
 * the broom do not sway.
 *
 *   tagar     world x -170, s 0.78, span about -194…-146, left of the palm
 *   straw     world x 502,  span 476…528, swept up beside the shed mouth
 *   basket    world x 1318, span 1278…1358, set down just past the mouth
 *   jui       world x 1822, s 0.72, span about 1794…1850
 *   shiuli    world x 1902, s 0.68, span about 1881…1923, fallen blooms at the foot
 *   aparajita world x 2012, s 0.88, stake foot on y, span about 1994…2030
 *   broom     world x 2074, bristles 2060…2084, handle leans right, away from the stake
 *
 * Imported shrubs breathe from the root at most 1.7° (1.3·sin + 0.4·noise1).
 * Loose straw tips use the same limit, pivoted at the ground. There is no
 * door in this file, and no second shed.
 */
import React from "react";
import { noise1 } from "../../cinematic/core/anim";
import { AparajitaVine, JuiShrub, ShiuliShrub, TagarBush } from "../VillageYardLife";

const INK = "#3A2618";

const C = {
  shadow: "#1c140c",
  cane: "#d4b072",
  caneHi: "#e8cc90",
  caneLo: "#6e4c28",
  caneMid: "#a67c42",
  paddy: "#e2c15a",
  paddyHi: "#f3dc8a",
  paddyLo: "#b8893a",
  husk: "#7a5428",
  straw: "#e0c56a",
  strawMid: "#c9a24a",
  strawLo: "#8a6230",
  strawHi: "#f0dc96",
  jute: "#8a6840",
  juteHi: "#d4b07a",
  wood: "#7a5a32",
  woodHi: "#e0c080",
} as const;

const GRAIN = [C.paddy, C.paddyHi, C.paddyLo] as const;

/**
 * Loose-tip lean in degrees. sin is ±1 and noise1 is ±1, so the raw sum
 * stays inside ±1.6. The clamp keeps the tips inside 1–2°.
 */
const tipSway = (f: number, seed: number) => {
  const raw = Math.sin(f * 0.027 + seed * 0.61) * 1.12 + noise1(f * 0.019, seed + 7) * 0.42;
  return Math.max(-1.7, Math.min(1.7, raw));
};

/** World x of each prop. Bases are on the ground line. All spans sit outside 560–1260. */
const AT = {
  tagar: -170,
  straw: 502,
  basket: 1318,
  jui: 1822,
  shiuli: 1902,
  aparajita: 2012,
  broom: 2074,
} as const;

/** One unhusked grain. Origin is the middle of the grain. */
const Grain: React.FC<{ x: number; y: number; rot: number; tone: number }> = ({ x, y, rot, tone }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={3.1} ry={1.35} fill={GRAIN[tone]} stroke={INK} strokeWidth={0.28} />
    <ellipse cx={-0.7} cy={-0.3} rx={1.05} ry={0.38} fill={C.paddyHi} opacity={0.5} />
    <path d="M 2.1 0.1 L 3.2 0.45" stroke={C.husk} strokeWidth={0.45} strokeLinecap="round" />
  </g>
);

/** Grains heaped in the mouth. Every grain stays inside local x ±22. */
const MOUND: ReadonlyArray<readonly [number, number, number, number]> = [
  [-14, -40, -16, 0],
  [-6, -39, 8, 1],
  [2, -40, -6, 2],
  [10, -39.5, 18, 0],
  [17, -41, -24, 1],
  [-18, -43, 12, 2],
  [-10, -44, -20, 0],
  [-2, -45, 4, 1],
  [6, -44.5, -14, 0],
  [14, -43.5, 22, 2],
  [-15, -48, -8, 1],
  [-7, -49, 16, 0],
  [1, -50, -18, 2],
  [9, -49, 10, 1],
  [16, -47, -28, 0],
  [-11, -53, 6, 2],
  [-3, -54, -12, 0],
  [5, -53.5, 20, 1],
  [12, -51, -4, 2],
  [-6, -57, 14, 1],
  [2, -57.5, -10, 0],
  [8, -55, 8, 2],
];

/**
 * Woven ঝুড়ি of unhusked paddy. (x, y) is the ground under the middle.
 * Body, rim, mound and the three spilled grains stay inside local x ±40
 * (world 1278–1358 at AT.basket). Nothing here moves. Spills sit on the
 * right, away from the shed mouth.
 */
const PaddyBasket: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx={1} cy={3.4} rx={36} ry={5.4} fill={C.shadow} opacity={0.22} />
    <path
      d="M -36 0 C -40 -8 -36 -28 -30 -36 L 30 -36 C 36 -28 40 -8 36 0 Q 0 7 -36 0 Z"
      fill={C.cane}
      stroke={INK}
      strokeWidth={0.8}
      strokeLinejoin="round"
    />
    <path d="M -36 0 C -40 -8 -36 -28 -30 -36 L -6 -36 C -18 -24 -20 -10 -14 2 Z" fill={C.caneLo} opacity={0.18} />
    {Array.from({ length: 9 }, (_, i) => {
      const u = (i / 8) * 2 - 1;
      return (
        <path
          key={`rib${i}`}
          d={`M ${u * 26} -35 Q ${u * 31} -18 ${u * 34} -1`}
          stroke={i % 2 ? C.caneLo : C.caneMid}
          strokeWidth={0.9}
          fill="none"
          opacity={0.75}
        />
      );
    })}
    {[-8, -15, -22, -29].map((yy, i) => (
      <path
        key={`w${yy}`}
        d={`M ${-33 + i * 1.4} ${yy} Q 0 ${yy + 2.4} ${33 - i * 1.4} ${yy - 0.3}`}
        stroke={i % 2 ? C.caneHi : C.caneLo}
        strokeWidth={1.15}
        fill="none"
        opacity={0.72}
      />
    ))}
    <ellipse cx={0} cy={-36} rx={32} ry={6.4} fill={C.caneHi} stroke={INK} strokeWidth={0.7} />
    <ellipse cx={0} cy={-36.6} rx={24} ry={3.8} fill="#5a3a22" />
    <ellipse cx={-5} cy={-37.6} rx={8} ry={1.2} fill="#f3e2bc" opacity={0.4} />
    <ellipse cx={-1} cy={-44} rx={20} ry={7.2} fill={C.paddyLo} />
    <ellipse cx={-3} cy={-48} rx={13} ry={5} fill={C.paddy} opacity={0.9} />
    {MOUND.map(([gx, gy, rot, tone]) => (
      <Grain key={`${gx}-${gy}`} x={gx} y={gy} rot={rot} tone={tone} />
    ))}
    {[
      [18, 1.4, 16, 0],
      [25, 2.2, -28, 2],
      [31, 1.1, 8, 1],
    ].map(([gx, gy, rot, tone]) => (
      <Grain key={`spill${gx}`} x={gx} y={gy} rot={rot} tone={tone} />
    ))}
  </g>
);

/** Lying and standing stalks of the heap. Endpoints stay inside local x ±26. */
const STRAW_BED: ReadonlyArray<readonly [number, number, number, number]> = [
  [-24, 1.4, 1.5, 0],
  [-18, 2.1, 1.25, 1],
  [-12, 0.6, 1.7, 2],
  [-6, 2.4, 1.2, 0],
  [0, 1.2, 1.6, 1],
  [6, 2.2, 1.3, 2],
  [12, 0.8, 1.55, 0],
  [18, 2.0, 1.25, 1],
  [24, 1.3, 1.45, 2],
  [-20, -3, 1.3, 1],
  [-8, -4.5, 1.6, 0],
  [4, -3.6, 1.4, 2],
  [16, -2.4, 1.2, 0],
];

const STRAW_TIPS: ReadonlyArray<readonly [number, number, number]> = [
  [-12, -30, 1.3],
  [-6, -40, 1.15],
  [-1, -44, 1.45],
  [4, -36, 1.2],
  [9, -28, 1.25],
  [12, -22, 1.1],
];

const strawTone = (i: number) => [C.straw, C.strawMid, C.strawLo, C.strawHi][i] ?? C.straw;

/**
 * A low heap of খড় set down beside the shed mouth. (x, y) is the ground
 * under the middle. The bed stays put. Only the loose tips rotate, from
 * the ground, at most 1.7°. After that lean the tips stay inside local
 * x ±26 (world 476–528 at AT.straw).
 */
const StrawHeap: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const sway = tipSway(f, seed + 11);
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={0} cy={3.2} rx={25} ry={4.2} fill={C.shadow} opacity={0.2} />
      {STRAW_BED.map(([x2, y2, w, tone], i) => (
        <line
          key={`bed${i}`}
          x1={x2 * 0.22}
          y1={-8}
          x2={x2}
          y2={y2}
          stroke={strawTone(tone)}
          strokeWidth={w}
          strokeLinecap="round"
        />
      ))}
      <path d="M -16 -6 Q 0 -14 14 -5" fill="none" stroke={C.jute} strokeWidth={1.3} strokeLinecap="round" opacity={0.8} />
      <path d="M -14 -7 Q 0 -13 12 -6" fill="none" stroke={C.juteHi} strokeWidth={0.45} strokeLinecap="round" opacity={0.7} />
      <g transform={`rotate(${sway.toFixed(2)} 0 0)`}>
        {STRAW_TIPS.map(([x2, y2, w], i) => (
          <line
            key={`tip${i}`}
            x1={x2 * 0.2}
            y1={-8}
            x2={x2}
            y2={y2}
            stroke={i % 2 ? C.strawHi : C.straw}
            strokeWidth={w}
            strokeLinecap="round"
          />
        ))}
      </g>
    </g>
  );
};

/**
 * ঝাঁটা leaning on the open yard. (x, y) is the ground at the bristle gather.
 * The handle leans right, away from the aparajita. Nothing here moves.
 * Bristles and handle stay inside local x −14…14 (world 2060–2088 at AT.broom).
 */
const DhekiBroom: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx={1} cy={2.4} rx={14} ry={3} fill={C.shadow} opacity={0.2} />
    <line x1={1} y1={-16} x2={13} y2={-148} stroke={C.wood} strokeWidth={4.1} strokeLinecap="round" />
    <line x1={2.2} y1={-22} x2={11.6} y2={-142} stroke={C.woodHi} strokeWidth={1.1} strokeLinecap="round" opacity={0.7} />
    {Array.from({ length: 4 }, (_, i) => {
      const y0 = -34 + i * 4.4;
      const x0 = 1 + (13 - 1) * ((-y0 - 16) / (148 - 16));
      return (
        <path
          key={`tie${i}`}
          d={`M ${x0 - 3.4} ${y0} Q ${x0} ${y0 + 1.5} ${x0 + 3.2} ${y0 + 0.2}`}
          stroke={i % 2 ? C.jute : C.juteHi}
          strokeWidth={1.3}
          fill="none"
          strokeLinecap="round"
        />
      );
    })}
    {Array.from({ length: 12 }, (_, i) => {
      const x2 = -14 + i * 2.1;
      const y2 = 0.8 + (i % 3) * 0.55;
      return (
        <line
          key={`br${i}`}
          x1={1}
          y1={-16}
          x2={x2}
          y2={y2}
          stroke={i % 2 ? C.straw : C.strawLo}
          strokeWidth={i % 4 === 0 ? 1.65 : 1.2}
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

export const DhekiShedLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 151 }) => (
  <g pointerEvents="none">
    <TagarBush x={AT.tagar} y={y} s={0.78} f={f} seed={seed + 2} />
    <StrawHeap x={AT.straw} y={y} f={f} seed={seed} />
    <PaddyBasket x={AT.basket} y={y} />
    <JuiShrub x={AT.jui} y={y} s={0.72} f={f} seed={seed + 4} />
    <ShiuliShrub x={AT.shiuli} y={y} s={0.68} f={f} seed={seed + 6} />
    <AparajitaVine x={AT.aparajita} y={y} s={0.88} f={f} seed={seed + 8} />
    <DhekiBroom x={AT.broom} y={y} />
  </g>
);
