/**
 * One connected earth stair. Treads touch, so it cannot read as loose planks.
 * The top tread sits in the river.
 */
import React from "react";
import { GrassTuft } from "../../SampleNature";
import { TITASH } from "./geometry";

const STEPS = [
  { y: 0, w: 236, fill: "#c4a06a" },
  { y: -28, w: 208, fill: "#b08a52" },
  { y: -56, w: 180, fill: "#9a7444" },
  { y: -84, w: 152, fill: "#8a6438" },
];

export const TitashLanding: React.FC<{ f: number }> = ({ f }) => (
  <g transform={`translate(${TITASH.landing.x + 40}, ${TITASH.landing.y - 10})`}>
    <path d="M 6 24 L 28 -96 L 46 -92 L 30 28 Z" fill="#5c3c24" />
    <path d="M 228 12 L 168 -102 L 188 -106 L 248 8 Z" fill="#4a301c" />
    {STEPS.map((t, i) => (
      <g key={t.y} transform={`translate(${i * 12}, ${t.y})`}>
        <path d={`M 0 0 L ${t.w} -4 L ${t.w} 18 L 0 22 Z`} fill="#3e2a1a" />
        <path d={`M 2 -8 L ${t.w - 4} -12 L ${t.w - 6} 0 L 4 4 Z`} fill={t.fill} />
      </g>
    ))}
    <path d="M 48 -92 L 176 -100 L 164 -118 L 58 -110 Z" fill="#2a4038" opacity={0.5} />
    <GrassTuft x={-4} y={26} s={0.8} f={f} seed={11} />
    <GrassTuft x={236} y={14} s={0.75} f={f} seed={15} />
  </g>
);
