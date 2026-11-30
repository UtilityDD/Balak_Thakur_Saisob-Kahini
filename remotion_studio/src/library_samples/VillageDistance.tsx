/**
 * The shared middle distance of every outdoor library place: receding fields, three tree lines, and optionally
 * a few far huts, palms and bananas at the sides, so no place has a bare flat band behind it.
 * Parallax layer (not ground-locked); everything runs on below the yard lip.
 */
import React from "react";
import { hash } from "../cinematic/core/anim";
import { FieldBanana } from "./batch2/FieldBanana";
import { FieldLeafMass } from "./batch2/FieldLeafMass";
import { FarHut, HayStack } from "./batch2/FieldWorldMid";
import { CoconutPalm } from "./Sample01Dressing";
import { SvgFarFields } from "./SvgMidGround";

export const VillageDistance: React.FC<{ f: number; seed: number; huts?: boolean }> = ({ f, seed, huts = true }) => (
  <g>
    <SvgFarFields top={404} seed={seed} />
    {Array.from({ length: 15 }, (_, i) => (
      <FieldLeafMass key={`z${i}`} far x={-700 + i * 236 + (hash(seed + i * 5) - 0.5) * 80} y={456 + hash(seed + i * 8) * 12} w={250 + hash(seed + i + 7) * 110} h={46 + hash(seed + i * 3) * 32} f={f} seed={seed * 3 + i * 7} />
    ))}
    {Array.from({ length: 14 }, (_, i) => (
      <FieldLeafMass key={`h${i}`} far x={-640 + i * 250 + (hash(seed + i * 9) - 0.5) * 90} y={512 + hash(seed + i * 4) * 28} w={200 + hash(seed + i + 3) * 130} h={56 + hash(seed + i * 6) * 40} f={f} seed={seed * 5 + i * 11} />
    ))}
    {/* nearer village trees, heavier toward the two sides */}
    {[
      { x: -220, y: 668, w: 560, h: 220 }, { x: 330, y: 634, w: 380, h: 130 }, { x: 900, y: 618, w: 330, h: 104 },
      { x: 1500, y: 636, w: 400, h: 136 }, { x: 2130, y: 670, w: 560, h: 230 },
    ].map((g, i) => <FieldLeafMass key={i} {...g} x={g.x + (hash(seed + i * 13) - 0.5) * 120} f={f} seed={seed * 7 + i * 17} />)}
    {huts && (
      <g>
        <CoconutPalm x={300 + hash(seed) * 120} y={650} h={230} f={f} seed={seed + 1} lean={26} />
        <FarHut x={170 + hash(seed + 2) * 130} y={668} s={0.46} seed={seed + 3} />
        <FieldBanana x={60 + hash(seed + 4) * 80} y={680} h={140} f={f} seed={seed + 5} />
        <CoconutPalm x={1580 + hash(seed + 6) * 140} y={652} h={260} f={f} seed={seed + 7} lean={-30} />
        <FarHut x={1690 + hash(seed + 8) * 150} y={666} s={0.42} seed={seed + 9} round={hash(seed + 10) > 0.5} />
        <HayStack x={1880 + hash(seed + 11) * 90} y={680} s={0.44} />
        <FieldBanana x={1520 + hash(seed + 12) * 80} y={678} h={130} f={f} seed={seed + 13} />
      </g>
    )}
  </g>
);
