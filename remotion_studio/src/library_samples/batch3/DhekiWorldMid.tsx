/**
 * Dheki shed — the mango and the side trees (batch 3, place 13).
 * The pounding shed (open bamboo sides, low thatch, the wooden dheki) is
 * DhekiShedArch. This file is trees only. No second shed, no posts, no roof,
 * no people, no water, no painted plate.
 *
 * `y` is the ground line the sample passes (ROOM_GROUND). Feet sit a little
 * above it so this middle distance reads behind the yard. The sample must
 * not ground-lock this layer. `f` is the breeze; SvgPalm, SvgBanana and
 * SvgCanopyTree sway about 1–2°. This file adds no extra swing.
 *
 * The shed mouth is world x 560–1260. No trunk and no crown enters it.
 * Crown reach before the gust, then scaled, with about 16px for the sway:
 *   canopy ≈ 162px left and 156px right at h = 480 (scale h/480)
 *   palm fronds ≈ 160px at h = 520 (scale h/520)
 *   banana leaves ≈ 115px at h = 320 (scale h/320)
 *
 * The one mango stands on the shed's left side. Trunk x = 340, h = 500,
 * feet at y − 22. Its crown runs about x 171…502, over that side of the
 * roof, and stops short of the mouth. Side trees flank the frame:
 *   left palm   x = −80,  right edge ≈ 90
 *   left banana x = 60,   leaves about x −20…140
 *   right banana x = 1460, leaves about x 1375…1545
 *   right palm  x = 1680, fronds stay right of about x 1520
 *   jamun       x = 1960, crown about x 1800…2120
 */
import React from "react";
import { SvgBanana, SvgCanopyTree, SvgPalm } from "../SvgNature";

/**
 * One mango over the left side of the dheki shed, with side trees.
 * Pass `y` and `f`. Nothing stands between world x 560 and x 1260.
 */
export const DhekiShedMid: React.FC<{ y: number; f: number }> = ({ y, f }) => (
  <g>
    {/* far left — palm clear of the mango trunk */}
    <SvgPalm x={-80} y={y - 36} h={540} f={f} />
    <SvgBanana x={60} y={y - 10} h={210} f={f} />

    {/* the shed's mango: crown over the left side, mouth still open */}
    <SvgCanopyTree x={340} y={y - 22} h={500} fruit="mango" f={f} />

    {/* right of the mouth — banana, palm, then a jamun at the frame edge */}
    <SvgBanana x={1460} y={y - 12} h={220} f={f} />
    <SvgPalm x={1680} y={y - 30} h={510} f={f} flip />
    <SvgCanopyTree x={1960} y={y - 16} h={470} fruit="jamun" f={f} />
  </g>
);
