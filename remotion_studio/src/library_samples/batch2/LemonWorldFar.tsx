/**
 * Lemon courtyard — far jungle only.
 * The open yard of the Medinimandal house (lemon trees, low brick edge,
 * Balak in the shade) is drawn in LemonCourtArch, LemonCourtLife and
 * LemonCourtMid. This file is the skyline: no building, no people, no plate.
 *
 * Far planes match Sample 1 (ridge / pale / dense). Seeds 101, 102, 103.
 * No door and no standing spot here.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const LemonCourtRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={101} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const LemonCourtPale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={102} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const LemonCourtDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={103} buryTrunks />
);
