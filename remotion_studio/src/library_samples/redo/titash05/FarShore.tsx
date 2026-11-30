/**
 * Titash opposite bank only: pale field, grass lip, mud face.
 * Palms and two huts stand on the mud. No water, no ripples, no near-bank grass.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../../cinematic/core/anim";
import { FieldBanana } from "../../batch2/FieldBanana";
import { CoconutPalm } from "../../Sample01Dressing";
import { GrassTuft } from "../../SampleNature";
import { SvgBambooClump } from "../../SvgMidGround";
import { FAR_X0, FAR_X1, shoreY, TITASH } from "./geometry";

const r = (n: number) => Math.round(n * 10) / 10;

const samples = (step: number) => {
  const span = FAR_X1 - FAR_X0;
  const n = Math.max(1, Math.round(span / step));
  return Array.from({ length: n + 1 }, (_, i) => ({ i, x: FAR_X0 + (span * i) / n }));
};

/** Closed band. `hi` is the upper edge, `lo` the lower edge. */
const band = (step: number, hi: (x: number, i: number) => number, lo: (x: number, i: number) => number) => {
  const pts = samples(step);
  const start = pts[0];
  const alongLo = pts
    .slice(1)
    .map((p) => `L ${r(p.x)} ${r(lo(p.x, p.i))}`)
    .join(" ");
  const backHi = [...pts]
    .reverse()
    .map((p) => `L ${r(p.x)} ${r(hi(p.x, p.i))}`)
    .join(" ");
  return `M ${r(start.x)} ${r(lo(start.x, start.i))} ${alongLo} ${backHi} Z`;
};

/** Gentle skyline of the far field, around y = 300. */
const fieldTop = (x: number) =>
  300 + noise2D("titash-far-field", x * 0.003, 2) * 12 + Math.sin(x * 0.0055 + 0.6) * 8;

/** Grass lip. Bottom sits on shoreY-16 and bumps downward onto the mud. */
const grassTop = (x: number, i: number) => shoreY(x) - 54 + (hash(i * 19 + 2) - 0.5) * 16;
const grassBottom = (x: number, i: number) => shoreY(x) - 16 + hash(i * 29 + 7) * 9;

/**
 * Small mud hut with a do-chala. `x` is the middle of the front.
 * The base is shoreY-4 at that x and at both ends, so the wall follows the bank.
 */
const FarBankHut: React.FC<{ x: number; w: number }> = ({ x, w }) => {
  const baseAt = (px: number) => shoreY(px) - 4;
  const L = x - w / 2;
  const R = x + w / 2;
  const wallH = w * 0.48;
  const rise = w * 0.3;
  const eave = w * 0.09;
  const yL = baseAt(L);
  const yC = baseAt(x);
  const yR = baseAt(R);
  const topL = yL - wallH;
  const topC = yC - wallH;
  const topR = yR - wallH;
  const ridge = (topL + topR) / 2 - rise;
  const doorW = w * 0.18;
  const doorH = wallH * 0.58;
  const dL = x - doorW / 2;
  const dR = x + doorW / 2;
  const shade = w * 0.2;
  const sX = R - shade;
  const along = (sX - x) / (R - x);
  const sY = yC + (yR - yC) * along;
  const sTop = topC + (topR - topC) * along;
  return (
    <g>
      <path
        d={`M ${r(L)} ${r(yL + 2)} Q ${r(x)} ${r(yC + 5)} ${r(R)} ${r(yR + 2)}`}
        fill="none"
        stroke="#3a2a18"
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.28}
      />
      <path
        d={`M ${r(L)} ${r(yL)} L ${r(x)} ${r(yC)} L ${r(R)} ${r(yR)} L ${r(R)} ${r(topR)} L ${r(x)} ${r(topC)} L ${r(L)} ${r(topL)} Z`}
        fill="#c9aa78"
      />
      <path d={`M ${r(sX)} ${r(sY)} L ${r(R)} ${r(yR)} L ${r(R)} ${r(topR)} L ${r(sX)} ${r(sTop)} Z`} fill="#b59466" />
      <path
        d={`M ${r(dL)} ${r(baseAt(dL))} L ${r(dR)} ${r(baseAt(dR))} L ${r(dR)} ${r(baseAt(dR) - doorH)} L ${r(dL)} ${r(baseAt(dL) - doorH)} Z`}
        fill="#3a2416"
      />
      <path
        d={`M ${r(L - eave * 0.25)} ${r(topL - 1)} L ${r(x)} ${r(ridge - w * 0.035)} L ${r(R + eave * 0.15)} ${r(topR + 1)} L ${r(R - eave * 0.15)} ${r(topR + w * 0.04)} L ${r(x)} ${r(ridge + w * 0.05)} L ${r(L + eave * 0.1)} ${r(topL + w * 0.03)} Z`}
        fill="#5e3c22"
      />
      <path
        d={`M ${r(L - eave)} ${r(topL + w * 0.04)} L ${r(x)} ${r(ridge + w * 0.045)} L ${r(R + eave)} ${r(topR + w * 0.055)} L ${r(R + eave * 0.35)} ${r(topR + w * 0.11)} L ${r(x)} ${r(ridge + w * 0.12)} L ${r(L - eave * 0.3)} ${r(topL + w * 0.09)} Z`}
        fill="#7a5230"
      />
      {Array.from({ length: 6 }, (_, i) => {
        const t = (i + 1) / 7;
        const bx = L - eave * 0.15 + (R - L + eave * 1.3) * t;
        const by = topL + (topR - topL) * t + w * 0.07;
        const tx = x + (bx - x) * 0.16;
        const ty = ridge + w * 0.07 + (hash(i * 5 + w) - 0.5) * 2;
        return (
          <path
            key={i}
            d={`M ${r(tx)} ${r(ty)} L ${r(bx)} ${r(by)}`}
            stroke={i % 2 ? "#8d6238" : "#4e3218"}
            strokeWidth={1.15}
            opacity={0.65}
          />
        );
      })}
      <path
        d={`M ${r(L + w * 0.12)} ${r(topL - rise * 0.42)} Q ${r(x)} ${r(ridge + w * 0.05)} ${r(R - w * 0.1)} ${r(topR - rise * 0.38)}`}
        fill="none"
        stroke="#4a3018"
        strokeWidth={Math.max(1.6, w * 0.016)}
        strokeLinecap="round"
      />
    </g>
  );
};

const TUFT_X = [80, 390, 680, 980, 1320, 1540, 1980, 2260];

export const TitashFarShore: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <path d={band(48, fieldTop, (x) => shoreY(x) - 40)} fill="#97c46e" />
    <path d={band(70, grassTop, grassBottom)} fill="#5d8a3c" />
    <path d={band(32, (x) => shoreY(x) - 18, (x) => shoreY(x) + 2)} fill="#6a4e34" />
    {TUFT_X.map((x, i) => (
      <GrassTuft key={x} x={x} y={shoreY(x) - 6} s={0.45} f={f} seed={40 + i * 5} />
    ))}
    {TITASH.farPalms.map((palm) => (
      <CoconutPalm
        key={palm.seed}
        x={palm.x}
        y={shoreY(palm.x) - 10}
        h={palm.h}
        f={f}
        lean={palm.lean}
        seed={palm.seed}
      />
    ))}
    <SvgBambooClump x={980} y={shoreY(980) - 4} h={210} f={f} seed={2} />
    <SvgBambooClump x={2060} y={shoreY(2060) - 2} h={170} f={f} seed={6} />
    <FieldBanana x={460} y={shoreY(460) - 6} h={170} f={f} seed={3} />
    <FieldBanana x={1320} y={shoreY(1320) - 4} h={150} f={f} seed={9} />
    <FarBankHut x={TITASH.farHutX} w={150} />
    <FarBankHut x={1760} w={108} />
  </g>
);
