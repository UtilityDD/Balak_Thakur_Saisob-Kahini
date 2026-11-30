/**
 * Near bank of the Titash. Grass fills below the near lip. The wet edge is a
 * thin stroke on that lip. Brown earth is only two short aprons: one under
 * the steps, one under the boat.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../../cinematic/core/anim";
import { nearLip } from "./geometry";

const X0 = -700;
const X1 = 2900;
const BOTTOM = 1160;
/** Grass overlaps the lip by this much so the water join has no gap. */
const OVERLAP = 14;
const LIP_STEPS = 12;

const fmt = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;

/**
 * Top of the bank, left to right. Wings run out to the frame at the overlapped
 * height of each lip end. Between them the edge is nearLip(u), u = 0..1.
 */
const grassTop = () => {
  const left = nearLip(0);
  const right = nearLip(1);
  const pts = [{ x: X0, y: left.y - OVERLAP }];
  for (let i = 0; i <= LIP_STEPS; i++) {
    const p = nearLip(i / LIP_STEPS);
    pts.push({ x: p.x, y: p.y - OVERLAP });
  }
  pts.push({ x: X1, y: right.y - OVERLAP });
  return pts;
};

/** Close a top edge down the right, along y = BOTTOM, and up the left. */
const closedDown = (top: { x: number; y: number }[]) =>
  `M ${top.map((p) => fmt(p.x, p.y)).join(" L ")} L ${X1} ${BOTTOM} L ${X0} ${BOTTOM} Z`;

/** Irregular mud patch. rx and ry are half the width and height. */
const apronD = (cx: number, cy: number, rx: number, ry: number, seed: string) => {
  const n = 12;
  const ring = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const jx = 1 + noise2D(seed, Math.cos(a) * 2.2, i * 0.15) * 0.11;
    const jy = 1 + noise2D(`${seed}-y`, Math.sin(a) * 2.2, i * 0.17) * 0.11;
    const kick = (hash(i * 19.7 + rx) - 0.5) * 0.05;
    return {
      x: cx + Math.cos(a) * rx * (jx + kick),
      y: cy + Math.sin(a) * ry * (jy - kick),
    };
  });
  const mid = (i: number) => {
    const a = ring[i];
    const b = ring[(i + 1) % n];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  };
  let d = `M ${fmt(mid(n - 1).x, mid(n - 1).y)}`;
  for (let i = 0; i < n; i++) {
    const m = mid(i);
    d += ` Q ${fmt(ring[i].x, ring[i].y)} ${fmt(m.x, m.y)}`;
  }
  return `${d} Z`;
};

/** Lighter grass along the bottom of the bank, top edge near y = 1000. */
const bandTop = () =>
  Array.from({ length: LIP_STEPS + 1 }, (_, i) => {
    const x = X0 + ((X1 - X0) * i) / LIP_STEPS;
    const y = 1000 + noise2D("titash-near-band", x * 0.0022, 0.6) * 12 + (hash(i * 8 + 2) - 0.5) * 6;
    return { x, y };
  });

export const TitashNearGround: React.FC = () => {
  const lip = Array.from({ length: LIP_STEPS + 1 }, (_, i) => {
    const p = nearLip(i / LIP_STEPS);
    return fmt(p.x, p.y);
  });
  return (
    <g>
      <path d={closedDown(grassTop())} fill="#7aaa46" />
      <path d={closedDown(bandTop())} fill="#93c15e" />
      <path d={`M ${lip.join(" L ")}`} fill="none" stroke="#243228" strokeWidth={7} opacity={0.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d={apronD(1160, 790, 120, 28, "titash-steps-apron")} fill="#9a7044" />
      <path d={apronD(1720, 870, 190, 40, "titash-boat-apron")} fill="#8d6840" />
    </g>
  );
};
