/**
 * Lemon courtyard life — open yard of the Medinimandal house (library batch 2).
 * Fallen kagzi lemons, one cane tokri, joba, jui, shiuli and tagar, one sparrow.
 * No people. No lemon trees (LemonCourtMid). No brick edge (LemonCourtArch).
 * SVG `<g>` only.
 *
 * `y` is the ground line (the sample passes ROOM_GROUND, 930).
 * Every base sits on that line. World x below is the x inside this group:
 * the sample does not translate the life layer, so these are world x.
 *
 * Kept clear of world x 900–1240, where Balak stands in the shade.
 * Footprints below already include the crown, so a 1.8° sway cannot enter that band.
 *
 *   tagar     x = -430   wide left, crown about x -462…-398
 *   joba      x = 730    crown about x 690…770; red blooms about 110px up
 *   sparrow   x = 836    faces left; tail stays left of x 860
 *   jui       x = 1312   crown about x 1280…1344
 *   tokri     x = 1416   base centre; rim 46px up; footprint x 1378…1454
 *   shiuli    x = 1860   crown about x 1826…1894; fallen blooms stay on the ground
 *   tagar     x = 2010   crown about x 1978…2042
 *
 * There is no door in this file. Balak's standing band is the empty span
 * world x 900–1240, on this same ground line.
 * Plants rotate 1.2–1.85° from the root. Fallen fruit, the basket and the
 * contact shadows do not sway.
 * Seed 101 is the lemon-court life seed (far world uses 101 / 102 / 103).
 */
import React from "react";
import { hash, noise1 } from "../../cinematic/core/anim";
import { Sparrow } from "../../cinematic/life/VillageLife";
import { GhibliInkBloom, GhibliJabaBlossom } from "../../ghibli_pipeline/GhibliStage";

const INK = "#3A2618";
const SHADOW = "#1c140c";

/**
 * Peak lean stays inside 1–2°. Amplitude is at least 1.2°; noise cannot
 * push the tip past 1.85°. The pivot is the root, so the base does not travel.
 */
const swayDeg = (f: number, seed: number) => {
  const amp = 1.2 + hash(seed + 2.2) * 0.55;
  const raw = Math.sin(f * 0.027 + seed * 0.63) * amp + noise1(f * 0.017, seed + 5) * 0.1;
  return Math.max(-1.85, Math.min(1.85, raw));
};

const Leaf: React.FC<{ x: number; y: number; len: number; rot: number; fill: string }> = ({
  x, y, len, rot, fill,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path
      d={`M 0 0 C ${len * 0.42} ${-len * 0.1} ${len * 0.24} ${-len * 0.74} 0 ${-len} C ${-len * 0.24} ${-len * 0.74} ${-len * 0.42} ${-len * 0.1} 0 0 Z`}
      fill={fill}
      stroke="#1c3214"
      strokeWidth={0.35}
      strokeOpacity={0.4}
    />
    <path d={`M 0 ${-len * 0.1} L 0 ${-len * 0.84}`} stroke="#1c3214" strokeWidth={0.28} opacity={0.32} />
  </g>
);

/** White star. Jui uses a small one; tagar uses a broader pinwheel. */
const StarFlower: React.FC<{ x: number; y: number; r: number; petal: string; core: string }> = ({
  x, y, r, petal, core,
}) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 5 }, (_, k) => (
      <ellipse
        key={k}
        cx={0}
        cy={-r * 0.62}
        rx={r * 0.34}
        ry={r * 0.62}
        fill={petal}
        stroke={INK}
        strokeWidth={0.35}
        strokeOpacity={0.35}
        transform={`rotate(${k * 72})`}
      />
    ))}
    <circle r={r * 0.28} fill={core} stroke={INK} strokeWidth={0.3} strokeOpacity={0.4} />
  </g>
);

/** Joba (hibiscus). Local crown stays inside x ±44, so scale it before placing. */
const JobaShrub: React.FC<{ f: number; seed: number }> = ({ f, seed }) => {
  const deg = swayDeg(f, seed);
  const leaves: Array<[number, number, number, number, string]> = [
    [-18, -48, 16, -30, "#2a5524"],
    [-26, -78, 18, 20, "#3e7a33"],
    [20, -56, 15, 36, "#2f6a30"],
    [28, -88, 17, -18, "#3a7438"],
    [-8, -96, 14, 8, "#244e22"],
    [6, -70, 13, -50, "#2a5524"],
    [-30, -62, 12, -60, "#1f4a20"],
    [12, -108, 15, 14, "#3e7a33"],
  ];
  const blooms: Array<[number, number, number, number]> = [
    [-16, -102, 8.5, -12],
    [10, -118, 9.5, 18],
    [24, -84, 7.5, -8],
    [-4, -78, 7, 30],
  ];
  return (
    <g>
      <ellipse cx={1} cy={3} rx={34} ry={6} fill={SHADOW} opacity={0.2} />
      <g transform={`rotate(${deg.toFixed(2)} 0 0)`}>
        <path d="M -4 0 Q -12 -46 -14 -96" stroke="#5a3a24" strokeWidth={3.3} fill="none" strokeLinecap="round" />
        <path d="M 2 0 Q 8 -52 8 -112" stroke="#6a4a30" strokeWidth={3.6} fill="none" strokeLinecap="round" />
        <path d="M 6 0 Q 20 -40 22 -80" stroke="#5a3a24" strokeWidth={2.6} fill="none" strokeLinecap="round" />
        {leaves.map(([x, y, len, rot, fill], i) => (
          <Leaf key={i} x={x} y={y} len={len} rot={rot} fill={fill} />
        ))}
        {blooms.map(([x, y, r, rot], i) => (
          <GhibliJabaBlossom key={i} x={x} y={y} r={r} rot={rot} />
        ))}
        <g transform="translate(-24 -70) rotate(-16)">
          <path d="M 0 2 C -3.2 -1 -3.3 -12 0 -15 C 3.3 -12 3.2 -1 0 2 Z" fill="#a81822" stroke="#6b1218" strokeWidth={0.4} />
          <path d="M -3.2 1.2 C -1.2 3.2 1.2 3.2 3.2 1.2 C 1.4 2.4 -1.4 2.4 -3.2 1.2 Z" fill="#2f6a32" />
        </g>
      </g>
    </g>
  );
};

/** Jui: small white stars in clusters on a low bush. Crown inside x ±32. */
const JuiBush: React.FC<{ f: number; seed: number }> = ({ f, seed }) => {
  const deg = swayDeg(f, seed + 3);
  const stars = [
    [-14, -62], [-2, -78], [12, -66], [22, -52],
    [-22, -48], [4, -54], [-8, -86], [16, -80],
  ];
  return (
    <g>
      <ellipse cx={1} cy={3} rx={30} ry={5.5} fill={SHADOW} opacity={0.18} />
      <g transform={`rotate(${deg.toFixed(2)} 0 0)`}>
        {[-16, -4, 8, 18].map((tip, i) => (
          <path
            key={i}
            d={`M ${tip * 0.15} 0 Q ${tip * 0.55} -36 ${tip} ${-58 - hash(seed + i) * 18}`}
            stroke={i % 2 ? "#3d6a32" : "#2f5c2c"}
            strokeWidth={2.2}
            fill="none"
            strokeLinecap="round"
          />
        ))}
        <ellipse cx={0} cy={-64} rx={28} ry={20} fill="#2f6a34" />
        <ellipse cx={-14} cy={-50} rx={12} ry={9} fill="#3e7a3c" />
        <ellipse cx={14} cy={-48} rx={11} ry={8} fill="#245828" />
        {stars.map(([x, y], i) => (
          <StarFlower key={i} x={x} y={y} r={3.6 + (i % 3) * 0.35} petal="#f7f4ee" core="#e2b43a" />
        ))}
      </g>
    </g>
  );
};

/** Shiuli: white petals, orange tube, a few blooms already on the earth. Crown inside x ±34. */
const ShiuliBush: React.FC<{ f: number; seed: number }> = ({ f, seed }) => {
  const deg = swayDeg(f, seed + 6);
  const heads = [
    [-16, -92], [-4, -108], [10, -96], [20, -78], [-8, -74], [4, -86],
  ];
  return (
    <g>
      <ellipse cx={1} cy={3.5} rx={28} ry={5.5} fill={SHADOW} opacity={0.18} />
      {[-16, -4, 8, 18].map((x, i) => (
        <GhibliInkBloom key={`fall-${i}`} x={x} y={2 + (i % 2)} r={3.1} kind="shiuli" rot={i * 37 + 8} />
      ))}
      <g transform={`rotate(${deg.toFixed(2)} 0 0)`}>
        <path d="M -6 0 Q -14 -40 -8 -96" stroke="#5a4030" strokeWidth={2.8} fill="none" strokeLinecap="round" />
        <path d="M 2 0 Q 8 -44 6 -104" stroke="#6a4a34" strokeWidth={2.5} fill="none" strokeLinecap="round" />
        <path d="M 8 0 Q 18 -32 18 -76" stroke="#5a4030" strokeWidth={2.1} fill="none" strokeLinecap="round" />
        <ellipse cx={-2} cy={-78} rx={24} ry={18} fill="#2a6230" />
        <ellipse cx={-14} cy={-60} rx={11} ry={8} fill="#3a7438" />
        <ellipse cx={14} cy={-58} rx={10} ry={8} fill="#245628" />
        <Leaf x={-20} y={-70} len={14} rot={-40} fill="#2f6a30" />
        <Leaf x={18} y={-64} len={13} rot={34} fill="#3e7a33" />
        <Leaf x={-6} y={-96} len={12} rot={8} fill="#244e22" />
        {heads.map(([x, y], i) => (
          <GhibliInkBloom key={i} x={x} y={y} r={4.6 + (i % 2)} kind="shiuli" rot={i * 28} />
        ))}
      </g>
    </g>
  );
};

/** Tagar: larger white pinwheels, yellow eye, glossy leaves. Crown inside x ±32. */
const TagarBush: React.FC<{ f: number; seed: number }> = ({ f, seed }) => {
  const deg = swayDeg(f, seed + 9);
  const heads = [
    [-12, -70], [4, -86], [16, -64], [-2, -52], [8, -74],
  ];
  return (
    <g>
      <ellipse cx={1} cy={3} rx={26} ry={5} fill={SHADOW} opacity={0.18} />
      <g transform={`rotate(${deg.toFixed(2)} 0 0)`}>
        <ellipse cx={0} cy={-52} rx={26} ry={20} fill="#1e5c34" />
        <ellipse cx={-12} cy={-36} rx={12} ry={14} fill="#176838" transform="rotate(-18)" />
        <ellipse cx={14} cy={-34} rx={11} ry={13} fill="#2a7a44" transform="rotate(22)" />
        <Leaf x={-18} y={-40} len={16} rot={-55} fill="#1c6840" />
        <Leaf x={20} y={-38} len={15} rot={50} fill="#2e8a48" />
        <Leaf x={-4} y={-70} len={14} rot={6} fill="#145832" />
        <Leaf x={10} y={-28} len={12} rot={70} fill="#1c6840" />
        {heads.map(([x, y], i) => (
          <StarFlower key={i} x={x} y={y} r={6.4 + (i % 2) * 0.6} petal="#fbf8f2" core="#e6b434" />
        ))}
      </g>
    </g>
  );
};

/** One kagzi lemon lying on its side. Nipple at local +x. Origin is the ground contact. */
const LemonGlyph: React.FC<{
  rot?: number;
  s?: number;
  ripe?: boolean;
  leaf?: boolean;
  shadow?: boolean;
}> = ({ rot = 0, s = 1, ripe = true, leaf = false, shadow = true }) => {
  const rind = ripe ? "#f0cc42" : "#b7b23c";
  const shade = ripe ? "#c99216" : "#7a8e2e";
  const hi = ripe ? "#fff6c4" : "#e7e8ae";
  const nipple = ripe ? "#d4a024" : "#9aa03a";
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      {shadow && <ellipse cx={1.1} cy={3} rx={11} ry={2.5} fill={SHADOW} opacity={0.22} />}
      <ellipse cx={0} cy={0} rx={10.2} ry={6.5} fill={rind} stroke={INK} strokeWidth={0.65} />
      <path d="M -7.2 1.5 C -2.6 4.2 4.4 4.3 8 1.6 C 4.2 3.3 -2.4 3.2 -7.2 1.5 Z" fill={shade} opacity={0.6} />
      <ellipse cx={-3.2} cy={-2.05} rx={3.3} ry={1.65} fill={hi} opacity={0.82} />
      <path d="M 7.1 -1.5 C 9.5 -2.5 11.3 -0.5 10.2 1.5 C 9.1 0.2 8.2 -0.5 7.1 -1.5 Z" fill={nipple} stroke={INK} strokeWidth={0.4} />
      <path d="M 10.1 -0.1 Q 12.2 -2.4 11.1 0.9" stroke="#5c4024" strokeWidth={0.7} fill="none" strokeLinecap="round" />
      {leaf && (
        <g>
          <path d="M 10.2 -0.4 Q 16.2 -6.4 17.6 -1 Q 14.2 -0.2 10.4 0.4 Z" fill="#3c7a34" stroke="#234818" strokeWidth={0.4} />
          <path d="M 11 -1 Q 14.6 -3.2 16.8 -1.4" stroke="#234818" strokeWidth={0.35} fill="none" />
        </g>
      )}
    </g>
  );
};

type Fallen = { x: number; dy: number; rot: number; s: number; ripe: boolean; leaf?: boolean };

/** Every centre is outside 900–1240, and the 10px radius stays outside too. */
const FALLEN: Fallen[] = [
  { x: -470, dy: 4, rot: -24, s: 0.9, ripe: true },
  { x: -250, dy: 2, rot: 18, s: 1, ripe: false, leaf: true },
  { x: 70, dy: 5, rot: -12, s: 0.86, ripe: true },
  { x: 280, dy: 3, rot: 32, s: 0.94, ripe: true },
  { x: 460, dy: 6, rot: -36, s: 1, ripe: false },
  { x: 600, dy: 2, rot: 14, s: 0.84, ripe: true, leaf: true },
  { x: 790, dy: 4, rot: -18, s: 0.96, ripe: true },
  { x: 872, dy: 3, rot: 22, s: 0.88, ripe: false, leaf: true },
  { x: 1288, dy: 3, rot: -16, s: 0.92, ripe: true },
  { x: 1508, dy: 6, rot: 28, s: 1, ripe: true, leaf: true },
  { x: 1624, dy: 2, rot: -8, s: 0.86, ripe: false },
  { x: 1748, dy: 5, rot: 36, s: 0.94, ripe: true },
  { x: 1936, dy: 3, rot: -30, s: 0.9, ripe: true, leaf: true },
  { x: 2170, dy: 4, rot: 12, s: 0.88, ripe: false },
];

/** Cane tokri. (0, 0) is the ground under the middle of the base. Footprint x ±38. */
const LemonBasket: React.FC<{ seed: number }> = ({ seed }) => {
  const ribs = 8;
  const fruit: Array<[number, number, number, number, boolean]> = [
    [-13, -52, -18, 0.82, true],
    [7, -56, 16, 0.9, true],
    [15, -48, -8, 0.7, false],
    [-1, -44, 26, 0.68, true],
  ];
  return (
    <g>
      <ellipse cx={2} cy={3} rx={36} ry={5.4} fill={SHADOW} opacity={0.22} />
      <path
        d="M -26 0 C -34 -18 -40 -32 -36 -46 L 36 -46 C 40 -32 34 -18 26 0 Q 0 6 -26 0 Z"
        fill="#c9a56a"
        stroke={INK}
        strokeWidth={0.9}
        strokeLinejoin="round"
      />
      <path
        d="M -26 0 C -34 -18 -40 -32 -36 -46 L -8 -46 C -18 -34 -20 -16 -12 2 Z"
        fill="#6a4424"
        opacity={0.16}
      />
      <path
        d="M -14 -46 Q 0 -74 14 -46"
        fill="none"
        stroke="#6a4a28"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <path d="M -14 -46 Q 0 -70 14 -46" fill="none" stroke="#e6d2a4" strokeWidth={0.9} strokeLinecap="round" />
      <ellipse cx={0} cy={-46} rx={34} ry={6.2} fill="#e2c898" stroke={INK} strokeWidth={0.8} />
      <ellipse cx={0} cy={-46.2} rx={26} ry={3.8} fill="#4a3018" />
      {Array.from({ length: ribs }, (_, i) => {
        const u = (i / (ribs - 1)) * 2 - 1;
        return (
          <path
            key={`rib-${i}`}
            d={`M ${u * 30} -44 Q ${u * 22} -22 ${u * 24} -2`}
            stroke={i % 2 === 0 ? "#7a5430" : "#8d6840"}
            strokeWidth={i === 0 || i === ribs - 1 ? 1.35 : 1}
            fill="none"
            opacity={0.72}
            strokeLinecap="round"
          />
        );
      })}
      {fruit.map(([x, y, rot, s, ripe], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <LemonGlyph rot={rot + (hash(seed + i) - 0.5) * 6} s={s} ripe={ripe} shadow={false} />
        </g>
      ))}
      <path
        d="M -36 -46 Q 0 -39 36 -46"
        fill="none"
        stroke="#8a6238"
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <path
        d="M -32 -44 Q 0 -39.5 32 -44"
        fill="none"
        stroke="#f0d8a8"
        strokeWidth={0.8}
        opacity={0.7}
        strokeLinecap="round"
      />
      {[-18, -6, 8, 20].map((x, i) => (
        <path
          key={`band-${i}`}
          d={`M ${x - 10} ${-14 - i * 2} Q ${x} ${-11 - i} ${x + 12} ${-15 - i * 2}`}
          stroke="#6e4c28"
          strokeWidth={1.15}
          fill="none"
          opacity={0.55}
          strokeLinecap="round"
        />
      ))}
    </g>
  );
};

const plantAt = (x: number, y: number, s: number, node: React.ReactNode) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{node}</g>
);

export const LemonCourtLife: React.FC<{ y: number; f: number; seed?: number }> = ({
  y,
  f,
  seed = 101,
}) => (
  <g pointerEvents="none">
    {plantAt(-430, y, 0.8, <TagarBush f={f} seed={seed + 1} />)}
    {plantAt(730, y, 0.9, <JobaShrub f={f} seed={seed + 4} />)}
    {plantAt(1312, y, 0.95, <JuiBush f={f} seed={seed + 7} />)}
    {plantAt(1860, y, 1, <ShiuliBush f={f} seed={seed + 10} />)}
    {plantAt(2010, y, 0.95, <TagarBush f={f} seed={seed + 13} />)}

    {FALLEN.map((lemon, i) => (
      <g key={i} transform={`translate(${lemon.x} ${y + lemon.dy})`}>
        <LemonGlyph
          rot={lemon.rot + (hash(seed + i * 5) - 0.5) * 6}
          s={lemon.s}
          ripe={lemon.ripe}
          leaf={lemon.leaf}
        />
      </g>
    ))}

    <g transform={`translate(1416 ${y})`}>
      <LemonBasket seed={seed + 17} />
    </g>

    <Sparrow x={836} y={y} s={0.84} flip lifeF={f} seed={seed + 11} auto />
  </g>
);
