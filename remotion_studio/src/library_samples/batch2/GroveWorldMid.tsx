/**
 * Banana grove — the wall of the bagan behind the path.
 * Drawn SVG plants: a tall stem, broad leaves, a bunch and a purple flower.
 * One drawn shade tree at the right. No image props.
 *
 * `y` is ROOM_GROUND. Bases are lifted so the row sits behind the boy.
 */
import React from "react";
import { DrawnBanana, DrawnShadeTree } from "../SvgGrove";

type Plant = { x: number; h: number; lift: number; flip?: boolean; seed: number; opacity?: number };

const WALL: Plant[] = [
  { x: -200, h: 340, lift: 80, flip: true, seed: 1, opacity: 0.78 },
  { x: 40, h: 400, lift: 55, seed: 2, opacity: 0.86 },
  { x: 280, h: 320, lift: 90, flip: true, seed: 3, opacity: 0.74 },
  { x: 500, h: 460, lift: 40, seed: 4 },
  { x: 720, h: 380, lift: 64, flip: true, seed: 5, opacity: 0.9 },
  { x: 940, h: 440, lift: 48, seed: 6 },
  { x: 1160, h: 400, lift: 58, flip: true, seed: 7, opacity: 0.92 },
  { x: 1380, h: 470, lift: 36, seed: 8 },
  { x: 1600, h: 360, lift: 70, flip: true, seed: 9, opacity: 0.88 },
  { x: 1820, h: 430, lift: 44, seed: 10 },
  { x: 2040, h: 340, lift: 76, flip: true, seed: 11, opacity: 0.8 },
  { x: 2260, h: 390, lift: 52, seed: 12 },
];

export const BananaGroveMid: React.FC<{ y: number; f: number }> = ({ y, f }) => (
  <g>
    {WALL.map((p) => (
      <DrawnBanana
        key={p.seed}
        x={p.x}
        y={y - p.lift}
        h={p.h}
        f={f}
        seed={p.seed}
        flip={p.flip}
        opacity={p.opacity ?? 1}
      />
    ))}
    <DrawnShadeTree x={2140} y={y - 24} h={520} f={f} seed={20} />
  </g>
);
