/**
 * Dheki shed — far jungle only.
 * The pounding shed under a mango (open sides, bamboo posts, a low
 * split-bamboo roof, one wooden dheki, earth floor) is drawn in
 * DhekiShedArch, DhekiShedLife and DhekiShedMid. This file is the skyline:
 * no shed, no mango, no people.
 *
 * Far planes match Sample 1 (ridge / pale / dense). Seeds 151, 152, 153.
 * No door and no standing spot here.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const DhekiShedRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={151} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const DhekiShedPale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={152} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const DhekiShedDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={153} buryTrunks />
);
