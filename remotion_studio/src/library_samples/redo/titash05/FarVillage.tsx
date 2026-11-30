/**
 * A layered village across the Titash: more small thatch huts at different distances among palms
 * and banana, a pale mist band that sinks the far rows, a few smoke wisps and a tiny far boat.
 * Drawn on top of FarShore; everything far is small and pale so the river stays wide.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { FieldBanana } from "../../batch2/FieldBanana";
import { FarHut } from "../../batch2/FieldWorldMid";
import { CoconutPalm } from "../../Sample01Dressing";
import { shoreY } from "./geometry";

const HUTS = [
  { x: 150, s: 0.3, up: 62, seed: 41, round: false },
  { x: 470, s: 0.24, up: 74, seed: 47, round: true },
  { x: 1380, s: 0.27, up: 66, seed: 53, round: false },
  { x: 1560, s: 0.2, up: 82, seed: 59, round: true },
  { x: 1950, s: 0.28, up: 58, seed: 61, round: false },
  { x: 2300, s: 0.22, up: 70, seed: 67, round: true },
] as const;

const PALMS = [
  { x: 330, h: 150, lean: -10, up: 50, seed: 31 },
  { x: 1120, h: 120, lean: 12, up: 70, seed: 33 },
  { x: 1650, h: 170, lean: 8, up: 40, seed: 35 },
  { x: 2220, h: 130, lean: -14, up: 54, seed: 37 },
] as const;

const Smoke: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => (
  <g>
    {[0, 1, 2, 3].map((k) => {
      const t = ((f * 0.01 + k / 4) % 1);
      return (
        <ellipse
          key={k}
          cx={x + noise2D("sm", f * 0.02, seed + k) * 4 + t * 14}
          cy={y - t * 46}
          rx={4 + t * 9}
          ry={3 + t * 6}
          fill="#e8ece8"
          opacity={0.5 * (1 - t)}
        />
      );
    })}
  </g>
);

export const TitashFarVillage: React.FC<{ f: number }> = ({ f }) => {
  const gid = `fv${React.useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eaf4f2" stopOpacity="0" />
          <stop offset="0.55" stopColor="#eaf4f2" stopOpacity="0.5" />
          <stop offset="1" stopColor="#eaf4f2" stopOpacity="0" />
        </linearGradient>
        <filter id={`${gid}-b`}>
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>
      <g filter={`url(#${gid}-b)`} opacity={0.9}>
        {PALMS.map((p) => (
          <CoconutPalm key={p.seed} x={p.x} y={shoreY(p.x) - p.up} h={p.h} f={f} lean={p.lean} seed={p.seed} />
        ))}
        {HUTS.map((h) => (
          <FarHut key={h.x} x={h.x} y={shoreY(h.x) - h.up} s={h.s} seed={h.seed} round={h.round} />
        ))}
        <FieldBanana x={800} y={shoreY(800) - 52} h={70} f={f} seed={12} />
        <FieldBanana x={1780} y={shoreY(1780) - 48} h={64} f={f} seed={15} />
      </g>
      <Smoke x={160} y={shoreY(150) - 96} f={f} seed={1} />
      <Smoke x={1960} y={shoreY(1950) - 90} f={f} seed={2} />
      {/* mist between the village rows and the water */}
      <rect x={-300} y={360} width={3000} height={150} fill={`url(#${gid})`} />
      {/* a small far dingi with a mat roof, riding the far water */}
      <g transform={`translate(1010 ${(shoreY(1010) + 34 + Math.sin(f * 0.1) * 0.8).toFixed(1)}) scale(0.34)`} opacity={0.85}>
        <path d="M -150 -34 C -140 -10 -90 0 0 0 C 90 0 140 -8 150 -30 C 130 -12 90 -10 0 -10 C -90 -10 -130 -14 -150 -34 Z" fill="#4a2e1a" />
        <path d="M -50 -10 C -50 -50 -10 -56 20 -56 C 50 -56 70 -50 72 -10 Z" fill="#c9a45e" />
        <ellipse cx={0} cy={4} rx={160} ry={4} fill="#f4fffb" opacity={0.5} />
      </g>
    </g>
  );
};
