/**
 * Friend's house — trees and the yard (batch 3, place 14).
 * The friend's family home from the ten-rupees story: mud, round bamboo,
 * do-chala thatch, a low mud plinth, one door. That building is
 * FriendHouseArch. This file draws no house and no people.
 *
 * `y` is the ground line the sample passes (ROOM_GROUND). The arch sits at
 * world x 80, so the thatch runs about world x 540–1480: left eave at
 * y − 458, ridge near world x 990 at y − 656 (front) and y − 698 (far).
 * Bases of the side trees sit a little above `y` so this middle-distance
 * layer reads behind the yard. `f` is the breeze. SvgPalm, SvgBanana and
 * SvgCanopyTree sway about 1–2°. Flowers and pot plants add a small
 * noise2D lean. This file adds no extra swing on the trees.
 *
 * One mango stands at the left corner and overlaps the roof. Its crown
 * crosses the left eave and rises over the ridge. Binoy's trees do not:
 * his mango is at 300, his banana at 540, his palm at 1680, all beside
 * the house. Nothing here uses those spots.
 *
 * Crown reach before the breeze, then scaled (FieldMango s = h/1040,
 * crown about −450…522 and top −812 at s = 1):
 *   roof mango  x = 660, h = 850, feet at y − 18.
 *               h is a scale (h/1040), so the crown is about 664px tall:
 *               x 292…1086, top near y − 682 (screen y about 250 when y is 930).
 *               That still clears the left eave and the ridge on the left slope.
 *               trunk flare shows left of the wall (about x 537…588);
 *               the rest of the trunk is behind the mud.
 *               shadow stays left of x 860.
 *   side mango  x = 2160, h = 400, feet at y − 24. Crown about x 1988…2335.
 *   banana      about 0.5× height each side (SvgBanana passes h × 0.9).
 *   palm        fronds about 140px on the open side; a flipped palm
 *               throws that reach to the left.
 *
 * Left of the house, foliage and props stay left of the plinth (world x ~566):
 *   palm   x = −80, flip, feet at y − 50. Fronds reach further left.
 *   banana x = 140, feet at y − 8.
 *   bench  x = 340, feet at y − 2. Seat and back about x 278…402.
 *   pots   x = 468 and 514, feet on y.
 * Right of the eave (world x 1480), clear of Binoy's palm:
 *   pots   x = 1524 and 1576.
 *   banana x = 1740, feet at y − 10.
 *   palm   x = 1980, feet at y − 38.
 *   mango  x = 2160, feet at y − 24.
 *
 * No trunk stands in world x 860–1360 (Charu in the door, Balak on the yard).
 * Flowers, the bench and the pots fill the two side yards.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";
import { SvgBanana, SvgCanopyTree, SvgPalm } from "../SvgNature";

const INK = "#3A2618";
const PETAL = ["#f7f4ee", "#f4c430", "#e8788a", "#fbf6ea", "#c45a78", "#e7a0c4"];

/** Low yard flowers. Spots come from hash; the breeze is noise2D. */
const YardBlooms: React.FC<{
  x: number;
  y: number;
  f: number;
  seed: number;
  n?: number;
  w?: number;
}> = ({ x, y, f, seed, n = 7, w = 76 }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: n }, (_, i) => {
      const lx = (hash(seed + i * 2.17) - 0.5) * w;
      const stem = 18 + hash(seed + i * 4.3) * 26;
      const sway = noise2D(`friend-bloom-${seed}`, f * 0.02, i * 0.41) * 2.6;
      const lean = (hash(seed + i * 6.1) - 0.5) * 10;
      const col = PETAL[Math.floor(hash(seed + i * 3.3) * PETAL.length) % PETAL.length];
      const tipX = lean + sway;
      return (
        <g key={i} transform={`translate(${lx.toFixed(1)} 0)`}>
          <path
            d={`M 0 2 Q ${(lean * 0.35).toFixed(1)} ${(-stem * 0.55).toFixed(1)} ${tipX.toFixed(1)} ${(-stem).toFixed(1)}`}
            fill="none"
            stroke={i % 2 ? "#3d6a32" : "#5c8a3e"}
            strokeWidth={1.7}
            strokeLinecap="round"
          />
          <g transform={`translate(${tipX.toFixed(1)} ${(-stem).toFixed(1)}) rotate(${(noise2D(`friend-bloom-rot-${seed}`, f * 0.016, i) * 7).toFixed(2)})`}>
            {[0, 72, 144, 216, 288].map((a) => (
              <ellipse key={a} cx={0} cy={-3.8} rx={2.3} ry={4.6} fill={col} transform={`rotate(${a})`} />
            ))}
            <circle r={1.8} fill="#d98a1a" />
          </g>
        </g>
      );
    })}
  </g>
);

/** Terracotta pot with a short flowering plant. Origin is the middle of the base. */
const FlowerPot: React.FC<{ x: number; y: number; f: number; seed: number; s?: number }> = ({
  x, y, f, seed, s = 1,
}) => {
  const sway = noise2D(`friend-pot-${seed}`, f * 0.018, seed * 0.2) * 1.8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={2} cy={3.2} rx={16} ry={3.4} fill="#2a1a0c" opacity={0.24} />
      <path d="M -13 -2 L -9 -30 L 10 -30 L 14 -2 Z" fill="#c4622e" stroke={INK} strokeWidth={0.75} strokeLinejoin="round" />
      <path d="M -8 -22 L 9 -22" stroke="#8d3e1c" strokeWidth={1.3} opacity={0.45} />
      <path d="M -7 -14 L 8 -14" stroke="#f0b07a" strokeWidth={1.7} opacity={0.75} />
      <path d="M -11 -30 L 12 -30 L 9 -25 L -8 -25 Z" fill="#e8945a" stroke={INK} strokeWidth={0.6} />
      <ellipse cx={0} cy={-3} rx={13} ry={3.2} fill="#a8522c" />
      <g transform={`rotate(${sway.toFixed(2)} 0 -28)`}>
        <path d={`M -2 -30 Q ${(-12 + sway).toFixed(1)} -52 ${(-8 + sway).toFixed(1)} -70`} fill="none" stroke="#3d6a32" strokeWidth={1.8} strokeLinecap="round" />
        <path d="M 2 -30 Q 14 -50 8 -68" fill="none" stroke="#2f6a32" strokeWidth={1.6} strokeLinecap="round" />
        <path d="M 0 -34 Q -2 -48 6 -58" fill="none" stroke="#4e8a38" strokeWidth={1.3} strokeLinecap="round" />
        <ellipse cx={-8} cy={-72} rx={9} ry={5.5} fill="#3e7a3c" transform="rotate(-16)" />
        <ellipse cx={8} cy={-66} rx={8} ry={5} fill="#5a9a48" transform="rotate(18)" />
        <ellipse cx={1} cy={-78} rx={7} ry={4.5} fill="#2f6a34" />
        {[0, 1, 2].map((i) => {
          const bx = [-8, 7, 0][i] + sway * 0.3;
          const by = [-74, -68, -80][i];
          const col = PETAL[Math.floor(hash(seed + i * 5) * 4) % 4];
          return (
            <g key={i} transform={`translate(${bx.toFixed(1)} ${by})`}>
              {[0, 72, 144, 216, 288].map((a) => (
                <ellipse key={a} cx={0} cy={-2.6} rx={1.6} ry={3.2} fill={col} transform={`rotate(${a})`} />
              ))}
              <circle r={1.3} fill="#e2b43a" />
            </g>
          );
        })}
      </g>
    </g>
  );
};

/**
 * Wooden yard bench with a low back. Feet on local y 0.
 * Seat about y − 30, back top about y − 64. Footprint about ±62.
 */
const YardBench: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={4} cy={4} rx={60} ry={6} fill="#2a1a0c" opacity={0.2} />
    <path d="M -50 0 L -48 -28 L -40 -28 L -38 0 Z" fill="#6a4a28" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
    <path d="M 36 0 L 38 -28 L 46 -28 L 48 0 Z" fill="#5c4022" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
    <path d="M -44 -14 L 42 -13" stroke="#4a3018" strokeWidth={2.4} strokeLinecap="round" />
    <path d="M -58 -36 L 58 -34 L 54 -26 L -54 -28 Z" fill="#c4a06c" stroke={INK} strokeWidth={0.8} strokeLinejoin="round" />
    <path d="M -54 -28 L 54 -26 L 52 -22 L -52 -24 Z" fill="#a07848" stroke={INK} strokeWidth={0.55} />
    <path d="M -48 -33 L 46 -31.5" stroke="#e6d0a4" strokeWidth={1.1} opacity={0.7} />
    <path d="M -46 -32 L -48 -64 L -40 -64 L -38 -30 Z" fill="#7a5a38" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
    <path d="M 38 -30 L 40 -62 L 48 -62 L 46 -28 Z" fill="#6a4a28" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
    <path d="M -52 -60 L 52 -58 L 50 -52 L -50 -54 Z" fill="#d4b48a" stroke={INK} strokeWidth={0.7} strokeLinejoin="round" />
    <path d="M -46 -50 L 46 -48.5" stroke="#e8d2aa" strokeWidth={1.4} opacity={0.65} />
    <path d="M -44 -44 L 44 -42.5" stroke="#7a5430" strokeWidth={1.1} opacity={0.4} />
  </g>
);

/**
 * Palm, banana and mango around the friend's yard, plus flowers, a bench and pots.
 * Pass `y` and `f`. The roof mango overlaps the thatch. No house, no people.
 */
export const FriendHouseMid: React.FC<{ y: number; f: number }> = ({ y, f }) => (
  <g>
    {/* far left palm — fronds away from the door; Binoy has no palm on this side */}
    <SvgPalm x={-80} y={y - 50} h={540} f={f} flip />
    {/* mango at the left corner: crown crosses the eave and the ridge */}
    <SvgCanopyTree x={660} y={y - 18} h={850} fruit="mango" f={f} />
    {/* left banana in the open yard, not Binoy's banana at 540 */}
    <SvgBanana x={140} y={y - 8} h={250} f={f} />
    {/* right of the eave — palm, banana and mango, none on Binoy's 1680 */}
    <SvgPalm x={1980} y={y - 38} h={470} f={f} />
    <SvgCanopyTree x={2160} y={y - 24} h={400} fruit="mango" f={f} />
    <SvgBanana x={1740} y={y - 10} h={220} f={f} />

    {/* side yards: flowers, a bench, pots. All outside the door and the standing spot. */}
    <YardBlooms x={40} y={y - 6} f={f} seed={21} n={6} w={70} />
    <YardBlooms x={200} y={y - 4} f={f} seed={27} n={8} w={96} />
    <YardBlooms x={400} y={y - 3} f={f} seed={33} n={6} w={64} />
    <YardBlooms x={520} y={y - 8} f={f} seed={39} n={5} w={48} />
    <YardBench x={340} y={y - 2} />
    <FlowerPot x={468} y={y} f={f} seed={14} s={0.92} />
    <FlowerPot x={514} y={y - 1} f={f} seed={15} s={1.08} />

    <YardBlooms x={1510} y={y - 6} f={f} seed={45} n={7} w={88} />
    <YardBlooms x={1640} y={y - 3} f={f} seed={51} n={5} w={56} />
    <FlowerPot x={1524} y={y} f={f} seed={16} s={1.02} />
    <FlowerPot x={1576} y={y - 1} f={f} seed={17} s={0.86} />
  </g>
);
