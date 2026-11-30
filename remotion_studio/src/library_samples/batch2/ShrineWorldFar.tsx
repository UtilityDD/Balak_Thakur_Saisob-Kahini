/**
 * Vedic shrine — far jungle only (inner-quarter shrine of the Medinimandal house).
 * Ridge / pale / dense match Sample 1's horizon stack. Seeds 91, 92, 93.
 * No building, no niche, no people. The opening lives in VedicShrineArch.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const VedicShrineRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={91} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const VedicShrinePale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={92} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const VedicShrineDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={93} buryTrunks />
);
