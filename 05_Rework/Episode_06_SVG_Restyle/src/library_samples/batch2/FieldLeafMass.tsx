/**
 * Playing field: a distant belt of village trees. A ragged leafy silhouette with leaf dabs breaking the edge,
 * several tree heads of different heights, trunk glimpses and undergrowth, so it never reads as stacked circles.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";

type Tones = { base: string; mid: string; lit: string };

const NEAR: Tones = { base: "#4a6e3a", mid: "#5d8446", lit: "#86a95a" };
const FAR: Tones = { base: "#87a278", mid: "#95ae82", lit: "#adc293" };

export const FieldLeafMass: React.FC<{ x: number; y: number; w: number; h: number; f?: number; seed?: number; far?: boolean }> = ({
  x, y, w, h, f = 0, seed = 1, far = false,
}) => {
  const t = far ? FAR : NEAR;
  const heads = Math.max(3, Math.round(w / (far ? 70 : 95)));
  return (
    <g transform={`translate(${x}, ${y})`}>
      {!far && [-0.3, 0.02, 0.31].map((k) => <rect key={k} x={k * w - 4} y={-h * 0.45} width={8} height={h * 0.45} fill="#6a5434" />)}
      {Array.from({ length: heads }, (_, i) => {
        const u = heads === 1 ? 0.5 : i / (heads - 1);
        const cx = (u - 0.5) * w * 0.9 + (hash(seed + i * 3) - 0.5) * 30;
        const rx = (w / heads) * (0.85 + hash(seed + i * 5) * 0.4);
        const top = h * (0.42 + Math.sin(u * Math.PI) * 0.18 + Math.pow(hash(seed + i * 7), 1.6) * 0.72);
        const ry = top * 0.5;
        const cy = -top + ry;
        const drift = noise2D(`mass-${seed}`, f * 0.025, i * 0.8) * (far ? 0.8 : 1.6);
        const n = 18;
        const edge = Array.from({ length: n }, (_, k) => {
          const a = (k / n) * Math.PI * 2;
          const r = 0.8 + hash(seed * 7 + i * 31 + k) * 0.32;
          return [cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r];
        });
        const dabs = far ? 22 : 44;
        return (
          <g key={i} transform={`translate(${drift.toFixed(2)}, 0)`}>
            <path d={`M ${edge.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L ")} Z`} fill={t.base} />
            {Array.from({ length: dabs }, (_, k) => {
              const h1 = hash(seed * 11 + i * 17 + k * 2.3);
              const a = h1 * Math.PI * 2;
              const d = 0.35 + Math.sqrt(hash(seed + i * 13 + k * 4.1)) * 0.75;
              const px = cx + Math.cos(a) * rx * d;
              const py = cy + Math.sin(a) * ry * d;
              const lit = py < cy - ry * 0.15 && px > cx - rx * 0.4;
              const s = (far ? 0.7 : 1) * (0.7 + hash(k + i) * 0.7);
              return (
                <path
                  key={k}
                  d="M -9 0 Q 0 -6 9 0 Q 0 4 -9 0 Z"
                  fill={lit ? t.lit : k % 2 ? t.mid : t.base}
                  transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${((h1 - 0.5) * 90).toFixed(0)}) scale(${s.toFixed(2)})`}
                />
              );
            })}
          </g>
        );
      })}
      {/* low scrub along the foot: one ragged band with leaf dabs, never a row of round bumps */}
      <path
        d={`M ${-w * 0.5} 2 ${Array.from({ length: 25 }, (_, i) => `L ${(-w * 0.49 + (i / 24) * w * 0.98).toFixed(1)} ${(-h * (0.14 + hash(seed + i * 9) * 0.2)).toFixed(1)}`).join(" ")} L ${w * 0.5} 2 Z`}
        fill={t.base}
      />
      {Array.from({ length: Math.round(w / (far ? 12 : 7)) }, (_, i) => {
        const px = (hash(seed + i * 3.9) - 0.5) * w;
        const py = -hash(seed + i * 6.1) * h * 0.26;
        const s = (far ? 0.65 : 0.95) * (0.7 + hash(i) * 0.6);
        return <path key={`k${i}`} d="M -9 0 Q 0 -6 9 0 Q 0 4 -9 0 Z" fill={i % 5 === 0 ? t.lit : i % 2 ? t.mid : t.base} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${((hash(i * 2) - 0.5) * 100).toFixed(0)}) scale(${s.toFixed(2)})`} />;
      })}
    </g>
  );
};
