/**
 * Lababu pathshala — school things a child can name (library batch 1).
 * SVG only. No people. No photographs. PathshalaArch draws the tin school;
 * this file only sets objects on the tiers and the door step.
 *
 * The sample places the arch at x = 40 on this same ground `y`.
 * World x = 40 + local x. World y = y + local y.
 *
 * The seated boy stays on the middle tier, in the open gap between the
 * gachha stumps: local x about 820–1080 (world x about 860–1120), sit line
 * local y = −128. Nothing here is placed in that gap.
 *
 * With the arch at x = 40:
 * - back machan, leaning slate "অ", local x = 520, foot on the lip y = −182
 * - middle tier, cloth bag, local x = 680, base on the earth near y = −104
 * - middle tier, flat slate "খ", local x = 1410, on the earth right of the desk
 * - front left mat, flat slate "ক", local x = 600, on the mat at y = −48
 * - short chalk on that same mat, local x = 470
 * - door step (wooden sill, top y = −12), clay water pot, local x = 792
 *
 * Jui and the tulsi overlap the left wing. Marigold and aparajita overlap
 * the right wing. Plants breathe about 1–2°. `seed` shifts the breeze, the
 * bag's cloth, and the shine on the pot.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { AparajitaVine, JuiShrub } from "../VillageYardLife";
import { hash, noise1 } from "../../cinematic/core/anim";
import { BN_FONT } from "../../cinematic/fonts";

/** Sample03 puts PathshalaArch at this world x. Tier locals are the arch's. */
const ARCH_X = 40;

const INK = "#3A2618";

/** Crown sway in degrees. The sine term stays near 1°; the sum never passes 2°. */
const swayDeg = (f: number, seed: number) => {
  const w = Math.sin(f * 0.029 + seed * 0.17) * 1.15 + noise1(f * 0.016, seed + 4) * 0.5;
  return Math.max(-1.75, Math.min(1.75, w));
};

const MarigoldHead: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    {Array.from({ length: 12 }, (_, k) => (
      <ellipse
        key={k}
        cx={0}
        cy={-7}
        rx={3.1}
        ry={6.6}
        fill={k % 3 === 0 ? "#e09020" : k % 3 === 1 ? "#f0c040" : "#f6d56a"}
        stroke="#a86818"
        strokeWidth={0.3}
        transform={`rotate(${k * 30})`}
      />
    ))}
    {Array.from({ length: 8 }, (_, k) => (
      <ellipse
        key={`b${k}`}
        cx={0}
        cy={-4.4}
        rx={2.3}
        ry={4.4}
        fill={k % 2 ? "#f4c43a" : "#e8a020"}
        transform={`rotate(${k * 45 + 10})`}
      />
    ))}
    <circle r={3.2} fill="#c46216" />
    <circle r={1.5} cy={-0.3} fill="#f0c868" />
  </g>
);

/** Open soil bed of গাঁদা. Each stem rotates at its root, 1–2° only. */
const MarigoldBed: React.FC<{ x: number; y: number; f: number; seed: number; n?: number; gap?: number }> = ({
  x,
  y,
  f,
  seed,
  n = 6,
  gap = 16,
}) => {
  const half = ((n - 1) * gap) / 2;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={0} cy={3} rx={half + 18} ry={6.5} fill="#2a1a0c" opacity={0.22} />
      <ellipse cx={0} cy={1.4} rx={half + 12} ry={4.6} fill="#6a4e30" />
      <ellipse cx={-8} cy={0.6} rx={half * 0.45} ry={2.2} fill="#8a6844" opacity={0.4} />
      {Array.from({ length: n }, (_, i) => {
        const hx = hash(seed * 1.7 + i * 5.1);
        const sx = -half + i * gap + (hx - 0.5) * 3;
        const lean = (hash(seed + i * 2.3) - 0.5) * 9;
        const h = 34 + hx * 28;
        const bloom = 0.78 + hash(seed + i * 4.4) * 0.32;
        const sway = swayDeg(f, seed + i * 1.6);
        return (
          <g key={i} transform={`translate(${sx.toFixed(1)}, 0) rotate(${sway.toFixed(2)})`}>
            <path
              d={`M 0 0 Q ${(lean * 0.45).toFixed(1)} ${(-h * 0.5).toFixed(1)} ${lean.toFixed(1)} ${(-h).toFixed(1)}`}
              stroke={i % 2 ? "#3f6e2c" : "#4e7a34"}
              strokeWidth={1.7}
              fill="none"
              strokeLinecap="round"
            />
            <ellipse
              cx={lean * 0.4 - 6}
              cy={-h * 0.42}
              rx={4.6}
              ry={8.2}
              fill="#2f6a30"
              transform={`rotate(${(-32 + lean).toFixed(1)} ${lean * 0.4 - 6} ${-h * 0.42})`}
            />
            <ellipse
              cx={lean * 0.55 + 5}
              cy={-h * 0.64}
              rx={3.8}
              ry={7}
              fill="#4e8a3c"
              transform={`rotate(${(26 + lean * 0.4).toFixed(1)} ${lean * 0.55 + 5} ${-h * 0.64})`}
            />
            <g transform={`translate(${lean.toFixed(1)}, ${(-h).toFixed(1)})`}>
              <MarigoldHead s={bloom} />
            </g>
          </g>
        );
      })}
    </g>
  );
};

/**
 * Small clay tulsi pot on the yard soil.
 * Not UjancharTulsiMancha: no brick plinth, no square mancha, no lamp.
 */
const SmallTulsiPot: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const sway = swayDeg(f, seed + 11);
  const stems = [
    { x: -5, h: 34, lean: -4, purple: false },
    { x: -2, h: 46, lean: -1, purple: true },
    { x: 1.5, h: 42, lean: 2, purple: false },
    { x: 4.5, h: 30, lean: 5, purple: true },
    { x: 0, h: 24, lean: 0, purple: false },
  ];
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={0} cy={2.5} rx={16} ry={3.4} fill="#2a1a0c" opacity={0.26} />
      <path
        d="M -8 -27 C -9 -21 -15 -19 -15 -11 C -15 -3 -8 0 0 0 C 8 0 15 -3 15 -11 C 15 -19 9 -21 8 -27 Z"
        fill="#b25a2e"
        stroke={INK}
        strokeWidth={0.85}
        strokeLinejoin="round"
      />
      <path d="M -11 -16 C -7 -19 -2 -19 2 -17" stroke="#e08a52" strokeWidth={2.1} fill="none" opacity={0.55} strokeLinecap="round" />
      <path d="M -13 -10 C -4 -7 6 -7 13 -10" stroke="#7a3818" strokeWidth={0.9} fill="none" opacity={0.45} />
      <ellipse cx={0} cy={-27.2} rx={9.2} ry={2.7} fill="#8e4220" stroke={INK} strokeWidth={0.65} />
      <ellipse cx={0} cy={-27.6} rx={6.4} ry={1.7} fill="#3a2814" />
      <g transform={`rotate(${sway.toFixed(2)} 0 -27)`}>
        {stems.map((st, i) => {
          const tipX = st.lean;
          const tipY = -27 - st.h;
          return (
            <g key={i}>
              <path
                d={`M ${st.x} -27 Q ${st.x + st.lean * 0.4} ${-27 - st.h * 0.55} ${st.x + tipX} ${tipY}`}
                stroke={st.purple ? "#6a4868" : "#4a6a34"}
                strokeWidth={1.35}
                fill="none"
                strokeLinecap="round"
              />
              {[0.4, 0.68].map((u, k) => {
                const ly = -27 - st.h * u;
                const lx = st.x + st.lean * u;
                const flip = k === 0 ? -1 : 1;
                return (
                  <g key={k} transform={`translate(${lx.toFixed(1)}, ${ly.toFixed(1)}) rotate(${(flip * 38 + st.lean).toFixed(1)})`}>
                    <path
                      d="M 0 0 C 3.4 -1.4 5 -6.2 0.2 -12 C -4.6 -6.2 -3.6 -1.4 0 0 Z"
                      fill={k === 0 ? "#2c6630" : "#3d7a3a"}
                      stroke="#1d3e1c"
                      strokeWidth={0.35}
                    />
                    <path d="M 0 -1.2 L 0 -10" stroke="#1d3e1c" strokeWidth={0.4} fill="none" />
                  </g>
                );
              })}
              {i === 1 &&
                [0, 1, 2, 3].map((b) => (
                  <circle
                    key={b}
                    cx={st.x + tipX + (b - 1.5) * 1.6}
                    cy={tipY - 2 - (b % 2) * 2.2}
                    r={1.15}
                    fill={b % 2 ? "#c4a8d4" : "#d8c4e4"}
                  />
                ))}
            </g>
          );
        })}
      </g>
    </g>
  );
};

/** Wooden-framed slate. Origin is the bottom centre, so it can stand on a tier. */
const LeaningSlate: React.FC<{ x: number; y: number; rot: number; label: string }> = ({ x, y, rot, label }) => {
  const W = 62;
  const H = 48;
  const fr = 5;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={rot > 0 ? 6 : -4} cy={3} rx={24} ry={3.2} fill="#2a1a0c" opacity={0.22} />
      <g transform={`rotate(${rot})`}>
        <rect x={-W / 2} y={-H} width={W} height={H} rx={2.5} fill="#6b4a2a" stroke={INK} strokeWidth={1} />
        <rect x={-W / 2 + 1.4} y={-H + 1.2} width={7} height={H - 2.4} fill="#c4a06c" opacity={0.4} />
        <rect x={W / 2 - 8} y={-H + 1.2} width={6} height={H - 2.4} fill="#4a3018" opacity={0.32} />
        <rect x={-W / 2 + fr} y={-H + fr + 1} width={W - fr * 2} height={H - fr * 2 - 1} rx={1} fill="#3c463e" stroke="#241c14" strokeWidth={0.6} />
        <rect x={-W / 2 + fr} y={-H + fr + 1} width={W - fr * 2} height={(H - fr * 2) * 0.36} fill="#5c6860" opacity={0.3} />
        <circle cx={0} cy={-H + 2.6} r={1.45} fill="#2a1c12" />
        <path d={`M -2 ${-H + 1.2} C -7 ${-H - 5} 7 ${-H - 5} 2 ${-H + 1.2}`} fill="none" stroke="#8a7048" strokeWidth={0.7} />
        <text
          x={0}
          y={-H * 0.46}
          textAnchor="middle"
          fontFamily={BN_FONT}
          fontWeight={600}
          fontSize={15}
          fill="#f4efe2"
          opacity={0.88}
        >
          {label}
        </text>
        <ellipse cx={-8} cy={-H * 0.34} rx={8} ry={2.4} fill="#f4efe2" opacity={0.08} />
      </g>
    </g>
  );
};

/** Slate lying flat on a tier, foreshortened. Origin is the centre of the board. */
const FlatSlate: React.FC<{ x: number; y: number; label: string }> = ({ x, y, label }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx={1} cy={6} rx={32} ry={4} fill="#2a1a0c" opacity={0.2} />
    <path d="M -32 -8 L 34 -10 L 38 8 L -30 9 Z" fill="#6b4a2a" stroke={INK} strokeWidth={0.85} strokeLinejoin="round" />
    <path d="M -26 -5 L 28 -6.4 L 31 5 L -24 6 Z" fill="#3c463e" stroke="#241c14" strokeWidth={0.5} />
    <path d="M -24 -3.5 L 26 -4.6" stroke="#5c6860" strokeWidth={2.2} opacity={0.35} />
    <text
      x={1}
      y={3}
      textAnchor="middle"
      fontFamily={BN_FONT}
      fontWeight={600}
      fontSize={11}
      fill="#f4efe2"
      opacity={0.84}
      transform="rotate(-5)"
    >
      {label}
    </text>
  </g>
);

/**
 * Cotton school bag lying on a tier. Origin is the bottom centre.
 * The cloth shifts about a degree; it does not swing.
 */
const ClothBag: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const flutter = Math.max(-1.6, Math.min(1.6, noise2D("ps-bag", f * 0.015, seed * 0.013) * 1.35));
  const crease = (hash(seed + 3) - 0.5) * 4;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={2} cy={3} rx={28} ry={4.2} fill="#2a1a0c" opacity={0.24} />
      <g transform={`rotate(${flutter.toFixed(2)})`}>
        <path
          d="M -16 -4 C -32 -6 -36 -16 -24 -20"
          fill="none"
          stroke="#2a3a62"
          strokeWidth={2.6}
          strokeLinecap="round"
        />
        <path
          d="M -22 -20 C -30 -28 -18 -30 -12 -22"
          fill="none"
          stroke="#3d5278"
          strokeWidth={2.2}
          strokeLinecap="round"
        />
        <path d="M -24 -1 L 28 -2 L 23 -16 L -20 -15 Z" fill="#3d5278" stroke={INK} strokeWidth={0.75} strokeLinejoin="round" />
        <path d="M -20 -15 L 23 -16 L 21 -20 L -18 -19 Z" fill="#2c3d5c" stroke={INK} strokeWidth={0.55} />
        <path d="M -18 -5 L 20 -5.6 L 19 -9.2 L -17 -8.6 Z" fill="#f3ead4" />
        <path
          d={`M ${crease.toFixed(1)} -2 L ${(crease + 1.5).toFixed(1)} -15`}
          stroke="#243450"
          strokeWidth={0.85}
          opacity={0.55}
        />
        <path d="M -14 -18.5 L 18 -19.4 L 16 -21.2 L -13 -20.4 Z" fill="#1a2438" opacity={0.6} />
      </g>
    </g>
  );
};

/** Small clay water pot. Origin is the base centre, for the door step. */
const WaterPot: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const shine = 0.4 + noise2D("ps-pot", f * 0.012, seed * 0.02) * 0.14;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={1} cy={2.2} rx={13} ry={3} fill="#2a1a0c" opacity={0.28} />
      <path
        d="M -6 -30 C -6 -24 -13 -22 -13 -13 C -13 -4 -7 0 0 0 C 7 0 13 -4 13 -13 C 13 -22 6 -24 6 -30 Z"
        fill="#b25a2e"
        stroke={INK}
        strokeWidth={0.75}
        strokeLinejoin="round"
      />
      <path d="M -8 -16 C -3 -20 2 -20 6 -17" stroke="#e08a52" strokeWidth={1.8} fill="none" opacity={shine} strokeLinecap="round" />
      <path d="M -10 -11 C -4 -8 5 -8 11 -11" stroke="#7a3818" strokeWidth={0.8} fill="none" opacity={0.5} />
      <ellipse cx={0} cy={-30.4} rx={6.8} ry={2.1} fill="#8e4220" stroke={INK} strokeWidth={0.55} />
      <ellipse cx={0} cy={-30.8} rx={4.2} ry={1.15} fill="#3a2814" />
      <ellipse cx={-1} cy={-31} rx={1.5} ry={0.42} fill="#d5eef8" opacity={0.6} />
    </g>
  );
};

/** Simple yard butterfly. Position drifts with f; wings flap. Not a plant. */
const YardButterfly: React.FC<{
  f: number;
  x: number;
  y: number;
  phase: number;
  s?: number;
  reach?: number;
  wing: string;
  hind: string;
}> = ({ f, x, y, phase, s = 1, reach = 24, wing, hind }) => {
  const dx = Math.sin(f * 0.048 + phase) * reach + Math.sin(f * 0.017 + phase * 1.4) * reach * 0.28;
  const dy = Math.cos(f * 0.036 + phase) * reach * 0.38;
  const flap = 0.28 + 0.72 * Math.abs(Math.sin(f * 0.58 + phase));
  const face = Math.sin(f * 0.048 + phase) >= 0 ? 1 : -1;
  const px = x + dx;
  const py = y + dy;
  return (
    <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${(face * s).toFixed(3)} ${s.toFixed(3)})`}>
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${(side * flap).toFixed(3)} 1)`}>
          <path d="M 0 -1 C 4 -13 16 -14 17 -6 C 16 -1 7 2 0 1 Z" fill={wing} stroke="#3a2a12" strokeWidth={0.55} />
          <path d="M 0 1 C 6 2 13 7 9 12 C 5 13 1 6 0 1 Z" fill={hind} stroke="#3a2a12" strokeWidth={0.5} />
        </g>
      ))}
      <path d="M 0 -4.5 L 0 7" stroke="#2a1d12" strokeWidth={1.15} strokeLinecap="round" />
      <path d="M 0 -4.5 L -2.4 -8.5 M 0 -4.5 L 2.4 -8.5" stroke="#2a1d12" strokeWidth={0.45} fill="none" />
    </g>
  );
};

export const PathshalaLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 52 }) => (
  <g pointerEvents="none">
    <JuiShrub x={170} y={y} s={0.85} f={f} seed={seed} />
    <SmallTulsiPot x={320} y={y} f={f} seed={seed + 8} />
    <MarigoldBed x={1720} y={y} f={f} seed={seed + 3} />
    <AparajitaVine x={1860} y={y} s={0.9} f={f} seed={seed + 6} />

    {/* back tier, left of the boy's column */}
    <LeaningSlate x={ARCH_X + 520} y={y - 182} rot={-11} label="অ" />
    {/* middle tier: bag in the stump gap left of the boy, slate right of the desk */}
    <ClothBag x={ARCH_X + 680} y={y - 104} f={f} seed={seed + 2} />
    <FlatSlate x={ARCH_X + 1410} y={y - 108} label="খ" />
    {/* front tier, on the left palm mat */}
    <FlatSlate x={ARCH_X + 600} y={y - 50} label="ক" />
    <g transform={`translate(${ARCH_X + 470}, ${y - 46}) rotate(-24)`}>
      <rect x={-8} y={-1.6} width={16} height={3.2} rx={1.5} fill="#f4efe2" stroke={INK} strokeWidth={0.45} />
      <rect x={5.2} y={-1.6} width={3} height={3.2} rx={1} fill="#e4d2a4" />
    </g>
    {/* door step, left end of the sill */}
    <WaterPot x={ARCH_X + 792} y={y - 12} f={f} seed={seed + 5} />

    <YardButterfly f={f} x={180} y={y - 86} phase={0.4 + seed * 0.02} reach={16} s={1.02} wing="#f2d23e" hind="#efc634" />
    <YardButterfly f={f} x={1710} y={y - 72} phase={1.7 + seed * 0.02} reach={14} s={0.95} wing="#f7f3e6" hind="#efe6d4" />
    <YardButterfly f={f} x={1850} y={y - 78} phase={2.8 + seed * 0.02} reach={16} s={1.05} wing="#e98f38" hind="#e4842e" />
  </g>
);
