/**
 * Gayali haat — far jungle only.
 * The riverbank market (bamboo stalls, cane baskets, cloth awnings,
 * Balak on the market earth) is drawn in GayaliHaatArch, GayaliHaatLife
 * and GayaliHaatMid. The one canal and the country boats live only in
 * the mid file. This file is the skyline: no stalls, no water, no boats,
 * no building, no people, no plate.
 *
 * Far planes match Sample 1 (ridge / pale / dense). Seeds 201, 202, 203.
 * No door and no standing spot here.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const GayaliHaatRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={201} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const GayaliHaatPale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={202} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const GayaliHaatDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={203} buryTrunks />
);
