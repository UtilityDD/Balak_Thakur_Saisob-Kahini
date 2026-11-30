/**
 * Ujanchar village gali: the ground, seen from a little above. One winding earth road goes away from the camera and
 * closes to a point near the horizon; everything between the homesteads is green (grass, vegetable and paddy plots).
 * Ground-locked, world coordinates. The road is flat: soft ragged edges, wheel ruts, grass breaking the sides.
 */
import React, { useId } from "react";
import { hash, noise1 } from "../../cinematic/core/anim";

export const HORIZON = 448;
/** size of things standing on the ground at screen height y: 1 at the walking depth y 945 */
export const depthK = (y: number) => Math.max(0.03, (y - HORIZON) / (945 - HORIZON));

/** the road's centre line, far to near: [y, x] */
const WAY: [number, number][] = [
  [462, 1034], [474, 1052], [490, 962], [512, 925], [545, 1068], [590, 1135], [655, 905],
  [735, 748], [830, 925], [945, 1100], [1080, 975], [1220, 872], [1360, 850],
];

/** Catmull-Rom through the way points, x as a function of y */
export const roadX = (y: number) => {
  let i = 0;
  while (i < WAY.length - 2 && y > WAY[i + 1][0]) i++;
  const p1 = WAY[i];
  const p2 = WAY[i + 1];
  const p0 = WAY[Math.max(0, i - 1)];
  const p3 = WAY[Math.min(WAY.length - 1, i + 2)];
  const h = p2[0] - p1[0];
  const t = Math.min(1, Math.max(0, (y - p1[0]) / h));
  const m1 = ((p2[1] - p0[1]) / (p2[0] - p0[0])) * h;
  const m2 = ((p3[1] - p1[1]) / (p3[0] - p1[0])) * h;
  const t2 = t * t;
  const t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * p1[1] + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2[1] + (t3 - t2) * m2;
};
export const roadHalf = (y: number) => 232 * depthK(y) + 1.5;

/** rows from far to near, closer together in the distance */
const ROWS = Array.from({ length: 150 }, (_, i) => 462 + Math.pow(i / 149, 1.7) * 800);

/** a line running with the road at `off` half-widths from its centre */
const along = (off: number, wob: number, seed: number, from = 462, to = 1262) =>
  ROWS.filter((y) => y >= from && y <= to)
    .map((y) => `${(roadX(y) + roadHalf(y) * (off + noise1(y * 0.045, seed) * wob)).toFixed(1)} ${y.toFixed(1)}`);

export const LaneTuft: React.FC<{ x: number; y: number; k: number; f: number; seed: number }> = ({ x, y, k, f, seed }) => {
  const lean = noise1(f * 0.035 + x * 0.004, seed) * 2;
  const tones = ["#4f7430", "#64893a", "#7ea24a", "#93b455"];
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${k.toFixed(2)})`}>
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
        const h = 10 + hash(seed + i * 7) * 15;
        return <path key={i} d={`M ${i * 2.6} 2 Q ${i * 4 + lean} ${-h * 0.6} ${i * 6 + lean * 1.8} ${-h * (1 - Math.abs(i) * 0.13)}`} fill="none" stroke={tones[(((seed + i + 8) % 4) + 4) % 4]} strokeWidth={2.1} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** green plots between the homesteads: [y, x, half width, half depth, kind] */
const PLOTS: [number, number, number, number, number][] = [
  [486, 560, 260, 8, 0], [490, 1480, 300, 9, 1], [515, 380, 300, 13, 1], [520, 1560, 250, 14, 2],
  [556, 160, 330, 20, 2], [560, 1790, 330, 20, 0], [640, 160, 300, 30, 1], [650, 1560, 250, 28, 2],
  [770, 1800, 300, 40, 1],
];

export const UjancharLaneGround: React.FC<{ f: number }> = ({ f }) => {
  const uid = `ug${useId().replace(/:/g, "")}`;
  const left = along(-1, 0.075, 3);
  const right = along(1, 0.075, 9);
  const roadD = `M ${left.join(" L ")} L ${[...right].reverse().join(" L ")} Z`;
  const band = (off: number, w: number, seed: number, from: number, to = 1262) => {
    const a = along(off - w, 0.05, seed, from, to);
    const b = along(off + w, 0.05, seed, from, to);
    return `M ${a.join(" L ")} L ${b.reverse().join(" L ")} Z`;
  };
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-grass`} gradientUnits="userSpaceOnUse" x1={0} y1={450} x2={0} y2={1180}>
          <stop offset="0%" stopColor="#b4c996" stopOpacity={0} />
          <stop offset="3%" stopColor="#abc486" />
          <stop offset="16%" stopColor="#93b564" />
          <stop offset="52%" stopColor="#7ba44a" />
          <stop offset="100%" stopColor="#52792e" />
        </linearGradient>
        <linearGradient id={`${uid}-earth`} gradientUnits="userSpaceOnUse" x1={0} y1={462} x2={0} y2={1180}>
          <stop offset="0%" stopColor="#d9c99c" />
          <stop offset="26%" stopColor="#cfb078" />
          <stop offset="66%" stopColor="#c29a66" />
          <stop offset="100%" stopColor="#a98254" />
        </linearGradient>
        <radialGradient id={`${uid}-dark`}>
          <stop offset="0%" stopColor="#3c5a22" stopOpacity={0.36} />
          <stop offset="100%" stopColor="#3c5a22" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-sun`}>
          <stop offset="0%" stopColor="#ffeab0" stopOpacity={0.36} />
          <stop offset="100%" stopColor="#ffeab0" stopOpacity={0} />
        </radialGradient>
        <clipPath id={`${uid}-road`}><path d={roadD} /></clipPath>
      </defs>
      <path d={`M -1100 458 Q -200 448 520 456 T 1700 452 T 3100 458 L 3100 1400 L -1100 1400 Z`} fill={`url(#${uid}-grass)`} />
      {Array.from({ length: 90 }, (_, i) => {
        const y = 480 + Math.pow(hash(i * 3 + 1), 1.4) * 640;
        const k = 0.25 + depthK(y);
        return <ellipse key={i} cx={-700 + hash(i * 5 + 2) * 3300} cy={y} rx={(60 + hash(i) * 130) * k} ry={(7 + hash(i * 7) * 15) * k} fill={`url(#${uid}-${i % 3 === 0 ? "sun" : "dark"})`} />;
      })}
      {/* small plots: young paddy, vegetables, mustard; flat, with low earth bunds and planted rows */}
      {PLOTS.map(([y, x, w, d, kind], i) => {
        const col = ["#b6cc5c", "#6f9a3e", "#c9c352"][kind];
        const shape = `M ${x - w} ${y - d * 0.5} L ${x + w * 0.72} ${y - d} L ${x + w} ${y + d * 0.55} L ${x - w * 0.78} ${y + d} Z`;
        return (
          <g key={i} opacity={y < 530 ? 0.7 : 0.92}>
            <path d={shape} fill={col} opacity={0.72} stroke="#a89a60" strokeWidth={1 + depthK(y) * 5} strokeLinejoin="round" />
            {Array.from({ length: 34 }, (_, j) => {
              const u = hash(i * 40 + j) * 1.5 - 0.75;
              const v = (j % 4) / 4 - 0.36;
              const px = x + u * w;
              const py = y + v * d * 1.5;
              const s = 0.18 + depthK(y) * 0.55;
              return <path key={j} d={`M ${px - 9 * s} ${py} q ${2 * s} ${-13 * s} ${5 * s} ${-2 * s} q ${3 * s} ${-16 * s} ${6 * s} 0 q ${3 * s} ${-11 * s} ${8 * s} ${s}`} fill="none" stroke={kind === 2 && j % 2 ? "#f0d640" : j % 2 ? "#4c7a2c" : "#8cb44a"} strokeWidth={Math.max(1, 3.4 * s)} strokeLinecap="round" />;
            })}
          </g>
        );
      })}

      {/* the road: a faded grassy verge, a darker sunk lip, then the packed earth */}
      <path d={roadD} fill="none" stroke="#9ca656" strokeWidth={20} opacity={0.3} strokeLinejoin="round" />
      <path d={roadD} fill="none" stroke="#a39258" strokeWidth={8} opacity={0.55} strokeLinejoin="round" />
      <path d={roadD} fill={`url(#${uid}-earth)`} />
      <g clipPath={`url(#${uid}-road)`}>
        {/* damp, shaded earth along both sides; pale dry earth on the crown and in the ruts */}
        <path d={band(-0.9, 0.13, 21, 470)} fill="#8a6a40" opacity={0.3} />
        <path d={band(0.9, 0.13, 23, 470)} fill="#8a6a40" opacity={0.2} />
        {Array.from({ length: 70 }, (_, i) => {
          const y = 480 + Math.pow(hash(i * 7 + 2), 1.5) * 700;
          const k = depthK(y);
          return <ellipse key={i} cx={roadX(y) + (hash(i * 3) - 0.5) * roadHalf(y) * 1.7} cy={y} rx={(24 + hash(i) * 70) * k} ry={(5 + hash(i * 5) * 13) * k} fill={i % 2 ? "#a27e50" : "#e6ca98"} opacity={0.32} />;
        })}
        {/* two cart-wheel ruts: a worn groove with its sunlit far lip */}
        {[-0.46, 0.46].map((o, i) => (
          <g key={o}>
            <path d={band(o, 0.085, 31 + i, 478)} fill="#8c6a42" opacity={0.42} />
            <path d={band(o + 0.015, 0.032, 41 + i, 500)} fill="#6e5030" opacity={0.34} />
            <path d={band(o + 0.115, 0.028, 51 + i, 490)} fill="#ecd4a4" opacity={0.4} />
          </g>
        ))}
        <path d={band(0, 0.17, 61, 480)} fill="#e0c492" opacity={0.34} />
        {/* grit, pebbles, scuffs and hoof marks, smaller with distance */}
        {Array.from({ length: 420 }, (_, i) => {
          const y = 540 + Math.pow(hash(i * 13 + 4), 1.15) * 600;
          const k = depthK(y);
          const x = roadX(y) + (hash(i * 11 + 1) - 0.5) * roadHalf(y) * 1.9;
          if (i % 19 === 0) {
            return (
              <g key={i}>
                <ellipse cx={x - 2 * k} cy={y + 2.6 * k} rx={7 * k} ry={3 * k} fill="#6a4a28" opacity={0.4} />
                <ellipse cx={x} cy={y} rx={6 * k} ry={3.6 * k} fill="#c9b08a" />
                <ellipse cx={x + 2 * k} cy={y - 1.2 * k} rx={2.4 * k} ry={1.3 * k} fill="#ecdab4" />
              </g>
            );
          }
          if (i % 7 === 0) return <path key={i} d={`M ${x - 5 * k} ${y} q ${5 * k} ${-6 * k} ${10 * k} 0 m ${-4 * k} ${5 * k} q ${5 * k} ${-5 * k} ${10 * k} 0`} fill="none" stroke="#82603a" strokeWidth={2 * k} strokeLinecap="round" opacity={0.42} />;
          return <ellipse key={i} cx={x} cy={y} rx={2.4 * k} ry={1.4 * k} fill={i % 2 ? "#85613a" : "#eed4a2"} opacity={0.65} />;
        })}
        {/* thin grass surviving on the crown between the ruts */}
        {Array.from({ length: 54 }, (_, i) => {
          const y = 478 + Math.pow(hash(i * 17 + 3), 1.4) * 420;
          if (hash(i * 5) < 0.35) return null;
          return <LaneTuft key={i} x={roadX(y) + (hash(i * 3 + 9) - 0.5) * roadHalf(y) * 0.28} y={y} k={depthK(y) * 0.52} f={f} seed={i + 90} />;
        })}
        {/* fallen leaves */}
        {Array.from({ length: 30 }, (_, i) => {
          const y = 640 + hash(i * 23 + 5) * 440;
          const k = depthK(y);
          const side = i % 2 ? 1 : -1;
          return <path key={i} d="M -9 0 Q 0 -6 10 0 Q 0 4.5 -9 0 Z" fill={["#a8822e", "#8a6a2a", "#7c8a38"][i % 3]} opacity={0.8} transform={`translate(${roadX(y) + side * roadHalf(y) * (0.62 + hash(i) * 0.3)}, ${y}) rotate(${(hash(i * 9) - 0.5) * 80}) scale(${k})`} />;
        })}
      </g>

      {/* grass breaking both edges */}
      {Array.from({ length: 260 }, (_, i) => {
        const y = 480 + Math.pow(hash(i * 7 + 1), 1.15) * 700;
        const side = i % 2 ? 1 : -1;
        const k = depthK(y);
        return <LaneTuft key={`e${i}`} x={roadX(y) + side * roadHalf(y) * (0.97 + hash(i * 3) * 0.13)} y={y + 2} k={k * (0.5 + hash(i) * 0.65)} f={f} seed={i + 40} />;
      })}
      {/* lawn blades */}
      {Array.from({ length: 480 }, (_, i) => {
        const y = 500 + Math.pow(hash(i * 2 + 9), 1.2) * 650;
        const x = -520 + ((i * 97.3 + hash(i * 17) * 60) % 2960);
        if (Math.abs(x - roadX(y)) < roadHalf(y) * 1.14) return null;
        return <LaneTuft key={`g${i}`} x={x} y={y} k={0.1 + depthK(y) * (0.55 + hash(i) * 0.3)} f={f} seed={i + 800} />;
      })}
      {/* tiny grass flowers */}
      {Array.from({ length: 190 }, (_, i) => {
        const y = 540 + hash(i * 29 + 7) * 580;
        const x = -460 + hash(i * 31 + 3) * 2860;
        if (Math.abs(x - roadX(y)) < roadHalf(y) * 1.12) return null;
        const k = 0.15 + depthK(y) * 0.8;
        const col = ["#fbf6ea", "#f6d24a", "#eca0b4", "#d8c0f0"][i % 4];
        return (
          <g key={`fl${i}`} transform={`translate(${x}, ${y}) scale(${k})`}>
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-3.6} rx={2} ry={3.5} fill={col} transform={`rotate(${a})`} />)}
            <circle r={1.8} fill="#d08a20" />
          </g>
        );
      })}
    </g>
  );
};
