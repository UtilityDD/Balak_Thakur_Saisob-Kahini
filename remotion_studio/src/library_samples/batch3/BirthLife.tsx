/**
 * BirthRoomLife — quiet props outside the Ujanchar birth room.
 * A folded cotton cloth, one small clay bowl, and mixed flowers
 * (jui, shiuli, tagar). Props and plants only. No people. SVG <g> only.
 *
 * The room itself (mud, barred window, charpai, clay lamp, water kolshi)
 * is BirthRoomArch. This file is not translated. `y` is the yard line
 * (pass ROOM_GROUND). Every base sits on it.
 *
 * Arch origin is world x 240. Balak stands in the doorway and Charu
 * stands on the floor inside world x 540–1240. Nothing in this file
 * enters that band. Plants breathe inside the shrubs (about 1.7° from
 * the root). The cloth and the bowl stay put. Seed 171.
 *
 *   jui      world x -100, span about -134..-66
 *   tagar    world x 16,   span about -12..44
 *   cloth    world x 1328, span 1296..1361
 *   bowl     world x 1406, span 1389..1424
 *   shiuli   world x 1948, span about 1920..1976
 *   tagar    world x 2064, span about 2040..2088
 */
import React, { useId } from "react";
import { hash } from "../../cinematic/core/anim";
import { JuiShrub, ShiuliShrub, TagarBush } from "../VillageYardLife";

const INK = "#3A2618";

/** World x of each prop. Bases are on the ground line. All spans sit outside 540–1240. */
const AT = {
  jui: -100,
  tagar: 16,
  cloth: 1328,
  bowl: 1406,
  shiuli: 1948,
  tagarEast: 2064,
} as const;

/**
 * Folded undyed cotton, set down on the earth. (0, 0) is the ground
 * under the middle. Local x stays inside -31..31. It does not move.
 */
const FoldedCloth: React.FC<{ seed: number }> = ({ seed }) => {
  const lay = (hash(seed + 3) - 0.5) * 1.2;
  return (
    <g transform={`rotate(${lay.toFixed(2)})`}>
      <ellipse cx={1} cy={3} rx={32} ry={4.6} fill="#1c140c" opacity={0.18} />
      <path
        d="M -31 1.2 L 29 0.2 L 31 -7.4 L -29 -6.2 Z"
        fill="#efe4cc"
        stroke={INK}
        strokeWidth={0.6}
        strokeLinejoin="round"
      />
      <path d="M -29 -5.6 L 30 -6.6 L 28.4 -0.2 L -27.6 0.6 Z" fill="#d9c8a4" opacity={0.5} />
      <path d="M -28 0.4 L 28 -0.2" stroke="#6e5438" strokeWidth={1.05} opacity={0.72} />
      <path
        d="M -30 -6.4 L 30 -7.6 L 27 -14.6 L -32 -13.2 Z"
        fill="#f7f1e4"
        stroke={INK}
        strokeWidth={0.55}
        strokeLinejoin="round"
      />
      <path d="M -32 -13.2 L 27 -14.6 L 27.2 -12.8 L -31.4 -11.6 Z" fill="#6e5438" opacity={0.78} />
      <path d="M -18 -12.2 L -16.2 -0.6" stroke="#cbb892" strokeWidth={0.55} opacity={0.75} />
      <path d="M 2 -13.4 L 4.2 -0.8" stroke="#cbb892" strokeWidth={0.5} opacity={0.65} />
      <path d="M 14 -13.8 L 16 -0.6" stroke="#e7d7b4" strokeWidth={0.45} opacity={0.55} />
      <path
        d="M -18 -11.6 Q -2 -13.4 12 -12.2"
        stroke="#fffaf2"
        strokeWidth={0.7}
        fill="none"
        opacity={0.5}
      />
    </g>
  );
};

/**
 * One small household clay bowl. (0, 0) is the ground under the middle.
 * Mouth about local y -11. Local x stays inside -17..17. Empty, no flame.
 */
const ClayBowl: React.FC<{ seed: number; uid: string }> = ({ seed, uid }) => {
  const lean = (hash(seed + 6) - 0.5) * 1.4;
  return (
    <g transform={`rotate(${lean.toFixed(2)})`}>
      <ellipse cx={1} cy={2.6} rx={17} ry={3.3} fill="#1c140c" opacity={0.22} />
      <path
        d="M -16 -4 C -17 -1.2 -15 0 0 0 C 15 0 17 -1.2 16 -4 L 14 -9 C 12 -11 -12 -11 -14 -9 Z"
        fill={`url(#${uid}-clay)`}
        stroke={INK}
        strokeWidth={0.7}
        strokeLinejoin="round"
      />
      <path
        d="M 2 -9 C 8 -8 12 -6.2 13 -4 C 12 -2 8 -0.6 2 -0.2 C 9 -1.4 12 -3.2 12 -5.2 C 10 -7.4 6 -8.6 2 -9 Z"
        fill="#8d3e1c"
        opacity={0.34}
      />
      <path
        d="M -11 -7.2 Q -4 -8.6 2 -7.6"
        stroke="#f0b07a"
        strokeWidth={1.15}
        fill="none"
        strokeLinecap="round"
        opacity={0.7}
      />
      <ellipse cx={0} cy={-10.2} rx={15.4} ry={3.2} fill="#c46a38" stroke={INK} strokeWidth={0.6} />
      <ellipse cx={0} cy={-10.6} rx={11.2} ry={2} fill="#3a2214" />
      <ellipse cx={-2.4} cy={-10.9} rx={3.4} ry={0.45} fill="#e8c8a4" opacity={0.35} />
      <path d="M -14 -2.2 Q 0 1.2 14 -2" stroke="#7a3818" strokeWidth={0.7} fill="none" opacity={0.4} />
    </g>
  );
};

export const BirthRoomLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 171 }) => {
  const uid = `brl${useId().replace(/:/g, "")}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${uid}-clay`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e8945a" />
          <stop offset="46%" stopColor="#c4622e" />
          <stop offset="100%" stopColor="#8d3e1c" />
        </linearGradient>
      </defs>

      <JuiShrub x={AT.jui} y={y} s={0.88} f={f} seed={seed + 1} />
      <TagarBush x={AT.tagar} y={y} s={0.82} f={f} seed={seed + 5} />
      <g transform={`translate(${AT.cloth} ${y})`}>
        <FoldedCloth seed={seed} />
      </g>
      <g transform={`translate(${AT.bowl} ${y})`}>
        <ClayBowl seed={seed} uid={uid} />
      </g>
      <ShiuliShrub x={AT.shiuli} y={y} s={0.84} f={f} seed={seed + 9} />
      <TagarBush x={AT.tagarEast} y={y} s={0.76} f={f} seed={seed + 13} />
    </g>
  );
};
