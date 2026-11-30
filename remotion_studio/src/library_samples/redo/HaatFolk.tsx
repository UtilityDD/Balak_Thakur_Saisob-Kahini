/**
 * Gayali haat: a few far, plain shoppers (nobody named, no faces to read at this distance, mostly turned away
 * or in side view), plus the market's butterflies. Far figures are small, hazy and planted.
 */
import React from "react";
import { noise2D } from "@remotion/noise";

type FolkProps = {
  /** feet */
  x: number;
  y: number;
  /** height in px, standing, to the crown of the head */
  h: number;
  f: number;
  seed: number;
  kind: "porter" | "woman" | "buyer" | "seller";
  cloth: string;
  flip?: boolean;
};

const SKIN = "#a8734c";
const HAIR = "#241812";

/** Drawn 200 tall, feet at 0. */
export const FarFolk: React.FC<FolkProps> = ({ x, y, h, f, seed, kind, cloth, flip }) => {
  const br = Math.sin(f * 0.075 + seed * 2.1) * 0.9;
  const turn = Math.sin(f * 0.032 + seed) * 1.6;
  const sc = h / 200;
  const woman = kind === "woman";
  const squat = kind === "seller";
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -sc : sc}, ${sc})`} style={{ filter: "saturate(0.82) brightness(1.06) contrast(0.9)" }}>
      <ellipse cx={-8} cy={2} rx={46} ry={8} fill="#2a1c06" opacity={0.3} />
      {squat ? (
        <g>
          <path d="M -40 -2 C -50 -30 -30 -48 -6 -44 L 24 -46 C 46 -42 50 -16 38 -2 Q 0 6 -40 -2 Z" fill="#e8dec4" stroke="#8a7a58" strokeWidth={2} />
          <path d="M -18 -40 Q -4 -18 -30 -6 M 8 -42 Q 30 -28 18 -4" fill="none" stroke="#a8986e" strokeWidth={2.4} />
          <path d="M 26 -3 q 18 -2 24 3 q -10 5 -24 1 Z" fill={SKIN} />
          <g transform={`translate(0, ${br})`}>
            <path d="M -22 -42 C -28 -74 -20 -96 0 -98 C 20 -96 28 -76 22 -42 Z" fill={cloth} stroke="#4c2c14" strokeWidth={1.6} />
            <path d="M -18 -90 C -36 -72 -26 -52 4 -50 M 18 -88 C 36 -70 40 -54 30 -42" fill="none" stroke={SKIN} strokeWidth={10} strokeLinecap="round" />
            <path d="M -14 -94 L 10 -46" stroke="#c84830" strokeWidth={9} strokeLinecap="round" opacity={0.85} />
            <g transform={`rotate(${turn} 0 -100)`}>
              <circle cx={0} cy={-114} r={18} fill={SKIN} />
              <path d="M -18 -113 C -20 -138 18 -140 19 -116 C 8 -122 -6 -124 -10 -108 Z" fill={HAIR} />
            </g>
          </g>
        </g>
      ) : (
        <g>
          {woman ? (
            <g>
              <path d="M -16 -4 l -2 5 h 14 l -3 -6 Z M 8 -4 l 0 5 h 14 l -6 -6 Z" fill={SKIN} />
              <path d="M -22 -106 C -30 -66 -32 -30 -30 -4 Q 0 3 29 -5 C 27 -40 26 -72 20 -106 Z" fill={cloth} stroke="#4c2418" strokeWidth={1.6} />
              <path d="M -29 -13 Q 0 -6 28 -14" fill="none" stroke="#f4e4b4" strokeWidth={5} />
              <path d="M -6 -100 Q -14 -56 -10 -8 M 10 -96 Q 14 -58 10 -8" fill="none" stroke="#3c140c" strokeWidth={2} opacity={0.35} />
            </g>
          ) : (
            <g>
              <path d="M -13 -52 L -17 -4 M 10 -52 L 18 -4" stroke={SKIN} strokeWidth={11} strokeLinecap="round" />
              <path d="M -22 -2 q 10 -5 17 1 M 13 -2 q 10 -5 18 1" fill="none" stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
              <path d="M -21 -104 C -28 -84 -30 -60 -25 -40 L -6 -42 L 0 -66 L 7 -42 L 26 -42 C 30 -62 27 -86 20 -104 Z" fill="#ece4cc" stroke="#8a7a58" strokeWidth={1.8} />
              <path d="M -4 -100 Q -12 -70 -18 -44 M 8 -98 Q 14 -72 18 -46" fill="none" stroke="#b0a078" strokeWidth={2.2} />
            </g>
          )}
          <g transform={`translate(0, ${br})`}>
            <path d="M -22 -100 C -26 -134 -20 -152 0 -154 C 20 -152 26 -134 21 -100 Q 0 -94 -22 -100 Z" fill={woman ? cloth : cloth} stroke="#4c2c14" strokeWidth={1.6} />
            <path d="M 12 -150 C 22 -134 24 -116 20 -102 L 10 -100 C 16 -118 14 -136 12 -150 Z" fill="#fff2cc" opacity={0.3} />
            {kind === "porter" ? (
              <path d="M -18 -140 C -40 -150 -42 -176 -28 -190 M 18 -140 C 30 -124 30 -104 26 -88" fill="none" stroke={SKIN} strokeWidth={10} strokeLinecap="round" />
            ) : kind === "buyer" ? (
              <path d="M -18 -140 C -30 -120 -28 -100 -24 -88 M 18 -138 C 32 -118 40 -112 56 -108" fill="none" stroke={SKIN} strokeWidth={10} strokeLinecap="round" />
            ) : (
              <path d="M -18 -138 C -34 -120 -34 -104 -16 -102 M 18 -138 C 30 -120 28 -100 24 -86" fill="none" stroke={SKIN} strokeWidth={9} strokeLinecap="round" />
            )}
            {!woman && <path d="M -16 -150 C -4 -130 6 -118 18 -104" fill="none" stroke="#bc4c30" strokeWidth={9} strokeLinecap="round" />}
            <rect x={-6} y={-163} width={12} height={12} fill={SKIN} />
            <g transform={`rotate(${turn} 0 -160)`}>
              <circle cx={0} cy={-177} r={18} fill={SKIN} />
              {woman ? (
                <path d="M -22 -150 C -30 -186 -16 -200 2 -199 C 22 -197 27 -178 22 -160 C 18 -176 12 -186 0 -186 C -10 -182 -6 -162 -2 -146 Z" fill={cloth} stroke="#4c2418" strokeWidth={1.6} />
              ) : (
                <path d="M -18 -176 C -20 -201 18 -203 19 -179 C 8 -185 -5 -186 -9 -170 Z" fill={HAIR} />
              )}
            </g>
            {woman && (
              <g>
                <ellipse cx={-27} cy={-106} rx={19} ry={16} fill="#a85430" stroke="#58260f" strokeWidth={2} />
                <ellipse cx={-27} cy={-122} rx={9} ry={4} fill="#c9764a" stroke="#58260f" strokeWidth={1.6} />
                <path d="M -18 -112 C -30 -96 -42 -100 -42 -110" fill="none" stroke={SKIN} strokeWidth={7} strokeLinecap="round" />
              </g>
            )}
            {kind === "porter" && (
              <g>
                <path d="M -40 -214 C -36 -190 36 -190 40 -214 Z" fill="#b58a46" stroke="#5c3c18" strokeWidth={2.4} />
                {[-26, -9, 9, 26].map((px, i) => <ellipse key={px} cx={px} cy={-217 - (i === 1 || i === 2 ? 6 : 0)} rx={13} ry={9} fill={i % 2 ? "#6c9438" : "#547a2c"} />)}
                <path d="M -40 -214 Q 0 -207 40 -214" fill="none" stroke="#e6c588" strokeWidth={4} />
              </g>
            )}
          </g>
        </g>
      )}
    </g>
  );
};

export const HaatButterfly: React.FC<{ x: number; y: number; f: number; seed: number; wing: string; s?: number }> = ({ x, y, f, seed, wing, s = 1 }) => {
  const dx = noise2D("haat-bf", f * 0.022, seed) * 70;
  const dy = noise2D("haat-bf", f * 0.029, seed + 7) * 34;
  const flap = 0.35 + Math.abs(Math.sin(f * 0.75 + seed)) * 0.65;
  return (
    <g transform={`translate(${x + dx}, ${y + dy}) scale(${s}) rotate(${noise2D("haat-bf", f * 0.04, seed + 3) * 18})`}>
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side * flap}, 1)`}>
          <path d="M 0 -2 C 8 -18 22 -16 18 -4 C 16 2 6 2 0 0 Z" fill={wing} stroke="#3a2a12" strokeWidth={0.9} />
          <path d="M 0 1 C 10 2 16 10 9 13 C 4 14 1 8 0 3 Z" fill={wing} stroke="#3a2a12" strokeWidth={0.9} opacity={0.9} />
        </g>
      ))}
      <ellipse cx={0} cy={1} rx={1.8} ry={8} fill="#2a1c0e" />
    </g>
  );
};


