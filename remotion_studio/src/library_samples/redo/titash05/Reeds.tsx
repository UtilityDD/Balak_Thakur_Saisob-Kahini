/**
 * Reed clumps on the near Titash lip. They stand in the grass just below the
 * waterline. A site whose x falls in a clear (boy, steps, boat) is skipped.
 * Stems differ in height and lean a few degrees. Every third stem has a filled leaf.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../../cinematic/core/anim";
import { nearLip, TITASH } from "./geometry";

const SITES = [0.02, 0.06, 0.36, 0.42, 0.68, 0.78, 0.85, 0.92];

/** Bunched bases. Equal spacing would read as a comb. */
const BUNCH = [-14, -9, -8, -1, 2, 6, 15];

const n = (v: number) => v.toFixed(1);

const blocked = (x: number) => TITASH.clear.some(([lo, hi]) => x >= lo && x <= hi);

/** A long closed blade. The two curves share ends so the shape has area. */
const leafPath = (h: number, side: number, bow: number, width: number) => {
  const y0 = -h * 0.28;
  const yTip = -h * 0.92;
  const midY = (y0 + yTip) * 0.5;
  const rootX = bow * 0.22;
  const belly = rootX + side * width;
  const tipX = bow * 0.3 + side * 1.4;
  return [
    `M ${n(rootX)} ${n(y0)}`,
    `C ${n(belly)} ${n(y0 - h * 0.1)} ${n(rootX + side * width * 0.85)} ${n(midY)} ${n(tipX)} ${n(yTip)}`,
    `C ${n(rootX + side * width * 0.32)} ${n(midY + h * 0.05)} ${n(rootX + side * 1.6)} ${n(y0 + 2)} ${n(rootX)} ${n(y0)}`,
    "Z",
  ].join(" ");
};

const Stem: React.FC<{ i: number; clump: number; f: number }> = ({ i, clump, f }) => {
  const seed = clump * 19 + i * 2.7 + 1;
  const h = 70 + hash(seed + 1.3) * 110;
  const dx = BUNCH[i] + (hash(seed + 4) - 0.5) * 6;
  const dy = hash(seed + 9) * 5;
  const bow = (hash(seed + 2.2) - 0.5) * 11;
  const lean = noise2D("reed", f * 0.05, seed) * 4;
  const stroke = hash(seed + 6) < 0.5 ? "#3f6424" : "#5d8230";
  const stemW = 1.45 + hash(seed + 8) * 0.8;
  return (
    <g transform={`translate(${n(dx)}, ${n(dy)}) rotate(${n(lean)})`}>
      <path
        d={`M 0 0 Q ${n(bow)} ${n(-h * 0.56)} ${n(bow * 0.32)} ${n(-h)}`}
        fill="none"
        stroke={stroke}
        strokeWidth={n(stemW)}
        strokeLinecap="round"
      />
      {i % 3 === 0 ? (
        <path d={leafPath(h, hash(seed + 5) > 0.5 ? 1 : -1, bow, 10 + hash(seed + 7) * 6)} fill="#6f9a3c" />
      ) : null}
    </g>
  );
};

export const TitashReeds: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {SITES.map((u, clump) => {
      const p = nearLip(u);
      if (blocked(p.x)) return null;
      return (
        <g key={u} transform={`translate(${n(p.x)}, ${n(p.y + 8)})`}>
          {Array.from({ length: 7 }, (_, i) => (
            <Stem key={i} i={i} clump={clump} f={f} />
          ))}
        </g>
      );
    })}
  </g>
);
