/**
 * The মান্দার (coral tree) on the pond bank: a pale thorny trunk and limbs, leaves in threes (a broad end leaflet
 * and two smaller side ones), and clusters of scarlet claw-shaped flowers at the ends of the boughs.
 * Foot at (x, y). The trunk stays still; leaf and flower clusters breathe.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";

const LIMBS = [
  { d: "M -4 -150 C -30 -210 -76 -232 -128 -268", w: 20 },
  { d: "M 2 -170 C -10 -250 -42 -296 -58 -358", w: 19 },
  { d: "M 8 -180 C 18 -260 20 -310 34 -384", w: 18 },
  { d: "M 10 -160 C 48 -222 84 -250 108 -316", w: 18 },
  { d: "M 12 -140 C 56 -176 96 -186 138 -214", w: 13 },
  { d: "M -70 -234 C -96 -230 -118 -214 -144 -214", w: 8 },
  { d: "M -38 -290 C -70 -312 -92 -320 -108 -346", w: 8 },
  { d: "M 60 -246 C 62 -288 68 -316 90 -354", w: 8 },
];

/** leaf masses at the bough ends and between them */
const CROWNS = [
  { x: -130, y: -262, r: 50 }, { x: -146, y: -208, r: 34 }, { x: -100, y: -330, r: 48 }, { x: -52, y: -362, r: 54 },
  { x: 36, y: -392, r: 54 }, { x: 94, y: -352, r: 46 }, { x: 116, y: -300, r: 50 }, { x: 140, y: -218, r: 42 },
  { x: -16, y: -312, r: 46 }, { x: 56, y: -296, r: 38 }, { x: -76, y: -274, r: 38 },
];

const BLOOMS = [
  { x: -158, y: -284, a: -42 }, { x: -118, y: -372, a: -24 }, { x: -58, y: -410, a: -8 }, { x: 24, y: -438, a: 4 },
  { x: 98, y: -390, a: 22 }, { x: 150, y: -318, a: 40 }, { x: 172, y: -226, a: 56 }, { x: -170, y: -214, a: -62 },
  { x: -8, y: -352, a: -14 }, { x: 70, y: -330, a: 30 }, { x: -92, y: -292, a: -36 }, { x: 118, y: -262, a: 18 },
  { x: -40, y: -392, a: 12 }, { x: 52, y: -414, a: -10 }, { x: -136, y: -330, a: -50 }, { x: 136, y: -356, a: 34 },
];

const LEAFLET = "M 0 0 C -9 -3 -12 -13 -7 -18 C -3 -22 -1 -23 0 -27 C 1 -23 3 -22 7 -18 C 12 -13 9 -3 0 0 Z";

const Trifoliate: React.FC<{ x: number; y: number; rot: number; s: number; tone: number }> = ({ x, y, rot, s, tone }) => {
  const fill = ["#3f6e2a", "#528534", "#6d9e3e", "#82b046"][tone];
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(0)}) scale(${s.toFixed(2)})`}>
      <path d="M 0 8 L 0 -2" stroke="#6a8434" strokeWidth={1.6} />
      <path d={LEAFLET} fill={fill} transform="translate(-2, 1) rotate(-72) scale(0.74)" />
      <path d={LEAFLET} fill={fill} transform="translate(2, 1) rotate(72) scale(0.74)" />
      <path d={LEAFLET} fill={fill} transform="translate(0, -2)" />
      <path d="M 0 -2 L 0 -24" stroke="#c4dc88" strokeWidth={0.8} opacity={0.8} />
    </g>
  );
};

/** One flower head: a short dark stalk crowded with curved scarlet keels in whorls, dark buds at the tip. */
const Raceme: React.FC<{ seed: number }> = ({ seed }) => (
  <g>
    <path d="M 0 16 Q 2 -6 0 -26" stroke="#4a3018" strokeWidth={3.4} fill="none" strokeLinecap="round" />
    {Array.from({ length: 13 }, (_, i) => {
      const t = i / 12;
      const ang = (i % 2 ? 1 : -1) * (84 - t * 70) + (hash(seed + i * 3) - 0.5) * 20;
      const len = 19 + hash(seed + i * 5) * 9;
      return (
        <g key={i} transform={`translate(0, ${(6 - t * 32).toFixed(0)}) rotate(${ang.toFixed(0)}) scale(${ang < 0 ? -1 : 1}, 1)`}>
          <path d={`M 0 0 C 9 ${-len * 0.3} 9 ${-len * 0.82} -3 ${-len} C -1 ${-len * 0.66} -5 ${-len * 0.3} 0 0 Z`} fill={["#d4241a", "#ec3a1e", "#aa140f", "#f25428"][(i + seed) % 4]} />
        </g>
      );
    })}
    {[-6, 0, 6].map((bx, i) => (
      <ellipse key={bx} cx={bx * 0.6} cy={-36 - (i === 1 ? 6 : 0)} rx={2.8} ry={5} fill="#8e100c" transform={`rotate(${bx * 3} ${bx} -36)`} />
    ))}
  </g>
);

export const VedicPondMandar: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={-6} cy={4} rx={108} ry={15} fill="#24330f" opacity={0.3} />
    {/* limbs, then the trunk: pale, grey-buff, lit from the right */}
    {LIMBS.map((b, i) => (
      <g key={i} fill="none" strokeLinecap="round">
        <path d={b.d} stroke="#8d7c60" strokeWidth={b.w} />
        <path d={b.d} stroke="#c4b393" strokeWidth={b.w * 0.42} transform="translate(3, -2)" />
      </g>
    ))}
    <path d="M -44 8 Q -22 -6 -20 -40 C -18 -90 -20 -130 -14 -172 L 20 -188 C 18 -130 18 -80 22 -40 Q 24 -6 46 8 Q 24 2 12 10 Q 0 -2 -12 11 Q -22 2 -44 8 Z" fill="#a8967a" />
    <path d="M 4 -180 L 20 -188 C 18 -130 18 -80 22 -40 Q 24 -6 46 8 Q 28 4 18 6 C 6 -50 4 -120 4 -180 Z" fill="#cbbb9a" />
    <path d="M -14 -172 C -20 -130 -18 -90 -20 -40 Q -22 -6 -44 8 Q -24 4 -12 -2 C -6 -60 -8 -120 -4 -176 Z" fill="#7e6c52" />
    {[-8, 3, 13].map((sx, i) => (
      <path key={sx} d={`M ${sx} ${-160 + i * 12} C ${sx + 4} -112 ${sx - 4} -70 ${sx + 2} ${-14 - i * 5}`} stroke="#6a5a42" strokeWidth={1.8} fill="none" opacity={0.6} />
    ))}
    {/* the mandar's blunt black thorns */}
    {Array.from({ length: 30 }, (_, i) => {
      const left = i % 2 === 0;
      const ty = -18 - hash(i * 5 + 2) * 142;
      const tx = left ? -19 + hash(i) * 14 : 3 + hash(i * 7) * 17;
      const d = left ? -1 : 1;
      return (
        <g key={i}>
          <path d={`M ${tx} ${ty - 4} L ${tx + d * 8} ${ty - 1} L ${tx} ${ty + 3} Z`} fill="#4a3824" />
          <circle cx={tx} cy={ty} r={2} fill="#d8c8a6" />
        </g>
      );
    })}
    {CROWNS.map((c, ci) => {
      const dx = noise2D("mandar", f * 0.03, ci * 0.7) * 2.2;
      const dy = noise2D("mandar-y", f * 0.026, ci * 0.9) * 1.4;
      return (
        <g key={ci} transform={`translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`}>
          {Array.from({ length: Math.round(c.r * 0.5) }, (_, i) => {
            const a = hash(ci * 91 + i * 3.7) * Math.PI * 2;
            const d = Math.sqrt(hash(ci * 57 + i * 5.3));
            const px = c.x + Math.cos(a) * c.r * d;
            const py = c.y + Math.sin(a) * c.r * 0.68 * d;
            const lit = py < c.y - c.r * 0.12 ? 2 : 0;
            return <Trifoliate key={i} x={px} y={py} rot={(a * 180) / Math.PI + 90 + (hash(i + ci) - 0.5) * 60} s={0.78 + hash(i * 2 + ci) * 0.4} tone={lit + (i % 2)} />;
          })}
        </g>
      );
    })}
    {BLOOMS.map((b, i) => {
      const sway = noise2D("mandar-b", f * 0.03, i * 0.8) * 1.6;
      return (
        <g key={i} transform={`translate(${b.x}, ${b.y}) rotate(${(b.a + sway).toFixed(2)}) scale(${(0.66 + hash(i * 9) * 0.22).toFixed(2)})`}>
          <Raceme seed={i * 7 + 3} />
        </g>
      );
    })}
    {/* fallen red petals in the grass */}
    {Array.from({ length: 22 }, (_, i) => {
      const px = (hash(i * 4.1 + 1) - 0.5) * 220;
      const py = 6 + hash(i * 7.7 + 2) * 30;
      return <path key={i} d="M -4.5 0 C -2 -3.5 3 -3 5 1 C 2 0 -1 1.4 -4.5 0 Z" fill={i % 3 ? "#d9281c" : "#f4552a"} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${((hash(i) - 0.5) * 120).toFixed(0)})`} />;
    })}
  </g>
);
