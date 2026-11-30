/**
 * Birth room — the quiet inner room, seen close (place 15).
 * Mud, one low do-chala of খড়. A little of the outside wall remains at the
 * door. The rest of the card is the room: packed-earth floor, four-legged
 * charpai, clay lamp with a warm pool on the floor, water kolshi.
 * Not a hospital, not a yard hut, no instruments, no blood, no glass, no steel,
 * and not the family-house front (that is Sample 1).
 *
 * Origin (x, y) is the yard ground. Negative local y is up.
 * The packed-earth floor and the timber sill are the same standing line.
 *
 * Doorway — Balak stands in the opening, feet on the sill. Do not move him.
 *   clear opening local x = 315–525 (210 px when ROOM_K is 0.85)
 *   centre local x = 420, sill local y = -28
 *   head of the opening local y = -428 (DOOR_H above the sill)
 *   timber jambs sit just outside, at local x 303–315 and 525–537
 *   the leaf is swung onto the left pier and does not enter 315–525
 *
 * Charu stands on that same floor, beside the charpai, not on it. Do not move her.
 *   local x = 760, local y = -28
 *   the charpai frame starts clear of her, local x 930, and its four legs
 *   meet the floor with a shadow under them
 *   the lamp's pool is on that floor, not a halo in the door
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { BambooBar, BambooPost, DOOR_H, MudMottle, ROOM_GROUND, ROOM_K, bricks } from "../SvgRooms";

/** Balak's feet: centre of the clear opening, on the sill. */
export const BIRTH_DOOR = { x: 420, y: -28 } as const;
/** Charu's feet: same floor, beside the charpai, not on the bed. */
export const BIRTH_FLOOR = { x: 760, y: -28 } as const;

const FLOOR_Y = BIRTH_DOOR.y;
/** Wider than an adult at ROOM_K. 210 when ROOM_K is 0.85. Height is DOOR_H. */
const DOOR_CLEAR = Math.round(200 * ROOM_K + 40);
const DOOR_CX = BIRTH_DOOR.x;
const DOOR_L = DOOR_CX - DOOR_CLEAR / 2;
const DOOR_R = DOOR_L + DOOR_CLEAR;
const DOOR_TOP = FLOOR_Y - DOOR_H;

const CHARU_X = BIRTH_FLOOR.x;
/** Clear of an adult standing at BIRTH_FLOOR. Head of the bed is toward her. */
const BED_L = CHARU_X + Math.round(120 * ROOM_K) + 68;
const BED_R = BED_L + 460;

/** Shallow room, so the walls sit close instead of a hut across a yard. */
const BACK_L = 292;
const BACK_R = 1504;
const BACK_TOP = -628;
const FLOOR_FAR = -198;
const SOFFIT_Y = -484;
const CAP_TOP = -980;
const OUT_L = 158;

const LAMP_X = 1048;
const LAMP_BASE = -292;
/** Near foot of the charpai, on the packed-earth floor (FLOOR_Y), clear of Charu. */
const KOLSHI_X = BED_R - 36;
const KOLSHI_Y = FLOOR_Y;

const WIN_X = 1268;
const WIN_Y = -440;
const WIN_W = 76;
const WIN_H = 50;

const FLOOR_PATH = `M 236 ${FLOOR_Y} L 1610 ${FLOOR_Y} L ${BACK_R - 8} ${FLOOR_FAR + 4} L ${BACK_L + 8} ${FLOOR_FAR} Z`;
const BACK_PATH = `M ${BACK_L} ${FLOOR_FAR} L ${BACK_L + 18} ${BACK_TOP} L ${BACK_R - 6} ${BACK_TOP - 10} L ${BACK_R} ${FLOOR_FAR + 4} Z`;
const CEIL_PATH = `M ${BACK_L + 18} ${BACK_TOP} L ${BACK_R - 6} ${BACK_TOP - 10} L 1692 ${SOFFIT_Y} L 508 ${SOFFIT_Y + 8} Z`;
const CAP_PATH = `M ${BACK_L - 10} ${BACK_TOP + 8} L ${BACK_R + 20} ${BACK_TOP - 16} L 1648 ${CAP_TOP} L 430 ${CAP_TOP + 24} Z`;
const THATCH = `M 112 -506 Q 390 -542 668 -496 L 628 -662 Q 392 -706 156 -648 Z`;

/** Thin rope top, high in the room. All four feet sit below it so the legs stay visible. */
const BED = {
  nL: [BED_L, -148],
  nR: [BED_R, -142],
  fR: [BED_R - 62, -186],
  fL: [BED_L + 56, -180],
} as const;
const FEET = {
  nL: [BED_L + 4, -36],
  nR: [BED_R - 10, -32],
  fR: [BED_R - 46, -72],
  fL: [BED_L + 42, -78],
} as const;

function qAt(t: number, a: number, c: number, b: number) {
  const u = 1 - t;
  return u * u * a + 2 * u * t * c + t * t * b;
}

/** Slow oil gutter. Always in about (0.72, 1). */
function lampFlick(f: number) {
  const a = noise2D("birth-lamp", f * 0.07, 0.2);
  const b = noise2D("birth-lamp-gutter", f * 0.15, 0.85);
  return 0.84 + a * 0.08 + b * 0.04;
}

function ClayLamp({ cx, base, f }: { cx: number; base: number; f: number }) {
  const flick = lampFlick(f);
  const lean = noise2D("birth-flame", f * 0.11, 0.4) * 1.15;
  const tall = 12 + noise2D("birth-flame-h", f * 0.09, 1.2) * 1.6;
  const bowl = base - 7;
  const tipX = cx + 3.5 + lean;
  const tipY = bowl - 3 - tall;
  return (
    <g>
      <ellipse cx={cx} cy={base + 2} rx={13} ry={3} fill="#2a1608" opacity={0.28} />
      <path
        d={`M ${cx - 11} ${bowl + 2} Q ${cx} ${bowl + 7} ${cx + 11} ${bowl + 2} Q ${cx + 7} ${bowl - 3} ${cx} ${bowl - 4} Q ${cx - 7} ${bowl - 3} ${cx - 11} ${bowl + 2} Z`}
        fill="#c4683c"
        stroke="#6a3018"
        strokeWidth={0.6}
      />
      <path
        d={`M ${cx - 5} ${bowl} Q ${cx} ${bowl - 2} ${cx + 4} ${bowl - 0.4}`}
        stroke="#f0b07a"
        strokeWidth={1.3}
        fill="none"
        opacity={0.7}
        strokeLinecap="round"
      />
      <path d={`M ${cx + 7} ${bowl - 1} L ${cx + 15} ${bowl + 1} L ${cx + 7} ${bowl - 4} Z`} fill="#a85a32" />
      <path
        d={`M ${cx + 1.5} ${bowl - 3} Q ${cx + 2.4 + lean * 0.4} ${bowl - 3 - tall * 0.55} ${tipX} ${tipY} Q ${cx + 4.6} ${bowl - 3 - tall * 0.4} ${cx + 6.2} ${bowl - 3} Z`}
        fill="#ffb04a"
        opacity={0.88 + 0.12 * flick}
      />
      <path
        d={`M ${cx + 2.8} ${bowl - 3} Q ${cx + 3.4} ${bowl - 4 - tall * 0.35} ${tipX - lean * 0.15} ${tipY + 3.6} Q ${cx + 4.2} ${bowl - 3.5} ${cx + 4.8} ${bowl - 3} Z`}
        fill="#fff1c8"
        opacity={flick}
      />
    </g>
  );
}

function WoodLeg({ x, top, bot, w }: { x: number; top: number; bot: number; w: number }) {
  return (
    <g>
      <rect x={x} y={top} width={w} height={bot - top} rx={1.6} fill="#5c3a22" />
      <rect x={x + w - 4} y={top} width={4} height={bot - top} fill="#3a2414" />
      <rect x={x + 1.6} y={top + 2} width={2.4} height={bot - top - 8} fill="#e2c49a" opacity={0.4} />
      <rect x={x - 2.5} y={bot - 6} width={w + 5} height={7} rx={1.2} fill="#4a2c16" />
      <ellipse cx={x + w / 2 + 2} cy={bot + 2} rx={w * 0.7} ry={3.2} fill="#1a0c08" opacity={0.45} />
    </g>
  );
}

export const BirthRoomArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `br${useId().replace(/:/g, "")}`;
  const flick = lampFlick(f);

  const legs: Array<[number, number, number, number]> = [
    [FEET.fL[0], BED.fL[1], FEET.fL[1], 18],
    [FEET.fR[0], BED.fR[1], FEET.fR[1], 18],
    [FEET.nL[0], BED.nL[1], FEET.nL[1], 22],
    [FEET.nR[0], BED.nR[1], FEET.nR[1], 22],
  ];

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-mud`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4a06a" />
          <stop offset="55%" stopColor="#b8875a" />
          <stop offset="100%" stopColor="#9a6a42" />
        </linearGradient>
        <linearGradient id={`${uid}-inside`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4a3020" />
          <stop offset="48%" stopColor="#6a4630" />
          <stop offset="100%" stopColor="#8a6244" />
        </linearGradient>
        <linearGradient id={`${uid}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8a6244" />
          <stop offset="100%" stopColor="#5c3c28" />
        </linearGradient>
        <linearGradient id={`${uid}-thatch`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e2c47a" />
          <stop offset="45%" stopColor="#c9a35a" />
          <stop offset="100%" stopColor="#8e6a32" />
        </linearGradient>
        <linearGradient id={`${uid}-ceil`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#5a3c22" />
          <stop offset="40%" stopColor="#3a2414" />
          <stop offset="100%" stopColor="#24160e" />
        </linearGradient>
        <linearGradient id={`${uid}-floor`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#d7b98a" />
          <stop offset="55%" stopColor="#c4a06e" />
          <stop offset="100%" stopColor="#a07850" />
        </linearGradient>
        <linearGradient id={`${uid}-clay`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e09868" />
          <stop offset="48%" stopColor="#c4683c" />
          <stop offset="100%" stopColor="#8a3c22" />
        </linearGradient>
        <radialGradient id={`${uid}-pool`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff1c8" stopOpacity={0.92} />
          <stop offset="28%" stopColor="#ffc56a" stopOpacity={0.62} />
          <stop offset="62%" stopColor="#e8883a" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#e8883a" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-lamp`} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#fff1c8" />
          <stop offset="46%" stopColor="#ffb15a" />
          <stop offset="100%" stopColor="#ffb15a" stopOpacity={0} />
        </radialGradient>
        <pattern id={`${uid}-khor`} width="34" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <rect width="34" height="48" fill="#c9a35a" />
          <line x1="2" y1="-4" x2="6" y2="52" stroke="#e8c878" strokeWidth="1.3" />
          <line x1="8" y1="0" x2="9" y2="48" stroke="#a8823e" strokeWidth="1" />
          <line x1="14" y1="-6" x2="18" y2="54" stroke="#d4b46a" strokeWidth="1.35" />
          <line x1="22" y1="2" x2="23" y2="46" stroke="#8e6a32" strokeWidth="0.85" />
          <line x1="28" y1="-2" x2="32" y2="50" stroke="#b89048" strokeWidth="1.05" />
        </pattern>
        <pattern id={`${uid}-khor-dark`} width="36" height="44" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">
          <rect width="36" height="44" fill="#3a2414" />
          <line x1="3" y1="-4" x2="7" y2="48" stroke="#6a4a28" strokeWidth="1.4" />
          <line x1="12" y1="0" x2="14" y2="44" stroke="#8a6840" strokeWidth="1.1" />
          <line x1="22" y1="-6" x2="24" y2="50" stroke="#4a3018" strokeWidth="1.2" />
          <line x1="30" y1="2" x2="33" y2="46" stroke="#7a5a34" strokeWidth="0.9" />
        </pattern>
        <clipPath id={`${uid}-floor`}>
          <path d={FLOOR_PATH} />
        </clipPath>
        <clipPath id={`${uid}-back`}>
          <path d={BACK_PATH} />
        </clipPath>
        <clipPath id={`${uid}-ceil`}>
          <path d={CEIL_PATH} />
        </clipPath>
        <clipPath id={`${uid}-cap`}>
          <path d={CAP_PATH} />
        </clipPath>
        <clipPath id={`${uid}-thatch`}>
          <path d={THATCH} />
        </clipPath>
        <clipPath id={`${uid}-pier`}>
          <path d={`M ${OUT_L} -512 L ${DOOR_L - 12} -500 L ${DOOR_L - 12} ${FLOOR_Y} L ${OUT_L - 6} ${FLOOR_Y} Z`} />
        </clipPath>
        <clipPath id={`${uid}-side`}>
          <path d={`M ${BACK_R} ${FLOOR_FAR + 4} L 1636 ${FLOOR_Y} L 1672 ${SOFFIT_Y + 6} L ${BACK_R + 14} ${BACK_TOP - 8} Z`} />
        </clipPath>
        <filter id={`${uid}-glow`} x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
        <filter id={`${uid}-poolblur`} x="-30%" y="-40%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id={`${uid}-bedshadow`} x="-20%" y="-30%" width="140%" height="160%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* a little outside wall: left cheek of the door only */}
      <path d={`M ${OUT_L - 46} -456 L ${OUT_L} -512 L ${OUT_L - 4} ${FLOOR_Y + 4} L ${OUT_L - 52} -6 Z`} fill="#6a4a32" />
      <path d={`M ${OUT_L - 46} -456 L ${OUT_L} -512 L ${OUT_L - 8} -498 L ${OUT_L - 40} -448 Z`} fill="#4a301c" opacity={0.55} />
      <path d={`M ${OUT_L} -512 L ${DOOR_L - 12} -500 L ${DOOR_L - 12} ${FLOOR_Y} L ${OUT_L - 6} ${FLOOR_Y} Z`} fill={`url(#${uid}-mud)`} />
      <g clipPath={`url(#${uid}-pier)`}>
        <MudMottle x={OUT_L - 8} y={-510} w={DOOR_L - OUT_L} h={490} seed={181} />
      </g>
      <rect x={OUT_L} y={-512} width={DOOR_L - OUT_L - 8} height={28} fill="#2a1608" opacity={0.22} />
      <ellipse cx={OUT_L + 36} cy={-340} rx={22} ry={10} fill="#8a5a38" opacity={0.35} />
      <path d={`M ${OUT_L + 28} -280 q 6 16 1 32`} fill="none" stroke="#5a3820" strokeWidth={1} opacity={0.35} />

      {/* inside the roof, so the room closes over the bed instead of opening onto the yard */}
      <path d={CAP_PATH} fill="#2a1c12" />
      <g clipPath={`url(#${uid}-cap)`}>
        <rect x={380} y={CAP_TOP - 12} width={1320} height={BACK_TOP - CAP_TOP + 48} fill={`url(#${uid}-khor-dark)`} opacity={0.88} />
        {Array.from({ length: 8 }, (_, c) => {
          const t = 0.12 + c * 0.1;
          const yL = lerp(BACK_TOP, CAP_TOP + 36, t);
          const yR = lerp(BACK_TOP - 10, CAP_TOP + 16, t);
          return (
            <path
              key={`cc${c}`}
              d={`M ${lerp(440, 560, t)} ${yL} Q 1040 ${yL - 18} ${lerp(1480, 1600, t)} ${yR}`}
              fill="none"
              stroke="#1a0e08"
              strokeWidth={2.6}
              opacity={0.4}
            />
          );
        })}
        {Array.from({ length: 18 }, (_, i) => {
          const t = (i + hash(i + 9) * 0.4) / 18;
          const x0 = lerp(480, 1580, t);
          const y0 = lerp(BACK_TOP + 6, CAP_TOP + 40, t);
          const col = hash(i + 2) > 0.5 ? "#6a4a28" : "#8a6840";
          return (
            <path
              key={`cs${i}`}
              d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} l ${(hash(i) - 0.4) * 10} ${-40 - hash(i + 3) * 36}`}
              stroke={col}
              strokeWidth={hash(i) > 0.5 ? 1.2 : 0.8}
              fill="none"
              opacity={0.35}
            />
          );
        })}
      </g>
      <path d={CEIL_PATH} fill={`url(#${uid}-ceil)`} />
      <g clipPath={`url(#${uid}-ceil)`}>
        <rect x={480} y={BACK_TOP - 30} width={1260} height={220} fill={`url(#${uid}-khor-dark)`} opacity={0.55} />
        {Array.from({ length: 7 }, (_, i) => {
          const t = (i + 0.5) / 7;
          const x0 = lerp(540, 1660, t);
          const x1 = lerp(BACK_L + 40, BACK_R - 20, t);
          const col = hash(i + 4) > 0.5 ? "#8a6840" : "#c6a056";
          return (
            <g key={`rf${i}`}>
              <line x1={x0} y1={SOFFIT_Y + 6} x2={x1} y2={BACK_TOP + 8} stroke="#2a1c10" strokeWidth={7} strokeLinecap="round" />
              <line x1={x0} y1={SOFFIT_Y + 4} x2={x1} y2={BACK_TOP + 6} stroke={col} strokeWidth={3.2} strokeLinecap="round" opacity={0.8} />
            </g>
          );
        })}
      </g>
      <path d={`M 508 ${SOFFIT_Y + 8} L 1692 ${SOFFIT_Y} L 1684 ${SOFFIT_Y + 16} L 516 ${SOFFIT_Y + 22} Z`} fill="#1a0e08" opacity={0.65} />

      {/* back wall */}
      <path d={BACK_PATH} fill={`url(#${uid}-inside)`} />
      <g clipPath={`url(#${uid}-back)`}>
        <MudMottle x={BACK_L} y={BACK_TOP} w={BACK_R - BACK_L} h={FLOOR_FAR - BACK_TOP} seed={173} />
        <rect x={BACK_L} y={BACK_TOP - 8} width={BACK_R - BACK_L} height={36} fill="#140c08" opacity={0.35} />
      </g>
      <path d={BACK_PATH} fill="#1a0c08" opacity={0.12} />

      {/* right side of the room, so the wall has a face */}
      <path
        d={`M ${BACK_R} ${FLOOR_FAR + 4} L 1636 ${FLOOR_Y} L 1672 ${SOFFIT_Y + 6} L ${BACK_R + 14} ${BACK_TOP - 8} Z`}
        fill={`url(#${uid}-side)`}
      />
      <path
        d={`M 1636 ${FLOOR_Y} L 1678 ${FLOOR_Y + 6} L 1710 ${SOFFIT_Y + 4} L 1672 ${SOFFIT_Y + 6} Z`}
        fill="#4a301c"
      />
      <path
        d={`M ${BACK_R + 14} ${BACK_TOP - 8} L 1672 ${SOFFIT_Y + 6} L 1704 ${SOFFIT_Y - 8} L 1640 ${BACK_TOP - 36} Z`}
        fill="#5a3c22"
      />
      <g clipPath={`url(#${uid}-side)`}>
        <MudMottle x={1508} y={-560} w={180} h={380} seed={177} />
      </g>

      {/* one small barred window, high on the back wall. No glass. */}
      <rect x={WIN_X - 6} y={WIN_Y - 7} width={WIN_W + 12} height={8} rx={1} fill="#5a3820" />
      <rect x={WIN_X - 6} y={WIN_Y + WIN_H - 1} width={WIN_W + 12} height={8} rx={1} fill="#5a3820" />
      <rect x={WIN_X - 6} y={WIN_Y - 4} width={8} height={WIN_H + 8} fill="#5a3820" />
      <rect x={WIN_X + WIN_W - 2} y={WIN_Y - 4} width={8} height={WIN_H + 8} fill="#4a3018" />
      <rect x={WIN_X} y={WIN_Y} width={WIN_W} height={WIN_H} fill="#140c08" />
      {[0, 1, 2, 3].map((i) => (
        <BambooBar key={`wb${i}`} x={WIN_X + 8 + i * 16} y={WIN_Y + 3} h={WIN_H - 8} seed={41 + i} />
      ))}
      <path
        d={`M ${WIN_X + WIN_W + 4} ${WIN_Y + 2} L ${WIN_X + WIN_W + 22} ${WIN_Y + 8} L ${WIN_X + WIN_W + 20} ${WIN_Y + WIN_H - 2} L ${WIN_X + WIN_W + 4} ${WIN_Y + WIN_H} Z`}
        fill="#6a4830"
      />

      {/* lamp wash on the wall behind the shelf */}
      <ellipse cx={LAMP_X} cy={LAMP_BASE - 36} rx={120} ry={78} fill={`url(#${uid}-lamp)`} opacity={0.42 * flick} />

      {/* packed-earth floor. Front edge is the standing line, y = -28. */}
      <path d={FLOOR_PATH} fill={`url(#${uid}-floor)`} />
      {/* apron under the standing line so SampleShell's distant grass never shows as a green strip */}
      <path d={`M 200 ${FLOOR_Y} L 1640 ${FLOOR_Y} L 1680 220 L 160 220 Z`} fill="#b89060" />
      <path d={`M 236 ${FLOOR_Y} L 1610 ${FLOOR_Y} L 1596 ${FLOOR_Y - 8} L 250 ${FLOOR_Y - 8} Z`} fill="#6a4428" opacity={0.16} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={`sc${i}`}
          d={`M ${340 + i * 220} ${-60 - (i % 3) * 18} q ${20 + hash(i + 3) * 16} -4 ${58} 2`}
          fill="none"
          stroke="#7a4e30"
          strokeWidth={3.5}
          opacity={0.18}
          strokeLinecap="round"
        />
      ))}

      {/* warm pool on the floor, under the lamp. Clipped so it stays inside the room. */}
      <g clipPath={`url(#${uid}-floor)`}>
        <ellipse cx={LAMP_X + 16} cy={-96} rx={250} ry={62} fill={`url(#${uid}-pool)`} opacity={0.95 * flick} filter={`url(#${uid}-poolblur)`} />
        <ellipse cx={LAMP_X + 8} cy={-78} rx={120} ry={34} fill="#ffe0a8" opacity={0.42 * flick} />
        <ellipse cx={DOOR_CX + 8} cy={FLOOR_Y - 18} rx={78} ry={14} fill="#fff2d8" opacity={0.14} />
      </g>

      {/* charpai shadow on the floor, under the four feet */}
      <g clipPath={`url(#${uid}-floor)`}>
        <path
          d={`M ${FEET.nL[0] - 8} ${FEET.nL[1] + 10} L ${FEET.nR[0] + 22} ${FEET.nR[1] + 12} L ${FEET.fR[0] + 16} ${FEET.fR[1] + 10} L ${FEET.fL[0] - 6} ${FEET.fL[1] + 8} Z`}
          fill="#2a140c"
          opacity={0.5}
          filter={`url(#${uid}-bedshadow)`}
        />
        <path
          d={`M ${FEET.nL[0] + 4} ${FEET.nL[1] + 4} L ${FEET.nR[0] + 14} ${FEET.nR[1] + 6} L ${FEET.fR[0] + 8} ${FEET.fR[1] + 4} L ${FEET.fL[0] + 4} ${FEET.fL[1] + 2} Z`}
          fill="#1a0c08"
          opacity={0.28}
        />
      </g>

      {/* wooden charpai. Four legs reach the floor. Clear of Charu at x = 760. */}
      <g>
        {legs.slice(0, 2).map(([lx, top, bot, w], i) => (
          <WoodLeg key={`bl${i}`} x={lx} top={top} bot={bot} w={w} />
        ))}
        <path
          d={`M ${BED.nL[0]} ${BED.nL[1]} L ${BED.nR[0]} ${BED.nR[1]} L ${BED.fR[0]} ${BED.fR[1]} L ${BED.fL[0]} ${BED.fL[1]} Z`}
          fill="#4a3018"
        />
        <path
          d={`M ${BED.nL[0] + 14} ${BED.nL[1] - 7} L ${BED.nR[0] - 14} ${BED.nR[1] - 6} L ${BED.fR[0] - 10} ${BED.fR[1] + 7} L ${BED.fL[0] + 10} ${BED.fL[1] + 7} Z`}
          fill="#c4a15a"
        />
        {[0.22, 0.4, 0.58, 0.76].map((t) => {
          const xL = lerp(BED.nL[0] + 14, BED.fL[0] + 10, t);
          const xR = lerp(BED.nR[0] - 14, BED.fR[0] - 10, t);
          const yL = lerp(BED.nL[1] - 7, BED.fL[1] + 7, t);
          const yR = lerp(BED.nR[1] - 6, BED.fR[1] + 7, t);
          return <path key={`ht${t}`} d={`M ${xL} ${yL} L ${xR} ${yR}`} stroke="#8a6234" strokeWidth={3.2} opacity={0.72} />;
        })}
        {Array.from({ length: 12 }, (_, i) => {
          const t = (i + 0.5) / 12;
          const xN = lerp(BED.nL[0] + 20, BED.nR[0] - 20, t);
          const xF = lerp(BED.fL[0] + 14, BED.fR[0] - 14, t);
          const yN = lerp(BED.nL[1] - 7, BED.nR[1] - 6, t);
          const yF = lerp(BED.fL[1] + 7, BED.fR[1] + 7, t);
          return <path key={`vt${i}`} d={`M ${xN} ${yN} L ${xF} ${yF}`} stroke="#a88448" strokeWidth={2.1} opacity={0.6} />;
        })}
        <path
          d={`M ${BED.nL[0]} ${BED.nL[1]} L ${BED.nR[0]} ${BED.nR[1]} L ${BED.nR[0] - 2} ${BED.nR[1] + 9} L ${BED.nL[0] + 2} ${BED.nL[1] + 8} Z`}
          fill="#3a2414"
        />
        {/* short head posts on the left end, toward Charu. They do not reach the floor. */}
        <rect x={BED.nL[0] + 2} y={BED.nL[1] - 22} width={11} height={22} rx={2} fill="#6b4528" />
        <rect x={BED.fL[0]} y={BED.fL[1] - 18} width={11} height={18} rx={2} fill="#5a3820" />
        <ellipse cx={BED.nL[0] + 46} cy={(BED.nL[1] + BED.fL[1]) / 2 + 2} rx={30} ry={11} fill="#e7d7be" />
        <ellipse cx={BED.nL[0] + 40} cy={(BED.nL[1] + BED.fL[1]) / 2 - 1} rx={14} ry={4.5} fill="#f3ead8" opacity={0.85} />
        <path
          d={`M ${lerp(BED.nL[0], BED.nR[0], 0.58)} ${lerp(BED.nL[1], BED.nR[1], 0.58) - 4} L ${BED.nR[0] - 16} ${BED.nR[1] - 5} L ${BED.fR[0] - 12} ${BED.fR[1] + 5} L ${lerp(BED.fL[0], BED.fR[0], 0.58)} ${lerp(BED.fL[1], BED.fR[1], 0.58) + 4} Z`}
          fill="#efe2cc"
          opacity={0.94}
        />
        <path
          d={`M ${lerp(BED.nL[0], BED.nR[0], 0.62)} ${lerp(BED.nL[1], BED.nR[1], 0.62) - 2} L ${BED.nR[0] - 28} ${BED.nR[1] - 8}`}
          stroke="#d9c4a4"
          strokeWidth={1.5}
          opacity={0.85}
        />
        <ellipse cx={LAMP_X + 30} cy={-158} rx={64} ry={14} fill="#ffd7a0" opacity={0.2 * flick} />
        {legs.slice(2).map(([lx, top, bot, w], i) => (
          <WoodLeg key={`fl${i}`} x={lx} top={top} bot={bot} w={w} />
        ))}
      </g>

      {/* water kolshi at the foot of the bed — large enough to read in the close shot */}
      <g transform={`translate(${KOLSHI_X}, ${KOLSHI_Y}) scale(1.9)`}>
        <ellipse cx={2} cy={4} rx={20} ry={5} fill="#2a1608" opacity={0.42} />
        <path
          d="M -8 -48 C -8 -38 -18 -34 -18 -20 C -18 -6 -10 0 0 0 C 10 0 18 -6 18 -20 C 18 -34 8 -38 8 -48 Z"
          fill={`url(#${uid}-clay)`}
          stroke="#5a2818"
          strokeWidth={1}
        />
        <path d="M 2 -42 C 9 -34 13 -26 13 -16 C 13 -8 8 -2 2 0" fill="#8d3e1c" opacity={0.32} />
        <path d="M -12 -28 C -5 -33 2 -34 7 -30" stroke="#f0b07a" strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.8} />
        <path d="M -14 -18 C -4 -14 6 -14 14 -18" stroke="#f6f1e6" strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.65} />
        <ellipse cx={0} cy={-49} rx={11} ry={3.4} fill="#8d3e1c" stroke="#5a2818" strokeWidth={0.7} />
        <ellipse cx={0} cy={-50.5} rx={6.2} ry={1.7} fill="#1a3344" />
        <ellipse cx={-1.6} cy={-51} rx={2} ry={0.5} fill="#d5e8f2" opacity={0.55} />
      </g>

      {/* shelf and clay lamp. The warm pool is already on the floor under this. */}
      <path d={`M ${LAMP_X - 36} ${LAMP_BASE} L ${LAMP_X + 42} ${LAMP_BASE - 5} L ${LAMP_X + 46} ${LAMP_BASE + 8} L ${LAMP_X - 40} ${LAMP_BASE + 11} Z`} fill="#a87848" />
      <path d={`M ${LAMP_X - 36} ${LAMP_BASE} L ${LAMP_X + 42} ${LAMP_BASE - 5} L ${LAMP_X + 38} ${LAMP_BASE + 1} L ${LAMP_X - 32} ${LAMP_BASE + 4} Z`} fill="#e2c49a" opacity={0.45} />
      <path d={`M ${LAMP_X - 34} ${LAMP_BASE + 11} L ${LAMP_X + 40} ${LAMP_BASE + 8} L ${LAMP_X + 36} ${LAMP_BASE + 16} L ${LAMP_X - 30} ${LAMP_BASE + 18} Z`} fill="#5a3820" />
      <ellipse cx={LAMP_X} cy={LAMP_BASE - 22} rx={28} ry={16} fill={`url(#${uid}-lamp)`} opacity={0.55 * flick} filter={`url(#${uid}-glow)`} />
      <g transform={`translate(${LAMP_X}, ${LAMP_BASE}) scale(1.7)`}>
        <ClayLamp cx={0} base={0} f={f} />
      </g>

      {/* timber jambs outside the clear span 315–525, leaf on the left pier */}
      <path d={`M ${DOOR_L - 8} ${DOOR_TOP} L ${DOOR_L} ${DOOR_TOP + 5} L ${DOOR_L} ${FLOOR_Y} L ${DOOR_L - 8} ${FLOOR_Y} Z`} fill="#4a2c18" opacity={0.42} />
      <path d={`M ${DOOR_R} ${DOOR_TOP} L ${DOOR_R + 8} ${DOOR_TOP + 4} L ${DOOR_R + 8} ${FLOOR_Y} L ${DOOR_R} ${FLOOR_Y} Z`} fill="#f0d8b8" opacity={0.16} />
      <path
        d={`M ${DOOR_L} ${DOOR_TOP + 8} L ${DOOR_L - 46} ${DOOR_TOP + 26} L ${DOOR_L - 62} ${FLOOR_Y - 12} L ${DOOR_L} ${FLOOR_Y} Z`}
        fill="#7a5232"
      />
      <path
        d={`M ${DOOR_L - 46} ${DOOR_TOP + 26} L ${DOOR_L - 54} ${DOOR_TOP + 32} L ${DOOR_L - 70} ${FLOOR_Y - 14} L ${DOOR_L - 62} ${FLOOR_Y - 12} Z`}
        fill="#4a2c18"
      />
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={`pl${i}`}
          x1={DOOR_L - 4}
          y1={DOOR_TOP + 36 + i * 70}
          x2={DOOR_L - 46}
          y2={DOOR_TOP + 50 + i * 68}
          stroke="#5a3820"
          strokeWidth={1.5}
          opacity={0.5}
        />
      ))}
      <rect x={DOOR_L - 16} y={DOOR_TOP - 14} width={DOOR_CLEAR + 32} height={14} fill="#6b4528" />
      <rect x={DOOR_L - 16} y={DOOR_TOP - 14} width={DOOR_CLEAR + 32} height={3} fill="#c4a070" opacity={0.5} />
      <rect x={DOOR_L - 12} y={DOOR_TOP} width={12} height={DOOR_H} fill="#6b4528" />
      <rect x={DOOR_R} y={DOOR_TOP} width={12} height={DOOR_H} fill="#5a3820" />
      <rect x={DOOR_L - 12} y={DOOR_TOP} width={4} height={DOOR_H} fill="#2a140c" opacity={0.35} />
      {[0.32, 0.68].map((k, i) => (
        <g key={`hg${i}`}>
          <rect x={DOOR_L - 18} y={DOOR_TOP + DOOR_H * k} width={16} height={5} rx={1} fill="#2c241c" />
          <circle cx={DOOR_L - 6} cy={DOOR_TOP + DOOR_H * k + 2.5} r={1.3} fill="#5a5148" />
        </g>
      ))}
      <rect x={DOOR_L - 8} y={FLOOR_Y} width={DOOR_CLEAR + 16} height={7} fill="#6b4528" />
      <rect x={DOOR_L - 8} y={FLOOR_Y} width={DOOR_CLEAR + 16} height={2.5} fill="#c4a070" opacity={0.65} />

      {/* short bamboo plate and the little outside eave — not a house-wide roof */}
      <path d={`M 128 -508 Q 390 -528 652 -498`} stroke="#c6a056" strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d={`M 132 -512 Q 390 -532 648 -502`} stroke="#f0dc9a" strokeWidth={2.4} fill="none" opacity={0.4} strokeLinecap="round" />
      {[0.2, 0.45, 0.7].map((t, i) => (
        <ellipse key={`nd${i}`} cx={lerp(180, 600, t)} cy={-512} rx={6} ry={3.2} fill="#5a3c1c" />
      ))}
      <path d={`M 104 -500 Q 390 -534 676 -490 L 668 -496 Q 390 -542 112 -506 Z`} fill="#3a2414" opacity={0.55} />
      <path d={THATCH} fill={`url(#${uid}-thatch)`} />
      <g clipPath={`url(#${uid}-thatch)`}>
        <rect x={100} y={-720} width={600} height={240} fill={`url(#${uid}-khor)`} opacity={0.5} />
        {Array.from({ length: 5 }, (_, c) => {
          const t = 0.16 + c * 0.16;
          const yL = lerp(-506, -648, t);
          const yR = lerp(-496, -662, t);
          const yM = lerp(-542, -706, t);
          return (
            <path
              key={`co${c}`}
              d={`M ${lerp(130, 180, t)} ${yL} Q 390 ${yM} ${lerp(650, 610, t)} ${yR}`}
              fill="none"
              stroke="#5a3c18"
              strokeWidth={2.2}
              opacity={0.4}
            />
          );
        })}
        {Array.from({ length: 16 }, (_, i) => {
          const t = (i + hash(i) * 0.35) / 16;
          const x0 = lerp(130, 650, t);
          const y0 = qAt(t, -506, -542, -496);
          const x1 = lerp(170, 610, t);
          const y1 = qAt(t, -648, -706, -662);
          const col = hash(i) > 0.66 ? "#8e6a32" : hash(i) > 0.33 ? "#e8c878" : "#b89048";
          return (
            <path
              key={`st${i}`}
              d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${((x0 + x1) / 2).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`}
              stroke={col}
              strokeWidth={hash(i) > 0.5 ? 1.3 : 0.85}
              fill="none"
              opacity={0.35 + hash(i + 4) * 0.35}
            />
          );
        })}
      </g>
      <path d={`M 112 -506 Q 390 -542 668 -496`} fill="none" stroke="#f2d890" strokeWidth={2.2} opacity={0.7} />
      {Array.from({ length: 18 }, (_, i) => {
        const t = i / 17;
        const px = qAt(t, 112, 390, 668) + (hash(i) - 0.5) * 4;
        const py = qAt(t, -506, -542, -496);
        const len = 8 + hash(i + 2) * 10;
        return (
          <path
            key={`fr${i}`}
            d={`M ${px.toFixed(1)} ${py.toFixed(1)} q ${(hash(i) - 0.5) * 3} ${len * 0.5} ${(hash(i + 1) - 0.5) * 4} ${len}`}
            stroke={hash(i) > 0.5 ? "#8e6a32" : "#d4b46a"}
            strokeWidth={1.15}
            fill="none"
            strokeLinecap="round"
            opacity={0.8}
          />
        );
      })}
      <path d={`M 112 -506 L 156 -648 L 142 -636 L 96 -498 Z`} fill="#a8823e" />
      <path d={`M 668 -496 L 628 -662 L 644 -650 L 686 -490 Z`} fill="#8e6a32" />
      <path d={`M 200 -640 Q 390 -688 590 -648 Q 390 -668 214 -628 Z`} fill="#c9a35a" />
      <path d={`M 200 -640 Q 390 -688 590 -648 Q 390 -668 214 -628 Z`} fill={`url(#${uid}-khor)`} opacity={0.45} />

      <BambooPost x={188} top={-508} bot={-4} lean={-0.4} seed={4} />
      <BambooPost x={1608} top={SOFFIT_Y + 8} bot={FLOOR_Y} lean={0.35} seed={18} />

      {/* mud plinth and one step, only at the door. Not a yard of brown earth. */}
      <ContactShadow x={250} y={10} rx={110} ry={16} opacity={0.3} sunDir={1} />
      <path d={`M ${OUT_L - 58} -6 L ${DOOR_R + 36} -4 L ${DOOR_R + 48} 12 L ${OUT_L - 70} 14 Z`} fill="#a8794a" />
      <path d={`M ${OUT_L - 50} -6 L ${DOOR_R + 28} -4 L ${DOOR_R + 22} 2 L ${OUT_L - 44} 0 Z`} fill="#c9a06c" />
      <g>{bricks(OUT_L - 20, -6, 120, 16, 21)}</g>
      <path d={`M ${DOOR_L - 36} ${FLOOR_Y + 10} L ${DOOR_R + 36} ${FLOOR_Y + 10} L ${DOOR_R + 50} 8 L ${DOOR_L - 50} 8 Z`} fill="#97693f" />
      <path d={`M ${DOOR_L - 36} ${FLOOR_Y + 10} L ${DOOR_R + 36} ${FLOOR_Y + 10} L ${DOOR_R + 30} ${FLOOR_Y + 16} L ${DOOR_L - 30} ${FLOOR_Y + 16} Z`} fill="#c9a06c" />

      {/* thin lip of the room floor. Top edge is the standing line. */}
      <path d={`M 236 ${FLOOR_Y} L 1610 ${FLOOR_Y} L 1622 ${FLOOR_Y + 11} L 224 ${FLOOR_Y + 12} Z`} fill="#b88a58" />
      <path d={`M 236 ${FLOOR_Y} L 1610 ${FLOOR_Y} L 1602 ${FLOOR_Y + 3} L 246 ${FLOOR_Y + 3} Z`} fill="#e6d0aa" opacity={0.4} />
    </g>
  );
};
