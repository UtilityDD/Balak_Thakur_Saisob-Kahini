/**
 * Lemon courtyard of the Medinimandal vedic house — the open yard of that
 * same terracotta range, not a second house. One stretch of courtyard wall,
 * one round arch, a low brick kerb, and the packed earth under the lemons.
 * Two trunks are only hinted; the canopies belong to LemonCourtMid.
 * Flowers, fruit on the ground, and creatures belong to LemonCourtLife.
 * Not an orchard photograph, not a painted background, not a wing roof.
 *
 * Origin (x, y) is the yard ground. Up the screen is negative local y.
 *
 * Child, in the morning shade, feet on the packed earth (in the kerb gap,
 * in front of the left pier, not up on the sill):
 *   LEMON_COURT_STAND = { x: 820, y: 0 }
 * World feet: (x + 820, y + 0). At y = ROOM_GROUND that is world y = 930.
 *
 * A figure can occupy the arch. Clear opening local x = 1010..1310.
 * Sill (step top) local y = -44. Springing is DOOR_H above the sill
 * (local y = -444); the round crown is local y = -594.
 * Feet in the opening: local x = 1160, local y = -44.
 */
import React, { useId } from "react";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { DOOR_H, MudMottle, ROOM_GROUND, bricks } from "../SvgRooms";

/** Packed-earth standing spot for a child. Feet on the ground, in the shade. */
export const LEMON_COURT_STAND = { x: 820, y: 0 } as const;

/** Centre of the one courtyard arch. */
const ARCH_X = 1160;
/** Inner radius. Clear width is 2R (1010..1310). */
const R = 150;
/** Step top. One low brick above the yard. Local y of feet in the opening. */
const SILL_Y = -44;
/** Jambs are a full door tall; the semicircle rises above head height. */
const SPRING_Y = SILL_Y - DOOR_H;
const RING = 28;
const WALL_L = 480;
const WALL_R = 1840;
const WALL_TOP = -700;
const CROWN_Y = SPRING_Y - R;

const KERB_TOP = -28;
const KERB_BOT = 8;

function arcPts(cx: number, spring: number, r: number, segments: number): Array<[number, number]> {
  return Array.from({ length: segments + 1 }, (_, i) => {
    const a = Math.PI * (1 - i / segments);
    return [cx + Math.cos(a) * r, spring - Math.sin(a) * r];
  });
}

/** Opening, closed along the sill. Evenodd against the wall punches the arch. */
function archHole(cx: number, spring: number, sill: number, r: number): string {
  const pts = arcPts(cx, spring, r, 16);
  const left = pts[0];
  const right = pts[pts.length - 1];
  const mid = pts
    .slice(1, -1)
    .map(([px, py]) => `L ${px.toFixed(1)} ${py.toFixed(1)}`)
    .join(" ");
  return `M ${left[0].toFixed(1)} ${sill} L ${left[0].toFixed(1)} ${left[1].toFixed(1)} ${mid} L ${right[0].toFixed(1)} ${right[1].toFixed(1)} L ${right[0].toFixed(1)} ${sill} Z`;
}

function ringStone(cx: number, spring: number, t0: number, t1: number, rIn: number, rOut: number): string {
  const at = (t: number, r: number): [number, number] => {
    const a = Math.PI * (1 - t);
    return [cx + Math.cos(a) * r, spring - Math.sin(a) * r];
  };
  const i0 = at(t0, rIn);
  const im = at((t0 + t1) / 2, rIn);
  const i1 = at(t1, rIn);
  const o1 = at(t1, rOut);
  const om = at((t0 + t1) / 2, rOut);
  const o0 = at(t0, rOut);
  return `M ${i0[0].toFixed(1)} ${i0[1].toFixed(1)} Q ${im[0].toFixed(1)} ${im[1].toFixed(1)} ${i1[0].toFixed(1)} ${i1[1].toFixed(1)} L ${o1[0].toFixed(1)} ${o1[1].toFixed(1)} Q ${om[0].toFixed(1)} ${om[1].toFixed(1)} ${o0[0].toFixed(1)} ${o0[1].toFixed(1)} Z`;
}

/** Three-course courtyard kerb. Ends show the brick thickness. */
function KerbRun({
  x0, x1, seed, moss = false,
}: { x0: number; x1: number; seed: number; moss?: boolean }) {
  const cope = 11;
  return (
    <g>
      <path d={`M ${x0 - 4} ${KERB_BOT} L ${x1 + 4} ${KERB_BOT} L ${x1 + 10} ${KERB_BOT + 9} L ${x0 - 8} ${KERB_BOT + 8} Z`} fill="#3a2414" opacity={0.28} />
      <path d={`M ${x0} ${KERB_TOP} L ${x0 - 16} ${KERB_TOP + 8} L ${x0 - 16} ${KERB_BOT + 4} L ${x0} ${KERB_BOT} Z`} fill="#6a3220" />
      <path d={`M ${x1} ${KERB_TOP} L ${x1 + 16} ${KERB_TOP + 8} L ${x1 + 16} ${KERB_BOT + 4} L ${x1} ${KERB_BOT} Z`} fill="#5a2c18" />
      <rect x={x0} y={KERB_TOP} width={x1 - x0} height={KERB_BOT - KERB_TOP} fill="#a85d3c" />
      <g>{bricks(x0 + 2, KERB_TOP + 5, x1 - x0 - 4, KERB_BOT - KERB_TOP - 8, seed)}</g>
      <rect x={x0} y={KERB_TOP} width={9} height={KERB_BOT - KERB_TOP} fill="#3a1c0c" opacity={0.2} />
      <rect x={x1 - 8} y={KERB_TOP} width={8} height={KERB_BOT - KERB_TOP} fill="#fff0dc" opacity={0.14} />
      <path
        d={`M ${x0 - 6} ${KERB_TOP} L ${x1 + 6} ${KERB_TOP} L ${x1 + 2} ${KERB_TOP - cope} L ${x0 - 2} ${KERB_TOP - cope} Z`}
        fill="#f3ead4"
      />
      <path
        d={`M ${x0 - 6} ${KERB_TOP} L ${x1 + 6} ${KERB_TOP} L ${x1 + 4} ${KERB_TOP - 4} L ${x0 - 4} ${KERB_TOP - 4} Z`}
        fill="#fff6e6"
        opacity={0.7}
      />
      <path
        d={`M ${x0 - 2} ${KERB_TOP - cope} L ${x1 + 2} ${KERB_TOP - cope} L ${x1} ${KERB_TOP - cope + 3} L ${x0} ${KERB_TOP - cope + 3} Z`}
        fill="#8a7058"
        opacity={0.45}
      />
      {[0.18, 0.47, 0.73].map((t, i) => {
        const cx = lerp(x0 + 24, x1 - 36, t);
        return <path key={`chip${i}`} d={`M ${cx} ${KERB_TOP - cope} l ${16 + i * 3} 0 l ${-5} 8 Z`} fill="#b56840" />;
      })}
      {moss &&
        [0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={`moss${i}`}
            cx={x0 + 28 + i * 34 + hash(seed + i) * 10}
            cy={KERB_BOT - 6}
            rx={8 + hash(seed + i + 2) * 10}
            ry={3 + hash(seed + i + 3) * 2}
            fill={i % 2 ? "#3f6a38" : "#6d8f48"}
            opacity={0.55}
          />
        ))}
    </g>
  );
}

/**
 * Trunk only, cut off low. A few leaves and two fruits so it reads as citrus.
 * The canopy is LemonCourtMid. Sway stays inside a degree or two.
 */
function LemonStub({ x, top, seed, sway }: { x: number; top: number; seed: number; sway: number }) {
  const w = 10 + hash(seed) * 4;
  return (
    <g transform={`translate(${x} 0) rotate(${sway})`}>
      <path
        d={`M ${-w} -4 C ${-w - 3} ${top * 0.45} ${-w * 0.3} ${top + 16} ${-w * 0.15} ${top}
            L ${w * 0.35} ${top} C ${w * 0.2} ${top + 18} ${w + 2} ${top * 0.4} ${w - 1} -2 Z`}
        fill="#5c4334"
      />
      <path
        d={`M ${-w + 2} -4 C ${-w} ${top * 0.5} ${-w * 0.2} ${top + 20} ${-1} ${top}
            L ${w * 0.15} ${top} L ${w * 0.05} -2 Z`}
        fill="#3a281c"
        opacity={0.45}
      />
      <path
        d={`M ${w * 0.15} ${top + 8} L ${w * 0.45} -6`}
        stroke="#c4a88a"
        strokeWidth={2}
        opacity={0.4}
        strokeLinecap="round"
      />
      {[0.3, 0.55, 0.78].map((t, i) => (
        <path
          key={`bark${i}`}
          d={`M ${(hash(seed + i) - 0.5) * w} ${lerp(-8, top + 24, t)} q ${2} ${-10} ${-1} ${-16}`}
          fill="none"
          stroke="#2a1a12"
          strokeWidth={0.8}
          opacity={0.45}
        />
      ))}
      <g transform={`translate(0 ${top})`}>
        {[
          [-16, 4, 13, 6, -18],
          [10, -2, 14, 6, 16],
          [-4, -8, 11, 5, -6],
          [18, 6, 9, 4, 24],
          [-22, 10, 8, 4, -30],
        ].map(([lx, ly, rx, ry, rot], i) => (
          <ellipse
            key={`leaf${i}`}
            cx={lx}
            cy={ly}
            rx={rx}
            ry={ry}
            transform={`rotate(${rot} ${lx} ${ly})`}
            fill={i % 2 ? "#3f6b34" : "#2c4e28"}
          />
        ))}
        <ellipse cx={-12} cy={2} rx={5.5} ry={4.2} fill="#d2b43a" />
        <ellipse cx={-14} cy={1} rx={2} ry={1.4} fill="#f2e6a0" opacity={0.7} />
        <ellipse cx={12} cy={-4} rx={5} ry={3.8} fill="#c6a22e" />
        <ellipse cx={10.5} cy={-5} rx={1.6} ry={1.1} fill="#f4e8aa" opacity={0.65} />
      </g>
    </g>
  );
}

export const LemonCourtArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `lc${useId().replace(/:/g, "")}`;
  const hole = archHole(ARCH_X, SPRING_Y, SILL_Y, R);
  const facade = `M ${WALL_L} ${WALL_TOP} L ${WALL_R} ${WALL_TOP} L ${WALL_R} ${SILL_Y} L ${WALL_L} ${SILL_Y} Z ${hole}`;
  const swayL = Math.sin(f * 0.05) * 1.15;
  const swayR = Math.sin(f * 0.05 + 1.7) * 1.05;
  const drift = Math.sin(f * 0.035) * 5;
  const wallH = SILL_Y - WALL_TOP;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-terra`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d09068" />
          <stop offset="48%" stopColor="#c47a52" />
          <stop offset="100%" stopColor="#9a5438" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a1c0c" stopOpacity={0.32} />
          <stop offset="42%" stopColor="#ffd8a8" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff0d0" stopOpacity={0.26} />
        </linearGradient>
        <linearGradient id={`${uid}-eave`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0c06" stopOpacity={0.5} />
          <stop offset="60%" stopColor="#1a0c06" stopOpacity={0.16} />
          <stop offset="100%" stopColor="#1a0c06" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-lime`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7f1e4" />
          <stop offset="55%" stopColor="#e7dcc8" />
          <stop offset="100%" stopColor="#cfc1a6" />
        </linearGradient>
        <linearGradient id={`${uid}-earth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a67c52" />
          <stop offset="45%" stopColor="#c4a078" />
          <stop offset="100%" stopColor="#8d6844" />
        </linearGradient>
        <linearGradient id={`${uid}-room`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cbb89a" />
          <stop offset="70%" stopColor="#b7a48a" />
          <stop offset="100%" stopColor="#8a7058" />
        </linearGradient>
        <pattern id={`${uid}-bond`} width="28" height="16" patternUnits="userSpaceOnUse">
          <rect width="28" height="16" fill="#b56a44" />
          <rect x="0.8" y="0.7" width="26.2" height="6.6" fill="#c47a52" />
          <rect x="0.8" y="8.6" width="12.2" height="6.4" fill="#a85d3c" />
          <rect x="14.8" y="8.6" width="12.4" height="6.4" fill="#9a5438" />
          <path d="M 0 8 H 28 M 14 0 V 8 M 0 8 V 16 M 28 8 V 16" stroke="#6a3220" strokeWidth="0.7" />
        </pattern>
        <clipPath id={`${uid}-facade`} clipPathUnits="userSpaceOnUse">
          <path clipRule="evenodd" d={facade} />
        </clipPath>
      </defs>

      <ContactShadow x={1120} y={16} rx={980} ry={26} opacity={0.34} sunDir={1} />
      <ContactShadow x={LEMON_COURT_STAND.x} y={10} rx={340} ry={14} opacity={0.22} sunDir={1} />

      {/* Packed earth. Wide enough that a zoom still shows yard, not an edge. */}
      <path
        d="M -540 36 C -200 18, 280 -8, 820 -4 C 1320 2, 1860 14, 2260 28 L 2280 52 L -560 54 Z"
        fill={`url(#${uid}-earth)`}
      />
      <path
        d="M -520 -6 C 80 -28, 640 -18, 1160 -22 C 1680 -26, 2060 -8, 2240 4 L 2200 22 C 1600 8, 900 12, 400 4 C 80 16, -240 8, -520 12 Z"
        fill="#b88960"
        opacity={0.55}
      />
      <MudMottle x={-500} y={-24} w={2720} h={70} seed={101} />
      {/* Wall shade on the earth, drifting a little with the leaves above. */}
      <ellipse cx={860 + drift} cy={10} rx={240} ry={16} fill="#3a2414" opacity={0.2} />
      <ellipse cx={340 + drift * 0.4} cy={8} rx={90} ry={12} fill="#3a2414" opacity={0.14} />
      <ellipse cx={1700 + drift * 0.5} cy={8} rx={110} ry={13} fill="#3a2414" opacity={0.14} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse
          key={`dapple${i}`}
          cx={700 + i * 48 + drift + hash(i + 3) * 16}
          cy={4 + hash(i + 6) * 10}
          rx={14 + hash(i) * 16}
          ry={5 + hash(i + 1) * 3}
          fill="#2a160c"
          opacity={0.1 + hash(i + 2) * 0.08}
        />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={`sweep${i}`}
          d={`M ${180 + i * 380} ${6 + (i % 2) * 6} q ${40 + hash(i) * 30} ${-4} ${90} 3`}
          fill="none"
          stroke="#d4b48a"
          strokeWidth={4}
          opacity={0.28}
          strokeLinecap="round"
        />
      ))}
      {/* Child stands here: local (820, 0). A worn scuff, not a marker. */}
      <ellipse cx={LEMON_COURT_STAND.x} cy={LEMON_COURT_STAND.y + 2} rx={36} ry={9} fill="#8a6244" opacity={0.4} />
      <ellipse cx={LEMON_COURT_STAND.x - 8} cy={LEMON_COURT_STAND.y + 1} rx={16} ry={5} fill="#c4a078" opacity={0.45} />

      {/* Void, then the room a figure can stand in. The wall covers everything outside the arch. */}
      <path d={hole} fill="#140c08" />
      <path
        d={`M ${ARCH_X - 78} ${SILL_Y - 128} L ${ARCH_X + 96} ${SILL_Y - 140} L ${ARCH_X + 70} ${CROWN_Y + 36} L ${ARCH_X - 58} ${CROWN_Y + 48} Z`}
        fill={`url(#${uid}-room)`}
      />
      <path
        d={`M ${ARCH_X - R + 10} ${SILL_Y} L ${ARCH_X + R - 10} ${SILL_Y} L ${ARCH_X + 96} ${SILL_Y - 140} L ${ARCH_X - 78} ${SILL_Y - 128} Z`}
        fill="#b48962"
      />
      <path
        d={`M ${ARCH_X - R + 10} ${SILL_Y} L ${ARCH_X + R - 10} ${SILL_Y} L ${ARCH_X + R - 22} ${SILL_Y - 8} L ${ARCH_X - R + 22} ${SILL_Y - 8} Z`}
        fill="#6a4030"
        opacity={0.35}
      />
      {[0, 1, 2].map((i) => {
        const by = lerp(SILL_Y - 168, SILL_Y - 250, i / 2);
        return (
          <g key={`beam${i}`}>
            <path d={`M ${ARCH_X - 70} ${by} L ${ARCH_X + 88} ${by - 8}`} stroke="#5a3820" strokeWidth={8} strokeLinecap="round" />
            <path d={`M ${ARCH_X - 70} ${by - 2} L ${ARCH_X + 88} ${by - 10}`} stroke="#c4a070" strokeWidth={1.6} opacity={0.45} strokeLinecap="round" />
          </g>
        );
      })}
      {[
        [ARCH_X - 20, SILL_Y - 220, 36, 14],
        [ARCH_X + 36, SILL_Y - 300, 28, 12],
        [ARCH_X - 40, SILL_Y - 360, 22, 10],
      ].map(([fx, fy, fw, fh], i) => (
        <ellipse key={`flake${i}`} cx={fx} cy={fy} rx={fw} ry={fh} fill={i % 2 ? "#b56840" : "#a85d3c"} opacity={0.45} />
      ))}
      <path d={`M ${ARCH_X - R + 8} ${SPRING_Y} L ${ARCH_X - R + 36} ${SILL_Y - 20} L ${ARCH_X - R + 16} ${SILL_Y} L ${ARCH_X - R + 4} ${SILL_Y} Z`} fill="#1c0e08" opacity={0.35} />
      <ellipse cx={ARCH_X + 10} cy={SILL_Y - 36} rx={70} ry={14} fill="#ffd8a8" opacity={0.14} />

      {/* Thickness at each end of this stretch. Short returns, no side rooms, no roof. */}
      <path d={`M ${WALL_L} ${WALL_TOP} L ${WALL_L - 78} ${WALL_TOP + 36} L ${WALL_L - 70} 10 L ${WALL_L} 0 Z`} fill="#8a4a32" />
      <path d={`M ${WALL_L} ${WALL_TOP} L ${WALL_L - 78} ${WALL_TOP + 36} L ${WALL_L - 72} ${WALL_TOP + 48} L ${WALL_L} ${WALL_TOP + 14} Z`} fill="#e7dcc8" />
      <path d={`M ${WALL_R} ${WALL_TOP} L ${WALL_R + 82} ${WALL_TOP + 32} L ${WALL_R + 74} 12 L ${WALL_R} 0 Z`} fill="#c48460" />
      <path d={`M ${WALL_R} ${WALL_TOP} L ${WALL_R + 82} ${WALL_TOP + 32} L ${WALL_R + 76} ${WALL_TOP + 46} L ${WALL_R} ${WALL_TOP + 14} Z`} fill="#f7f1e4" />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={`ret${i}`}
          d={`M ${WALL_L - 8} ${-80 - i * 120} L ${WALL_L - 62} ${-62 - i * 116}`}
          stroke="#6a3220"
          strokeWidth={1}
          opacity={0.35}
        />
      ))}

      <g clipPath={`url(#${uid}-facade)`}>
        <rect x={WALL_L} y={WALL_TOP} width={WALL_R - WALL_L} height={wallH} fill={`url(#${uid}-terra)`} />
        <rect x={WALL_L} y={WALL_TOP} width={WALL_R - WALL_L} height={wallH} fill={`url(#${uid}-bond)`} opacity={0.72} />
        <rect x={WALL_L} y={WALL_TOP} width={WALL_R - WALL_L} height={wallH} fill={`url(#${uid}-sun)`} />
        <rect x={WALL_L} y={WALL_TOP} width={WALL_R - WALL_L} height={120} fill={`url(#${uid}-eave)`} />
        <rect x={WALL_L} y={SPRING_Y - 14} width={WALL_R - WALL_L} height={16} fill={`url(#${uid}-lime)`} />
        <rect x={WALL_L} y={SPRING_Y - 14} width={WALL_R - WALL_L} height={3} fill="#fff6e6" opacity={0.7} />
        <rect x={WALL_L} y={SPRING_Y} width={WALL_R - WALL_L} height={3} fill="#8a7058" opacity={0.4} />
        {[620, 860, 1460, 1700].map((cx, i) => (
          <path key={`band${i}`} d={`M ${cx} ${SPRING_Y - 14} l ${16 + i * 2} 0 l -5 10 Z`} fill="#b56840" />
        ))}
        {[
          [560, -200],
          [740, -340],
          [900, -500],
          [1420, -220],
          [1580, -380],
          [1720, -260],
        ].map(([bx, by], i) => (
          <rect
            key={`rep${i}`}
            x={bx}
            y={by}
            width={24}
            height={11}
            rx={1}
            fill={hash(i + 4) > 0.5 ? "#8a4a32" : "#d09068"}
            stroke="#6a3220"
            strokeWidth={0.4}
          />
        ))}
        <path d="M 640 -460 q 8 22 2 40" fill="none" stroke="#5a2c18" strokeWidth={1} opacity={0.4} />
        <path d="M 1660 -300 q 6 16 -2 32" fill="none" stroke="#5a2c18" strokeWidth={0.9} opacity={0.35} />
      </g>

      {/* Jambs: brick face, shade on the left, a lit arris on the right, cream imposts. */}
      <g>{bricks(ARCH_X - R - 36, SPRING_Y, 36, DOOR_H, 21)}</g>
      <g>{bricks(ARCH_X + R, SPRING_Y, 36, DOOR_H, 27)}</g>
      <rect x={ARCH_X - R - 36} y={SPRING_Y} width={8} height={DOOR_H} fill="#3a1c0c" opacity={0.28} />
      <rect x={ARCH_X + R + 28} y={SPRING_Y} width={8} height={DOOR_H} fill="#fff6e6" opacity={0.18} />
      {[ARCH_X - R - 46, ARCH_X + R - 8].map((ix) => (
        <g key={`impost${ix}`}>
          <rect x={ix} y={SPRING_Y - 16} width={54} height={20} fill={`url(#${uid}-lime)`} />
          <rect x={ix} y={SPRING_Y - 16} width={54} height={4} fill="#fff6e6" opacity={0.75} />
          <rect x={ix} y={SPRING_Y} width={54} height={4} fill="#8a7058" opacity={0.4} />
          <path d={`M ${ix + 10} ${SPRING_Y - 8} l 14 2 l -3 7 Z`} fill="#c47a52" />
        </g>
      ))}

      {Array.from({ length: 11 }, (_, i) => {
        const slot = 1 / 11;
        const gap = 0.012;
        const t0 = i * slot + gap;
        const t1 = (i + 1) * slot - gap;
        const key = i === 5;
        const tone = key ? "#e6c2a4" : hash(i + 2) > 0.66 ? "#d09068" : hash(i + 2) > 0.33 ? "#c47a52" : "#a85d3c";
        return (
          <path
            key={`vous${i}`}
            d={ringStone(ARCH_X, SPRING_Y, t0, t1, R - 1, R + RING + (key ? 6 : 0))}
            fill={tone}
            stroke="#5a2c18"
            strokeWidth={0.8}
          />
        );
      })}
      <path
        d={arcPts(ARCH_X, SPRING_Y, R - 2, 14)
          .map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
          .join(" ")}
        fill="none"
        stroke="#3a1a10"
        strokeWidth={8}
        opacity={0.55}
      />
      <path
        d={arcPts(ARCH_X, SPRING_Y, R + RING, 14)
          .map((p, i) => `${i ? "L" : "M"} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
          .join(" ")}
        fill="none"
        stroke="#f0d2b4"
        strokeWidth={2}
        opacity={0.5}
      />
      <path
        d={`M ${ARCH_X - R} ${SPRING_Y} L ${ARCH_X - R + 16} ${SPRING_Y + 8} L ${ARCH_X - R + 12} ${SILL_Y} L ${ARCH_X - R} ${SILL_Y} Z`}
        fill="#2a140c"
        opacity={0.45}
      />
      <path
        d={`M ${ARCH_X + R - 8} ${SPRING_Y} L ${ARCH_X + R} ${SPRING_Y + 4} L ${ARCH_X + R} ${SILL_Y} L ${ARCH_X + R - 10} ${SILL_Y} Z`}
        fill="#e2b898"
        opacity={0.4}
      />

      {/* Level parapet. The roof stays behind it; this face has no upper storey. */}
      <path d={`M ${WALL_L - 6} ${WALL_TOP + 36} L ${WALL_R + 8} ${WALL_TOP + 34} L ${WALL_R + 4} ${WALL_TOP + 18} L ${WALL_L - 2} ${WALL_TOP + 20} Z`} fill="#6a3824" />
      <path d={`M ${WALL_L - 10} ${WALL_TOP + 22} L ${WALL_R + 12} ${WALL_TOP + 20} L ${WALL_R + 8} ${WALL_TOP + 4} L ${WALL_L - 6} ${WALL_TOP + 6} Z`} fill={`url(#${uid}-lime)`} />
      <path d={`M ${WALL_L - 14} ${WALL_TOP} L ${WALL_R + 16} ${WALL_TOP - 2} L ${WALL_R + 10} ${WALL_TOP - 16} L ${WALL_L - 8} ${WALL_TOP - 14} Z`} fill={`url(#${uid}-lime)`} />
      <path d={`M ${WALL_L - 14} ${WALL_TOP} L ${WALL_R + 16} ${WALL_TOP - 2} L ${WALL_R + 14} ${WALL_TOP - 6} L ${WALL_L - 10} ${WALL_TOP - 5} Z`} fill="#fff6e6" opacity={0.65} />
      {[560, 980, 1500, 1760].map((sx, i) => (
        <path
          key={`stain${i}`}
          d={`M ${sx} ${WALL_TOP + 8} q ${3 + i} 14 ${-1} ${22 + hash(i) * 14}`}
          fill="none"
          stroke="#6a4228"
          strokeWidth={1.2}
          opacity={0.28}
        />
      ))}
      <path d={`M 1688 ${WALL_TOP + 2} l 20 0 l -4 8 Z`} fill="#b56840" />

      {/* Empty timber pegs on the shaded pier. */}
      {[640, 700].map((px) => (
        <g key={`peg${px}`}>
          <rect x={px} y={-250} width={16} height={7} rx={2} fill="#5a3820" />
          <ellipse cx={px + 16} cy={-246} rx={4} ry={4} fill="#8a6244" />
        </g>
      ))}

      {/* Foundation beside the opening, and one step whose top is the sill. */}
      <g>{bricks(WALL_L, SILL_Y, ARCH_X - R - WALL_L, -SILL_Y, 4)}</g>
      <g>{bricks(ARCH_X + R, SILL_Y, WALL_R - ARCH_X - R, -SILL_Y, 6)}</g>
      <rect x={WALL_L} y={SILL_Y} width={ARCH_X - R - WALL_L} height={5} fill={`url(#${uid}-lime)`} />
      <rect x={ARCH_X + R} y={SILL_Y} width={WALL_R - ARCH_X - R} height={5} fill={`url(#${uid}-lime)`} />
      {[520, 760, 900, 1460, 1700].map((cx, i) => (
        <ellipse key={`salt${i}`} cx={cx} cy={-16} rx={22 + (i % 3) * 6} ry={6} fill="#f7f4ee" opacity={0.16} />
      ))}
      <path d={`M ${ARCH_X - R - 6} ${SILL_Y} L ${ARCH_X - R + 8} ${SILL_Y + 6} L ${ARCH_X - R + 8} 6 L ${ARCH_X - R - 4} 4 Z`} fill="#5a2c18" />
      <path d={`M ${ARCH_X + R + 6} ${SILL_Y} L ${ARCH_X + R - 8} ${SILL_Y + 6} L ${ARCH_X + R - 8} 6 L ${ARCH_X + R + 4} 4 Z`} fill="#e2b898" opacity={0.55} />
      <rect x={ARCH_X - R - 4} y={SILL_Y + 6} width={R * 2 + 8} height={-SILL_Y - 2} fill="#a85d3c" />
      <g>{bricks(ARCH_X - R, SILL_Y + 12, R * 2, -SILL_Y - 14, 11)}</g>
      <rect x={ARCH_X - R - 12} y={SILL_Y} width={R * 2 + 24} height={7} fill={`url(#${uid}-lime)`} />
      <rect x={ARCH_X - R - 12} y={SILL_Y} width={R * 2 + 24} height={3} fill="#fff6e6" opacity={0.75} />
      <path d={`M ${ARCH_X - 20} ${SILL_Y} l 22 0 l -5 7 Z`} fill="#b56840" />
      <rect x={ARCH_X + R - 10} y={SILL_Y + 6} width={8} height={-SILL_Y - 2} fill="#fff6e6" opacity={0.12} />

      {/* Hinted lemons. Bases sit behind the kerb; the trees themselves are not drawn. */}
      <LemonStub x={330} top={-168} seed={8} sway={swayL} />
      <LemonStub x={1700} top={-186} seed={15} sway={swayR} />

      {/* Low brick edge, broken for the path. The gap holds the child and the step. */}
      <KerbRun x0={-460} x1={680} seed={8} moss />
      <KerbRun x0={1360} x1={2140} seed={17} />

      {/* Dapples on the open earth, after the kerb so the gap stays shaded. */}
      {[0, 1, 2, 3].map((i) => (
        <ellipse
          key={`shade${i}`}
          cx={LEMON_COURT_STAND.x - 40 + i * 36 + drift}
          cy={6 + (i % 2) * 4}
          rx={18 + hash(i + 8) * 14}
          ry={6}
          fill="#2a160c"
          opacity={0.12}
        />
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse
          key={`peb${i}`}
          cx={-420 + i * 160 + hash(i + 1) * 28}
          cy={18 + hash(i + 4) * 10}
          rx={2.4 + hash(i) * 2.6}
          ry={1.6 + hash(i + 2) * 1.2}
          fill={hash(i + 5) > 0.5 ? "#8a7a68" : "#e4d8c8"}
          opacity={0.75}
        />
      ))}
    </g>
  );
};
