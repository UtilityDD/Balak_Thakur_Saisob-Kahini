/**
 * Medinimandal lane — middle distance only.
 * The earth lane, the one stretch of ancestral wall and the wooden gate
 * are MediniLaneArch. This file is side trees and one small hazy piece of
 * that same brick-and-cream wall, further down the lane. No second lane,
 * no path, no gate, no pond, no people, no painted plate.
 *
 * `y` is the ground line the sample passes (ROOM_GROUND). Bases sit above
 * it so the layer reads behind the yard. The sample does not ground-lock
 * this layer. `f` goes to every tree; crowns keep the sway they already have.
 *
 * MEDINI_STAND is { x: 980, y: 0 } on the arch. Arch world x is 0, so the
 * standing spot is world x 980. Foliage stays outside world x 800–1200.
 *
 * Reach, before the small breeze, then scaled:
 *   canopy ≈ 163px left and 155px right at h = 480
 *   palm fronds ≈ 155px at h = 520
 *   banana leaves ≈ 130px at h = 320
 * Left palm right edge ≈ −151. Wall ≈ −52…132. Mango ≈ 251…503.
 * Left banana ≈ 569…711. Right banana ≈ 1329…1471.
 * Jamun ≈ 1557…1875. Right palm ≈ 1959…2281.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { bricks } from "../SvgRooms";
import { SvgBanana, SvgCanopyTree, SvgPalm } from "../SvgNature";

/**
 * A short far end of the ancestral wall: lime-skimmed brick, one cream
 * band, a coping, a turned end. Too small for a figure. No opening.
 */
const FarAncestralBit: React.FC<{ x: number; y: number; clipId: string }> = ({ x, y, clipId }) => (
  <g transform={`translate(${x}, ${y}) scale(0.46)`} opacity={0.56}>
    <defs>
      <clipPath id={clipId}>
        <path d="M -200 -8 L 190 -16 L 184 -196 L -196 -186 Z" />
      </clipPath>
    </defs>
    <path d="M -176 8 L 176 2 L 164 -8 L -164 0 Z" fill="#2a1c14" opacity={0.16} />
    <path d="M 188 -6 L 228 -22 L 228 -168 L 184 -186 Z" fill="#6e3c2c" />
    <path d="M 192 -164 L 224 -152 L 220 -174 L 188 -186 Z" fill="#f3ead4" />
    <path d="M -200 -8 L 190 -16 L 184 -196 L -196 -186 Z" fill="#c48460" />
    <g clipPath={`url(#${clipId})`}>{bricks(-196, -178, 376, 164, 184)}</g>
    <path d="M -198 -24 L 188 -32 L 184 -180 L -194 -170 Z" fill="#f3ead4" opacity={0.26} />
    <path d="M -198 -86 L 188 -94 L 186 -118 L -196 -110 Z" fill="#f3ead4" />
    <path d="M -198 -108 L 188 -116 L 187 -122 L -197 -114 Z" fill="#fff8ee" opacity={0.7} />
    <path d="M -46 -132 L 18 -138 L 14 -160 L -42 -154 Z" fill="#a85d3c" />
    <path d="M 72 -46 L 132 -50 L 128 -72 L 76 -68 Z" fill="#c47a52" opacity={0.85} />
    <path d="M -206 -184 L 196 -194 L 190 -210 L -200 -200 Z" fill="#f3ead4" />
    <path d="M -214 -198 L 204 -208 L 196 -226 L -206 -216 Z" fill="#9a5438" />
    <path d="M -210 -214 L 200 -224 L 196 -230 L -206 -220 Z" fill="#fff8ee" opacity={0.55} />
    <path d="M -208 2 L 196 -6 L 188 -22 L -200 -14 Z" fill="#8a4a32" />
    <path d="M -200 -12 L 190 -20 L 186 -28 L -196 -20 Z" fill="#f3ead4" opacity={0.75} />
  </g>
);

/**
 * Side trees and the far wall bit. Bases use `y`; crowns take `f`.
 * World x 980 stays open.
 */
export const MediniLaneMid: React.FC<{ y: number; f: number }> = ({ y, f }) => {
  const uid = `mlm${useId().replace(/:/g, "")}`;
  const drift = noise2D("medini-mid-mist", f * 0.018, 0.4) * 4;
  return (
    <g>
      <FarAncestralBit x={40} y={y - 214} clipId={`${uid}-wall`} />
      <ellipse cx={40 + drift} cy={y - 300} rx={108} ry={32} fill="#e7f0dc" opacity={0.38} />
      <ellipse cx={56 + drift * 0.35} cy={y - 258} rx={62} ry={20} fill="#f6f1e6" opacity={0.3} />

      <SvgPalm x={-300} y={y - 50} h={500} f={f} flip />
      <SvgPalm x={2120} y={y - 42} h={540} f={f} />
      <SvgCanopyTree x={380} y={y - 16} h={380} fruit="mango" f={f} />
      <SvgCanopyTree x={1720} y={y - 28} h={480} fruit="jamun" f={f} />
      <SvgBanana x={640} y={y - 6} h={175} f={f} />
      <SvgBanana x={1400} y={y - 6} h={175} f={f} />
    </g>
  );
};
