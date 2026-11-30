/**
 * Missing-census trees at FieldMangoTree craft: buttressed/ringed trunks, limbs,
 * clustered crowns with leaf-by-leaf edges, crown breath. Feet at (x, y).
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";

type XY = { x: number; y: number; s?: number; f?: number; seed?: number };
type Cluster = { cx: number; cy: number; r: number };

function blobPath(c: Cluster, seed: number) {
  const n = 12;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = 0.82 + hash(seed + i) * 0.24;
    return [c.cx + Math.cos(a) * c.r * k, c.cy + Math.sin(a) * c.r * 0.72 * k] as const;
  });
  const mid = (a: readonly number[], b: readonly number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  return (
    `M ${m0[0]} ${m0[1]} ` +
    pts.map((p, i) => {
      const m = mid(p, pts[(i + 1) % n]);
      return `Q ${p[0]} ${p[1]} ${m[0]} ${m[1]}`;
    }).join(" ") +
    " Z"
  );
}

const LeafyCrown: React.FC<{
  clusters: Cluster[];
  f: number;
  seed: number;
  leaf: string;
  deep: string[];
  mid: string[];
  lit: string[];
  density?: number;
  leafScale?: number;
  hang?: number;
}> = ({ clusters, f, seed, leaf, deep, mid, lit, density = 1, leafScale = 1, hang = 0.5 }) => (
  <>
    {clusters.map((c, ci) => {
      const dx = noise2D(`nt-${seed}`, f * 0.03, ci * 0.7) * 2.4;
      const dy = noise2D(`nty-${seed}`, f * 0.026, ci * 0.9) * 1.5;
      const k = seed * 97 + ci * 131;
      const nDeep = Math.round(14 * density);
      const nMid = Math.round(32 * density);
      const nLit = Math.round(16 * density);
      const one = (i: number, tones: string[], spread: [number, number], bias: [number, number]) => {
        const a = hash(k + i * 3.7) * Math.PI * 2;
        const d = spread[0] + Math.sqrt(hash(k + i * 5.3)) * (spread[1] - spread[0]);
        const px = c.cx + Math.cos(a) * c.r * d + bias[0] * c.r;
        const py = c.cy + Math.sin(a) * c.r * 0.7 * d + bias[1] * c.r;
        const rot = (Math.atan2(Math.sin(a) + hang, Math.cos(a)) * 180) / Math.PI + (hash(k + i) - 0.5) * 40;
        const sc = (0.75 + hash(k + i * 2.2) * 0.55) * leafScale;
        return (
          <path
            key={i}
            d={leaf}
            fill={tones[i % tones.length]}
            transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(2)})`}
          />
        );
      };
      return (
        <g key={ci} transform={`translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`}>
          <path d={blobPath(c, k)} fill={deep[ci % deep.length]} />
          {Array.from({ length: nDeep }, (_, i) => one(i, deep, [0.72, 1.08], [0, 0.04]))}
          {Array.from({ length: nMid }, (_, i) => one(i + 200, mid, [0.12, 1.0], [0.04, -0.06]))}
          {Array.from({ length: nLit }, (_, i) => one(i + 500, lit, [0.05, 0.58], [0.18, -0.22]))}
        </g>
      );
    })}
  </>
);

const TrunkButtress: React.FC<{ h?: number; lean?: number }> = ({ h = 280, lean = 0 }) => (
  <g>
    <path
      d={`M ${-55 + lean} 12 Q ${-32 + lean * 0.5} 2 ${-24 + lean * 0.3} ${-h * 0.12}
        C ${-16 + lean * 0.2} ${-h * 0.4} ${-18 + lean} ${-h * 0.72} ${-8 + lean} ${-h}
        L ${14 + lean} ${-h + 4}
        C ${18 + lean} ${-h * 0.7} ${22} ${-h * 0.38} ${24} ${-h * 0.1}
        Q ${32} 0 ${58} 12
        Q ${28} 4 ${14} 14 Q ${2} -2 ${-8} 14 Q ${-28} 2 ${-55 + lean} 12 Z`}
      fill="#6b4a2c"
    />
    <path
      d={`M ${14 + lean} ${-h + 4} C ${18 + lean} ${-h * 0.7} ${22} ${-h * 0.38} ${24} ${-h * 0.1}
        Q ${32} 0 ${58} 12 Q ${36} 4 ${22} 12 C ${8} ${-h * 0.25} ${4} ${-h * 0.6} ${6 + lean} ${-h + 2} Z`}
      fill="#8a6440"
    />
    <path
      d={`M ${-8 + lean} ${-h} C ${-18 + lean} ${-h * 0.72} ${-16 + lean * 0.2} ${-h * 0.4} ${-24 + lean * 0.3} ${-h * 0.12}
        Q ${-32 + lean * 0.5} 2 ${-55 + lean} 12 Q ${-30} 8 ${-18} -2
        C ${-6} ${-h * 0.35} ${-8} ${-h * 0.7} ${-4 + lean} ${-h} Z`}
      fill="#4c321c"
    />
  </g>
);

/** TREE-10 অশ্বত্থ — heart leaves; লম্বা ডাল থেকে ঝুরি নেমে আসে. */
const PEEPAL_LEAF = "M 0 0 C 8 -14 22 -16 26 -2 C 22 10 10 12 0 4 C -8 10 -18 6 -20 -2 C -14 -14 -6 -10 0 0 Z";
const PEEPAL_C: Cluster[] = [
  { cx: -110, cy: -310, r: 72 }, { cx: -30, cy: -380, r: 88 }, { cx: 70, cy: -360, r: 80 },
  { cx: 140, cy: -280, r: 60 }, { cx: -70, cy: -245, r: 56 }, { cx: 25, cy: -255, r: 52 },
  { cx: -160, cy: -250, r: 48 }, { cx: 175, cy: -235, r: 44 },
];

/** Long spreading limbs — hang-points for aerial roots along each. */
const PEEPAL_LIMBS: { d: string; w: number; hangs: { x: number; y: number; len: number }[] }[] = [
  {
    d: "M -12 -175 C -70 -195 -140 -210 -210 -205 C -250 -200 -280 -185 -300 -170",
    w: 18,
    hangs: [
      { x: -90, y: -198, len: 155 }, { x: -140, y: -205, len: 175 }, { x: -190, y: -202, len: 165 },
      { x: -235, y: -192, len: 140 }, { x: -275, y: -178, len: 120 },
    ],
  },
  {
    d: "M 10 -180 C 70 -200 145 -215 220 -208 C 265 -200 300 -185 320 -168",
    w: 17,
    hangs: [
      { x: 85, y: -202, len: 160 }, { x: 140, y: -210, len: 180 }, { x: 195, y: -206, len: 170 },
      { x: 245, y: -195, len: 145 }, { x: 295, y: -175, len: 115 },
    ],
  },
  {
    d: "M -6 -220 C -40 -270 -75 -320 -100 -355",
    w: 15,
    hangs: [
      { x: -45, y: -275, len: 130 }, { x: -75, y: -320, len: 100 },
    ],
  },
  {
    d: "M 8 -225 C 45 -280 85 -330 115 -360",
    w: 14,
    hangs: [
      { x: 50, y: -285, len: 125 }, { x: 90, y: -335, len: 95 },
    ],
  },
  {
    d: "M -8 -155 C -55 -160 -100 -155 -145 -140",
    w: 12,
    hangs: [
      { x: -60, y: -158, len: 130 }, { x: -105, y: -150, len: 145 }, { x: -135, y: -142, len: 125 },
    ],
  },
  {
    d: "M 8 -160 C 55 -168 105 -162 150 -145",
    w: 12,
    hangs: [
      { x: 60, y: -165, len: 135 }, { x: 110, y: -158, len: 150 }, { x: 140, y: -148, len: 120 },
    ],
  },
];

export const PeepalTree: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 10 }) => {
  const breeze = noise2D(`pp-${seed}`, f * 0.04, 0.2);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={110} ry={14} fill="#24330f" opacity={0.28} />
      <TrunkButtress h={270} />
      {/* লম্বা ডাল */}
      {PEEPAL_LIMBS.map((b, i) => (
        <g key={`limb${i}`}>
          <path d={b.d} fill="none" stroke="#5c3e22" strokeWidth={b.w} strokeLinecap="round" />
          <path d={b.d} fill="none" stroke="#94704a" strokeWidth={b.w * 0.28} strokeLinecap="round" opacity={0.55} transform="translate(3,-2)" />
        </g>
      ))}
      {/* ঝুরি — long irregular aerial roots hanging from the limbs, nearly to the ground */}
      {PEEPAL_LIMBS.flatMap((b, bi) =>
        b.hangs.map((h, hi) => {
          const k = seed * 17 + bi * 31 + hi * 7;
          const sway = breeze * (4 + hi * 1.2) + noise2D(`jhuri-${k}`, f * 0.05, hi) * 3;
          const midX = h.x + sway * 0.55 + (hash(k) - 0.5) * 8;
          const tipX = h.x + sway + (hash(k + 2) - 0.5) * 10;
          const len = h.len * (0.85 + hash(k + 3) * 0.3);
          const tipY = Math.min(-8, h.y + len);
          const thick = 1.1 + hash(k + 4) * 1.6;
          const twin = hash(k + 5) > 0.55;
          return (
            <g key={`j${bi}-${hi}`} opacity={0.72}>
              <path
                d={`M ${h.x} ${h.y} Q ${midX} ${(h.y + tipY) * 0.5} ${tipX} ${tipY}`}
                fill="none"
                stroke="#5a4430"
                strokeWidth={thick}
                strokeLinecap="round"
              />
              <path
                d={`M ${h.x + 0.8} ${h.y + 2} Q ${midX + 1} ${(h.y + tipY) * 0.5 + 2} ${tipX + 0.6} ${tipY + 1}`}
                fill="none"
                stroke="#8a6a48"
                strokeWidth={thick * 0.35}
                strokeLinecap="round"
                opacity={0.5}
              />
              {twin && (
                <path
                  d={`M ${h.x + 4} ${h.y + 6} Q ${midX + 6 + sway * 0.3} ${(h.y + tipY) * 0.55} ${tipX + 5} ${tipY + 12 + hash(k) * 20}`}
                  fill="none"
                  stroke="#4a3828"
                  strokeWidth={thick * 0.7}
                  strokeLinecap="round"
                  opacity={0.65}
                />
              )}
            </g>
          );
        }),
      )}
      {/* a few free short ঝুরি from the crown underside */}
      {Array.from({ length: 8 }, (_, i) => {
        const hx = -100 + i * 28 + (hash(seed + i) - 0.5) * 12;
        const hy = -240 - hash(seed + i * 3) * 40;
        const len = 70 + hash(seed + i * 5) * 50;
        const sway = breeze * (3 + i * 0.4);
        return (
          <path
            key={`c${i}`}
            d={`M ${hx} ${hy} Q ${hx + sway} ${hy + len * 0.5} ${hx + sway * 1.2} ${hy + len}`}
            fill="none"
            stroke="#5a4430"
            strokeWidth={1.2 + hash(i) * 0.8}
            strokeLinecap="round"
            opacity={0.55}
          />
        );
      })}
      <LeafyCrown
        clusters={PEEPAL_C}
        f={f}
        seed={seed}
        leaf={PEEPAL_LEAF}
        deep={["#2a4824", "#335529", "#294320"]}
        mid={["#3e6834", "#4a783c", "#355c30"]}
        lit={["#5a8a48", "#6a9a52", "#7aaa5c"]}
        density={0.95}
        leafScale={0.85}
        hang={0.35}
      />
    </g>
  );
};

/** TREE-11 হিজল — long willow-like leaves, riverbank. */
const HIJAL_LEAF = "M 0 0 C 3 -4 5 -18 2 -34 C 0 -36 -1 -18 0 0 Z";
const HIJAL_C: Cluster[] = [
  { cx: -75, cy: -280, r: 58 }, { cx: 0, cy: -340, r: 72 }, { cx: 80, cy: -300, r: 62 },
  { cx: 30, cy: -230, r: 48 }, { cx: -40, cy: -220, r: 44 },
];

export const HijalTree: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 11 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={70} ry={11} fill="#24330f" opacity={0.26} />
    <TrunkButtress h={300} lean={-4} />
    {[
      { d: "M -6 -220 C -55 -250 -95 -270 -125 -275", w: 14 },
      { d: "M 10 -230 C 50 -265 95 -285 125 -280", w: 13 },
      { d: "M 0 -250 C -15 -300 -35 -345 -50 -370", w: 12 },
      { d: "M 8 -255 C 30 -310 55 -350 75 -365", w: 11 },
    ].map((b, i) => (
      <g key={i}>
        <path d={b.d} fill="none" stroke="#4a3420" strokeWidth={b.w} strokeLinecap="round" />
        <path d={b.d} fill="none" stroke="#7a5a3c" strokeWidth={b.w * 0.26} strokeLinecap="round" opacity={0.5} transform="translate(3,-2)" />
      </g>
    ))}
    <LeafyCrown
      clusters={HIJAL_C}
      f={f}
      seed={seed}
      leaf={HIJAL_LEAF}
      deep={["#2e4834", "#355038", "#264030"]}
      mid={["#3e6450", "#4a7458", "#355848"]}
      lit={["#5a8868", "#6a9874", "#7aa880"]}
      density={1.05}
      leafScale={1.15}
      hang={0.85}
    />
  </g>
);

/** TREE-12 শিমুল — tall sparse crown + red blooms. */
const SHIMUL_LEAF = "M 0 0 C 6 -5 16 -4 20 2 C 12 6 5 5 0 0 Z";
const SHIMUL_C: Cluster[] = [
  { cx: -55, cy: -380, r: 48 }, { cx: 5, cy: -430, r: 62 }, { cx: 65, cy: -375, r: 46 },
  { cx: -25, cy: -320, r: 40 }, { cx: 40, cy: -315, r: 38 },
];

export const ShimulTree: React.FC<XY & { bloom?: boolean }> = ({ x, y, s = 1, f = 0, seed = 12, bloom = true }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={48} ry={9} fill="#24330f" opacity={0.22} />
    <path d="M -12 8 L -9 -360 L 9 -358 L 11 8 Z" fill="#6a5038" />
    <path d="M 0 -358 L 9 -356 L 10 4 L 4 6 Z" fill="#8a6a48" opacity={0.55} />
    {Array.from({ length: 10 }, (_, i) => (
      <ellipse key={i} cx={0} cy={-30 - i * 32} rx={10} ry={5} fill="#4a3824" opacity={0.35} />
    ))}
    {[
      { d: "M -4 -300 C -40 -320 -70 -340 -90 -345", w: 10 },
      { d: "M 6 -310 C 40 -330 70 -345 95 -340", w: 9 },
      { d: "M 0 -340 C -20 -380 -40 -410 -50 -430", w: 9 },
      { d: "M 4 -345 C 25 -390 45 -415 60 -430", w: 8 },
    ].map((b, i) => (
      <path key={i} d={b.d} fill="none" stroke="#5a4028" strokeWidth={b.w} strokeLinecap="round" />
    ))}
    <LeafyCrown
      clusters={SHIMUL_C}
      f={f}
      seed={seed}
      leaf={SHIMUL_LEAF}
      deep={["#3e5c38", "#4a6840", "#355030"]}
      mid={["#4e7448", "#5a8450", "#456838"]}
      lit={["#6a9458", "#7aa462", "#8ab46c"]}
      density={0.7}
      leafScale={0.9}
    />
    {bloom &&
      Array.from({ length: 18 }, (_, i) => {
        const a = hash(seed + i) * Math.PI * 2;
        const cx = Math.cos(a) * (40 + hash(seed + i * 2) * 55);
        const cy = -360 + Math.sin(a) * 45 - hash(i) * 50;
        return (
          <g key={i} transform={`translate(${cx}, ${cy})`}>
            {[0, 60, 120].map((rot, j) => (
              <ellipse key={j} cx={0} cy={-5} rx={4} ry={8} fill={["#c83828", "#e05030", "#a82820"][j]} transform={`rotate(${rot})`} opacity={0.9} />
            ))}
            <circle r={2.2} fill="#f0c040" opacity={0.7} />
          </g>
        );
      })}
  </g>
);

/** TREE-13 পলাশ — flame-orange flower sprays. */
const PALASH_LEAF = "M 0 0 C 5 -8 14 -10 18 -2 C 12 5 5 5 0 0 Z";
const PALASH_C: Cluster[] = [
  { cx: -70, cy: -240, r: 55 }, { cx: 5, cy: -290, r: 68 }, { cx: 75, cy: -235, r: 52 },
  { cx: 20, cy: -190, r: 42 }, { cx: -35, cy: -185, r: 40 },
];

export const PalashTree: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 13 }) => {
  const w = noise2D(`pl-${seed}`, f * 0.04, 0.2);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={65} ry={11} fill="#24330f" opacity={0.26} />
      <TrunkButtress h={240} />
      {[
        { d: "M -8 -180 C -45 -210 -80 -230 -110 -235", w: 13 },
        { d: "M 10 -185 C 45 -215 85 -230 115 -228", w: 12 },
        { d: "M 0 -210 C -18 -250 -40 -285 -55 -300", w: 11 },
        { d: "M 6 -215 C 28 -260 50 -285 70 -295", w: 10 },
      ].map((b, i) => (
        <path key={i} d={b.d} fill="none" stroke="#5c3e22" strokeWidth={b.w} strokeLinecap="round" />
      ))}
      <LeafyCrown
        clusters={PALASH_C}
        f={f}
        seed={seed}
        leaf={PALASH_LEAF}
        deep={["#2e4824", "#355028", "#264020"]}
        mid={["#3e5830", "#4a6438", "#355028"]}
        lit={["#5a7440", "#6a8450", "#7a9458"]}
        density={0.85}
      />
      {Array.from({ length: 22 }, (_, i) => {
        const a = hash(seed + i) * Math.PI * 2;
        const cx = Math.cos(a) * (35 + hash(i * 2) * 70);
        const cy = -230 + Math.sin(a) * 50 - hash(i) * 40;
        return (
          <g key={i} transform={`translate(${cx}, ${cy}) rotate(${w * 8})`}>
            {[0, 35, 70, 105].map((rot, j) => (
              <ellipse key={j} cx={0} cy={-7} rx={3.5} ry={10} fill={["#e87820", "#d05018", "#f0a040", "#c84010"][j]} transform={`rotate(${rot})`} opacity={0.92} />
            ))}
          </g>
        );
      })}
    </g>
  );
};

/** TREE-14 কাঁঠাল — dense dark crown + studded fruit. */
const JACK_LEAF = "M 0 0 C 8 -10 22 -8 28 2 C 18 8 8 6 0 0 Z";
const JACK_C: Cluster[] = [
  { cx: -85, cy: -260, r: 68 }, { cx: -10, cy: -320, r: 82 }, { cx: 75, cy: -290, r: 72 },
  { cx: 110, cy: -220, r: 50 }, { cx: -55, cy: -195, r: 48 }, { cx: 25, cy: -210, r: 45 },
];

export const JackfruitTree: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 14 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={88} ry={13} fill="#24330f" opacity={0.28} />
    <TrunkButtress h={250} />
    {[
      { d: "M -10 -190 C -50 -220 -95 -245 -130 -250", w: 15 },
      { d: "M 12 -200 C 55 -230 100 -250 135 -245", w: 14 },
      { d: "M -2 -220 C -25 -270 -50 -310 -70 -330", w: 13 },
      { d: "M 8 -225 C 35 -280 65 -315 90 -330", w: 12 },
    ].map((b, i) => (
      <g key={i}>
        <path d={b.d} fill="none" stroke="#4a3420" strokeWidth={b.w} strokeLinecap="round" />
        <path d={b.d} fill="none" stroke="#7a5a3c" strokeWidth={b.w * 0.26} opacity={0.5} transform="translate(3,-2)" />
      </g>
    ))}
    <LeafyCrown
      clusters={JACK_C}
      f={f}
      seed={seed}
      leaf={JACK_LEAF}
      deep={["#1e3a1c", "#264824", "#183418"]}
      mid={["#2e5430", "#386038", "#2a4c2c"]}
      lit={["#447044", "#548054", "#649060"]}
      density={1.1}
      leafScale={1.05}
    />
    {[
      [-40, -120],
      [20, -135],
      [55, -100],
      [-15, -95],
    ].map(([fx, fy], i) => (
      <g key={i} transform={`translate(${fx}, ${fy})`}>
        <ellipse cx={0} cy={0} rx={15} ry={22} fill="#5a7a30" />
        <ellipse cx={-2} cy={-3} rx={10} ry={15} fill="#6a8a3c" opacity={0.65} />
        {Array.from({ length: 14 }, (_, j) => (
          <circle
            key={j}
            cx={(hash(seed + j + i * 9) - 0.5) * 22}
            cy={(hash(seed + j * 3 + i) - 0.5) * 32}
            r={1.8}
            fill="#3a5820"
            opacity={0.75}
          />
        ))}
      </g>
    ))}
  </g>
);

/** TREE-15 খেজুর — ringed trunk, stiff feather fronds, date clusters. */
export const DatePalm: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 15 }) => {
  const w = noise2D(`dp-${seed}`, f * 0.05, 0.2);
  const n = 11;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={42} ry={9} fill="#24330f" opacity={0.24} />
      <path d="M -11 6 L -8 -250 L 8 -248 L 11 6 Z" fill="#8a6a40" />
      <path d="M 0 -248 L 8 -246 L 10 4 L 3 5 Z" fill="#a88858" opacity={0.45} />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d={`M -10 ${-18 - i * 19} Q 0 ${-22 - i * 19} 10 ${-16 - i * 19}`}
          fill="none"
          stroke="#5a4028"
          strokeWidth={2.4}
          opacity={0.55}
        />
      ))}
      <g transform={`translate(0, -248)`}>
        {Array.from({ length: n }, (_, j) => {
          const t = j / (n - 1);
          const ang = -100 + t * 200 + w * 6;
          const len = 100 + hash(seed + j) * 40;
          const flap = w * (8 + j);
          return (
            <g key={j} transform={`rotate(${(ang + flap).toFixed(1)})`}>
              <path
                d={`M 0 0 Q ${len * 0.35} ${-6} ${len} ${14 + hash(j) * 16} Q ${len * 0.42} ${8} 0 5 Z`}
                fill={["#3e6838", "#4a7840", "#355c30"][j % 3]}
              />
              <path d={`M 4 2 Q ${len * 0.5} 2 ${len * 0.92} ${12}`} fill="none" stroke="#2a4828" strokeWidth={1.1} opacity={0.4} />
              {Array.from({ length: 5 }, (_, k) => (
                <path
                  key={k}
                  d={`M ${len * (0.2 + k * 0.14)} 0 Q ${len * (0.25 + k * 0.14)} ${8 + k} ${len * (0.22 + k * 0.14)} ${14 + k * 2}`}
                  fill="none"
                  stroke="#2a4828"
                  strokeWidth={0.9}
                  opacity={0.35}
                />
              ))}
            </g>
          );
        })}
        {[-14, 12].map((dx, i) => (
          <g key={i} transform={`translate(${dx}, 22)`}>
            <path d={`M 0 0 Q ${i ? 8 : -8} 20 2 48`} fill="none" stroke="#6a4a28" strokeWidth={2} />
            {Array.from({ length: 10 }, (_, k) => (
              <ellipse key={k} cx={(k % 3) * 3.5 - 3.5} cy={8 + k * 4} rx={3.2} ry={4.2} fill="#8a2820" />
            ))}
          </g>
        ))}
      </g>
    </g>
  );
};

/** TREE-21 বাতাবি লেবু — citrus crown + heavy pomelos. */
const CITRUS_LEAF = "M 0 0 C 5 -9 12 -10 16 -2 C 10 5 4 5 0 0 Z";
const POMELO_C: Cluster[] = [
  { cx: -48, cy: -175, r: 48 }, { cx: 8, cy: -215, r: 58 }, { cx: 58, cy: -165, r: 46 },
  { cx: -10, cy: -130, r: 36 },
];

export const PomeloTree: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 21 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={55} ry={10} fill="#24330f" opacity={0.25} />
    <TrunkButtress h={175} />
    {[
      { d: "M -6 -130 C -35 -150 -60 -165 -80 -168", w: 10 },
      { d: "M 8 -135 C 35 -155 60 -168 85 -165", w: 9 },
      { d: "M 0 -155 C -12 -185 -28 -210 -40 -220", w: 9 },
      { d: "M 6 -158 C 22 -190 40 -210 55 -218", w: 8 },
    ].map((b, i) => (
      <path key={i} d={b.d} fill="none" stroke="#5c3e22" strokeWidth={b.w} strokeLinecap="round" />
    ))}
    <LeafyCrown
      clusters={POMELO_C}
      f={f}
      seed={seed}
      leaf={CITRUS_LEAF}
      deep={["#2e5428", "#355c30", "#264820"]}
      mid={["#3e7438", "#4a8440", "#356830"]}
      lit={["#5a9848", "#6aa852", "#7ab85c"]}
      density={1}
      leafScale={0.95}
    />
    {[
      [-22, -100],
      [18, -115],
      [42, -85],
      [-5, -80],
    ].map(([fx, fy], i) => (
      <g key={i}>
        <circle cx={fx} cy={fy} r={13} fill="#c8b868" />
        <circle cx={fx - 3} cy={fy - 3} r={8} fill="#e0d890" opacity={0.55} />
        <ellipse cx={fx + 2} cy={fy + 4} rx={6} ry={4} fill="#a89848" opacity={0.35} />
      </g>
    ))}
  </g>
);

/** TREE-22 সাপেটা — dense oval crown + brown fruit. */
const SAP_LEAF = "M 0 0 C 6 -8 15 -7 18 1 C 11 6 5 5 0 0 Z";
const SAP_C: Cluster[] = [
  { cx: -55, cy: -195, r: 52 }, { cx: 5, cy: -245, r: 64 }, { cx: 65, cy: -190, r: 50 },
  { cx: -15, cy: -150, r: 40 }, { cx: 35, cy: -145, r: 36 },
];

export const SapodillaTree: React.FC<XY> = ({ x, y, s = 1, f = 0, seed = 22 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={60} ry={11} fill="#24330f" opacity={0.26} />
    <TrunkButtress h={200} />
    {[
      { d: "M -8 -150 C -40 -175 -70 -190 -95 -192", w: 11 },
      { d: "M 10 -155 C 40 -180 70 -192 98 -188", w: 10 },
      { d: "M 0 -175 C -15 -210 -35 -240 -48 -255", w: 10 },
      { d: "M 6 -178 C 28 -215 48 -240 65 -250", w: 9 },
    ].map((b, i) => (
      <path key={i} d={b.d} fill="none" stroke="#4a3420" strokeWidth={b.w} strokeLinecap="round" />
    ))}
    <LeafyCrown
      clusters={SAP_C}
      f={f}
      seed={seed}
      leaf={SAP_LEAF}
      deep={["#243c22", "#2c4828", "#1e3420"]}
      mid={["#345430", "#3e6038", "#2e4c2c"]}
      lit={["#4a7044", "#5a8050", "#6a9058"]}
      density={1.05}
    />
    {[
      [-18, -110],
      [22, -120],
      [40, -95],
      [-5, -90],
    ].map(([fx, fy], i) => (
      <ellipse key={i} cx={fx} cy={fy} rx={7} ry={9} fill="#8a5a30" />
    ))}
  </g>
);
