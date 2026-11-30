/**
 * Vedic shrine mid — trees beside the inner-quarter verandah, and one small
 * hazy piece of the ancestral brick range (the twelve brothers' west wing).
 * The dark shrine room, the niche, the cloth, the lamps and the verandah
 * are VedicShrineArch. This is not a second house, not a temple, and not a pond.
 *
 * `y` is the yard line the sample passes (ROOM_GROUND). The sample does not
 * ground-lock this layer. `f` is passed to every tree so the shared crowns
 * breathe; nothing here is given a second swing.
 *
 * World x 860–1280 stays empty: Balak sits in the opening and Charu stands
 * on the verandah. Foliage is kept outside that band.
 *
 * Ancestral wing: plinth centre at world (−40, y − 188). Before scale 0.52
 * the fragment is about local x −236…236 and local y 6…−296, so on screen
 * it sits near world x −163…83, top around y − 342. The dark recess is local
 * x −34…34, sill at local y −34. It is not a door.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { bricks } from "../SvgRooms";
import { SvgBanana, SvgCanopyTree, SvgPalm } from "../SvgNature";

/** A short flat-parapet end of the west range. Too small for a figure. */
const AncestralWing: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x}, ${y}) scale(0.52)`} opacity={0.56}>
    <path d="M -214 -32 L 214 -26 L 200 -248 L -202 -256 Z" fill="#c48460" />
    {bricks(-186, -224, 368, 180, 91)}
    <path d="M -34 -34 L -34 -146 Q 0 -204 34 -146 L 34 -34 Z" fill="#2a160e" />
    <path d="M -18 -34 L -18 -122 Q 0 -166 18 -122 L 18 -34 Z" fill="#140c08" />
    <path d="M -208 -244 L 206 -234 L 200 -254 L -202 -266 Z" fill="#6a3220" opacity={0.42} />
    <path d="M -200 -252 L 198 -242 L 192 -272 L -194 -282 Z" fill="#f3ead4" />
    <path d="M -220 -270 L 214 -260 L 208 -292 L -214 -302 Z" fill="#9a5438" />
    <path d="M -236 6 L 236 2 L 220 -18 L -222 -22 Z" fill="#8a4a32" />
    <path d="M -220 -16 L 220 -12 L 214 -30 L -214 -34 Z" fill="#f3ead4" />
    <path d="M 88 -72 L 164 -66 L 158 -122 L 94 -128 Z" fill="#a85d3c" opacity={0.8} />
    <path d="M -164 -98 L -102 -94 L -106 -112 L -166 -116 Z" fill="#d09068" opacity={0.72} />
  </g>
);

/**
 * Side grove and the far brick wing. Bases use `y`; crowns take `f`.
 * Left foliage ends near world x 750. Right foliage starts near world x 1360.
 */
export const VedicShrineMid: React.FC<{ y: number; f: number }> = ({ y, f }) => {
  const drift = noise2D("shrine-mid-mist", f * 0.018, 0.35) * 5;
  return (
    <g>
      <AncestralWing x={-40} y={y - 188} />
      <ellipse cx={-40 + drift} cy={y - 262} rx={188} ry={64} fill="#e7f0dc" opacity={0.4} />
      <ellipse cx={-18 + drift * 0.4} cy={y - 210} rx={96} ry={30} fill="#f6f1e6" opacity={0.28} />

      <SvgPalm x={-500} y={y - 44} h={460} f={f} flip />
      <SvgPalm x={-430} y={y - 30} h={480} f={f} />
      <SvgCanopyTree x={190} y={y - 26} h={430} fruit="mango" f={f} />
      <SvgPalm x={560} y={y - 16} h={340} f={f} />
      <SvgPalm x={730} y={y - 10} h={280} f={f} flip />

      <SvgPalm x={1600} y={y - 28} h={480} f={f} flip />
      <SvgCanopyTree x={1840} y={y - 24} h={520} fruit="jamun" f={f} />
      <SvgPalm x={2080} y={y - 40} h={560} f={f} />

      <SvgBanana x={-210} y={y - 10} h={200} f={f} />
      <SvgBanana x={450} y={y - 8} h={230} f={f} />
      <SvgBanana x={1440} y={y - 8} h={210} f={f} />
    </g>
  );
};
