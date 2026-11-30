/**
 * Playing field — far jungle only (the Ujanchar field).
 * Open skyline behind the grass: no stadium, no steel goal, no painted pitch.
 * Ridge / pale / dense match Sample 1's horizon stack. Seeds 141, 142, 143.
 * No building, no people. The two side trees and the mid-field standing spot
 * live in PlayingFieldArch, PlayingFieldLife and PlayingFieldMid.
 * No door and no standing spot here.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const PlayingFieldRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={141} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const PlayingFieldPale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={142} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const PlayingFieldDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={143} buryTrunks />
);
