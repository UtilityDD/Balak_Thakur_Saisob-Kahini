/**
 * Birth room — a little of the outside, past the door (batch 3, place 15).
 * The quiet inner room (mud, barred window, charpai, lamp, kolshi) is
 * BirthRoomArch. This file is only what shows beyond the doorway: one mango
 * and a short mud wall. Not a village yard, not a second room, not the bed,
 * not the people, not water, not a painted plate.
 *
 * `y` is the ground line the sample passes (ROOM_GROUND). Bases sit above
 * it so this middle distance reads behind the yard. The sample must not
 * ground-lock this layer. `f` is the breeze already inside SvgCanopyTree
 * (about 1–2°). The vine at the wall's foot turns about 1°. Nothing else swings.
 *
 * The doorway is world x 555–765 (arch at 240, clear opening local 315–525).
 * Balak stands in it; Charu is on the floor beside the bed. This glimpse
 * stays left of that opening. No trunk and no crown enters world x 540–1240.
 *
 * Wall, then scaled (origin 154, base at y − 48, face about 208px, side on
 * the left). Tree before the small breeze (crown ≈ 140px at h 280,
 * scale h/1040): mango x = 220, feet at y − 22. Crown about x 80…370,
 * overlapping the wall and stopping short of the door.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";
import { SvgCanopyTree } from "../SvgNature";

const WALL_X = 154;
const COURSES = 6;

/** One thatch course: a straw band, its left end, and the shadow under it. */
function courseShape(i: number) {
  const hang = -156 - i * 9;
  const top = hang - 12;
  const inset = i * 1.15;
  const xL = -48 + inset;
  const xR = 228 - inset;
  return {
    hang,
    top,
    band: `M ${xL} ${hang + 1} L ${xR} ${hang + 6} L ${xR - 8} ${top + 4} L ${xL + 8} ${top} Z`,
    side: `M ${xL} ${hang + 1} L ${xL - 18} ${hang - 5} L ${xL - 12} ${top - 3} L ${xL + 8} ${top} Z`,
    seam: `M ${xL + 2} ${hang + 2} L ${xR - 4} ${hang + 7}`,
  };
}

/**
 * A short mud wall with a turned end and thatch courses.
 * Too small for a figure. No opening, no posts, no room.
 */
const PastDoorWall: React.FC<{ y: number; f: number; clipId: string }> = ({ y, f, clipId }) => {
  const sun = 0.1 + noise2D("birth-door-sun", f * 0.01, 0.32) * 0.018;
  const vine = noise2D("birth-door-vine", f * 0.02, 0.8) * 1.1;
  return (
    <g transform={`translate(${WALL_X}, ${y - 48})`}>
      <defs>
        <linearGradient id={`${clipId}-mud`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d2b07a" />
          <stop offset="48%" stopColor="#c4a06a" />
          <stop offset="100%" stopColor="#a87848" />
        </linearGradient>
        <clipPath id={clipId}>
          <path d="M 0 2 L 208 8 L 200 -160 L 8 -168 Z" />
        </clipPath>
      </defs>

      {/* contact, only under this wall — not a yard */}
      <ellipse cx={96} cy={14} rx={108} ry={8} fill="#2a1c10" opacity={0.16} />

      {/* left end, so the wall has a side */}
      <path d="M 0 2 L -34 -10 L -26 -176 L 8 -168 Z" fill="#7a5638" />
      <path d="M -2 -4 L -30 -14 L -24 -168 L 4 -162 Z" fill="#5a3c24" opacity={0.42} />
      <path d="M 0 2 L -34 -10 L -38 -2 L -6 10 Z" fill="#6a4830" />

      {/* front, a little narrower at the top */}
      <path d="M 0 2 L 208 8 L 200 -160 L 8 -168 Z" fill={`url(#${clipId}-mud)`} />
      <g clipPath={`url(#${clipId})`}>
        {Array.from({ length: 7 }, (_, i) => {
          const hx = hash(171 + i * 4.1);
          const hy = hash(171 + i * 9.3);
          return (
            <ellipse
              key={`m${i}`}
              cx={18 + hx * 172}
              cy={-18 - hy * 132}
              rx={8 + hx * 14}
              ry={4 + hy * 7}
              fill={hx > 0.5 ? "#e2c49a" : "#8a5a38"}
              opacity={0.16 + hy * 0.12}
            />
          );
        })}
        <path d="M 46 -40 q 7 16 2 34" fill="none" stroke="#6a4428" strokeWidth={1.1} opacity={0.32} strokeLinecap="round" />
        <path d="M 150 -78 q 5 12 -1 26" fill="none" stroke="#5a3820" strokeWidth={0.9} opacity={0.28} strokeLinecap="round" />
      </g>
      <path d="M 8 -168 L 200 -160 L 198 -136 L 12 -142 Z" fill="#1a0c06" opacity={0.2} />
      <path d="M 188 -150 L 208 8 L 200 10 L 180 -146 Z" fill="#6a4428" opacity={0.28} />
      <path d="M 0 2 L 208 8 L 204 16 L -2 10 Z" fill="#8a5c38" />
      <path d="M 4 -6 L 196 0" fill="none" stroke="#f0dc9a" strokeWidth={1.4} opacity={0.28} strokeLinecap="round" />
      <path d="M 0 2 L 208 8 L 200 -160 L 8 -168 Z" fill="#ffe0b0" opacity={sun} />

      {/* thatch in courses, overhanging the mud, with an end */}
      {Array.from({ length: COURSES }, (_, i) => {
        const c = courseShape(i);
        const tone = i % 2 === 0 ? "#d4b56a" : "#c49a4c";
        return (
          <g key={`c${i}`}>
            <path d={c.side} fill={i % 2 === 0 ? "#8e6a32" : "#7a5a28"} />
            <path d={c.band} fill={tone} />
            {Array.from({ length: 16 }, (_, s) => {
              const hx = hash(171 + i * 17 + s * 3.7);
              const x0 = -42 + hx * 256 - i;
              const lean = 2.2 + hash(171 + s * 1.7 + i) * 3.6;
              return (
                <line
                  key={`s${s}`}
                  x1={x0}
                  y1={c.top + 2}
                  x2={x0 + lean}
                  y2={c.hang + 2}
                  stroke={hx > 0.45 ? "#f0dc9a" : "#8a6230"}
                  strokeWidth={1.05}
                  opacity={0.55 + (s % 3) * 0.1}
                  strokeLinecap="round"
                />
              );
            })}
            <path d={c.seam} fill="none" stroke="#5a3c18" strokeWidth={1.7} opacity={0.5} strokeLinecap="round" />
            <path d={`M ${-40 + i} ${c.top + 1} L ${220 - i} ${c.top + 6}`} fill="none" stroke="#fff1c8" strokeWidth={1} opacity={0.35} strokeLinecap="round" />
          </g>
        );
      })}

      {/* a few leaves on the turned end, overlapping the wall */}
      <g transform={`translate(-16, -6) rotate(${vine.toFixed(2)})`}>
        <path d="M 0 0 Q -8 -16 -2 -28" fill="none" stroke="#3d5a28" strokeWidth={1.3} strokeLinecap="round" />
        {[
          [-4, -10, 8, 4, -30],
          [-10, -18, 9, 4.5, -50],
          [2, -22, 7, 3.6, 20],
          [-6, -28, 8, 4, -16],
        ].map(([cx, cy, rx, ry, rot], i) => (
          <ellipse key={`v${i}`} cx={cx} cy={cy} rx={rx} ry={ry} fill={i % 2 ? "#4e7d36" : "#3a6428"} transform={`rotate(${rot} ${cx} ${cy})`} />
        ))}
      </g>
    </g>
  );
};

/**
 * One tree and a bit of wall, left of the doorway.
 * Pass `y` and `f`. World x 540–1240 stays empty.
 */
export const BirthRoomMid: React.FC<{ y: number; f: number }> = ({ y, f }) => {
  const uid = `bdm${useId().replace(/:/g, "")}`;
  const drift = noise2D("birth-mid-mist", f * 0.014, 0.4) * 2.2;
  return (
    <g>
      <ellipse cx={220 + drift} cy={y - 200} rx={96} ry={28} fill="#d7e6d0" opacity={0.16} />
      <PastDoorWall y={y} f={f} clipId={`${uid}-wall`} />
      <SvgCanopyTree x={220} y={y - 22} h={280} fruit="none" f={f} />
    </g>
  );
};
