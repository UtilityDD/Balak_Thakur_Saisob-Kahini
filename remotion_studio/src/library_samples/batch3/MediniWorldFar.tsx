/**
 * Medinimandal lane — far jungle only.
 * The earth lane beside the ancestral brick-and-cream house (one stretch of
 * wall, one wooden gate, Balak on the lane) is drawn in MediniLaneArch,
 * MediniLaneLife and MediniLaneMid.
 * This file is the skyline: no building, no gate, no people, no pond.
 *
 * Far planes match Sample 1 (ridge / pale / dense). Seeds 181, 182, 183.
 * No standing spot here. MEDINI_STAND lives on the arch.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const MediniLaneRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={181} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const MediniLanePale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={182} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const MediniLaneDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={183} buryTrunks />
);
