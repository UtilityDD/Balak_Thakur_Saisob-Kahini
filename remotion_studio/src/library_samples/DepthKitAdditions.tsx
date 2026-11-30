import React from "react";
import { hash } from "../cinematic/core/anim";

/** Filled by the additions agent. Stubs compile so sample worlds can import now. */
export const ClayPots: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`} />
);
export const ClayKolshi: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`} />
);
export const KashReeds: React.FC<{ x: number; y: number; w?: number; f?: number; s?: number }> = ({ x, y, w = 120, f = 0, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`} data-w={w} data-f={f} />
);
export const WaterHyacinth: React.FC<{ x: number; y: number; w?: number; f?: number }> = ({ x, y, w = 160, f = 0 }) => (
  <g transform={`translate(${x}, ${y})`} data-w={w} data-f={f} />
);
export const LilyCluster: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`} data-f={f} />
);
export const WildflowerPatch: React.FC<{ x: number; y: number; s?: number; f?: number; seed?: number }> = ({
  x, y, s = 1, f = 0, seed = 1,
}) => <g transform={`translate(${x}, ${y}) scale(${s})`} data-f={f} data-seed={hash(seed)} />;
