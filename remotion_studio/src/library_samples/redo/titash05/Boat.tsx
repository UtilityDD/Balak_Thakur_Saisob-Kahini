/**
 * Country nouka on the short mud apron. Bow toward the water.
 * Local coordinates are the hull before scale(1.05, 1.45).
 * The river and the apron are drawn by other layers.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { TITASH } from "./geometry";

export const TitashBoat: React.FC<{ f: number }> = ({ f }) => {
  const rock = noise2D("boat", f * 0.04, 1) * 0.4;
  return (
    <g transform={`translate(${TITASH.boat.x}, ${TITASH.boat.y}) rotate(${(14 + rock).toFixed(2)}) scale(1.05, 1.45)`}>
      <ellipse cx={10} cy={28} rx={200} ry={12} fill="#1e2c16" opacity={0.32} />
      <path d="M -210 8 C -188 -8 -160 -36 -90 -40 L 150 -28 C 196 -18 214 0 200 14 C 120 30 -40 32 -210 8 Z" fill="#8d5e34" />
      <path d="M -186 0 C -150 -24 -80 -30 40 -26 L 176 -8 C 188 2 160 16 40 18 C -80 20 -160 12 -186 0 Z" fill="#c49862" />
      <path d="M -170 -2 C -120 -18 20 -20 150 -6" fill="none" stroke="#6b4224" strokeWidth={3} />
      {[-120, -60, 0, 60, 120].map((px) => (
        <path key={px} d={`M ${px} -18 L ${px - 6} 16`} stroke="#6b4224" strokeWidth={2} opacity={0.8} />
      ))}
      <path d="M -200 4 C -214 -18 -206 -34 -184 -28" fill="none" stroke="#6b4224" strokeWidth={6} strokeLinecap="round" />
      <path d="M 188 2 C 210 -16 206 -32 184 -26" fill="none" stroke="#6b4224" strokeWidth={6} strokeLinecap="round" />
      <path d="M 70 -6 L 78 -92" stroke="#c2a15a" strokeWidth={5} strokeLinecap="round" />
      <path d="M -20 -8 L 110 -2 L 104 6 L -24 2 Z" fill="#efe0bc" />
      <path d="M -90 -10 L -70 4" stroke="#efe0bc" strokeWidth={4} strokeLinecap="round" />
      <path d="M 40 -4 C 58 -28 86 -18 78 2" fill="none" stroke="#6b4224" strokeWidth={3.5} strokeLinecap="round" />
      <ellipse cx={48} cy={-22} rx={16} ry={5} fill="#8d5e34" transform="rotate(-28 48 -22)" />
      <path d="M -40 6 C -28 2 -22 8 -30 12 C -38 8 -44 10 -40 6 Z" fill="none" stroke="#c2a15a" strokeWidth={2} />
    </g>
  );
};
