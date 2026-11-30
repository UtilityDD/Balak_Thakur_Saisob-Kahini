/**
 * Vedic pond camera-world: three hazy jungle planes and the trees beside the ghat.
 * Medinimandal pond — mandar (coral tree) in flower, banana, small ancestral wings on the far bank.
 * Not the Ujanchar house. Not a photo plate. Brick steps and pond water belong to VedicPondArch.
 *
 * `y` on VedicPondMid is the near-bank ground (ROOM_GROUND). This file does not draw the ghat.
 * The sample seats the child at world (1280, y − 56); keepClear is x 1100–1460.
 * Mandar is at x=260, banana at x=1840. The far bank ends near y − 144, above that tread.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";
import { SvgBanana, SvgCanopyTree, SvgFarCanopy, SvgPalm } from "../SvgNature";
import { SvgVedicFar } from "../SvgRooms";

/** Farthest haze. Ridge only — no individual trees. Seed 71. */
export const VedicPondRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={172} f={f} seed={71} ridgeOnly />
);

/** Pale skyline. Crowns poke through a second ridge. Seed 72. */
export const VedicPondPale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={248} f={f} seed={72} buryTrunks />
);

/** Nearer far jungle, still hazy, wind readable. Seed 73. */
export const VedicPondDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={348} dense f={f} seed={73} buryTrunks />
);

/** Scarlet racemes of a mandar (coral tree). Local space of a 480-tall canopy. */
const MANDAR_SPRAYS: { x: number; y: number; lean: number }[] = [
  { x: -108, y: -214, lean: -22 },
  { x: -92, y: -258, lean: -16 },
  { x: -70, y: -312, lean: -8 },
  { x: -36, y: -338, lean: -4 },
  { x: 6, y: -348, lean: 2 },
  { x: 44, y: -324, lean: 9 },
  { x: 82, y: -288, lean: 15 },
  { x: 102, y: -242, lean: 20 },
  { x: 64, y: -208, lean: 12 },
  { x: 16, y: -226, lean: 4 },
  { x: -24, y: -268, lean: -5 },
  { x: -56, y: -206, lean: -18 },
  { x: 30, y: -296, lean: 6 },
  { x: -16, y: -304, lean: -2 },
  { x: 72, y: -252, lean: 11 },
  { x: -80, y: -232, lean: -14 },
];

const SPRAY_FILL = ["#d6453a", "#c43238", "#e86a52", "#f0a8a4", "#b02830"];

/** One flower spike. Breath stays inside about 1.5°. */
const MandarSpray: React.FC<{ x: number; y: number; lean: number; f: number; seed: number }> = ({
  x, y, lean, f, seed,
}) => {
  const breath = noise2D(`vp-mandar-${seed}`, f * 0.05, 0.3) * 1.4;
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${(lean + breath).toFixed(2)})`}>
      <path d="M 0 5 Q 0.4 -16 0 -40" stroke="#6d4030" strokeWidth={1.35} fill="none" strokeLinecap="round" />
      {Array.from({ length: 6 }, (_, i) => {
        const yy = -3 - i * 6.2;
        const side = i % 2 === 0 ? -1 : 1;
        return (
          <path
            key={i}
            d={`M 0 ${yy} C ${side * 3.6} ${yy - 1.2} ${side * 8.2} ${yy - 6.4} ${side * 3.1} ${yy - 10.4} C ${side * 1.1} ${yy - 6} ${side * 0.3} ${yy - 2} 0 ${yy} Z`}
            fill={SPRAY_FILL[(seed + i) % SPRAY_FILL.length]}
          />
        );
      })}
      <circle cx={0} cy={-42} r={1.5} fill="#f2c14e" />
    </g>
  );
};

/**
 * Flowering mandar: shared canopy mass, plus scarlet sprays and a few trunk thorns.
 * The crown breathes; it does not travel.
 */
const MandarTree: React.FC<{ x: number; y: number; h?: number; f: number }> = ({ x, y, h = 520, f }) => {
  const s = h / 480;
  const breath = noise2D("vp-mandar-crown", f * 0.04, 0.25) * 1.5;
  return (
    <g>
      <SvgCanopyTree x={x} y={y} h={h} fruit="none" f={f} />
      <g transform={`translate(${x}, ${y}) scale(${s}) rotate(${breath.toFixed(2)} 0 -270)`}>
        {[-16, -48, -86, -124, -162, -198].map((ty, i) => {
          const side = i % 2 === 0 ? -1 : 1;
          const tx = side < 0 ? -11 : 8;
          return (
            <path
              key={ty}
              d={`M ${tx} ${ty} L ${tx + side * 7} ${ty - 2.5} L ${tx + side * 0.6} ${ty - 5.5} Z`}
              fill="#5c4030"
            />
          );
        })}
        {MANDAR_SPRAYS.map((sp, i) => (
          <MandarSpray key={i} x={sp.x} y={sp.y} lean={sp.lean} f={f} seed={71 + i * 3} />
        ))}
        {Array.from({ length: 5 }, (_, i) => {
          const drift = noise2D(`vp-petal-${i}`, f * 0.02, i * 0.7) * 7;
          const px = -70 + hash(80 + i) * 140 + drift;
          const py = -160 + hash(90 + i) * 50;
          return (
            <ellipse
              key={i}
              cx={px}
              cy={py}
              rx={2.1}
              ry={3.2}
              fill={i % 2 ? "#e86a52" : "#f0a8a4"}
              opacity={0.55}
              transform={`rotate(${(hash(100 + i) * 50 - 25).toFixed(1)} ${px.toFixed(1)} ${py.toFixed(1)})`}
            />
          );
        })}
      </g>
    </g>
  );
};

/**
 * Mid bank. Depth 0.40 in the sample — not ground-locked.
 * This is the far BANK, grass only. There is one pond, and it is the near
 * water in VedicPondArch, in front of the child. Do not draw a second pond here.
 */
export const VedicPondMid: React.FC<{ y: number; f: number }> = ({ y, f }) => {
  const lip = y - 300;
  const wetBot = y - 24;
  const uid = `vpw${useId().replace(/:/g, "")}`;
  const mist = noise2D("vp-wing-mist", f * 0.018, 0.4) * 5;
  return (
    <g>
      <defs>
        <linearGradient id={uid} gradientUnits="userSpaceOnUse" x1={0} y1={lip + 24} x2={0} y2={wetBot}>
          <stop offset="0%" stopColor="#b4cc86" />
          <stop offset="42%" stopColor="#7eaa58" />
          <stop offset="100%" stopColor="#5c8a3c" />
        </linearGradient>
      </defs>
      {/* Far bank, grass. Wide enough that a push never shows an edge. Not water. */}
      <path
        d={`M -700 ${lip + 22}
          C -200 ${lip - 8}, 240 ${lip + 26}, 640 ${lip + 4}
          C 1040 ${lip - 12}, 1460 ${lip + 16}, 1880 ${lip + 2}
          C 2200 ${lip + 18}, 2440 ${lip - 2}, 2580 ${lip + 10}
          L 2580 ${wetBot + 6}
          C 2000 ${wetBot - 10}, 1280 ${wetBot + 12}, 560 ${wetBot - 6}
          C 80 ${wetBot + 8}, -360 ${wetBot - 4}, -700 ${wetBot + 4} Z`}
        fill={`url(#${uid})`}
      />
      <path
        d={`M -640 ${lip + 18}
          C -220 ${lip - 16}, 160 ${lip + 28}, 520 ${lip - 6}
          C 820 ${lip - 22}, 1180 ${lip + 10}, 1560 ${lip - 8}
          C 1900 ${lip + 16}, 2240 ${lip - 4}, 2520 ${lip + 8}
          L 2520 ${lip + 58}
          C 1900 ${lip + 48}, 1280 ${lip + 36}, 400 ${lip + 64}
          C -80 ${lip + 52}, -400 ${lip + 56}, -640 ${lip + 46} Z`}
        fill="#6e8c58"
        opacity={0.9}
      />
      <path
        d={`M -640 ${lip + 18} C -220 ${lip - 16}, 160 ${lip + 28}, 520 ${lip - 6} C 820 ${lip - 22}, 1180 ${lip + 10}, 1560 ${lip - 8} C 1900 ${lip + 16}, 2240 ${lip - 4}, 2520 ${lip + 8}`}
        fill="none"
        stroke="#c4d4a4"
        strokeWidth={3}
        opacity={0.45}
      />
      {Array.from({ length: 40 }, (_, i) => {
        const x = -580 + i * 76 + (hash(71 + i * 2.7) - 0.5) * 26;
        const h = 7 + hash(74 + i) * 9;
        const lean = (hash(77 + i) - 0.5) * 7 + noise2D(`vp-lip-${i}`, f * 0.04, i) * 1.1;
        return (
          <path
            key={i}
            d={`M ${x.toFixed(1)} ${lip + 8} Q ${(x + lean).toFixed(1)} ${lip - h * 0.45} ${(x + lean * 0.35).toFixed(1)} ${lip - h}`}
            stroke={i % 3 === 0 ? "#9ab56e" : "#5f8444"}
            strokeWidth={1.15}
            fill="none"
            strokeLinecap="round"
          />
        );
      })}

      {/* Ancestral wings, small, on the far bank — left of the ghat and one past its right end. */}
      <g opacity={0.78}>
        <SvgVedicFar x={460} y={lip + 22} s={0.3} />
        <SvgVedicFar x={700} y={lip + 30} s={0.4} />
        <SvgVedicFar x={920} y={lip + 26} s={0.26} />
        <SvgVedicFar x={1720} y={lip + 24} s={0.24} />
      </g>
      <ellipse cx={760 + mist} cy={lip - 10} rx={460} ry={78} fill="#d7ebe4" opacity={0.42} />
      <ellipse cx={1720 + mist * 0.4} cy={lip + 4} rx={160} ry={46} fill="#d7ebe4" opacity={0.32} />

      <SvgPalm x={-50} y={y} h={540} f={f} />
      <MandarTree x={260} y={y} h={520} f={f} />
      <SvgBanana x={1840} y={y} h={330} f={f} />
      <SvgBanana x={1985} y={y + 6} h={230} f={f} />
      <SvgPalm x={2120} y={y - 10} h={490} f={f} flip />
    </g>
  );
};
