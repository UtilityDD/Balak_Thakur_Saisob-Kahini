/**
 * Banana grove — far jungle only.
 * The grove by the Krishnanagar kachari (banana plants, trodden earth path,
 * shade, Balak on the path) is drawn in BananaGroveArch, BananaGroveLife and
 * BananaGroveMid. This file is the skyline: no house, no path, no cow, no people.
 *
 * Far planes match Sample 1 (ridge / pale / dense). Seeds 131, 132, 133.
 * No door and no standing spot here.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const BananaGroveRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={131} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const BananaGrovePale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={132} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const BananaGroveDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={133} buryTrunks />
);
