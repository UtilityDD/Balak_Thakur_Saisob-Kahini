/**
 * Friend's house — far jungle only.
 * The friend's family home from the ten-rupees story (mud, round bamboo,
 * do-chala thatch, low mud plinth, Charu in the door, Balak on the yard)
 * is drawn in FriendHouseArch, FriendHouseLife and FriendHouseMid.
 * This file is the skyline: no building, no people, no plate.
 *
 * Far planes match Sample 1 (ridge / pale / dense). Seeds 161, 162, 163.
 * No door and no standing spot here.
 */
import React from "react";
import { SvgFarCanopy } from "../SvgNature";

/** Farthest jungle: a hazy ridge, no individual trees. */
export const FriendHouseRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={161} ridgeOnly />
);

/** Pale skyline. Trunks buried so only crowns poke the ridge. */
export const FriendHousePale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={162} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, unique seed. */
export const FriendHouseDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} dense f={f} seed={163} buryTrunks />
);
