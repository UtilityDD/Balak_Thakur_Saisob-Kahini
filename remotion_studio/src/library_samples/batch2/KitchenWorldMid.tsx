/**
 * Vedic-house kitchen — middle distance only.
 * The cook-room (mud walls, chulha, doorway) is KitchenArch.
 * This file is what stands beside and behind that room: one banana,
 * one palm, and a short run of the courtyard wall. No kitchen, no
 * people, no pond, no painted plate.
 *
 * `y` is the ground the sample passes. The wall is lifted well above
 * it so it reads far back. The plants stand closer, a little above `y`,
 * and take `f` so the fronds breathe (about a degree, not a dance).
 * Nothing is drawn in world x 820–1300, the doorway and the stove.
 *
 * Feet when the sample passes ROOM_GROUND (930):
 *   palm   x = 420,  y = 908
 *   banana x = 1640, y = 918
 * No door and no standing spot in this file.
 */
import React, { useId } from "react";
import { hash } from "../../cinematic/core/anim";
import { SvgBanana, SvgPalm } from "../SvgNature";
import { bricks } from "../SvgRooms";

/**
 * One stretch of the courtyard wall: lime-coped brick, a near end with
 * thickness, no opening and no roof. `y0` and `y1` are the wall's ground
 * line at `x0` and `x1`. A larger screen y is the nearer end.
 */
function CourtyardWall({
  id,
  x0,
  x1,
  y0,
  y1,
  h,
  seed,
}: {
  id: string;
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  h: number;
  seed: number;
}) {
  const top0 = y0 - h;
  const top1 = y1 - h;
  const face = `M ${x0} ${top0} L ${x1} ${top1} L ${x1} ${y1} L ${x0} ${y0} Z`;
  const minX = Math.min(x0, x1);
  const minY = Math.min(top0, top1) - 4;
  const bw = Math.abs(x1 - x0);
  const bh = Math.max(y0, y1) - minY + 8;
  const nearIs0 = y0 >= y1;
  const nx = nearIs0 ? x0 : x1;
  const ny = nearIs0 ? y0 : y1;
  const nt = nearIs0 ? top0 : top1;
  const dir = nearIs0 ? -1 : 1;
  return (
    <g>
      <path
        d={`M ${x0 + 10} ${y0 + 5} L ${x1 - 10} ${y1 + 5} L ${x1 - 18} ${y1 + 16} L ${x0 + 14} ${y0 + 16} Z`}
        fill="#2a1c14"
        opacity={0.22}
      />
      <path
        d={`M ${nx} ${nt + 2} L ${nx + dir * 20} ${nt + 8} L ${nx + dir * 20} ${ny + 8} L ${nx} ${ny} Z`}
        fill="#6e3c2c"
      />
      <path
        d={`M ${nx + dir * 22} ${nt + 6} L ${nx - dir * 2} ${nt - 1} L ${nx + dir * 2} ${nt + 8} L ${nx + dir * 18} ${nt + 14} Z`}
        fill="#f3ead4"
      />
      <clipPath id={id}>
        <path d={face} />
      </clipPath>
      <path d={face} fill="#a86848" />
      <g clipPath={`url(#${id})`}>{bricks(minX, minY, bw, bh, seed)}</g>
      <path
        d={`M ${x0} ${y0 - 14} L ${x1} ${y1 - 12} L ${x1} ${y1} L ${x0} ${y0} Z`}
        fill="#5a301c"
        opacity={0.28}
      />
      <path
        d={`M ${x0 - 2} ${top0} L ${x1 + 2} ${top1} L ${x1 + 2} ${top1 + 8} L ${x0 - 2} ${top0 + 8} Z`}
        fill="#f3ead4"
      />
      <path
        d={`M ${x0 - 2} ${top0} L ${x1 + 2} ${top1} L ${x1 + 2} ${top1 + 3} L ${x0 - 2} ${top0 + 3} Z`}
        fill="#fff8ee"
        opacity={0.75}
      />
      <path
        d={`M ${x0} ${top0 + 8} L ${x1} ${top1 + 8} L ${x1} ${top1 + 11} L ${x0} ${top0 + 11} Z`}
        fill="#6a4030"
        opacity={0.35}
      />
      {[0.22, 0.48, 0.74].map((t, i) => {
        const cx = x0 + (x1 - x0) * t;
        const cy = top0 + (top1 - top0) * t + 2;
        const chip = 7 + hash(seed + i) * 8;
        return (
          <path
            key={i}
            d={`M ${cx} ${cy} l ${chip} 1 l ${-chip * 0.35} ${4 + hash(seed + i + 3) * 3} Z`}
            fill="#c48468"
            opacity={0.9}
          />
        );
      })}
      <path d={face} fill="#e4eee4" opacity={0.14} />
    </g>
  );
}

/**
 * Banana and palm beside the cook-room, with the courtyard wall behind.
 * World x 820–1300 stays empty.
 */
export const KitchenMid: React.FC<{ y: number; f: number }> = ({ y, f }) => {
  const uid = `km${useId().replace(/:/g, "")}`;
  const far = y - 262;
  return (
    <g>
      <CourtyardWall id={`${uid}-w`} x0={-180} x1={720} y0={far + 46} y1={far - 16} h={68} seed={111} />
      <CourtyardWall id={`${uid}-e`} x0={1400} x1={2080} y0={far - 12} y1={far + 40} h={64} seed={113} />
      <SvgPalm x={420} y={y - 22} h={490} f={f} />
      <SvgBanana x={1640} y={y - 12} h={268} f={f} />
    </g>
  );
};
