/**
 * Ujanchar lane — far jungle only.
 * The humble village lane (mud wall, bamboo fence, a glimpse of do-chala,
 * earth path, Balak on the path) is drawn in UjanLaneArch, UjanLaneLife
 * and UjanLaneMid. This file is the skyline: no wall, no fence, no house,
 * no people, no paved road.
 *
 * Far planes match Sample 1 (ridge / pale / dense). Seeds 191, 192, 193.
 * No standing spot here. UJAN_LANE_STAND lives on the arch.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const UjanLaneRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={191} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const UjanLanePale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={192} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const UjanLaneDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={193} buryTrunks />
);
