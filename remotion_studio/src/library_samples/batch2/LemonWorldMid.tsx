/**
 * Lemon courtyard — mid trees only.
 * Open yard of the Medinimandal house: two or three lemon trees in fruit,
 * earth under them, one banana at the west side. Not a house (LemonCourtArch),
 * not people, not a pond, not a painted orchard.
 *
 * `y` is the ground line for this layer. Bases sit on it, or a little above it
 * when the tree is the far edge of the yard. `f` is passed through so crowns
 * and the banana breathe with the same gust as SvgCanopyTree.
 *
 * Keep the standing gap clear. World x 900–1240 is empty: no trunk, no crown,
 * no earth disc. Balak stands in that shade, about world x 1070, feet on `y`.
 * The west shade-lemon (trunk 610) ends near world x 743, so he is beside the
 * crown, not inside it. No door on this layer.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { SvgBanana, SvgCanopyTree } from "../SvgNature";

type FruitSpot = { cx: number; cy: number; rot: number };

/** Crown-local lemons. They sit inside SvgCanopyTree's green (about x −70…70, y −320…−240). */
const FRUIT_FAR: FruitSpot[] = [
  { cx: -58, cy: -292, rot: -16 },
  { cx: -22, cy: -314, rot: 8 },
  { cx: 16, cy: -270, rot: 14 },
  { cx: 48, cy: -290, rot: -10 },
  { cx: -34, cy: -254, rot: 18 },
  { cx: 28, cy: -306, rot: -6 },
];

const FRUIT_SHADE: FruitSpot[] = [
  { cx: -62, cy: -286, rot: -20 },
  { cx: -30, cy: -312, rot: 6 },
  { cx: 4, cy: -268, rot: 12 },
  { cx: 40, cy: -296, rot: -14 },
  { cx: 62, cy: -258, rot: 16 },
  { cx: -46, cy: -250, rot: -8 },
  { cx: 18, cy: -318, rot: 4 },
  { cx: -8, cy: -244, rot: 22 },
];

const FRUIT_EAST: FruitSpot[] = [
  { cx: -54, cy: -300, rot: 10 },
  { cx: -16, cy: -272, rot: -18 },
  { cx: 22, cy: -314, rot: 8 },
  { cx: 56, cy: -278, rot: -12 },
  { cx: -40, cy: -248, rot: 15 },
  { cx: 8, cy: -292, rot: -4 },
  { cx: 36, cy: -252, rot: 20 },
];

/** One small lemon: yellow body, pale highlight, green calyx. Drawn in crown-local units. */
const LemonFruit: React.FC<FruitSpot> = ({ cx, cy, rot }) => (
  <g transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
    <ellipse cx={0} cy={0.5} rx={4.5} ry={6.3} fill="#c99216" />
    <ellipse cx={0} cy={0} rx={4.1} ry={5.7} fill="#f2d04a" />
    <ellipse cx={-1.15} cy={-2} rx={1.35} ry={1.85} fill="#fff6c4" opacity={0.78} />
    <ellipse cx={0} cy={-6} rx={1.55} ry={0.85} fill="#3e782c" />
  </g>
);

/**
 * A courtyard lemon: the shared canopy tree, plus fruit locked to its gust.
 * SvgCanopyTree has mango and jamun only, so the lemons are drawn here.
 * Packed earth is an oval under the trunk, not a grass plate.
 */
const LemonTree: React.FC<{
  x: number;
  y: number;
  h: number;
  f: number;
  fruit: FruitSpot[];
}> = ({ x, y, h, f, fruit }) => {
  const s = h / 480;
  const seed = x * 0.008;
  const w = noise2D(`w-${seed}`, f * 0.055, 0.2) + noise2D(`g-${seed}`, f * 0.09, 0) * 0.7;
  return (
    <g>
      <ellipse cx={x} cy={y + 8} rx={62 * s} ry={13 * s} fill="#6e4c32" opacity={0.32} />
      <ellipse cx={x - 10 * s} cy={y + 5} rx={30 * s} ry={7 * s} fill="#c6a36e" opacity={0.3} />
      <SvgCanopyTree x={x} y={y} h={h} fruit="none" f={f} />
      <g transform={`translate(${x}, ${y}) scale(${s}) rotate(${(w * 1.1).toFixed(2)}) translate(${(w * 2).toFixed(2)}, 0)`}>
        {fruit.map((spot, i) => (
          <LemonFruit key={i} cx={spot.cx} cy={spot.cy} rot={spot.rot} />
        ))}
      </g>
    </g>
  );
};

/**
 * Far edge of the yard, then the side banana, then the nearer shade tree.
 * Crowns stay outside world x 900–1240 (west crown ends near 743, east crown
 * starts near 1450). Standing spot: world x 1070, feet on `y`.
 */
export const LemonCourtMid: React.FC<{ y: number; f: number }> = ({ y, f }) => (
  <g>
    <LemonTree x={80} y={y - 40} h={400} f={f} fruit={FRUIT_FAR} />
    <LemonTree x={1600} y={y - 18} h={450} f={f} fruit={FRUIT_EAST} />
    <SvgBanana x={-240} y={y - 10} h={270} f={f} />
    <LemonTree x={610} y={y - 2} h={420} f={f} fruit={FRUIT_SHADE} />
  </g>
);
