/**
 * Opposite bank of the Titash. Two depths of trees, an uneven field,
 * a mud face into the water, and two thatch huts of different sizes.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../../cinematic/core/anim";
import { FieldBanana } from "../../batch2/FieldBanana";
import { FieldLeafMass } from "../../batch2/FieldLeafMass";
import { FarHut } from "../../batch2/FieldWorldMid";
import { CoconutPalm } from "../../Sample01Dressing";
import { GrassTuft } from "../../SampleNature";
import { SvgBambooClump } from "../../SvgMidGround";
import { FAR_HUTS, FAR_PALMS, FAR_X0, FAR_X1, shoreY } from "./geometry";

const r = (n: number) => Math.round(n * 10) / 10;

const samples = (step: number) => {
  const span = FAR_X1 - FAR_X0;
  const n = Math.max(1, Math.round(span / step));
  return Array.from({ length: n + 1 }, (_, i) => FAR_X0 + (span * i) / n);
};

const band = (step: number, hi: (x: number) => number, lo: (x: number) => number) => {
  const xs = samples(step);
  const fwd = xs.map((x) => `L ${r(x)} ${r(lo(x))}`).join(" ");
  const back = [...xs].reverse().map((x) => `L ${r(x)} ${r(hi(x))}`).join(" ");
  return `M ${r(xs[0])} ${r(lo(xs[0]))} ${fwd} ${back} Z`;
};

const skyline = (x: number) => 332 + Math.sin(x * 0.0031 + 0.4) * 18 + noise2D("titash-sky", x * 0.0018, 2) * 22;
const fieldTop = (x: number) => 390 + Math.sin(x * 0.0048) * 12 + noise2D("titash-field", x * 0.0024, 1) * 16;

const MASSES: { x: number; w: number; h: number; back: number; far: boolean; seed: number }[] = [
  { x: 80, w: 340, h: 78, back: 70, far: true, seed: 1 },
  { x: 520, w: 420, h: 96, back: 48, far: true, seed: 2 },
  { x: 1080, w: 380, h: 70, back: 64, far: true, seed: 3 },
  { x: 1680, w: 460, h: 88, back: 40, far: true, seed: 4 },
  { x: 300, w: 260, h: 110, back: 8, far: false, seed: 5 },
  { x: 860, w: 300, h: 120, back: 0, far: false, seed: 6 },
  { x: 1460, w: 280, h: 100, back: 12, far: false, seed: 7 },
  { x: 2060, w: 320, h: 108, back: 4, far: false, seed: 8 },
];

export const TitashFarShore: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <path d={band(56, skyline, (x) => shoreY(x) - 36)} fill="#c5dd9a" opacity={0.85} />
    <path d={band(48, fieldTop, (x) => shoreY(x) - 28)} fill="#8fbe68" />
    <path d={band(40, (x) => shoreY(x) - 46, (x) => shoreY(x) - 10)} fill="#5d8a3c" />
    <path d={band(28, (x) => shoreY(x) - 16, (x) => shoreY(x) + 8)} fill="#6b4e32" />
    {MASSES.filter((m) => m.far).map((m) => (
      <FieldLeafMass key={m.seed} x={m.x} y={shoreY(m.x) - 30 - m.back} w={m.w} h={m.h} f={f} seed={m.seed} far />
    ))}
    {FAR_PALMS.filter((p) => p.back > 20).map((palm) => (
      <CoconutPalm key={palm.seed} x={palm.x} y={shoreY(palm.x) - 16 - palm.back} h={palm.h} f={f} lean={palm.lean} seed={palm.seed} />
    ))}
    {MASSES.filter((m) => !m.far).map((m) => (
      <FieldLeafMass key={m.seed} x={m.x} y={shoreY(m.x) - 12 - m.back} w={m.w} h={m.h} f={f} seed={m.seed + 20} />
    ))}
    <SvgBambooClump x={700} y={shoreY(700) - 6} h={150} f={f} seed={2} />
    <SvgBambooClump x={1980} y={shoreY(1980) - 4} h={120} f={f} seed={6} />
    <FieldBanana x={400} y={shoreY(400) - 8} h={130} f={f} seed={3} />
    <FieldBanana x={1500} y={shoreY(1500) - 6} h={110} f={f} seed={9} />
    {FAR_HUTS.map((hut, i) => (
      <FarHut key={hut.x} x={hut.x} y={shoreY(hut.x) - 18} s={i === 0 ? 0.5 : 0.34} seed={20 + i * 9} round={i === 1} />
    ))}
    {FAR_PALMS.filter((p) => p.back <= 20).map((palm) => (
      <CoconutPalm key={palm.seed} x={palm.x} y={shoreY(palm.x) - 14 - palm.back} h={palm.h} f={f} lean={palm.lean} seed={palm.seed} />
    ))}
    {[140, 480, 820, 1180, 1560, 2040, 2400].map((x, i) => (
      <GrassTuft key={x} x={x} y={shoreY(x) - 4} s={0.42 + hash(i + 3) * 0.2} f={f} seed={40 + i * 5} />
    ))}
  </g>
);
