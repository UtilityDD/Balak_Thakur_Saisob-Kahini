/**
 * Binoy's house — trees beside the yard (batch 2, place 10).
 * A smaller village house than Sample 1: mud, bamboo, do-chala. That building
 * is BinoyHouseArch. This file is three trees only. No house, no people,
 * no pond, no painted plate.
 *
 * `y` is the ground line the sample passes (ROOM_GROUND). The palm's feet
 * sit well above it, so that tree reads behind. The mango's feet sit almost
 * on it, so that tree reads forward. `f` is the breeze already inside
 * SvgPalm, SvgBanana and SvgCanopyTree. This file adds no extra swing.
 *
 * Not the friend's-house layout. That yard has a palm, a mango and a banana
 * on each side, and nothing crosses the roof. Here one mango stands on the
 * left and one palm stands back on the right.
 *
 * Door and yard stay open. No trunk or crown enters world x 880–1280.
 * This file draws no door.
 *
 * With the arch at world x 80, the corner thatch is about world x 236–648
 * and the main thatch about 200–1570. The ridge sits near y − 530 to y − 630.
 *
 * Crown reach before the breeze, then scaled (mango scale h/1040):
 *   mango  x = 170, feet at y − 6, h = 880. Forward. Crown about x −240…640,
 *          top near y − 710, across the corner roof and the left slope.
 *   palm   x = 1870, feet at y − 86, h = 490. Behind. Fronds stay right of
 *          about x 1750, clear of the right eave.
 *   banana x = 70, feet at y − 4, h = 200. Low, left of the mango trunk.
 */
import React from "react";
import { SvgBanana, SvgCanopyTree, SvgPalm } from "../SvgNature";

/** Palm behind, mango forward over the roof, banana low at the left. */
export const BinoyHouseMid: React.FC<{ y: number; f: number }> = ({ y, f }) => (
  <g>
    {/* right of the yard — smaller, feet higher, crown stays off the thatch */}
    <SvgPalm x={1870} y={y - 86} h={490} f={f} />
    {/* left of the yard — brought forward so the crown crosses the roof */}
    <SvgCanopyTree x={170} y={y - 6} h={880} fruit="mango" f={f} />
    <SvgBanana x={70} y={y - 4} h={200} f={f} />
  </g>
);
