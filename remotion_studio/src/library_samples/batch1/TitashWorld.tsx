/**
 * Titash bank world — far jungle and the trees on the far shore (STO-25).
 * Ujanchar river: three hazy canopy planes, then river palms and one banana.
 * Not the Padma, no steamer, no hut (that is TitashArch), no people.
 *
 * Canopy seeds 81 / 82 / 83 are ridge, pale, dense. Only the ridge is ridgeOnly.
 * Dense sits just above the river the sample draws (water top 508 when the
 * ground is ROOM_GROUND), so the far bank meets the water.
 *
 * Mid bases use the caller's ground `y`, lifted to the far shore (y − 448).
 * At ROOM_GROUND that shore is y = 482, above the door head (ground − 400 = 530)
 * and just above the water. Trunks stay outside world x 200–1400, so they do
 * not stand in the hut (TitashArch origin world x = 80) or on the open bank
 * where the boy stands (world x ≈ 1180).
 */
import React from "react";
import { SvgBambooClump } from "../SvgMidGround";
import { SvgBanana, SvgCanopyTree, SvgFarCanopy, SvgPalm } from "../SvgNature";

/** Farthest jungle: a ridge only, almost no single trees. */
export const TitashRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={81} ridgeOnly />
);

/** Pale far canopy. Trunks buried; only crowns break the skyline. */
export const TitashPale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={268} f={f} seed={82} buryTrunks />
);

/** Nearer far bank. Wind reads here; the mass still meets the river. */
export const TitashDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={392} dense f={f} seed={83} buryTrunks />
);

/**
 * River palms and one banana on the far shore, with a mango and a bamboo
 * clump at the wings. `y` is the near-bank ground line.
 */
export const TitashMid: React.FC<{ y: number; f: number }> = ({ y, f }) => {
  const shore = y - 448;
  return (
    <g>
      <SvgPalm x={-520} y={shore} h={312} f={f} />
      <SvgPalm x={-250} y={shore + 8} h={268} f={f} flip />
      <SvgCanopyTree x={-70} y={shore + 4} h={336} fruit="mango" f={f} />
      <SvgPalm x={1520} y={shore + 6} h={348} f={f} />
      <SvgBanana x={1704} y={shore + 10} h={228} f={f} />
      <SvgPalm x={1916} y={shore - 4} h={372} f={f} flip />
      <SvgBambooClump x={2124} y={shore + 6} h={220} f={f} seed={84} />
      <SvgPalm x={2268} y={shore + 12} h={264} f={f} />
    </g>
  );
};
