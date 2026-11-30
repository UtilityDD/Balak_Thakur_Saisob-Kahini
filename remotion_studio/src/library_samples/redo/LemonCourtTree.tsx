/**
 * A Bengal courtyard lemon tree (লেবু গাছ), drawn for the lemon courtyard: a short woody trunk that forks low,
 * crooked limbs and twigs, a dense crown of small glossy leaves in clusters (dark heart, lit upper right),
 * yellow-green lemons hanging on stalks along the skirts of the clusters, and white blossom with pink buds.
 * Feet at (x, y). About 560 tall and 560 wide at s = 1. The wood never moves; each cluster breathes.
 */
import React, { useId } from "react";
import { hash, noise1 } from "../../cinematic/core/anim";

type Cluster = { cx: number; cy: number; r: number; limb: number };

/** back row first, front row last. limb = which fork feeds the cluster */
const CROWN: Cluster[] = [
  { cx: -150, cy: -440, r: 82, limb: 0 }, { cx: -20, cy: -492, r: 90, limb: 1 }, { cx: 126, cy: -458, r: 84, limb: 2 },
  { cx: -212, cy: -352, r: 76, limb: 0 }, { cx: 206, cy: -366, r: 78, limb: 2 }, { cx: -86, cy: -396, r: 88, limb: 0 },
  { cx: 58, cy: -408, r: 92, limb: 1 }, { cx: -228, cy: -272, r: 60, limb: 0 }, { cx: 226, cy: -284, r: 62, limb: 2 },
  { cx: -136, cy: -312, r: 76, limb: 0 }, { cx: 140, cy: -320, r: 80, limb: 2 }, { cx: -26, cy: -330, r: 78, limb: 1 },
  { cx: 66, cy: -268, r: 56, limb: 1 }, { cx: -104, cy: -246, r: 50, limb: 0 }, { cx: 168, cy: -238, r: 48, limb: 2 },
];

/** the three forks: start low on the trunk and reach into the crown */
const FORKS = [
  { d: "M -6 -86 C -20 -150 -78 -170 -92 -232 C -100 -270 -122 -296 -140 -318", tip: [-96, -246], w: 24 },
  { d: "M 2 -92 C 18 -160 -14 -210 6 -270 C 16 -306 2 -350 -14 -392", tip: [4, -272], w: 22 },
  { d: "M 8 -82 C 36 -140 88 -156 100 -224 C 108 -268 136 -296 150 -322", tip: [100, -230], w: 23 },
];

const LEAF = "M 0 0 C 5 -8 17 -8 26 0 C 17 8 5 8 0 0 Z";
const DEEP = ["#24441f", "#2b4d23", "#213d1d"];
const MID = ["#3c6b2a", "#477a2f", "#356026"];
const LIT = ["#5f9336", "#76a840", "#8cba4c"];

/** One hanging lemon. (0, 0) is where the stalk leaves the twig. */
export const HangingLemon: React.FC<{ s: number; rot: number; ripe: number; grad: [string, string] }> = ({ s, rot, ripe, grad }) => (
  <g transform={`rotate(${rot.toFixed(1)}) scale(${s.toFixed(2)})`}>
    <path d="M 0 -3 Q 3 3 0 10" fill="none" stroke="#4a5a1e" strokeWidth={2.6} strokeLinecap="round" />
    <path d="M 0 2 C -12 -6 -24 -2 -27 6 C -18 11 -6 10 0 2 Z" fill={ripe > 0.5 ? "#4c8030" : "#699c3a"} />
    <path d="M 0 9 C 10 10 15 18 14 28 C 13 36 7 41 3 42 Q 1 47 -2 42 C -8 40 -14 34 -14 26 C -14 17 -9 10 0 9 Z" fill={`url(#${grad[ripe > 0.42 ? 0 : 1]})`} stroke="#6e6a12" strokeWidth={1.1} />
    <ellipse cx={5} cy={19} rx={3.4} ry={6.2} fill="#fffbd0" opacity={0.72} transform="rotate(-18 5 19)" />
    <circle cx={-5} cy={30} r={1} fill="#8a8a1c" opacity={0.5} />
    <circle cx={2} cy={34} r={0.9} fill="#8a8a1c" opacity={0.45} />
  </g>
);

const Blossom: React.FC<{ s: number; rot: number }> = ({ s, rot }) => (
  <g transform={`scale(${s.toFixed(2)}) rotate(${rot.toFixed(0)})`}>
    {[0, 72, 144, 216, 288].map((a) => <path key={a} d="M 0 0 C -4.4 -4 -3.4 -11 0 -12 C 3.4 -11 4.4 -4 0 0 Z" fill="#fdfaf0" stroke="#c9bfae" strokeWidth={0.6} transform={`rotate(${a})`} />)}
    <circle r={2.8} fill="#e8b82c" />
    <ellipse cx={11} cy={6} rx={2.8} ry={4.4} fill="#f6dbe0" stroke="#b8808c" strokeWidth={0.5} transform="rotate(-50 11 6)" />
  </g>
);

export const LemonTree: React.FC<{
  x: number; y: number; s?: number; f?: number; seed?: number; flip?: boolean;
  /** pale veil for aerial distance, 0 to 0.4 */
  haze?: number;
  /** crown width against height, so no two trees share one outline */
  wide?: number;
  /** cluster numbers left out of the crown, opening gaps */
  skip?: number[];
}> = ({ x, y, s = 1, f = 0, seed = 1, flip, haze = 0, wide = 1, skip = [] }) => {
  const uid = `lt${useId().replace(/:/g, "")}`;
  const grad: [string, string] = [`${uid}-ripe`, `${uid}-green`];
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${(flip ? -s : s) * wide}, ${s})`}
      style={haze > 0 ? { filter: `saturate(${1 - haze * 0.6}) brightness(${1 + haze * 0.42}) contrast(${1 - haze * 0.45})` } : undefined}
    >
      <defs>
        <radialGradient id={`${uid}-ripe`} cx="66%" cy="34%" r="78%">
          <stop offset="0%" stopColor="#fff68a" />
          <stop offset="52%" stopColor="#f2d62a" />
          <stop offset="100%" stopColor="#b89c14" />
        </radialGradient>
        <radialGradient id={`${uid}-green`} cx="66%" cy="34%" r="78%">
          <stop offset="0%" stopColor="#eef884" />
          <stop offset="52%" stopColor="#bcd234" />
          <stop offset="100%" stopColor="#7c9a1c" />
        </radialGradient>
      </defs>

      {/* short woody trunk with a root flare, forking low */}
      <path d="M -50 8 Q -24 0 -20 -22 C -14 -48 -24 -68 -20 -96 L 20 -100 C 18 -72 12 -48 20 -22 Q 24 0 52 8 Q 24 2 12 10 Q 2 -2 -12 9 Q -26 0 -50 8 Z" fill="#735638" />
      <path d="M 6 -96 C 8 -66 4 -44 12 -20 Q 18 0 50 8 Q 26 3 16 8 C 2 -22 -2 -62 -4 -92 Z" fill="#9c7a52" />
      <path d="M -19 -94 C -24 -64 -12 -46 -20 -22 Q -26 0 -48 8 Q -24 2 -12 -2 C -4 -34 -14 -66 -8 -92 Z" fill="#4c3620" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${-11 + i * 7} ${-14 - i * 5} q ${i % 2 ? 6 : -5} -26 ${i % 2 ? -1 : 2} -${50 + i * 8}`} fill="none" stroke="#36240f" strokeWidth={1.7} opacity={0.55} strokeLinecap="round" />
      ))}
      <ellipse cx={-3} cy={-52} rx={5} ry={8} fill="#3a2612" opacity={0.75} />

      {FORKS.map((b, i) => (
        <g key={i}>
          <path d={b.d} fill="none" stroke="#624a2e" strokeWidth={b.w} strokeLinecap="round" />
          <path d={b.d} fill="none" stroke="#a5845a" strokeWidth={b.w * 0.26} strokeLinecap="round" opacity={0.65} transform="translate(4, -3)" />
        </g>
      ))}
      {/* twigs from each fork into its clusters */}
      {CROWN.map((c, i) => {
        if (skip.includes(i)) return null;
        const [tx, ty] = FORKS[c.limb].tip;
        const bend = (hash(seed * 31 + i) - 0.5) * 46;
        const d = `M ${tx} ${ty} Q ${(tx + c.cx) / 2 + bend} ${(ty + c.cy) / 2 + 22} ${c.cx} ${c.cy + 6}`;
        return (
          <g key={i}>
            <path d={d} fill="none" stroke="#5c4428" strokeWidth={8} strokeLinecap="round" />
            <path d={d} fill="none" stroke="#9a7c52" strokeWidth={2} strokeLinecap="round" opacity={0.6} transform="translate(2, -2)" />
          </g>
        );
      })}

      {CROWN.map((c, ci) => {
        if (skip.includes(ci)) return null;
        const dx = noise1(f * 0.03 + ci * 1.7, seed * 11 + 3) * 2.4;
        const dy = noise1(f * 0.026 + ci * 2.3, seed * 13 + 5) * 1.5;
        const k = seed * 97 + ci * 131;
        const leaf = (i: number, tones: string[], spread: [number, number], bias: [number, number], vein: boolean) => {
          const a = hash(k + i * 3.7) * Math.PI * 2;
          const d = spread[0] + Math.sqrt(hash(k + i * 5.3)) * (spread[1] - spread[0]);
          const px = c.cx + Math.cos(a) * c.r * d + bias[0] * c.r;
          const py = c.cy + Math.sin(a) * c.r * 0.74 * d + bias[1] * c.r;
          const rot = (Math.atan2(Math.sin(a) + 0.35, Math.cos(a)) * 180) / Math.PI + (hash(k + i) - 0.5) * 90;
          const sc = 0.72 + hash(k + i * 2.2) * 0.46;
          return (
            <g key={i} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sc.toFixed(2)})`}>
              <path d={LEAF} fill={tones[i % tones.length]} />
              {vein && <path d="M 2 0 Q 13 -1.6 23 0" fill="none" stroke="#cfe488" strokeWidth={1.2} opacity={0.7} />}
              {vein && i % 3 === 0 && <ellipse cx={13} cy={-3} rx={6} ry={1.6} fill="#e6f4b0" opacity={0.6} />}
            </g>
          );
        };
        const lemons = c.cy > -300 ? 4 : c.cy > -400 ? 3 : 2;
        return (
          <g key={ci} transform={`translate(${dx.toFixed(2)}, ${dy.toFixed(2)})`}>
            <ellipse cx={c.cx} cy={c.cy + 4} rx={c.r * 0.7} ry={c.r * 0.46} fill={DEEP[ci % 3]} opacity={0.9} />
            {Array.from({ length: 34 }, (_, i) => leaf(i, DEEP, [0.55, 1.12], [0, 0.06], false))}
            {Array.from({ length: 52 }, (_, i) => leaf(i + 200, MID, [0.05, 1.02], [0.04, -0.07], i % 5 === 0))}
            {Array.from({ length: 28 }, (_, i) => leaf(i + 500, LIT, [0.05, 0.72], [0.18, -0.22], i % 2 === 0))}
            {/* blossom on the lit shoulders */}
            {ci % 2 === 0 &&
              Array.from({ length: 5 }, (_, i) => {
                const bx = c.cx + (hash(k + i * 17 + 1) - 0.3) * c.r * 0.9;
                const by = c.cy + (hash(k + i * 19 + 2) - 0.6) * c.r * 0.8;
                return (
                  <g key={`b${i}`} transform={`translate(${bx.toFixed(1)}, ${by.toFixed(1)})`}>
                    <Blossom s={0.62 + hash(k + i) * 0.34} rot={hash(k + i * 5) * 72} />
                  </g>
                );
              })}
            {/* lemons in front of the leaves, mostly along the skirt, often in pairs */}
            {Array.from({ length: lemons }, (_, i) => {
              const lx = c.cx + ((i + 0.5) / lemons - 0.5) * c.r * 1.45 + (hash(k + i * 23) - 0.5) * 30;
              const ly = c.cy + (hash(k + i * 29 + 7) * 0.62 - 0.06) * c.r * 0.74;
              const sw = noise1(f * 0.04 + ci + i * 3, seed + 41) * 3;
              const ripe = hash(k + i * 37 + 3);
              const sc = 0.78 + hash(k + i * 41) * 0.24;
              const rot = (hash(k + i * 43) - 0.5) * 22 + sw;
              return (
                <g key={`l${i}`} transform={`translate(${lx.toFixed(1)}, ${ly.toFixed(1)})`}>
                  <HangingLemon s={sc} rot={rot} ripe={ripe} grad={grad} />
                  {(i + ci) % 3 === 0 && (
                    <g transform="translate(17, -5)">
                      <HangingLemon s={sc * 0.84} rot={rot - 16} ripe={1 - ripe} grad={grad} />
                    </g>
                  )}
                </g>
              );
            })}
            {/* a few leaves laid over the stalks so the fruit sits inside the crown */}
            {Array.from({ length: 6 }, (_, i) => leaf(i + 800, i % 2 ? MID : LIT, [0.25, 0.9], [0, 0.08], true))}
          </g>
        );
      })}
    </g>
  );
};
