/**
 * Vedic-house kitchen — far jungle only.
 * The cook-room (mud walls, clay chulha, kolshi, Charu at the stove,
 * Balak in the doorway) is drawn in KitchenArch, KitchenLife and
 * KitchenMid. This file is the skyline: no building, no people, no plate.
 *
 * Far planes match Sample 1 (ridge / pale / dense). Seeds 111, 112, 113.
 * No door and no standing spot here.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const KitchenRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={111} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const KitchenPale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={112} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const KitchenDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={113} buryTrunks />
);
