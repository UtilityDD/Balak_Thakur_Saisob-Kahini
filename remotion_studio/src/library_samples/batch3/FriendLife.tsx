/**
 * FriendHouseLife — yard dressing for the friend's family house
 * (the ten-rupees story). Props and one hen. No people.
 *
 * The mud house, the door, the plinth and the side stack of firewood
 * belong to FriendHouseArch. VillageYardLife (butterflies, sparrows,
 * the extra flower pass) is added by the sample, not drawn here.
 *
 * `y` is the ground line (ROOM_GROUND when the sample calls this).
 * This component is not translated: every x below is world x.
 * Arch origin is world x 80, so a local arch x is world x − 80.
 * Bases sit on the ground. Local y = 0 is that line; negative is up.
 *
 * Nothing enters world x 860–1360 (Charu in the door at world 980,
 * Balak on the yard at world 1260). Seed 161 only changes breeze
 * phase, through the shrubs, and the pot's settled lean.
 * Positions stay put.
 *
 *   jui (edge)   world x -150, s 0.62, span about -177…-123
 *   jui          world x 176,  s 0.90, span about 140…212
 *   shiuli       world x 388,  s 0.86, span about 359…417, fallen blooms at the foot
 *   tagar        world x 558,  s 0.84, span about 530…586
 *   aparajita    world x 708,  s 0.94, stake foot local y 0, span about 683…733
 *   clay kolshi  world x 792,  base local y 0, mouth about local y −50, span about 773…811
 *   low piri     world x 1496, feet local y 0, seat top local y −34, span about 1462…1534
 *   tagar        world x 1688, s 0.78, span about 1661…1715
 *   hen          world x 1860, feet local y 0, faces left, pecks in place, span about 1812…1900
 *   shiuli (edge) world x 2056, s 0.66, span about 2033…2079
 *
 * The imported shrubs breathe from the root at most 1.7°
 * (1.3·sin + 0.4·noise1). There is no door and no firewood in this file.
 */
import React, { useId } from "react";
import { hash } from "../../cinematic/core/anim";
import { Hen } from "../../cinematic/life/VillageLife";
import { AparajitaVine, JuiShrub, ShiuliShrub, TagarBush } from "../VillageYardLife";

const INK = "#3A2618";

/** World x of each prop. Bases are on the ground line. All spans sit outside 860–1360. */
const AT = {
  juiEdge: -150,
  jui: 176,
  shiuli: 388,
  tagar: 558,
  aparajita: 708,
  kolshi: 792,
  stool: 1496,
  tagarRight: 1688,
  hen: 1860,
  shiuliEdge: 2056,
} as const;

/** One household clay kolshi. Origin is the middle of the base on the ground. */
const ClayKolshi: React.FC<{ seed: number; uid: string }> = ({ seed, uid }) => {
  const lean = (hash(seed + 11) - 0.5) * 2.2;
  return (
    <g transform={`rotate(${lean.toFixed(2)})`}>
      <ellipse cx={1} cy={3} rx={18} ry={3.4} fill="#2a1a0c" opacity={0.24} />
      <path
        d="M -7 -50 C -7 -42 -18 -36 -18 -20 C -18 -6 -10 0 0 0 C 10 0 18 -6 18 -20 C 18 -36 7 -42 7 -50 Z"
        fill={`url(#${uid}-clay)`}
        stroke={INK}
        strokeWidth={0.9}
        strokeLinejoin="round"
      />
      <path
        d="M 1 -46 C 8 -40 13 -28 13 -18 C 13 -8 7 -2 1 0 C 9 -4 12 -12 12 -20 C 12 -32 6 -42 1 -46 Z"
        fill="#8d3e1c"
        opacity={0.34}
      />
      <path d="M -12 -32 C -6 -38 0 -40 4 -38" stroke="#f0b07a" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M -15 -22 C -6 -18 6 -18 15 -22" stroke="#f6f1e6" strokeWidth={2.2} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d="M -15 -16 C -6 -13 6 -13 15 -16" stroke="#7a3818" strokeWidth={0.9} fill="none" opacity={0.4} />
      <path d="M 9 -14 C 12 -10 13 -6 11 -2" stroke="#6a3014" strokeWidth={0.7} fill="none" opacity={0.45} />
      <ellipse cx={0} cy={-51} rx={9.5} ry={3} fill="#8d3e1c" stroke={INK} strokeWidth={0.7} />
      <ellipse cx={0} cy={-52} rx={6} ry={1.6} fill="#3a2214" />
      <ellipse cx={-1.6} cy={-52.4} rx={2.2} ry={0.5} fill="#d5e8f2" opacity={0.4} />
      <path d="M 6 -51 L 8 -49.5" stroke="#5a3018" strokeWidth={0.7} strokeLinecap="round" />
    </g>
  );
};

/**
 * Low wooden piri, backless, for sitting in the yard.
 * Feet on local y 0. Seat top at local y −34. Footprint about ±36.
 */
const LowStool: React.FC = () => (
  <g>
    <ellipse cx={2} cy={3.5} rx={36} ry={5.2} fill="#2a1a0c" opacity={0.22} />
    <path d="M -16 -8 L -18 -30 L -12 -30 L -10 -6 Z" fill="#6a4a28" stroke={INK} strokeWidth={0.55} strokeLinejoin="round" />
    <path d="M 10 -6 L 12 -30 L 18 -30 L 16 -8 Z" fill="#5c4022" stroke={INK} strokeWidth={0.55} strokeLinejoin="round" />
    <path d="M -22 -14 L 16 -14" stroke="#5a3c22" strokeWidth={2.1} strokeLinecap="round" />
    <path d="M -30 -36 L 30 -36 L 26 -28 L -26 -28 Z" fill="#c4a06c" stroke={INK} strokeWidth={0.8} strokeLinejoin="round" />
    <path d="M -26 -28 L 26 -28 L 28 -23 L -28 -23 Z" fill="#a07848" stroke={INK} strokeWidth={0.7} strokeLinejoin="round" />
    <path d="M -22 -33.5 L 20 -33" stroke="#e6d0a4" strokeWidth={0.8} opacity={0.65} />
    <path d="M -16 -30.5 L 14 -30.2" stroke="#7a5430" strokeWidth={0.45} opacity={0.45} />
    <ellipse cx={6} cy={-33} rx={7} ry={1.7} fill="#8a6840" opacity={0.32} />
    <path d="M -24 0 L -22 -24 L -14 -28 L -12 0 Z" fill="#8a6844" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
    <path d="M 12 0 L 14 -28 L 22 -24 L 24 0 Z" fill="#7a5a38" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
    <path d="M -20 -10 L 18 -11" stroke="#4a3018" strokeWidth={1.6} strokeLinecap="round" opacity={0.7} />
  </g>
);

export const FriendHouseLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 161 }) => {
  const uid = `fhl${useId().replace(/:/g, "")}`;
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${uid}-clay`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e8945a" />
          <stop offset="42%" stopColor="#c4622e" />
          <stop offset="100%" stopColor="#8d3e1c" />
        </linearGradient>
      </defs>

      <g transform={`translate(0 ${y})`}>
        <JuiShrub x={AT.juiEdge} y={0} s={0.62} f={f} seed={seed + 1} />
        <JuiShrub x={AT.jui} y={0} s={0.9} f={f} seed={seed + 3} />
        <ShiuliShrub x={AT.shiuli} y={0} s={0.86} f={f} seed={seed + 5} />
        <TagarBush x={AT.tagar} y={0} s={0.84} f={f} seed={seed + 7} />
        <AparajitaVine x={AT.aparajita} y={0} s={0.94} f={f} seed={seed + 9} />
        <g transform={`translate(${AT.kolshi} 0)`}>
          <ClayKolshi seed={seed} uid={uid} />
        </g>
        <g transform={`translate(${AT.stool} 0)`}>
          <LowStool />
        </g>
        <TagarBush x={AT.tagarRight} y={0} s={0.78} f={f} seed={seed + 13} />
        <ShiuliShrub x={AT.shiuliEdge} y={0} s={0.66} f={f} seed={seed + 17} />
      </g>

      <Hen x={AT.hen} y={y} s={0.8} lifeF={f} seed={seed + 19} variant={0} flip />
    </g>
  );
};
