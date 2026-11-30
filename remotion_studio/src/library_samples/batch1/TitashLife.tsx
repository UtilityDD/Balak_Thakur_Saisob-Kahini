/**
 * Titash bank life — Ujanchar river edge (STO-25).
 * SVG props only. No people. No photographs. Not the Padma, not a concrete ghat.
 * The hut is TitashArch; this file does not draw a door.
 *
 * `y` is the bank ground (the sample passes ROOM_GROUND, 930).
 * Water is smaller y: the sheet ends at the lip, about y − 6.
 * Dinghy waterline: x = 1580, y − 68 (on the water).
 * Fishing basket: x = 1760, y (on the bank).
 * Cloth bundle: x = 1892, y + 5 (on the bank, a step nearer).
 * Both sit right of the boy’s clear span (about x 1040–1360) and clear of the hut at x = 80.
 * Reed clumps sway 1.15–1.85° about their bases. They breathe; they do not dance.
 */
import React from "react";
import { ReedClump, VillageDinghy, WaterHyacinth } from "../SampleLife";

const INK = "#3A2618";

/** Peak lean stays inside 1–2°. Phase differs per clump so they do not lock. */
const reedSwayDeg = (frame: number, i: number, seed: number) => {
  const amp = 1.15 + (Math.abs(i) % 3) * 0.35;
  return Math.sin(frame * 0.037 + i * 1.21 + seed * 0.17) * amp;
};

type Spot = { x: number; dy: number; s: number };

/** Kash along the lip and in the shallows. dy < 0 is toward the water. */
const LIP_REEDS: Spot[] = [
  { x: -500, dy: -20, s: 0.84 },
  { x: -280, dy: -8, s: 1.06 },
  { x: -60, dy: -16, s: 0.76 },
  { x: 1436, dy: -10, s: 0.96 },
  { x: 2004, dy: -18, s: 0.88 },
  { x: 2180, dy: -6, s: 1.02 },
];

/** A few clumps on the near mud, still off the boy and off the basket. */
const NEAR_REEDS: Spot[] = [
  { x: -390, dy: 16, s: 1.1 },
  { x: 2090, dy: 18, s: 1.14 },
];

/** Kochuripana on the water, clear of the dinghy at x = 1580. */
const HYACINTHS: Spot[] = [
  { x: -460, dy: -122, s: 0.76 },
  { x: -190, dy: -66, s: 1.02 },
  { x: 1736, dy: -112, s: 0.84 },
  { x: 1988, dy: -58, s: 0.96 },
  { x: 2160, dy: -98, s: 0.72 },
];

/** Open cane jhuri with a coil of line; (x, y) = centre of the base on the mud. */
const FishingBasket: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const ribs = 9;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={2} cy={3} rx={38} ry={5.2} fill="#2a1a0c" opacity={0.24} />
      <path
        d="M -34 0 C -42 -16 -40 -36 -30 -44 L 32 -44 C 42 -36 44 -16 34 0 Q 2 7 -34 0 Z"
        fill="#c9a56c"
        stroke={INK}
        strokeWidth={1.05}
        strokeLinejoin="round"
      />
      <path
        d="M -34 0 C -42 -16 -40 -36 -30 -44 L -6 -44 C -18 -32 -20 -16 -14 2 Z"
        fill="#6a4424"
        opacity={0.18}
      />
      {Array.from({ length: ribs }, (_, i) => {
        const u = (i / (ribs - 1)) * 2 - 1;
        const topX = u * 29;
        const botX = u * 32;
        return (
          <path
            key={i}
            d={`M ${topX} -43 Q ${botX * 0.45 + u * 3} -22 ${botX * 0.9} -1`}
            stroke={i % 2 === 0 ? "#7a5430" : "#8d6840"}
            strokeWidth={i === 0 || i === ribs - 1 ? 1.45 : 1.05}
            fill="none"
            opacity={0.78}
            strokeLinecap="round"
          />
        );
      })}
      {Array.from({ length: 6 }, (_, i) => {
        const yy = -8 - i * 5.8;
        const half = 33 - i * 0.45;
        return (
          <path
            key={i}
            d={`M ${-half} ${yy} Q 0 ${yy + 2.4} ${half - 1} ${yy - 0.3}`}
            stroke={i % 2 === 0 ? "#6e4c28" : "#a07840"}
            strokeWidth={1.4}
            fill="none"
            opacity={0.74}
            strokeLinecap="round"
          />
        );
      })}
      <path d="M -36 -20 Q 0 -15 38 -21" stroke="#5c3a1e" strokeWidth={1.7} fill="none" opacity={0.55} strokeLinecap="round" />
      <path
        d="M -16 -46 Q 0 -60 16 -46"
        fill="none"
        stroke="#6e4e2c"
        strokeWidth={2.7}
        strokeLinecap="round"
      />
      <path d="M -14 -46 Q 0 -57 14 -46" fill="none" stroke="#e2c898" strokeWidth={1} strokeLinecap="round" />
      <ellipse cx={1} cy={-44} rx={33} ry={6.4} fill="#e0c48a" stroke={INK} strokeWidth={1.05} />
      <ellipse cx={1} cy={-44.4} rx={25} ry={3.9} fill="#5a3a22" />
      <ellipse cx={-8} cy={-46.2} rx={12} ry={1.5} fill="#f3e2bc" opacity={0.55} />
      <g transform="translate(40 -2)">
        <ellipse cx={0} cy={2} rx={9} ry={2.4} fill="#2a1a0c" opacity={0.14} />
        <ellipse cx={0} cy={0} rx={7.2} ry={2.4} fill="none" stroke="#6a4424" strokeWidth={1.15} />
        <ellipse cx={0.3} cy={-2.2} rx={5.8} ry={2} fill="none" stroke="#7a5430" strokeWidth={1.05} />
        <ellipse cx={0} cy={-4.1} rx={4.3} ry={1.55} fill="none" stroke="#6a4424" strokeWidth={1} />
        <path d="M 4.4 -3.8 Q 11 -6 13 -1.4" fill="none" stroke="#6a4424" strokeWidth={0.9} strokeLinecap="round" />
        <circle cx={14.2} cy={-0.8} r={3.1} fill="#f4efe2" stroke={INK} strokeWidth={0.55} />
        <ellipse cx={13.2} cy={-1.8} rx={1.2} ry={0.55} fill="#fff" opacity={0.75} />
      </g>
    </g>
  );
};

/** Tied gamchha left on the mud; (x, y) = centre of the base. */
const ClothBundle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={2} cy={3} rx={32} ry={4.4} fill="#2a1a0c" opacity={0.22} />
    <path
      d="M -32 -2 C -30 -16 -16 -20 -2 -18 C 16 -20 28 -13 32 -1 C 18 5 -14 6 -32 -2 Z"
      fill="#7c2418"
      stroke={INK}
      strokeWidth={1}
      strokeLinejoin="round"
    />
    <path
      d="M -28 -8 C -18 -24 -2 -25 10 -21 C 22 -18 30 -12 27 -5 C 14 -11 -2 -10 -14 -8 C -22 -8 -26 -8 -28 -8 Z"
      fill="#a8342a"
      stroke={INK}
      strokeWidth={0.9}
      strokeLinejoin="round"
    />
    <path d="M -22 -14 Q -4 -18 12 -13" fill="none" stroke="#c44a3a" strokeWidth={3.2} opacity={0.45} strokeLinecap="round" />
    <g fill="none" stroke="#f6f0e2" strokeLinecap="round" opacity={0.84}>
      <path d="M -18 -16 Q -4 -19 8 -15" strokeWidth={1.4} />
      <path d="M -16 -11 Q -2 -13 12 -10" strokeWidth={1.25} />
      <path d="M -22 -5 Q -4 -4 16 -6" strokeWidth={1.15} />
    </g>
    <g fill="none" stroke="#f6f0e2" strokeWidth={0.7} opacity={0.42}>
      <path d="M -8 -21 L -13 -5" />
      <path d="M 2 -22 L -1 -4" />
      <path d="M 12 -18 L 9 -6" />
    </g>
    <path
      d="M -1 -18 C -7 -26 3 -28 7 -20 C 11 -14 4 -13 1 -16 C -1 -13 5 -11 7 -15"
      fill="#8e2218"
      stroke={INK}
      strokeWidth={0.7}
      strokeLinejoin="round"
    />
    <ellipse cx={3} cy={-21} rx={4.4} ry={2.7} fill="#c44a3a" stroke={INK} strokeWidth={0.55} />
    <path
      d="M 18 -12 C 28 -17 34 -8 29 -2 C 25 1 23 -4 18 -8 Z"
      fill="#b8382c"
      stroke={INK}
      strokeWidth={0.7}
      strokeLinejoin="round"
    />
    <path d="M 23 -11 L 28 -4" stroke="#f6f0e2" strokeWidth={0.85} opacity={0.75} strokeLinecap="round" />
  </g>
);

const ReedRow: React.FC<{
  spots: ReadonlyArray<Spot>;
  y: number;
  f: number;
  seed: number;
  phase: number;
}> = ({ spots, y, f, seed, phase }) => (
  <>
    {spots.map((r, i) => {
      const baseY = y + r.dy;
      const deg = reedSwayDeg(f, i + phase, seed);
      return (
        <g key={`${phase}-${i}`} transform={`rotate(${deg.toFixed(3)} ${r.x} ${baseY})`}>
          <ReedClump x={r.x} y={baseY} s={r.s} f={f} seed={seed + phase + i * 7} />
        </g>
      );
    })}
  </>
);

export const TitashLife: React.FC<{ y: number; f: number; seed?: number }> = ({
  y,
  f,
  seed = 81,
}) => (
  <g>
    {HYACINTHS.map((h, i) => (
      <WaterHyacinth key={i} x={h.x} y={y + h.dy} s={h.s} f={f} />
    ))}
    <VillageDinghy x={1580} y={y - 68} s={1.06} f={f} />
    <ReedRow spots={LIP_REEDS} y={y} f={f} seed={seed} phase={0} />
    <FishingBasket x={1760} y={y} />
    <ClothBundle x={1892} y={y + 5} />
    <ReedRow spots={NEAR_REEDS} y={y} f={f} seed={seed} phase={11} />
  </g>
);
