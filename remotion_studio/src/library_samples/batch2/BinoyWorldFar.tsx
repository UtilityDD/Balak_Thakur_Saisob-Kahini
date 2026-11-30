/**
 * Binoy house — far jungle only.
 * The smaller village house (mud, round bamboo posts, do-chala thatch,
 * low mud plinth; Binoy in the door, Balak on the yard) is drawn in
 * BinoyHouseArch, BinoyHouseLife and BinoyHouseMid. This file is the
 * skyline: no building, no people, no plate.
 *
 * Far planes match Sample 1 (ridge / pale / dense). Seeds 121, 122, 123.
 * No door and no standing spot here.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const BinoyHouseRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={121} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const BinoyHousePale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={122} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const BinoyHouseDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={123} buryTrunks />
);
