/**
 * Ujanchar lane — verge props only (library batch 3).
 * Mixed flowers (jui, shiuli, tagar, aparajita), one clay kolshi, one hen.
 * No people. The mud wall, bamboo fence, path and do-chala glimpse are
 * UjanLaneArch. VillageYardLife is added by the sample, not drawn here.
 * SVG `<g>` only.
 *
 * `y` is the ground (the sample passes ROOM_GROUND, 930). Every base sits
 * on that line. Arch world x is 0, so the x values below are world x.
 *
 * Kept clear of world x 860–1220 (Balak on the path, UJAN_LANE_STAND
 * local x 1040). Crowns below already include a 2° root sway, so nothing
 * in this file enters that band. There is no door here.
 *
 *   jui         x = -150   s 0.90   crown about x -196…-104
 *   shiuli      x = 80     s 0.88   crown about x 45…115; fallen blooms stay at the foot
 *   tagar       x = 340    s 0.86   crown about x 295…385
 *   aparajita   x = 560    s 0.94   stake and vine about x 530…590
 *   clay kolshi x = 720    base on y, mouth about local y −48, footprint x 696…744
 *   aparajita   x = 1330   s 0.90   about x 1301…1359
 *   hen         x = 1560   s 0.80   feet on y, faces left, pecks in place; body x 1510…1610
 *   jui         x = 1760   s 0.86   crown about x 1720…1800
 *   shiuli      x = 1920   s 0.84   crown about x 1886…1954
 *   tagar       x = 2080   s 0.78   crown about x 2039…2121
 *
 * The imported shrubs breathe 1–2° from the root. This file does not add
 * a second rotation. The pot's lean is settled. The hen does not walk.
 * Seed 191 is the lane life seed (ridge / pale / dense use 191 / 192 / 193).
 * Seed only shifts breeze phase and the pot's settled lean.
 */
import React, { useId } from "react";
import { hash } from "../../cinematic/core/anim";
import { GentleCow } from "../../cinematic/animals/GentleCow";
import { Goat, Hen } from "../../cinematic/life/VillageLife";
import { AparajitaVine, JuiShrub, ShiuliShrub, TagarBush } from "../VillageYardLife";

const INK = "#3A2618";

/** World x of each prop. Bases are on the ground line. All outside 860–1220. */
const AT = {
  juiL: -150,
  shiuliL: 80,
  tagarL: 340,
  vineL: 560,
  pot: 720,
  vineR: 1330,
  hen: 1560,
  juiR: 1760,
  shiuliR: 1920,
  tagarR: 2080,
} as const;

/**
 * One household clay kolshi set down on the verge.
 * Origin is the middle of the base. The shadow stays put; the pot has a
 * settled lean under 1.2°, pivoted at the base, so the belly cannot travel.
 */
const ClayKolshi: React.FC<{ seed: number; uid: string }> = ({ seed, uid }) => {
  const lean = (hash(seed + 4) - 0.5) * 2.2;
  return (
    <g>
      <ellipse cx={2} cy={3.2} rx={20} ry={3.6} fill="#2a1a0c" opacity={0.24} />
      <g transform={`rotate(${lean.toFixed(2)} 0 0)`}>
        <path
          d="M -6.5 -48 C -6.5 -40 -17.5 -36 -17.5 -20 C -17.5 -5 -10 0 0 0 C 10 0 17.5 -5 17.5 -20 C 17.5 -36 6.5 -40 6.5 -48 Z"
          fill={`url(#${uid}-clay)`}
          stroke={INK}
          strokeWidth={0.9}
          strokeLinejoin="round"
        />
        <path
          d="M 2 -44 C 9 -38 13.5 -28 13.5 -18 C 13.5 -8 7 -2 1 0 C 9 -4 12 -12 12 -20 C 12 -32 6 -40 2 -44 Z"
          fill="#8a3c1a"
          opacity={0.32}
        />
        <path
          d="M -13 -28 C -4 -33 5 -33 13 -28"
          stroke="#f0b07a"
          strokeWidth={2}
          fill="none"
          strokeLinecap="round"
          opacity={0.65}
        />
        <path
          d="M -14.5 -18 C -5 -14.5 5 -14.5 14.5 -18"
          stroke="#f6f1e6"
          strokeWidth={2.4}
          fill="none"
          strokeLinecap="round"
          opacity={0.72}
        />
        <path
          d="M -14 -13.5 C -5 -11 5 -11 14 -13.5"
          stroke="#7a3818"
          strokeWidth={0.85}
          fill="none"
          opacity={0.4}
        />
        <path d="M 8 -12 C 11.5 -8 12.5 -4 10.5 -1" stroke="#6a3014" strokeWidth={0.7} fill="none" opacity={0.45} />
        <ellipse cx={0} cy={-49} rx={9.2} ry={2.8} fill="#8d3e1c" stroke={INK} strokeWidth={0.7} />
        <ellipse cx={0} cy={-50.2} rx={5.6} ry={1.5} fill="#3a2214" />
        <ellipse cx={-1.4} cy={-50.6} rx={2} ry={0.45} fill="#d5e8f2" opacity={0.38} />
        <path d="M 5.2 -50.4 L 7.6 -48.2 L 6.4 -47.4" fill="#6a3014" />
      </g>
    </g>
  );
};

export const UjanLaneLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 191 }) => {
  const uid = `ull${useId().replace(/:/g, "")}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${uid}-clay`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e8945a" />
          <stop offset="40%" stopColor="#c4622e" />
          <stop offset="100%" stopColor="#8d3e1c" />
        </linearGradient>
      </defs>

      <g transform={`translate(0 ${y})`}>
        <JuiShrub x={AT.juiL} y={0} s={0.9} f={f} seed={seed} />
        <ShiuliShrub x={AT.shiuliL} y={0} s={0.88} f={f} seed={seed + 2} />
        <TagarBush x={AT.tagarL} y={0} s={0.86} f={f} seed={seed + 4} />
        <AparajitaVine x={AT.vineL} y={0} s={0.94} f={f} seed={seed + 6} />
        <g transform={`translate(${AT.pot} 0)`}>
          <ClayKolshi seed={seed} uid={uid} />
        </g>
        <AparajitaVine x={AT.vineR} y={0} s={0.9} f={f} seed={seed + 8} />
        <JuiShrub x={AT.juiR} y={0} s={0.86} f={f} seed={seed + 10} />
        <ShiuliShrub x={AT.shiuliR} y={0} s={0.84} f={f} seed={seed + 12} />
        <TagarBush x={AT.tagarR} y={0} s={0.78} f={f} seed={seed + 14} />
      </g>

      <Hen x={1360} y={y + 6} s={0.72} lifeF={f} seed={seed + 3} variant={0} flip autoPeck />
      <GentleCow x={880} y={y + 18} s={0.34} f={f} lifeF={f} action="idle" />
      <GentleCow x={1020} y={y - 335} s={0.14} f={f} lifeF={f} action="idle" flip />
      <Goat x={780} y={y + 28} s={0.72} lifeF={f} seed={seed + 9} />
      <g transform={`translate(1160 ${y + 16}) scale(${1.05 + Math.sin(f * 0.08) * 0.02})`}>
        <ellipse cx={4} cy={4} rx={28} ry={6} fill="#1e140c" opacity={0.22} />
        <g transform="scale(-1, 1)">
          <path d="M -8 -28 C -22 -30 -34 -18 -32 -8 C -30 2 -16 4 -6 2 L 16 -2 C 28 -6 30 -16 22 -24 C 16 -30 4 -28 -8 -28 Z" fill="#c4a06a" />
          <path d="M -30 -16 C -38 -28 -18 -34 -12 -22" fill="none" stroke="#8a6238" strokeWidth={3} strokeLinecap="round" />
          <circle cx={-24} cy={-20} r={7} fill="#b89058" />
          <circle cx={-26} cy={-21} r={1.3} fill="#2a1a0c" />
          <path d="M 18 -8 C 30 -4 36 6 28 8" fill="none" stroke="#8a6238" strokeWidth={3} strokeLinecap="round" />
          <path d="M -4 -2 L -6 0 M 4 -4 L 2 0 M 10 -4 L 12 0" stroke="#5c3c24" strokeWidth={1.4} />
        </g>
      </g>
    </g>
  );
};
