/**
 * Drawn village plants. SVG only — no image props.
 * A tall banana (stem, broad leaves, a bunch, a purple flower)
 * and a shade tree with a split trunk and a clump of leaves.
 */
import React from "react";
import { hash } from "../cinematic/core/anim";

const LEAF = ["#3f7a32", "#5a9444", "#6aaa52", "#2f6a28", "#7ab85a"];

function swayOf(f: number, seed: number) {
  return Math.sin(f * 0.02 + seed) * 1.05;
}

/** One কলা plant. Feet at (x, y). `h` is the height of the crown. */
export const DrawnBanana: React.FC<{
  x: number;
  y: number;
  h?: number;
  f?: number;
  seed?: number;
  flip?: boolean;
  opacity?: number;
}> = ({ x, y, h = 520, f = 0, seed = 1, flip, opacity = 1 }) => {
  const s = h / 520;
  const sway = swayOf(f, seed);
  const leaves = 9;
  const bunch = hash(seed) > 0.22;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
      <ellipse cx={8} cy={6} rx={46} ry={10} fill="#1e2a12" opacity={0.22} />
      <g transform={`rotate(${sway.toFixed(2)})`}>
        <path d="M -16 4 C -18 -80 -12 -180 -6 -248 L 14 -248 C 16 -170 18 -80 16 4 Z" fill="#c6d56a" />
        <path d="M -4 2 C -2 -90 2 -180 4 -246" stroke="#f4f6c8" strokeWidth={3} fill="none" opacity={0.55} />
        {[0.22, 0.4, 0.58, 0.74, 0.88].map((t) => (
          <path key={t} d={`M -14 ${-248 * t} Q 2 ${-248 * t + 6} 14 ${-248 * t}`} stroke="#7a9840" strokeWidth={1.6} fill="none" opacity={0.45} />
        ))}
        {Array.from({ length: leaves }, (_, i) => {
          const rot = -100 + (i / (leaves - 1)) * 200 + (hash(seed + i) - 0.5) * 8;
          const len = 170 + hash(seed + i * 3) * 50;
          const col = LEAF[i % LEAF.length];
          const droop = 0.55 + hash(seed + i) * 0.25;
          return (
            <g key={i} transform={`translate(2 -220) rotate(${rot.toFixed(1)})`}>
              <path
                d={`M 0 0 C ${len * 0.22} ${-len * 0.12} ${len * 0.55} ${len * 0.05} ${len * 0.72} ${len * droop} C ${len * 0.4} ${len * 0.2} ${len * 0.12} ${-len * 0.02} 0 0 Z`}
                fill={col}
              />
              <path d={`M 0 2 Q ${len * 0.4} ${len * 0.05} ${len * 0.68} ${len * droop}`} stroke="#e4f0bc" strokeWidth={1.3} fill="none" opacity={0.75} />
            </g>
          );
        })}
        {bunch && (
          <g transform="translate(26 -150) rotate(16)">
            <path d="M 0 0 Q 8 48 4 110" stroke="#5a7a30" strokeWidth={5} fill="none" strokeLinecap="round" />
            {[0, 1, 2, 3].map((hand) => (
              <g key={hand} transform={`translate(4 ${22 + hand * 26})`}>
                {[-2, -1, 0, 1, 2].map((i) => (
                  <ellipse
                    key={i}
                    cx={i * 8}
                    cy={6}
                    rx={4.2}
                    ry={11}
                    transform={`rotate(${i * 12})`}
                    fill={hand === 0 ? "#efe86a" : "#c6d24a"}
                  />
                ))}
              </g>
            ))}
            <path d="M 4 118 Q 14 156 -2 184 Q -14 150 4 118 Z" fill="#9a3d6a" />
            <path d="M 2 132 Q 6 158 0 176" stroke="#f0c0d4" strokeWidth={1.4} fill="none" opacity={0.7} />
          </g>
        )}
        <g transform="translate(-28 -20) scale(0.42)">
          {[-40, 10, 50].map((rot, i) => (
            <g key={rot} transform={`rotate(${rot})`}>
              <path d="M 0 0 C 16 -8 22 -50 4 -110 C -8 -50 -14 -8 0 0 Z" fill={LEAF[i + 1]} />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
};

/** A shade tree: split trunk, a mass of leaves, a few mangoes. Feet at (x, y). */
export const DrawnShadeTree: React.FC<{
  x: number;
  y: number;
  h?: number;
  f?: number;
  seed?: number;
  flip?: boolean;
}> = ({ x, y, h = 560, f = 0, seed = 1, flip }) => {
  const s = h / 560;
  const sway = swayOf(f, seed) * 0.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx={6} cy={8} rx={70} ry={14} fill="#1e2a12" opacity={0.22} />
      <path d="M -18 6 C -10 -80 8 -160 4 -230" stroke="#6a4428" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M 4 -150 C -40 -190 -70 -210 -96 -228" stroke="#5c3a22" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d="M 4 -160 C 48 -200 78 -214 104 -230" stroke="#6a4428" strokeWidth={11} fill="none" strokeLinecap="round" />
      <g transform={`rotate(${sway.toFixed(2)} 4 -200)`}>
        {Array.from({ length: 16 }, (_, i) => {
          const ang = (i / 16) * Math.PI * 2;
          const rad = 70 + hash(seed + i) * 55;
          return (
            <ellipse
              key={i}
              cx={4 + Math.cos(ang) * rad * 0.85}
              cy={-250 + Math.sin(ang) * rad * 0.62}
              rx={46 + hash(seed + i * 2) * 28}
              ry={32 + hash(seed + i * 3) * 18}
              fill={LEAF[i % LEAF.length]}
            />
          );
        })}
        {Array.from({ length: 7 }, (_, i) => (
          <ellipse
            key={`m${i}`}
            cx={-40 + hash(seed + i * 5) * 100}
            cy={-280 + hash(seed + i * 7) * 70}
            rx={6}
            ry={8}
            fill="#e0a030"
          />
        ))}
      </g>
    </g>
  );
};
