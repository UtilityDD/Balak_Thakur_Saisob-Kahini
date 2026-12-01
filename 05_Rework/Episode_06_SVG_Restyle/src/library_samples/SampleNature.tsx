/**
 * SVG-only Bengal nature extras for library sample worlds (no GhibliLayer, no image props).
 * Lush East-Bengal greens, sepia ink accents; no people.
 */
import React from "react";
import { hash, noise1 } from "../cinematic/core/anim";
import { GhibliFallenShiuli, GhibliInkBloom, GhibliJabaBlossom, GhibliSketchedLeaf } from "../ghibli_pipeline/GhibliStage";

const INK = "#362216";
const r1 = (v: number) => Math.round(v * 10) / 10;

const GRASS = ["#4f7a2c", "#628a34", "#6f9640", "#7ea84e", "#8cb05a"] as const;
const WF_PETAL = ["#f8e8a8", "#f4a8c4", "#c8b0f0", "#f0c878", "#ffffff"] as const;
const WF_CORE = ["#e8a830", "#d85878", "#8868c8", "#d09028", "#d0c8a0"] as const;

/** Many watercolor blades and a few tiny wildflowers at one ground point. */
export const GrassTuft: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({
  x,
  y,
  s = 1,
  f,
  seed = 3,
}) => {
  const sw = Math.sin(f * 0.045 + seed) * 2.5 * s + noise1(f * 0.02, seed) * 1.8 * s;
  const blades = 9;
  return (
    <g transform={`translate(${x}, ${y})`} pointerEvents="none">
      {Array.from({ length: blades }, (_, k) => {
        const h1 = hash(k * 5.1 + seed * 2.3);
        const h2 = hash(k * 3.7 + seed);
        const bx = (k - (blades - 1) / 2) * 5.5 * s + (h1 - 0.5) * 4 * s;
        const hh = (22 + h2 * 28) * s;
        const lean = sw * (0.5 + 0.15 * k) + (h1 - 0.5) * hh * 0.55;
        const bw = (2.6 + h2 * 1.8) * s;
        const tipx = bx + lean;
        return (
          <path
            key={k}
            d={`M ${r1(bx - bw)} 0 Q ${r1(bx + lean * 0.3)} ${r1(-hh * 0.55)} ${r1(tipx)} ${r1(-hh)} Q ${r1(bx + bw + lean * 0.35)} ${r1(-hh * 0.48)} ${r1(bx + bw)} 0 Z`}
            fill={GRASS[(k + seed) % GRASS.length]}
            stroke={INK}
            strokeWidth={0.45}
            strokeOpacity={0.28}
            opacity={0.94}
          />
        );
      })}
      {hash(seed * 11.3) > 0.35 && (
        <g transform={`translate(${sw} ${-26 * s})`}>
          <circle r={2.2 * s} fill={WF_CORE[(seed + 2) % 5]} opacity={0.9} />
          {[0, 72, 144, 216, 288].map((deg, i) => (
            <ellipse
              key={deg}
              cx={0}
              cy={-3.8 * s}
              rx={2.1 * s}
              ry={3.4 * s}
              fill={WF_PETAL[(seed + i) % 5]}
              stroke={INK}
              strokeWidth={0.35}
              strokeOpacity={0.4}
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
      )}
      {hash(seed * 7.9) > 0.55 && (
        <circle cx={(hash(seed) - 0.5) * 14 * s + sw} cy={-18 * s} r={1.8 * s} fill="#f6efe0" opacity={0.85} />
      )}
    </g>
  );
};

/** Single red jaba (hibiscus) with sketched leaves — Ghibli blossom spirit. */
export const JabaBloom: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot})`} pointerEvents="none">
    <GhibliSketchedLeaf x={-18 * s} y={8 * s} len={20 * s} rot={-42} variant={1} />
    <GhibliSketchedLeaf x={16 * s} y={10 * s} len={17 * s} rot={38} variant={0} />
    <GhibliJabaBlossom x={0} y={0} r={12 * s} rot={12} />
  </g>
);

/** Fallen shiuli (night-jasmine) scattered on lush grass along width w. */
export const ShiuliCarpet: React.FC<{ x: number; y: number; w: number; f: number }> = ({ x, y, w, f }) => {
  const n = Math.max(8, Math.round(w / 14));
  const drift = Math.sin(f * 0.03) * 1.2;
  return (
    <g pointerEvents="none">
      <ellipse cx={x + w * 0.5} cy={y + 6} rx={w * 0.52} ry={14} fill="#3d5a28" opacity={0.12} />
      {Array.from({ length: n }, (_, i) => {
        const u = (i + 0.3 * hash(i * 2.1)) / n;
        const fx = x + u * w + (hash(i * 4.7) - 0.5) * 10 + drift;
        const fy = y + (hash(i * 3.3 + 1) - 0.5) * 12 + 4;
        const r = 4.2 + hash(i * 1.9) * 2.4;
        return (
          <g key={i}>
            <ellipse cx={fx - 0.5} cy={fy + 2} rx={r * 1.1} ry={r * 0.42} fill="#2a3a18" opacity={0.18} />
            <GhibliInkBloom x={fx} y={fy} r={r} kind="shiuli" rot={i * 41 + 8} />
          </g>
        );
      })}
      {/* reuse the dense shiuli spirit for a soft centre when the patch is wide */}
      {w > 180 && (
        <g transform={`translate(${x + w * 0.5 - 120}, ${y - 8}) scale(${w / 490})`} opacity={0.55}>
          <GhibliFallenShiuli x={120} y={20} />
        </g>
      )}
    </g>
  );
};

/** Young banana sucker — low broad leaves, short pseudostem (SVG only). */
export const BananaSucker: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => {
  const sw = Math.sin(f * 0.032) * 2.2 * s;
  const leaf = (side: number, j: number, len: number) => {
    const wob = sw * (0.6 + j * 0.2) + side * 3;
    const rot = side * (38 + j * 12) + wob;
    return (
      <g key={j} transform={`translate(0, ${-72 * s}) rotate(${rot}) scale(${side}, 1)`}>
        <path
          d={`M 0 0 C ${-8 * s} ${-6 * s} ${-12 * s} ${len * 0.35 * s} 0 ${len * s} C ${12 * s} ${len * 0.35 * s} ${8 * s} ${-6 * s} 0 0 Z`}
          fill={["#5e8a3a", "#6c9744", "#7aa24e"][j % 3]}
          stroke={INK}
          strokeWidth={0.5}
          strokeOpacity={0.35}
        />
        <path d={`M 0 0 Q 0 ${len * 0.5 * s} 0 ${len * s}`} stroke="#4a6e30" strokeWidth={0.7} fill="none" opacity={0.5} />
        {Array.from({ length: 3 }, (_, t) => (
          <path
            key={t}
            d={`M 0 ${(t + 1) * len * 0.22 * s} Q ${6 * s} ${(t + 1.2) * len * 0.22 * s} 0 ${(t + 1.4) * len * 0.22 * s}`}
            stroke="#4a6e30"
            strokeWidth={0.45}
            fill="none"
            opacity={0.35}
          />
        ))}
      </g>
    );
  };
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} pointerEvents="none">
      <ellipse cx={0} cy={5} rx={38} ry={7} fill="#1e2a12" opacity={0.2} />
      <path
        d={`M -8 0 L -5 -78 L 5 -78 L 8 0 Z`}
        fill="#6a8448"
        stroke={INK}
        strokeWidth={0.4}
        strokeOpacity={0.3}
      />
      <path d="M -5 -40 Q 0 -50 5 -40" stroke="#5a7040" strokeWidth={1.2} fill="none" opacity={0.45} />
      {leaf(-1, 0, 95)}
      {leaf(1, 1, 88)}
      {leaf(-1, 2, 72)}
    </g>
  );
};

/** Soft moss at the foot of a kept brick plinth — not ruin weathering. */
export const MossStain: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g pointerEvents="none">
    {Array.from({ length: Math.max(6, Math.round(w / 42)) }, (_, i) => {
      const u = (i + 0.5) / Math.max(6, Math.round(w / 42));
      const cx = x + u * w + (hash(i * 3.1) - 0.5) * 18;
      const cy = y + h * (0.35 + hash(i * 2.7) * 0.55);
      const rx = (14 + hash(i * 5.3) * 22) * (w / 200);
      const ry = (4 + hash(i * 1.9) * 6) * (h / 10);
      const green = hash(i * 7.1) > 0.5 ? "#7a9a58" : "#6a8a48";
      return (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill={green}
          opacity={0.22 + hash(i * 4.3) * 0.14}
        />
      );
    })}
    <rect x={x} y={y + h * 0.72} width={w} height={h * 0.28} fill="#8aaa6a" opacity={0.1} rx={2} />
  </g>
);

/** Cream foam lapping along a water edge (screen-space line at y, width w). */
export const WaterEdgeFoam: React.FC<{ x: number; y: number; w: number; f: number }> = ({ x, y, w, f }) => {
  const phase = f * 0.12;
  const seg = 28;
  const n = Math.max(4, Math.ceil(w / seg));
  const d = Array.from({ length: n + 1 }, (_, i) => {
    const px = x + (i / n) * w;
    const py = y + Math.sin(phase + i * 0.85) * 2.5 + noise1(i * 0.4 + phase * 0.15, 2) * 2;
    return i === 0 ? `M ${r1(px)} ${r1(py)}` : `L ${r1(px)} ${r1(py)}`;
  }).join(" ");
  const wash = `${d} L ${x + w} ${y + 14} L ${x} ${y + 14} Z`;
  return (
    <g pointerEvents="none">
      <path d={wash} fill="#f8f4e8" opacity={0.55} />
      <path d={d} stroke="#faf8f0" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.75} />
      <path d={d} stroke="#e8e4d8" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.5} />
      {Array.from({ length: Math.round(w / 36) }, (_, i) => {
        const fx = x + 12 + i * 36 + (hash(i * 2.9) * 10);
        const bob = Math.sin(phase * 1.3 + i * 0.7) * 1.5;
        return (
          <ellipse
            key={i}
            cx={fx}
            cy={y + 5 + bob}
            rx={3.5 + hash(i) * 3}
            ry={1.6}
            fill="#ffffff"
            opacity={0.35 + hash(i * 1.7) * 0.25}
          />
        );
      })}
    </g>
  );
};