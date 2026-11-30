/**
 * Birth room — far jungle only.
 * The quiet inner room of the Ujanchar house (mud, one small barred
 * window, a wooden charpai, a clay lamp, a water kolshi; Balak in the
 * doorway, Charu on the same floor beside the bed) is drawn in
 * BirthRoomArch, BirthRoomLife and BirthRoomMid. This file is the
 * skyline: no building, no people, no plate.
 *
 * Far planes match Sample 1 (ridge / pale / dense). Seeds 171, 172, 173.
 * No door and no standing spot here.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const BirthRoomRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={171} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const BirthRoomPale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={172} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const BirthRoomDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={173} buryTrunks />
);
