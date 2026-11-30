/**
 * Playing field: the big mango tree, drawn leaf by leaf in clustered crowns (dark heart, lit upper right,
 * long mango leaves breaking every edge), on a buttressed trunk with visible limbs. Feet at (x, y).
 * Plants breathe: each cluster drifts a couple of pixels, the trunk never moves.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";

type Cluster = { cx: number; cy: number; r: number };

/** back row first, front row last, so the crown reads as a volume */
const CROWN: Cluster[] = [
  { cx: -300, cy: -520, r: 130 }, { cx: -150, cy: -650, r: 150 }, { cx: 60, cy: -700, r: 160 },
  { cx: 260, cy: -640, r: 145 }, { cx: 390, cy: -520, r: 120 }, { cx: -230, cy: -440, r: 125 },
  { cx: -40, cy: -540, r: 155 }, { cx: 180, cy: -520, r: 150 }, { cx: 340, cy: -430, r: 100 },
  { cx: -360, cy: -390, r: 90 }, { cx: -120, cy: -450, r: 105 }, { cx: 90, cy: -610, r: 110 },
  { cx: 250, cy: -440, r: 95 }, { cx: 450, cy: -450, r: 72 },
];

const LIMBS = [
  { d: "M -50 -320 C -110 -390 -190 -420 -290 -452", w: 34 },
  { d: "M -22 -340 C -50 -460 -90 -540 -150 -610", w: 38 },
  { d: "M 0 -340 C 30 -470 50 -560 66 -660", w: 34 },
  { d: "M 18 -320 C 100 -420 180 -470 290 -520", w: 32 },
  { d: "M -140 -400 C -170 -400 -230 -380 -330 -396", w: 16 },
  { d: "M 140 -430 C 210 -420 270 -420 350 -444", w: 15 },
];

const LEAF = "M 0 0 C 7 -7 21 -7 31 0 C 21 6 7 6 0 0 Z";
const DEEP = ["#2c4a24", "#335529", "#294320"];
const MID = ["#44702f", "#4e7d36", "#3d672c"];
const LIT = ["#6f9a43", "#82ac4c", "#98bd58"];

function blobPath(c: Cluster, seed: number) {
  const n = 14;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = 0.84 + hash(seed + i) * 0.22;
    return [c.cx + Math.cos(a) * c.r * k, c.cy + Math.sin(a) * c.r * 0.7 * k];
  });
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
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

export const FieldMangoTree: React.FC<{
  x: number; y: number; s?: number; f?: number; seed?: number; flip?: boolean;
  /** fewer leaves for a distant tree */
  density?: number;
  /** pale veil for aerial distance, 0 to 0.5 */
  haze?: number;
}> = ({ x, y, s = 1, f = 0, seed = 1, flip, density = 1, haze = 0 }) => {
  const nDeep = Math.round(22 * density);
  const nMid = Math.round(48 * density);
  const nLit = Math.round(24 * density);
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${flip ? -s : s}, ${s})`}
      style={haze > 0 ? { filter: `saturate(${1 - haze * 0.7}) brightness(${1 + haze * 0.45}) contrast(${1 - haze * 0.5})` } : undefined}
    >
      <ellipse cx={-10} cy={4} rx={190} ry={22} fill="#24330f" opacity={0.28} />
      {/* trunk with buttress roots */}
      <path d="M -150 14 Q -86 4 -66 -44 C -48 -140 -56 -250 -78 -350 L 40 -362 C 34 -262 42 -148 62 -52 Q 78 -4 148 12 Q 82 6 52 20 Q 30 -2 6 18 Q -26 -4 -52 22 Q -86 4 -150 14 Z" fill="#6b4a2c" />
      <path d="M 40 -362 C 34 -262 42 -148 62 -52 Q 78 -4 148 12 Q 96 6 66 16 C 20 -80 4 -220 8 -358 Z" fill="#8a6440" />
      <path d="M -78 -350 C -56 -250 -48 -140 -66 -44 Q -86 4 -150 14 Q -80 12 -52 -6 C -18 -120 -24 -250 -40 -352 Z" fill="#4c321c" />
      {[-44, -20, 2, 24].map((bx, i) => (
        <path key={bx} d={`M ${bx} ${-326 + i * 18} C ${bx + 10} -240 ${bx - 8} -150 ${bx + 6} ${-46 - i * 8}`} fill="none" stroke="#3a2614" strokeWidth={3.2} opacity={0.45} strokeLinecap="round" />
      ))}
      <ellipse cx={-14} cy={-196} rx={13} ry={22} fill="#35220f" opacity={0.75} />
      {LIMBS.map((b, i) => (
        <g key={i}>
          <path d={b.d} fill="none" stroke="#5c3e22" strokeWidth={b.w} strokeLinecap="round" />
          <path d={b.d} fill="none" stroke="#94704a" strokeWidth={b.w * 0.28} strokeLinecap="round" opacity={0.6} transform="translate(5, -4)" />
        </g>
      ))}
      {CROWN.map((c, ci) => {
        const dx = noise2D(`mango-${seed}`, f * 0.03, ci * 0.7) * 2.6;
        const dy = noise2D(`mango-y-${seed}`, f * 0.026, ci * 0.9) * 1.6;
        const k = seed * 97 + ci * 131;
        const leaf = (i: number, tones: string[], spread: [number, number], bias: [number, number]) => {
          const a = hash(k + i * 3.7) * Math.PI * 2;
          const d = spread[0] + Math.sqrt(hash(k + i * 5.3)) * (spread[1] - spread[0]);
          const px = c.cx + Math.cos(a) * c.r * d + bias[0] * c.r;
          const py = c.cy + Math.sin(a) * c.r * 0.7 * d + bias[1] * c.r;
          // leaves hang outward and down
          const rot = (Math.atan2(Math.sin(a) + 0.55, Math.cos(a)) * 180) / Math.PI + (hash(k + i) - 0.5) * 46;
          const sc = 0.82 + hash(k + i * 2.2) * 0.55;
          return <path key={i} d={LEAF} fill={tones[i % tones.length]} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(2)})`} />;
        };
        return (
          <g key={ci} transform={`translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`}>
            <path d={blobPath(c, k)} fill={DEEP[ci % 3]} />
            {Array.from({ length: nDeep }, (_, i) => leaf(i, DEEP, [0.75, 1.1], [0, 0.05]))}
            {Array.from({ length: nMid }, (_, i) => leaf(i + 200, MID, [0.1, 1.02], [0.05, -0.08]))}
            {Array.from({ length: nLit }, (_, i) => leaf(i + 500, LIT, [0.05, 0.62], [0.2, -0.26]))}
          </g>
        );
      })}
    </g>
  );
};
