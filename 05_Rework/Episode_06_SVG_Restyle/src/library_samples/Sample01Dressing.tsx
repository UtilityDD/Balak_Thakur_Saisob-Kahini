/**
 * Sample 1 dressing, drawn after the director's reference looks (2026-11-30): billowing monsoon-edge clouds,
 * tall coconut palms and a worn footpath from the doorstep. SVG only; no reference artwork is used.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../cinematic/core/anim";

/** Soft cumulus banks: lit rounded tops, flat cool bases, drifting very slowly. */
export const CumulusBanks: React.FC<{ f: number }> = ({ f }) => {
  const uid = `cu${useId().replace(/:/g, "")}`;
  const banks = [
    { x: 250, y: 250, s: 0.9, seed: 3 },
    { x: 860, y: 205, s: 0.62, seed: 11 },
    { x: 1420, y: 262, s: 1.05, seed: 19 },
    { x: 1990, y: 214, s: 0.8, seed: 27 },
  ];
  return (
    <g>
      <defs>
        <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#fbf8f0" />
          <stop offset="100%" stopColor="#d3e0e8" stopOpacity={0.2} />
        </linearGradient>
      </defs>
      {banks.map((b) => (
        <g key={b.seed} transform={`translate(${(b.x + f * 0.16).toFixed(2)}, ${b.y}) scale(${b.s})`} opacity={0.9}>
          {Array.from({ length: 17 }, (_, i) => {
            const u = i / 16;
            const arch = Math.sin(u * Math.PI);
            const r = 26 + arch * 52 + hash(b.seed + i) * 20;
            return <circle key={i} cx={(u - 0.5) * 470 + (hash(b.seed + i * 3) - 0.5) * 26} cy={-arch * 62 - hash(b.seed + i * 7) * 22} r={r} fill={`url(#${uid})`} />;
          })}
          <ellipse cx={0} cy={8} rx={278} ry={24} fill="#dfe9ee" opacity={0.7} />
        </g>
      ))}
    </g>
  );
};

/** Coconut palm: ringed curving trunk, arching pinnate fronds with separate leaflets, a nut cluster. */
export const CoconutPalm: React.FC<{ x: number; y: number; h: number; f?: number; seed?: number; lean?: number }> = ({
  x, y, h, f = 0, seed = 1, lean = 60,
}) => {
  const top = { x: lean, y: -h };
  const ctrl = { x: lean * 0.15, y: -h * 0.55 };
  const w = Math.max(10, h * 0.028);
  const fronds = [-172, -146, -118, -88, -58, -30, -6, 22, -196];
  const len = h * 0.33;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d={`M ${-w} 4 Q ${ctrl.x - w * 0.8} ${ctrl.y} ${top.x - w * 0.45} ${top.y} L ${top.x + w * 0.45} ${top.y} Q ${ctrl.x + w * 0.8} ${ctrl.y} ${w} 4 Z`} fill="#8a6a44" />
      <path d={`M ${w * 0.15} 3 Q ${ctrl.x + w * 0.3} ${ctrl.y} ${top.x + w * 0.1} ${top.y} L ${top.x + w * 0.45} ${top.y} Q ${ctrl.x + w * 0.8} ${ctrl.y} ${w} 4 Z`} fill="#ab8a5c" />
      {Array.from({ length: 24 }, (_, i) => {
        const t = (i + 1) / 26;
        const px = 2 * (1 - t) * t * ctrl.x + t * t * top.x;
        const py = 2 * (1 - t) * t * ctrl.y + t * t * top.y;
        const hw = w * (1 - t * 0.55);
        return <path key={i} d={`M ${px - hw} ${py} q ${hw} ${5} ${hw * 2} 0`} fill="none" stroke="#5a4026" strokeWidth={2} opacity={0.6} />;
      })}
      <g transform={`translate(${top.x}, ${top.y})`}>
        {fronds.map((deg, i) => {
          const sway = noise2D(`palm-${seed}`, f * 0.03, i * 0.5) * 2.2;
          const a = ((deg + sway) * Math.PI) / 180;
          const l = len * (0.82 + hash(seed + i) * 0.3);
          const ex = Math.cos(a) * l;
          const ey = Math.sin(a) * l + l * 0.42;
          const cx = Math.cos(a) * l * 0.62;
          const cy = Math.sin(a) * l * 0.62 - l * 0.16;
          const green = ["#3f7030", "#548a3a", "#6a9c44"][i % 3];
          return (
            <g key={deg}>
              {Array.from({ length: 19 }, (_, k) => {
                const t = 0.1 + (k / 19) * 0.88;
                const px = 2 * (1 - t) * t * cx + t * t * ex;
                const py = 2 * (1 - t) * t * cy + t * t * ey;
                const dx = 2 * (1 - t) * cx + 2 * t * (ex - cx);
                const dy = 2 * (1 - t) * cy + 2 * t * (ey - cy);
                const dir = Math.atan2(dy, dx);
                const ll = l * 0.27 * Math.sin(Math.PI * (0.12 + t * 0.82));
                return [-1, 1].map((side) => {
                  const la = dir + side * 0.95;
                  const tx = px + Math.cos(la) * ll;
                  const ty = py + Math.sin(la) * ll + ll * 0.4;
                  return <path key={`${k}${side}`} d={`M ${px.toFixed(1)} ${py.toFixed(1)} Q ${((px + tx) / 2).toFixed(1)} ${((py + ty) / 2 - 5).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}`} fill="none" stroke={side < 0 ? green : "#7cab4c"} strokeWidth={Math.max(2, h * 0.006)} strokeLinecap="round" />;
                });
              })}
              <path d={`M 0 0 Q ${cx} ${cy} ${ex} ${ey}`} fill="none" stroke="#a8b858" strokeWidth={Math.max(2.4, h * 0.007)} strokeLinecap="round" />
            </g>
          );
        })}
        {[{ x: -14, y: 14 }, { x: 8, y: 20 }, { x: 20, y: 6 }, { x: -4, y: 28 }].map((n, i) => (
          <g key={i}>
            <ellipse cx={n.x * (h / 600)} cy={n.y * (h / 600)} rx={h * 0.018} ry={h * 0.022} fill={i % 2 ? "#a8a43c" : "#7c8a30"} />
            <ellipse cx={n.x * (h / 600) - h * 0.005} cy={n.y * (h / 600) - h * 0.007} rx={h * 0.006} ry={h * 0.007} fill="#e0d878" opacity={0.7} />
          </g>
        ))}
      </g>
    </g>
  );
};

/** A trodden footpath that leaves the doorstep and widens as it winds toward the camera. Ground-locked. */
export const DoorPath: React.FC<{ y: number }> = ({ y }) => {
  const body = `M 884 ${y + 4} C 872 ${y + 36} 772 ${y + 52} 726 ${y + 90} C 676 ${y + 130} 640 ${y + 168} 600 ${y + 240}
    L 934 ${y + 240} C 908 ${y + 176} 890 ${y + 128} 936 ${y + 90} C 990 ${y + 48} 990 ${y + 30} 986 ${y + 4} Z`;
  return (
    <g>
      <path d={body} fill="none" stroke="#9aa456" strokeWidth={26} opacity={0.35} strokeLinejoin="round" />
      <path d={body} fill="none" stroke="#ac9a60" strokeWidth={12} opacity={0.6} strokeLinejoin="round" />
      <path d={body} fill="#c6a06c" />
      <path d={`M 936 ${y + 10} C 930 ${y + 50} 842 ${y + 68} 806 ${y + 102} C 772 ${y + 138} 758 ${y + 176} 748 ${y + 230}`} fill="none" stroke="#dcbc8a" strokeWidth={30} opacity={0.42} strokeLinecap="round" />
      {Array.from({ length: 60 }, (_, i) => {
        const t = hash(i * 7 + 2);
        const cx = 935 - t * 175 + (hash(i * 11) - 0.5) * (60 + t * 170);
        const cy = y + 10 + t * 130;
        return <ellipse key={i} cx={cx} cy={cy} rx={1.6 + hash(i) * 3.4 * (0.4 + t)} ry={1 + hash(i + 3) * 1.8} fill={i % 3 === 0 ? "#e6cc9c" : "#8c6a40"} opacity={0.6} />;
      })}
      {Array.from({ length: 22 }, (_, i) => {
        const left = i % 2 === 0;
        const t = (Math.floor(i / 2) + hash(i)) / 11;
        const ex = left ? 872 - Math.pow(t, 0.9) * 240 : 988 - Math.sin(Math.min(1, t * 1.3) * Math.PI * 0.5) * 72;
        const ey = y + 12 + t * 128;
        return (
          <g key={`g${i}`} transform={`translate(${ex}, ${ey}) scale(${0.55 + t * 0.6})`}>
            {[-2, -1, 0, 1, 2].map((k) => (
              <path key={k} d={`M ${k * 3} 2 Q ${k * 4.4} -8 ${k * 7} ${-15 + Math.abs(k) * 3}`} fill="none" stroke={k % 2 ? "#7ea24a" : "#587f32"} strokeWidth={2} strokeLinecap="round" />
            ))}
          </g>
        );
      })}
    </g>
  );
};
