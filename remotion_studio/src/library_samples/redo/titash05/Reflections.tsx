/**
 * Short soft vertical reflections of the far shore: a broken green band of trees, then huts and palm
 * trunks. Each is cut into thin horizontal slices that slide a few pixels (ripples), fading with
 * depth, so nothing reads as a mirror. Clipped to the water.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../../cinematic/core/anim";
import { FAR_HUTS, FAR_PALMS, shoreY, waterPath } from "./geometry";

const HUTS = [
  ...FAR_HUTS.map((h) => ({ x: h.x, w: h.w * 0.5, h: 70 })),
  { x: 150, w: 42, h: 36 }, { x: 470, w: 34, h: 30 }, { x: 1380, w: 40, h: 34 },
  { x: 1560, w: 30, h: 28 }, { x: 1950, w: 42, h: 34 }, { x: 2300, w: 32, h: 30 },
];
const PALMS = [...FAR_PALMS.map((p) => p.x), 330, 1120, 1650, 2220];

const Slices: React.FC<{ x: number; w: number; len: number; color: string; f: number; seed: number; op: number; dy?: number; jit?: number }> = ({ x, w, len, color, f, seed, op, dy = 0, jit = 0 }) => {
  const y0 = shoreY(x) + 4 + dy;
  const n = Math.round(len / 5);
  return (
    <g>
      {Array.from({ length: n }, (_, k) => {
        const t = k / n;
        const off = noise2D("rf", f * 0.05 + k * 0.7, seed) * (2 + t * 7);
        const gap = hash(seed * 7 + k) < 0.22;
        if (gap) return null;
        return <rect key={k} x={x - w / 2 + off - t * 2} y={y0 + k * 5} width={w * (1 - t * 0.2) * (1 + (hash(seed * 3 + k) - 0.5) * jit)} height={3.4} rx={1.5} fill={color} opacity={op * (1 - t * 0.9)} />;
      })}
    </g>
  );
};

export const TitashReflections: React.FC<{ f: number }> = ({ f }) => {
  const gid = `tr${React.useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <clipPath id={gid}>
          <path d={waterPath()} />
        </clipPath>
        <filter id={`${gid}-b`} x="-10%" y="-20%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="1.2 0.8" />
        </filter>
      </defs>
      <g clipPath={`url(#${gid})`} filter={`url(#${gid}-b)`}>
        {/* tree-line band */}
        {Array.from({ length: 22 }, (_, i) => (
          <Slices key={`tb${i}`} x={i * 120 - 180} w={120 + hash(i) * 40} len={34 + hash(i + 4) * 26} color={i % 2 ? "#2f5a2c" : "#4a7a36"} f={f} seed={i + 40} op={0.5} />
        ))}
        {HUTS.map((h, i) => (
          <g key={`h${i}`}>
            <Slices x={h.x} w={h.w * 1.8} len={h.h * 0.34} color="#5a3c1c" f={f} seed={i + 3} op={0.78} jit={0.4} />
            <Slices x={h.x} w={h.w * 1.3} len={h.h * 0.3} dy={h.h * 0.34} color="#b08a58" f={f} seed={i + 13} op={0.55} jit={0.3} />
          </g>
        ))}
        {PALMS.map((x, i) => (
          <Slices key={`p${i}`} x={x + 6} w={5} len={80 + hash(i) * 40} color="#6a6a48" f={f} seed={i + 70} op={0.42} jit={0.8} />
        ))}
      </g>
    </g>
  );
};
