/**
 * Playing field: a banana plant that reads at a distance: a thick stem, broad paddle leaves with a pale midrib,
 * a few tears along the edges, and a second young shoot. Feet at (x, y), h = height.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";

const LEAVES = [
  { a: -78, len: 0.62 }, { a: 74, len: 0.64 }, { a: -46, len: 0.7 }, { a: 42, len: 0.68 },
  { a: -16, len: 0.66 }, { a: 18, len: 0.6 }, { a: -104, len: 0.46 }, { a: 100, len: 0.48 },
];
const GREEN = ["#4f7f34", "#659a40", "#7cae4c", "#5a8c3a"];

const Plant: React.FC<{ h: number; f: number; seed: number }> = ({ h, f, seed }) => (
  <g>
    <path d={`M ${-h * 0.055} 3 Q ${-h * 0.04} ${-h * 0.3} ${-h * 0.022} ${-h * 0.56} L ${h * 0.022} ${-h * 0.56} Q ${h * 0.044} ${-h * 0.3} ${h * 0.06} 3 Z`} fill="#8a9444" />
    <path d={`M ${h * 0.008} 2 Q ${h * 0.012} ${-h * 0.3} ${h * 0.006} ${-h * 0.55} L ${h * 0.022} ${-h * 0.56} Q ${h * 0.044} ${-h * 0.3} ${h * 0.06} 3 Z`} fill="#b4b862" />
    <path d={`M ${-h * 0.04} ${-h * 0.14} q ${h * 0.045} ${h * 0.03} ${h * 0.086} 0 M ${-h * 0.03} ${-h * 0.32} q ${h * 0.032} ${h * 0.026} ${h * 0.064} 0`} fill="none" stroke="#6a5a2c" strokeWidth={1.6} opacity={0.7} />
    {LEAVES.map((l, i) => {
      const len = h * l.len * (0.9 + hash(seed + i) * 0.2);
      const wd = len * 0.2;
      const rot = l.a + noise2D(`ban-${seed}`, f * 0.028, i * 0.6) * 1.8;
      const droop = (l.a / 100) * len * 0.34;
      return (
        <g key={i} transform={`translate(0, ${-h * 0.54}) rotate(${rot.toFixed(2)})`}>
          <path
            d={`M 0 0 C ${-wd} ${-len * 0.3} ${-wd * 0.7 + droop * 0.3} ${-len * 0.86} ${droop} ${-len * 0.96} C ${wd * 0.9 + droop * 0.5} ${-len * 0.78} ${wd} ${-len * 0.3} 0 0 Z`}
            fill={GREEN[i % 4]}
          />
          <path d={`M 0 0 Q ${droop * 0.1} ${-len * 0.55} ${droop} ${-len * 0.95}`} fill="none" stroke="#cfe08c" strokeWidth={Math.max(1.2, h * 0.012)} opacity={0.8} />
          {[0.38, 0.6].map((t) => (
            <path key={t} d={`M ${droop * t * 0.5} ${-len * t} L ${(i % 2 ? 1 : -1) * wd * 0.82 + droop * t * 0.4} ${-len * (t + 0.1)}`} stroke="#31541f" strokeWidth={1.4} opacity={0.65} />
          ))}
        </g>
      );
    })}
  </g>
);

export const FieldBanana: React.FC<{ x: number; y: number; h: number; f?: number; seed?: number }> = ({ x, y, h, f = 0, seed = 1 }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx={0} cy={4} rx={h * 0.28} ry={h * 0.04} fill="#2c3a14" opacity={0.25} />
    <g transform={`translate(${h * 0.16}, 2)`}><Plant h={h * 0.62} f={f + 17} seed={seed + 40} /></g>
    <Plant h={h} f={f} seed={seed} />
  </g>
);
