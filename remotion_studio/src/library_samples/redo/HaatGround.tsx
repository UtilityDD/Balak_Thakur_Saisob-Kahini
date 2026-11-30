/**
 * Gayali haat ground and river, ground-locked. A green riverside meadow worn to earth only where people trade
 * and walk, and one river in perspective: it comes from behind the far trees and widens past the camera on the
 * right. The market bank slopes into the water; the far bank shows its earth face. World coordinates.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash, lerp } from "../../cinematic/core/anim";

type P = [number, number];

export const HAAT_TOP = 650;
const depthAt = (y: number) => Math.min(1, Math.max(0, (y - HAAT_TOP) / 420));

/** Waterline on the market side, far to near. */
const WEST: P[] = [[1262, 668], [1300, 684], [1382, 708], [1446, 738], [1478, 778], [1462, 822], [1436, 870], [1448, 922], [1500, 982], [1566, 1050], [1612, 1130], [1640, 1240]];
/** Top of the far bank, far to near. */
const EAST: P[] = [[1296, 664], [1400, 676], [1530, 688], [1668, 702], [1800, 724], [1960, 746], [2140, 776], [2340, 804], [2560, 834], [2900, 872]];

/** smooth path through the points (Catmull-Rom as cubics), continuing from the current point */
const through = (pts: P[]) =>
  pts.slice(0, -1).map((p1, i) => {
    const p0 = pts[Math.max(0, i - 1)];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    return `C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6} ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6} ${p2[0]} ${p2[1]}`;
  }).join(" ");

const along = (pts: P[], t: number): P => {
  const u = Math.min(0.9999, Math.max(0, t)) * (pts.length - 1);
  const i = Math.floor(u);
  return [lerp(pts[i][0], pts[i + 1][0], u - i), lerp(pts[i][1], pts[i + 1][1], u - i)];
};

/** height of the far bank's earth face */
const faceH = (y: number) => 5 + depthAt(y) * 66;
const EAST_FOOT: P[] = EAST.map(([x, y], i) => [x, y + (i === 0 ? 3 : faceH(y) + (hash(i * 7 + 3) - 0.5) * 6)]);
/** width of the sloping mud on the market side */
const slopeW = (y: number) => 6 + depthAt(y) * 56;
const WEST_TOP: P[] = WEST.map(([x, y], i) => [x - slopeW(y) * (0.85 + hash(i * 11 + 1) * 0.3), y - slopeW(y) * 0.08]);

const WATER = `M ${WEST[0][0]} ${WEST[0][1]} L ${EAST[0][0]} ${EAST[0][1]} ${through(EAST_FOOT)} L 2900 1300 L ${WEST[WEST.length - 1][0]} 1240 ${through([...WEST].reverse())} Z`;

export const Tuft: React.FC<{ x: number; y: number; f: number; seed: number; k?: number }> = ({ x, y, f, seed, k }) => {
  const sc = k ?? 0.3 + depthAt(y) * 1.05;
  const lean = noise2D("haat-tuft", f * 0.035 + x * 0.004, seed) * 2.2;
  const tones = ["#4f7430", "#64893a", "#7ea24a", "#93b455"];
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${sc.toFixed(2)})`}>
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
        const h = 11 + hash(seed + i * 7) * 15;
        return <path key={i} d={`M ${i * 2.6} 2 Q ${i * 4 + lean} ${-h * 0.6} ${i * 6 + lean * 1.8} ${-h * (1 - Math.abs(i) * 0.13)}`} fill="none" stroke={tones[(seed + i + 8) % 4]} strokeWidth={1.9} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** Worn patches: [cx, cy, rx, ry]. Separate, with green between them. */
const WORN: [number, number, number, number][] = [
  [905, 942, 270, 56], [640, 975, 190, 40], [1190, 962, 220, 46],
  [372, 972, 270, 42], [1232, 856, 170, 30],
  [600, 812, 158, 24], [960, 724, 230, 15], [760, 733, 120, 12],
  [1394, 880, 66, 30],
];
const worn = (x: number, y: number) => Math.max(0, ...WORN.map(([cx, cy, rx, ry]) => 1 - Math.hypot((x - cx) / rx, (y - cy) / ry)));
/** footpaths: centre line, near width, far width */
const PATHS: { d: string; w: number }[] = [
  { d: "M 790 1180 C 760 1080 900 1040 905 962", w: 118 },
  { d: "M 900 930 C 860 882 690 868 640 822", w: 56 },
  { d: "M 640 812 C 610 780 800 766 880 748 C 940 736 950 730 962 722", w: 28 },
  { d: "M 962 722 C 1020 706 940 694 900 676 C 880 666 860 660 846 656", w: 13 },
  { d: "M 1060 930 C 1200 905 1300 890 1424 878", w: 52 },
  { d: "M 962 724 C 1080 730 1190 716 1300 704", w: 16 },
];

const wetAt = (x: number, y: number) => {
  // true inside the river or on its banks
  for (let i = 0; i < WEST_TOP.length - 1; i++) {
    const [x0, y0] = WEST_TOP[i];
    const [x1, y1] = WEST_TOP[i + 1];
    if (y >= y0 && y <= y1) {
      const edge = lerp(x0, x1, (y - y0) / Math.max(1, y1 - y0));
      if (x < edge - 6) return false;
      for (let j = 0; j < EAST.length - 1; j++) {
        if (x >= EAST[j][0] && x <= EAST[j + 1][0]) return y > lerp(EAST[j][1], EAST[j + 1][1], (x - EAST[j][0]) / (EAST[j + 1][0] - EAST[j][0])) - 4;
      }
      return x > EAST[0][0] ? y > EAST[0][1] - 4 : true;
    }
  }
  return false;
};

export const HaatMeadow: React.FC<{ f: number }> = ({ f }) => {
  const uid = `hg${useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-grass`} gradientUnits="userSpaceOnUse" x1={0} y1={HAAT_TOP - 4} x2={0} y2={1130}>
          <stop offset="0%" stopColor="#9aba66" stopOpacity={0} />
          <stop offset="5%" stopColor="#92b35c" stopOpacity={1} />
          <stop offset="48%" stopColor="#7ca24a" />
          <stop offset="100%" stopColor="#527a2e" />
        </linearGradient>
        <radialGradient id={`${uid}-earth`}>
          <stop offset="0%" stopColor="#cca56e" stopOpacity={1} />
          <stop offset="56%" stopColor="#bf9862" stopOpacity={0.94} />
          <stop offset="82%" stopColor="#a89058" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#8f9a4e" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-sun`}>
          <stop offset="0%" stopColor="#ffe9a8" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#ffe9a8" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-shade`}>
          <stop offset="0%" stopColor="#3f6224" stopOpacity={0.38} />
          <stop offset="100%" stopColor="#3f6224" stopOpacity={0} />
        </radialGradient>
      </defs>
      <path d={`M -1100 ${HAAT_TOP + 8} Q -200 ${HAAT_TOP - 8} 520 ${HAAT_TOP + 6} T 1700 ${HAAT_TOP + 2} T 3100 ${HAAT_TOP + 8} L 3100 1400 L -1100 1400 Z`} fill={`url(#${uid}-grass)`} />
      {Array.from({ length: 52 }, (_, i) => {
        const y = HAAT_TOP + 34 + hash(i * 3 + 1) * 380;
        const x = -700 + hash(i * 5 + 2) * 3300;
        const k = 0.35 + depthAt(y);
        return <ellipse key={i} cx={x} cy={y} rx={(70 + hash(i) * 140) * k} ry={(9 + hash(i * 7) * 14) * k} fill={i % 3 === 0 ? `url(#${uid}-sun)` : `url(#${uid}-shade)`} />;
      })}
      {PATHS.map((p) => (
        <g key={p.d}>
          <path d={p.d} fill="none" stroke="#93994c" strokeWidth={p.w * 1.3} opacity={0.4} strokeLinecap="round" />
          <path d={p.d} fill="none" stroke="#ae9458" strokeWidth={p.w * 1.08} opacity={0.75} strokeLinecap="round" />
          <path d={p.d} fill="none" stroke="#c29c68" strokeWidth={p.w * 0.86} strokeLinecap="round" />
          <path d={p.d} fill="none" stroke="#dab984" strokeWidth={p.w * 0.28} opacity={0.5} strokeLinecap="round" />
        </g>
      ))}
      {WORN.map(([cx, cy, rx, ry], i) => (
        <g key={i}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${uid}-earth)`} />
          <ellipse cx={cx + (hash(i * 5) - 0.5) * rx * 0.7} cy={cy + (hash(i * 9) - 0.5) * ry * 0.6} rx={rx * 0.62} ry={ry * 0.7} fill={`url(#${uid}-earth)`} opacity={0.8} />
        </g>
      ))}
      {/* grit, pebbles, bits of straw and leaf on the trodden parts */}
      {Array.from({ length: 520 }, (_, i) => {
        const x = 80 + hash(i * 11) * 1380;
        const y = 712 + hash(i * 13 + 4) * 300;
        if (worn(x, y) < 0.16) return null;
        const k = 0.35 + depthAt(y);
        if (i % 13 === 0) {
          return (
            <g key={i}>
              <ellipse cx={x - 1.5} cy={y + 2} rx={5 * k} ry={2.6 * k} fill="#6a4a28" opacity={0.4} />
              <ellipse cx={x} cy={y} rx={5 * k} ry={2.9 * k} fill="#cdb48c" />
            </g>
          );
        }
        if (i % 7 === 0) return <path key={i} d={`M ${x} ${y} l ${14 * k * (hash(i) - 0.4)} ${(hash(i + 1) - 0.5) * 7 * k}`} stroke={i % 2 ? "#e8cc7c" : "#7c8c3c"} strokeWidth={2.2 * k} strokeLinecap="round" />;
        if (i % 4 === 0) return <path key={i} d={`M ${x} ${y} q ${9 * k} ${-3 * k} ${20 * k} ${hash(i) * 3}`} fill="none" stroke="#8e6a40" strokeWidth={1.5 * k} strokeLinecap="round" opacity={0.42} />;
        return <ellipse key={i} cx={x} cy={y} rx={1.8 * k} ry={1.1 * k} fill={i % 2 ? "#8e6a40" : "#e4c796"} opacity={0.6} />;
      })}
      {Array.from({ length: 430 }, (_, i) => {
        const y = HAAT_TOP + 20 + hash(i * 2 + 9) * 430;
        const x = -520 + ((i * 97.3 + hash(i * 17) * 60) % 2960);
        if (worn(x, y) > 0.05 || wetAt(x, y)) return null;
        return <Tuft key={i} x={x} y={y} f={f} seed={i} />;
      })}
      {WORN.slice(0, 7).map(([cx, cy, rx, ry], j) =>
        Array.from({ length: Math.round(rx / 14) }, (_, i) => {
          const a = (i / Math.round(rx / 14)) * Math.PI * 2 + hash(j * 31 + i) * 0.3;
          const x = cx + Math.cos(a) * rx * (0.86 + hash(i * 3 + j) * 0.18);
          const y = cy + Math.sin(a) * ry * (0.9 + hash(i * 5 + j) * 0.18);
          if (worn(x, y) > 0.17 || (Math.abs(x - 850) < 120 && y > 960) || wetAt(x, y)) return null;
          return <Tuft key={`${j}-${i}`} x={x} y={y} f={f} seed={j * 100 + i} k={(0.3 + depthAt(y)) * 0.75} />;
        }),
      )}
    </g>
  );
};

/** Water, banks and reflections. Draw after the meadow, before anything that stands in or over the river. */
export const HaatRiver: React.FC<{ f: number }> = ({ f }) => {
  const uid = `hr${useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-w`} gradientUnits="userSpaceOnUse" x1={0} y1={664} x2={0} y2={1100}>
          <stop offset="0%" stopColor="#cfe6e2" />
          <stop offset="22%" stopColor="#93c4cc" />
          <stop offset="58%" stopColor="#5c9aa8" />
          <stop offset="100%" stopColor="#34707c" />
        </linearGradient>
        <linearGradient id={`${uid}-face`} gradientUnits="userSpaceOnUse" x1={0} y1={664} x2={0} y2={900}>
          <stop offset="0%" stopColor="#b8a070" />
          <stop offset="100%" stopColor="#a47a4a" />
        </linearGradient>
        <clipPath id={`${uid}-clip`}><path d={WATER} /></clipPath>
        <filter id={`${uid}-soft`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation={4} /></filter>
      </defs>
      <path d={WATER} fill={`url(#${uid}-w)`} />
      <g clipPath={`url(#${uid}-clip)`}>
        {/* the far bank mirrored: earth first, then broken green below it */}
        <path d={`M ${EAST_FOOT[0][0]} ${EAST_FOOT[0][1]} ${through(EAST_FOOT)} ${[...EAST_FOOT].reverse().map(([x, y]) => `L ${x} ${y + faceH(y) * 0.7}`).join(" ")} Z`} fill="#7c6c48" opacity={0.55} />
        <g filter={`url(#${uid}-soft)`}>
          {Array.from({ length: 74 }, (_, i) => {
            const p = along(EAST_FOOT, (i + hash(i)) / 74);
            const k = 0.25 + depthAt(p[1]);
            const len = (24 + hash(i * 7) * 74) * k;
            const dx = noise2D("haat-refl", f * 0.05, i * 0.7) * 5 * k;
            return <path key={i} d={`M ${p[0]} ${p[1] + 6} q ${dx} ${len * 0.5} ${-dx} ${len}`} fill="none" stroke={i % 3 === 0 ? "#6e9a58" : i % 3 === 1 ? "#376048" : "#4a7a52"} strokeWidth={(8 + hash(i * 3) * 18) * k} strokeLinecap="round" opacity={0.42} />;
          })}
        </g>
        {/* sky in the water: long pale breaks */}
        {Array.from({ length: 46 }, (_, i) => {
          const y = 680 + Math.pow(hash(i * 5 + 1), 1.25) * 450;
          const k = 0.2 + depthAt(y);
          const x = 1280 + hash(i * 9 + 2) * 900 + depthAt(y) * 190 + noise2D("haat-flow", f * 0.03, i) * 12 * k;
          const len = (26 + hash(i * 3) * 110) * k;
          return <path key={i} d={`M ${x} ${y} q ${len * 0.5} ${-3.4 * k} ${len} 0`} fill="none" stroke={i % 4 === 0 ? "#2c5c66" : "#eafcf8"} strokeWidth={(1.2 + hash(i) * 2.2) * (0.5 + k)} strokeLinecap="round" opacity={i % 4 === 0 ? 0.3 : 0.28 + hash(i * 13) * 0.34} />;
        })}
        {/* dark wet water hugging the near bank */}
        <path d={`M ${WEST[0][0]} ${WEST[0][1]} ${through(WEST)}`} fill="none" stroke="#2c4c40" strokeWidth={26} opacity={0.32} />
      </g>
      {/* the far bank: grass lip over an earth face with roots and slips */}
      <path d={`M ${EAST[0][0]} ${EAST[0][1]} ${through(EAST)} ${[...EAST_FOOT].reverse().map(([x, y]) => `L ${x} ${y}`).join(" ")} Z`} fill={`url(#${uid}-face)`} />
      {Array.from({ length: 58 }, (_, i) => {
        const t = (i + hash(i * 3)) / 58;
        const p = along(EAST, t);
        const h = faceH(p[1]);
        return <path key={i} d={`M ${p[0]} ${p[1] + 3} q ${(hash(i) - 0.5) * 10} ${h * 0.4} ${(hash(i * 5) - 0.5) * 14} ${h * (0.45 + hash(i * 7) * 0.45)}`} fill="none" stroke={i % 3 === 0 ? "#d4b078" : "#6e4c28"} strokeWidth={1.2 + depthAt(p[1]) * 4} strokeLinecap="round" opacity={0.65} />;
      })}
      <path d={`M ${EAST_FOOT[0][0]} ${EAST_FOOT[0][1]} ${through(EAST_FOOT)}`} fill="none" stroke="#3c3018" strokeWidth={5} opacity={0.6} />
      <path d={`M ${EAST_FOOT[0][0]} ${EAST_FOOT[0][1] + 5} ${through(EAST_FOOT.map(([x, y], i) => [x, y + (i ? 5 : 1)] as P))}`} fill="none" stroke="#e8f8ee" strokeWidth={1.8} strokeDasharray="34 17 12 26" opacity={0.7} />
      <path d={`M ${EAST[0][0]} ${EAST[0][1]} ${through(EAST)}`} fill="none" stroke="#6f9a40" strokeWidth={7} strokeLinecap="round" />
      {Array.from({ length: 74 }, (_, i) => {
        const p = along(EAST, (i + hash(i * 9)) / 74);
        return <Tuft key={i} x={p[0]} y={p[1] + 2 + hash(i) * 3} f={f} seed={i + 300} k={0.28 + depthAt(p[1]) * 0.95} />;
      })}
      {/* the market bank: grass, then dry slope, then wet mud at the waterline */}
      <path d={`M ${WEST_TOP[0][0]} ${WEST_TOP[0][1]} ${through(WEST_TOP)} L ${WEST[WEST.length - 1][0]} ${WEST[WEST.length - 1][1]} ${through([...WEST].reverse())} Z`} fill="#b48c58" />
      <path d={`M ${WEST[0][0] - 3} ${WEST[0][1]} ${through(WEST.map(([x, y], i) => [x - slopeW(y) * 0.28 - (i % 2) * 3, y] as P))} L ${WEST[WEST.length - 1][0]} ${WEST[WEST.length - 1][1]} ${through([...WEST].reverse())} Z`} fill="#765432" />
      {Array.from({ length: 70 }, (_, i) => {
        const t = (i + hash(i * 3 + 5)) / 70;
        const a = along(WEST_TOP, t);
        const b = along(WEST, t);
        const u = hash(i * 11);
        const x = lerp(a[0], b[0], u * 0.8);
        const y = lerp(a[1], b[1], u * 0.8);
        const k = 0.35 + depthAt(y);
        return i % 3 === 0
          ? <path key={i} d={`M ${x} ${y} l ${lerp(0, b[0] - a[0], 0.24)} ${3 * k}`} stroke="#5c3c20" strokeWidth={1.8 * k} strokeLinecap="round" opacity={0.6} />
          : <ellipse key={i} cx={x} cy={y} rx={3.4 * k} ry={1.9 * k} fill={i % 2 ? "#dcbc88" : "#7a5832"} />;
      })}
      <path d={`M ${WEST[0][0]} ${WEST[0][1]} ${through(WEST)}`} fill="none" stroke="#33281a" strokeWidth={3} opacity={0.65} />
      <path d={`M ${WEST[0][0] + 6} ${WEST[0][1] + 2} ${through(WEST.map(([x, y]) => [x + 6 + noise2D("haat-lap", f * 0.06, y * 0.02) * 2, y + 2] as P))}`} fill="none" stroke="#e8f8ee" strokeWidth={2.4} strokeDasharray="42 20 16 34" opacity={0.8} />
      {Array.from({ length: 44 }, (_, i) => {
        const t = (i + hash(i * 7 + 2)) / 44;
        const p = along(WEST_TOP, t);
        // the landing stays trodden bare
        if (p[1] > 846 && p[1] < 906) return null;
        return <Tuft key={i} x={p[0] - 2} y={p[1] + 3} f={f} seed={i + 500} k={(0.3 + depthAt(p[1])) * 0.92} />;
      })}
    </g>
  );
};

/** Reeds standing in the shallows. (x, y) is the waterline. */
export const Reeds: React.FC<{ x: number; y: number; s?: number; f: number; seed: number }> = ({ x, y, s = 1, f, seed }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path d="M -34 2 Q 0 8 36 2" fill="none" stroke="#d8f0e8" strokeWidth={2} opacity={0.7} />
    {Array.from({ length: 13 }, (_, i) => {
      const bx = (hash(seed + i) - 0.5) * 50;
      const h = 34 + hash(seed + i * 3) * 66;
      const lean = (hash(seed + i * 5) - 0.5) * 40 + noise2D(`reed-${seed}`, f * 0.04, i * 0.4) * 3;
      return (
        <g key={i}>
          <path d={`M ${bx} 2 Q ${bx + lean * 0.25} ${-h * 0.6} ${bx + lean} ${-h}`} fill="none" stroke={["#4c7228", "#6c9438", "#86a848"][i % 3]} strokeWidth={3} strokeLinecap="round" />
          {i % 5 === 0 && <ellipse cx={bx + lean} cy={-h - 5} rx={3.4} ry={11} fill="#8a5c2c" transform={`rotate(${lean * 0.5} ${bx + lean} ${-h})`} />}
        </g>
      );
    })}
  </g>
);


