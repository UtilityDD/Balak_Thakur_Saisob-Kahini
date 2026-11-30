/**
 * Vedic house world — Medinimandal ancestral garden, far jungle and side groves.
 * Terracotta house, cream bands and the round brick arches live in VedicHouseArch.
 * This file is skyline and trees only: no building, no people, no painted plate.
 *
 * Far planes match Sample 1's stack (ridge / pale / dense) with seeds 61, 62, 63.
 * Mid trees flank the house. The sample puts the arch at world x=60 and Balak in
 * the main opening near world x=1000 (keepClear 860–1320). Crowns stay outside
 * world x ≈ 120–1500 so they do not cover that arch.
 */
import React from "react";
import { SvgBambooClump } from "../SvgMidGround";
import { SvgBanana, SvgCanopyTree, SvgFarCanopy, SvgPalm } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const VedicHouseRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={61} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const VedicHousePale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={62} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const VedicHouseDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={63} buryTrunks />
);

/**
 * Side groves on the ground line `y`. West pair and east mango/palm stay beside
 * the plinth; the gap between them is the main arch and the veranda.
 */
export const VedicHouseMid: React.FC<{ y: number; f: number }> = ({ y, f }) => (
  <g>
    <SvgBambooClump x={-400} y={y - 18} h={500} f={f} seed={610} />
    <SvgBanana x={-270} y={y - 8} h={280} f={f} />
    <SvgPalm x={-180} y={y} h={560} f={f} />
    <SvgPalm x={-36} y={y} h={400} f={f} flip />

    <SvgBanana x={1600} y={y - 6} h={250} f={f} />
    <SvgCanopyTree x={1780} y={y} h={480} fruit="mango" f={f} />
    <SvgPalm x={2000} y={y} h={540} f={f} />
    <SvgBambooClump x={2180} y={y - 14} h={420} f={f} seed={611} />
  </g>
);
