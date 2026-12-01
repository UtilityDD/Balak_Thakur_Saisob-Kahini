/**
 * Ujanchar playing field (STO-21): the ground itself. A deep field that runs from a soft far edge (world y 700)
 * to the camera, worn to beaten earth where the boys play, with a footpath back to the huts.
 * Ground-locked. No goal, no net, no painted line, no raised bank or slab.
 *
 * World coordinates (no origin offset). The boy stands on the earth at PLAYING_FIELD_STAND.
 */
import React, { useId } from "react";
import { hash, lerp, noise1 } from "../../cinematic/core/anim";

export const PLAYING_FIELD_STAND = { x: 760, y: 930 };

const TOP = 700;
/** perspective: 0 at the far edge, 1 at the camera's feet */
const depthAt = (y: number) => Math.min(1, Math.max(0, (y - TOP) / 380));

const Tuft: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const k = 0.35 + depthAt(y) * 1.05;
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

/** how worn the ground is at a point: above 0 inside the play patch, 0 in the grass */
const worn = (x: number, y: number) => Math.max(0, 1 - Math.hypot((x - 960) / 610, (y - 916) / 96));

export const PlayingFieldArch: React.FC<{ f?: number }> = ({ f = 0 }) => {
  const uid = `pf${useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-grass`} gradientUnits="userSpaceOnUse" x1={0} y1={TOP} x2={0} y2={1130}>
          <stop offset="0%" stopColor="#99b867" stopOpacity={0} />
          <stop offset="7%" stopColor="#94b45f" stopOpacity={1} />
          <stop offset="48%" stopColor="#7ea44c" />
          <stop offset="100%" stopColor="#557c30" />
        </linearGradient>
        <radialGradient id={`${uid}-earth`}>
          <stop offset="0%" stopColor="#cfa873" stopOpacity={1} />
          <stop offset="58%" stopColor="#c29a66" stopOpacity={0.96} />
          <stop offset="82%" stopColor="#b09260" stopOpacity={0.6} />
          <stop offset="100%" stopColor="#9a9a56" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-sun`}>
          <stop offset="0%" stopColor="#ffe9a8" stopOpacity={0.3} />
          <stop offset="100%" stopColor="#ffe9a8" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-patch`}>
          <stop offset="0%" stopColor="#49682a" stopOpacity={0.34} />
          <stop offset="100%" stopColor="#49682a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <path d={`M -1100 ${TOP + 6} Q -200 ${TOP - 8} 520 ${TOP + 4} T 1700 ${TOP} T 3100 ${TOP + 6} L 3100 1400 L -1100 1400 Z`} fill={`url(#${uid}-grass)`} />
      {/* uneven lawn: soft darker and sunlit patches, flatter with distance */}
      {Array.from({ length: 46 }, (_, i) => {
        const y = TOP + 40 + hash(i * 3 + 1) * 340;
        const x = -700 + hash(i * 5 + 2) * 3300;
        const k = 0.35 + depthAt(y);
        return <ellipse key={i} cx={x} cy={y} rx={(70 + hash(i) * 140) * k} ry={(9 + hash(i * 7) * 14) * k} fill={i % 3 === 0 ? `url(#${uid}-sun)` : `url(#${uid}-patch)`} />;
      })}
      {/* footpath back to the huts */}
      <path d="M 1090 884 C 1250 850 1130 800 1010 776 C 900 752 880 730 862 706 L 884 706 C 922 730 962 744 1070 766 C 1220 796 1400 846 1290 900 Z" fill="#c29c68" opacity={0.78} />
      <path d="M 1190 880 C 1270 846 1150 802 1030 778 C 916 754 892 730 873 708" fill="none" stroke="#dcbc88" strokeWidth={7} opacity={0.45} strokeLinecap="round" />
      {/* the beaten earth: overlapping soft patches, so the edge is ragged and flat, never a slab */}
      <ellipse cx={940} cy={920} rx={640} ry={108} fill={`url(#${uid}-earth)`} />
      {[
        { x: 520, y: 934, rx: 250, ry: 62 }, { x: 1330, y: 906, rx: 300, ry: 66 }, { x: 820, y: 874, rx: 270, ry: 48 },
        { x: 1120, y: 962, rx: 320, ry: 58 }, { x: 740, y: 972, rx: 200, ry: 46 },
      ].map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} fill={`url(#${uid}-earth)`} opacity={0.82} />)}
      {/* scuffs, grit and pebbles in the worn part */}
      {Array.from({ length: 150 }, (_, i) => {
        const x = 380 + hash(i * 11) * 1180;
        const y = 842 + hash(i * 13 + 4) * 156;
        if (worn(x, y) < 0.12) return null;
        const k = 0.5 + depthAt(y);
        if (i % 9 === 0) {
          return (
            <g key={i}>
              <ellipse cx={x + 1.5} cy={y + 2} rx={5 * k} ry={2.6 * k} fill="#6a4a28" opacity={0.4} />
              <ellipse cx={x} cy={y} rx={5 * k} ry={3 * k} fill="#c9b08a" />
            </g>
          );
        }
        if (i % 4 === 0) return <path key={i} d={`M ${x} ${y} q ${9 * k} ${-3 * k} ${21 * k} ${hash(i) * 3}`} fill="none" stroke="#8e6a40" strokeWidth={1.6 * k} strokeLinecap="round" opacity={0.42} />;
        return <ellipse key={i} cx={x} cy={y} rx={1.8 * k} ry={1.1 * k} fill={i % 2 ? "#8e6a40" : "#e4c796"} opacity={0.6} />;
      })}
      {/* grass: sparse and small far off, thicker near, none on the worn earth */}
      {Array.from({ length: 330 }, (_, i) => {
        const y = TOP + 18 + hash(i * 2 + 9) * 370;
        const x = -520 + ((i * 97.3 + hash(i * 17) * 60) % 2960);
        if (worn(x, y) > 0.06) return null;
        return <Tuft key={i} x={x} y={y} f={f} seed={i} />;
      })}
      {/* ragged grass creeping into the edge of the earth */}
      {Array.from({ length: 52 }, (_, i) => {
        const a = (i / 52) * Math.PI * 2;
        const r = lerp(0.9, 1.04, hash(i * 19));
        return <Tuft key={`e${i}`} x={960 + Math.cos(a) * 610 * r} y={918 + Math.sin(a) * 102 * r} f={f} seed={i + 700} />;
      })}
    </g>
  );
};
