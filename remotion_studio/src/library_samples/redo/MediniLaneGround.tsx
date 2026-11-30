/**
 * Medinimandal lane: the ground. Grass from a soft far lip (world y 692) to the camera, and a beaten earth lane
 * that starts wide at the camera's feet, runs away between the brick wall and the bamboo fence, and winds on
 * toward the huts. Two worn foot tracks converge with it. Ground-locked, flat: no slab, no ribbon.
 */
import React, { useId } from "react";
import { noise1 } from "../../cinematic/core/anim";
import { hash } from "../../cinematic/core/anim";

const TOP = 692;
const depthAt = (y: number) => Math.min(1, Math.max(0, (y - TOP) / 390));

/** lane edges, [y, left, right], far to near */
const EDGES: Array<[number, number, number]> = [
  [694, 500, 516], [703, 538, 562], [714, 596, 634], [727, 590, 672], [744, 548, 704], [768, 536, 766],
  [800, 556, 878], [845, 556, 1004], [895, 540, 1138], [940, 522, 1214], [985, 504, 1252],
  [1040, 478, 1288], [1100, 446, 1330], [1200, 390, 1398], [1420, 280, 1560],
];

const edgeAt = (y: number): [number, number] => {
  for (let i = 1; i < EDGES.length; i++) {
    if (y <= EDGES[i][0]) {
      const [y0, l0, r0] = EDGES[i - 1];
      const [y1, l1, r1] = EDGES[i];
      const t = Math.max(0, (y - y0) / (y1 - y0));
      return [l0 + (l1 - l0) * t, r0 + (r1 - r0) * t];
    }
  }
  const last = EDGES[EDGES.length - 1];
  return [last[1], last[2]];
};

const laneBody = (grow: number, seed: number) => {
  const side = (right: boolean) =>
    Array.from({ length: 60 }, (_, i) => {
      const t = i / 59;
      const y = TOP + 2 + Math.pow(t, 1.5) * 720;
      const [l, r] = edgeAt(y);
      const k = 0.2 + depthAt(y);
      const rough = (hash(seed + i * (right ? 3 : 7)) - 0.5) * 22 * k + Math.sin(i * 0.9 + seed) * 7 * k;
      return [right ? r + grow * k + rough : l - grow * k + rough, y];
    });
  const pts = [...side(false), ...side(true).reverse()];
  return `M ${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L ")} Z`;
};

/** a line running inside the lane at fraction u (0 left edge, 1 right edge) */
const track = (u: number, wob: number, y0 = 700) => {
  const pts = Array.from({ length: 40 }, (_, i) => {
    const y = y0 + Math.pow(i / 39, 1.4) * (1300 - y0);
    const [l, r] = edgeAt(y);
    return `${(l + (r - l) * u + Math.sin(i * 0.55 + wob) * 14 * depthAt(y)).toFixed(1)} ${y.toFixed(1)}`;
  });
  return `M ${pts.join(" L ")}`;
};

export const Tuft: React.FC<{ x: number; y: number; k: number; f: number; seed: number }> = ({ x, y, k, f, seed }) => {
  const lean = noise1(f * 0.035 + x * 0.004, seed) * 2.2;
  const tones = ["#4f7430", "#64893a", "#7ea24a", "#93b455"];
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${k.toFixed(2)})`}>
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
        const h = 11 + hash(seed + i * 7) * 15;
        return <path key={i} d={`M ${i * 2.6} 2 Q ${i * 4 + lean} ${-h * 0.6} ${i * 6 + lean * 1.8} ${-h * (1 - Math.abs(i) * 0.13)}`} fill="none" stroke={tones[(seed + i + 8) % 4]} strokeWidth={1.9} strokeLinecap="round" />;
      })}
    </g>
  );
};

export const MediniLaneGround: React.FC<{ f?: number }> = ({ f = 0 }) => {
  const uid = `mlg${useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-grass`} gradientUnits="userSpaceOnUse" x1={0} y1={TOP} x2={0} y2={1130}>
          <stop offset="0%" stopColor="#99b867" stopOpacity={0} />
          <stop offset="6%" stopColor="#94b45f" />
          <stop offset="48%" stopColor="#7a9f49" />
          <stop offset="100%" stopColor="#557c30" />
        </linearGradient>
        <linearGradient id={`${uid}-earth`} gradientUnits="userSpaceOnUse" x1={0} y1={TOP} x2={0} y2={1120}>
          <stop offset="0%" stopColor="#c9b184" />
          <stop offset="30%" stopColor="#c8a36e" />
          <stop offset="70%" stopColor="#bd935f" />
          <stop offset="100%" stopColor="#a57c4c" />
        </linearGradient>
        <radialGradient id={`${uid}-sun`}>
          <stop offset="0%" stopColor="#ffe9a8" stopOpacity={0.34} />
          <stop offset="100%" stopColor="#ffe9a8" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-shade`}>
          <stop offset="0%" stopColor="#3c2a14" stopOpacity={0.32} />
          <stop offset="65%" stopColor="#3c2a14" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#3c2a14" stopOpacity={0} />
        </radialGradient>
      </defs>
      <path d={`M -1100 ${TOP + 8} Q -200 ${TOP - 6} 520 ${TOP + 3} T 1700 ${TOP} T 3100 ${TOP + 6} L 3100 1420 L -1100 1420 Z`} fill={`url(#${uid}-grass)`} />
      {/* the lane: a soft trodden fringe, then the beaten earth */}
      <path d={laneBody(34, 5)} fill="#9c9a56" opacity={0.5} />
      <path d={laneBody(14, 11)} fill="#aa9a60" opacity={0.75} />
      <path d={laneBody(0, 17)} fill={`url(#${uid}-earth)`} />
      {/* two worn ruts, broad and soft, with a broken ridge of grass left between them */}
      {[{ u: 0.27, w: 0.4 }, { u: 0.73, w: 2.1 }].map((t) => (
        <g key={t.u}>
          <path d={track(t.u, t.w, 722)} fill="none" stroke="#9a7444" strokeWidth={34} opacity={0.12} strokeLinecap="round" />
          <path d={track(t.u, t.w, 760)} fill="none" stroke="#8a6438" strokeWidth={15} opacity={0.14} strokeLinecap="round" />
          <path d={track(t.u + 0.04, t.w, 740)} fill="none" stroke="#e2c592" strokeWidth={9} opacity={0.22} strokeLinecap="round" />
        </g>
      ))}
      {Array.from({ length: 96 }, (_, i) => {
        const y = 716 + Math.pow(hash(i * 7 + 31), 1.1) * 380;
        // the ridge breaks where feet cross it
        if (noise1(y * 0.021, 8) < -0.22) return null;
        const [l, r] = edgeAt(y);
        const k = 0.2 + depthAt(y);
        const x = l + (r - l) * (0.5 + (hash(i * 23) - 0.5) * 0.13) + Math.sin(y * 0.016) * 16 * k;
        return (
          <g key={`c${i}`}>
            <ellipse cx={x} cy={y} rx={24 * k} ry={5 * k} fill="#8c9048" opacity={0.34} />
            <Tuft x={x} y={y} k={k * (0.36 + hash(i * 3) * 0.34)} f={f} seed={i + 1300} />
          </g>
        );
      })}
      {/* patches of light and shade on the earth, flatter with distance */}
      {Array.from({ length: 30 }, (_, i) => {
        const y = 712 + Math.pow(hash(i * 5 + 3), 1.2) * 380;
        const [l, r] = edgeAt(y);
        const k = 0.2 + depthAt(y);
        return <ellipse key={i} cx={l + (r - l) * hash(i * 9 + 1)} cy={y} rx={(60 + hash(i) * 100) * k} ry={(8 + hash(i * 3) * 11) * k} fill={`url(#${uid}-${i % 3 === 0 ? "sun" : "shade"})`} opacity={0.7} />;
      })}
      {/* grit, scuffs, pebbles and a few fallen leaves */}
      {Array.from({ length: 330 }, (_, i) => {
        const y = 704 + Math.pow(hash(i * 13 + 4), 0.85) * 390;
        const [l, r] = edgeAt(y);
        const x = l + 6 + hash(i * 11) * (r - l - 12);
        const k = 0.28 + depthAt(y) * 1.1;
        if (i % 13 === 0) {
          return (
            <g key={i}>
              <ellipse cx={x + 1.5} cy={y + 2} rx={5 * k} ry={2.6 * k} fill="#6a4a28" opacity={0.4} />
              <ellipse cx={x} cy={y} rx={5 * k} ry={3 * k} fill="#c9b08a" />
            </g>
          );
        }
        if (i % 17 === 0) {
          return <path key={i} d="M -9 0 Q 0 -6 11 0 Q 0 5 -9 0 Z" fill={i % 2 ? "#a8963c" : "#9a6a2c"} opacity={0.85} transform={`translate(${x}, ${y}) rotate(${hash(i) * 180}) scale(${k})`} />;
        }
        if (i % 5 === 0) return <path key={i} d={`M ${x} ${y} q ${9 * k} ${-3 * k} ${21 * k} ${hash(i) * 3}`} fill="none" stroke="#8e6a40" strokeWidth={1.5 * k} strokeLinecap="round" opacity={0.4} />;
        return <ellipse key={i} cx={x} cy={y} rx={1.8 * k} ry={1.1 * k} fill={i % 2 ? "#8e6a40" : "#e4c796"} opacity={0.6} />;
      })}
      {/* verge grass: thick along both edges of the lane, small far off */}
      {Array.from({ length: 190 }, (_, i) => {
        const y = 704 + Math.pow(hash(i * 2 + 9), 0.9) * 400;
        const [l, r] = edgeAt(y);
        const k = 0.22 + depthAt(y) * 1.0;
        const off = (-6 + Math.pow(hash(i * 17), 1.5) * 90) * k;
        return <Tuft key={i} x={i % 2 ? r + off : l - off} y={y} k={k} f={f} seed={i} />;
      })}
      {/* loose grass over the rest of the ground */}
      {Array.from({ length: 240 }, (_, i) => {
        const y = TOP + 14 + hash(i * 3 + 2) * 390;
        const x = -520 + ((i * 197.3 + hash(i * 19) * 80) % 2960);
        const [l, r] = edgeAt(y);
        if (x > l - 30 && x < r + 30) return null;
        return <Tuft key={`g${i}`} x={x} y={y} k={0.3 + depthAt(y)} f={f} seed={i + 400} />;
      })}
    </g>
  );
};
