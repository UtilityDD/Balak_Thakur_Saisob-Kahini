/**
 * Friend's house — the friend's family home from the ten-rupees story (place 14).
 * A narrow mud hut: one front, one full side wall, a steep do-chala of খড়.
 * Narrower than Binoy's house and narrower than the Ujanchar family house.
 * Not Binoy's corner room, not the kachari, not the age-10 tin hut.
 * No steel, no wing roof, no glass.
 *
 * Origin (x, y) is the yard ground. Default y is ROOM_GROUND (930).
 * Negative local y is above that ground.
 *
 * People stay put. Do not change these two spots:
 *   Charu stands in the opening (FRIEND_DOOR): local (900, -36)
 *   Balak stands on the yard (FRIEND_YARD): local (1180, 0)
 *
 * Door — the opening is toward the right end of a short front, not centred
 * the way Binoy's door sits in a long wall:
 *   clear opening local x = 795–1005 (210 wide), centre local x = 900
 *   sill local y = -36 (top of the threshold)
 *   head of the opening local y = -436 (DOOR_H 400 above the sill)
 *   timber jambs sit just outside, at local x 783 and 1017
 *   the leaf is swung onto the left wall, so the opening stays empty
 *   one mud step in front of the door only; its lip ends near local x 1061,
 *   clear of Balak at 1180
 * Front face about local x 552–1110. Side wall recedes on the left to about x 408.
 * A blue gamcha hangs on the right pier. It stays blue.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { BambooBar, BambooPost, bricks, DOOR_H, MudMottle, ROOM_GROUND, ROOM_K } from "../SvgRooms";

/** Charu, centre of the opening, on the sill. */
export const FRIEND_DOOR = { x: 900, y: -36 } as const;
/** Balak on the yard earth, clear of the door step and of the right corner. */
export const FRIEND_YARD = { x: 1180, y: 0 } as const;

const SILL_Y = FRIEND_DOOR.y;
const OPEN_W = 210;
const DOOR_L = FRIEND_DOOR.x - OPEN_W / 2;
const DOOR_R = FRIEND_DOOR.x + OPEN_W / 2;
const DOOR_TOP = SILL_Y - DOOR_H;
const JAMB = 12;
const LEFT_J = DOOR_L - JAMB;
const RIGHT_J = DOOR_R + JAMB;

/** Short front. The door (795–1005) sits toward the right corner. */
const FRONT_L = 552;
const FRONT_R = 1104;
/** Left side wall, seen in depth. Back corner is left of the front. */
const SIDE_B = 408;

type Band = { x0: number; xc: number; x1: number; y0: number; yc: number; y1: number };

function qAt(t: number, a: number, c: number, b: number) {
  const u = 1 - t;
  return u * u * a + 2 * u * t * c + t * t * b;
}

/** Front chala. s = 0 is the eave, s = 1 is the high ridge. */
function mainBand(s: number): Band {
  const bow = Math.sin(s * Math.PI) * 5;
  return {
    x0: lerp(488, 630, s),
    xc: lerp(828, 860, s),
    x1: lerp(1144, 1010, s),
    y0: lerp(-508, -736, s) - bow,
    yc: lerp(-556, -910, s) - bow,
    y1: lerp(-484, -688, s) - bow,
  };
}

/** Back slope, a thin cap just above the ridge. */
function farBand(s: number): Band {
  const ridge = mainBand(1);
  const bow = Math.sin(s * Math.PI) * 3;
  return {
    x0: lerp(ridge.x0, 668, s),
    xc: lerp(ridge.xc, 872, s),
    x1: lerp(ridge.x1, 972, s),
    y0: lerp(ridge.y0, -768, s) - bow,
    yc: lerp(ridge.yc, -948, s) - bow,
    y1: lerp(ridge.y1, -720, s) - bow,
  };
}

function bandPath(a: Band, b: Band) {
  const n = (v: number) => v.toFixed(1);
  return `M ${n(a.x0)} ${n(a.y0)} Q ${n(a.xc)} ${n(a.yc)} ${n(a.x1)} ${n(a.y1)} L ${n(b.x1)} ${n(b.y1)} Q ${n(b.xc)} ${n(b.yc)} ${n(b.x0)} ${n(b.y0)} Z`;
}

const EAVE = mainBand(0);
const RIDGE = mainBand(1);
const CHALA = bandPath(EAVE, RIDGE);
const FAR_CHALA = bandPath(farBand(0), farBand(1));

const eaveX = (t: number) => qAt(t, EAVE.x0, EAVE.xc, EAVE.x1);
const eaveY = (t: number) => qAt(t, EAVE.y0, EAVE.yc, EAVE.y1);
const ridgeX = (t: number) => qAt(t, RIDGE.x0, RIDGE.xc, RIDGE.x1);
const ridgeY = (t: number) => qAt(t, RIDGE.y0, RIDGE.yc, RIDGE.y1);

/** Side roof: the steep gable over the left wall. Shares the front rake. */
const GABLE = `M ${EAVE.x0.toFixed(1)} ${EAVE.y0.toFixed(1)} L 408 -476 L ${RIDGE.x0.toFixed(1)} ${RIDGE.y0.toFixed(1)} Z`;

const SIDE_WALL = `M ${FRONT_L} ${SILL_Y} L ${FRONT_L} -496 L 468 -486 L 426 -464 L ${SIDE_B} 0 Z`;
const LEFT_WALL = `M ${FRONT_L} ${SILL_Y} L ${FRONT_L} -496 Q 670 -516 ${LEFT_J} -496 L ${LEFT_J} ${SILL_Y} Z`;
const HEADER = `M ${LEFT_J} -496 Q 900 -528 ${RIGHT_J} -484 L ${RIGHT_J} ${DOOR_TOP} L ${LEFT_J} ${DOOR_TOP} Z`;
const RIGHT_WALL = `M ${RIGHT_J} ${SILL_Y} L ${RIGHT_J} -484 Q 1060 -498 ${FRONT_R} -470 L ${FRONT_R + 12} ${SILL_Y} Z`;

function BarredHole({
  x, y, w, h, seed,
}: { x: number; y: number; w: number; h: number; seed: number }) {
  const bars = Math.max(3, Math.round(w / 18));
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#2c1c10" />
      <rect x={x} y={y} width={w} height={h * 0.4} fill="#3a2a1c" opacity={0.42} />
      <rect x={x - 5} y={y - 6} width={w + 10} height={8} rx={1} fill="#6b4528" />
      <rect x={x - 5} y={y + h - 2} width={w + 10} height={8} rx={1} fill="#6b4528" />
      <rect x={x - 3} y={y} width={6} height={h} fill="#5a3820" />
      <rect x={x + w - 3} y={y} width={6} height={h} fill="#5a3820" />
      {Array.from({ length: bars }, (_, i) => (
        <BambooBar
          key={i}
          x={x + 8 + (i * (w - 20)) / Math.max(1, bars - 1)}
          y={y + 3}
          h={h - 6}
          seed={seed + i}
        />
      ))}
    </g>
  );
}

export const FriendHouseArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `fr${useId().replace(/:/g, "")}`;
  const sway = Math.sin(f * 0.07) * 2;
  /** Half-width of an adult at ROOM_K, so the kolshi stays off Charu. */
  const bodyHalf = Math.round(78 * ROOM_K);
  const potX = Math.max(FRIEND_DOOR.x + bodyHalf + 24, DOOR_R - 8);
  const posts = [
    { x: 620, top: -516, lean: -0.4, seed: 11 },
    { x: 728, top: -522, lean: 0.28, seed: 17 },
    { x: 1068, top: -496, lean: 0.35, seed: 29 },
  ];

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-mud`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4a06e" />
          <stop offset="55%" stopColor="#a67c52" />
          <stop offset="100%" stopColor="#8a5e3c" />
        </linearGradient>
        <linearGradient id={`${uid}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6a4830" />
          <stop offset="70%" stopColor="#7e5638" />
          <stop offset="100%" stopColor="#9a7048" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffd890" stopOpacity={0.18} />
          <stop offset="50%" stopColor="#ffd890" stopOpacity={0} />
          <stop offset="100%" stopColor="#3a1e08" stopOpacity={0.22} />
        </linearGradient>
        <linearGradient id={`${uid}-eave`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e0e02" stopOpacity={0.5} />
          <stop offset="58%" stopColor="#1e0e02" stopOpacity={0.14} />
          <stop offset="100%" stopColor="#1e0e02" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-roofsun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff0b4" stopOpacity={0.2} />
          <stop offset="55%" stopColor="#3a2204" stopOpacity={0} />
          <stop offset="100%" stopColor="#3a2204" stopOpacity={0.28} />
        </linearGradient>
        <linearGradient id={`${uid}-room`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6e4a2c" />
          <stop offset="100%" stopColor="#4a2e1c" />
        </linearGradient>
        <linearGradient id={`${uid}-thatch`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e4c67a" />
          <stop offset="40%" stopColor="#c49a4e" />
          <stop offset="100%" stopColor="#8e6830" />
        </linearGradient>
        <pattern id={`${uid}-khor`} width="34" height="22" patternUnits="userSpaceOnUse">
          <rect width="34" height="22" fill="#c49a4e" />
          <line x1="0" y1="4" x2="34" y2="4" stroke="#5a3c16" strokeWidth="1.4" />
          <line x1="0" y1="5.4" x2="34" y2="5.4" stroke="#f0dc9a" strokeWidth="0.7" opacity="0.7" />
          <line x1="2" y1="0" x2="6" y2="22" stroke="#e6c878" strokeWidth="0.8" />
          <line x1="12" y1="0" x2="15" y2="22" stroke="#8a6428" strokeWidth="0.7" />
          <line x1="22" y1="0" x2="26" y2="22" stroke="#d8b868" strokeWidth="0.75" />
          <line x1="0" y1="15" x2="34" y2="15" stroke="#6a4a20" strokeWidth="1.15" />
        </pattern>
        <pattern id={`${uid}-khor-far`} width="18" height="16" patternUnits="userSpaceOnUse">
          <rect width="18" height="16" fill="#7a5828" />
          <line x1="0" y1="5" x2="18" y2="5" stroke="#4a3014" strokeWidth="1.1" />
          <line x1="0" y1="12" x2="18" y2="12" stroke="#5a3c18" strokeWidth="0.9" />
          <line x1="4" y1="0" x2="6" y2="16" stroke="#a88448" strokeWidth="0.7" />
          <line x1="12" y1="0" x2="13" y2="16" stroke="#3e2810" strokeWidth="0.6" />
        </pattern>
        <pattern id={`${uid}-khor-gable`} width="16" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
          <rect width="16" height="28" fill="#b89248" />
          <line x1="0" y1="6" x2="16" y2="6" stroke="#5a3c16" strokeWidth="1.3" />
          <line x1="0" y1="16" x2="16" y2="16" stroke="#6a4a20" strokeWidth="1.05" />
          <line x1="0" y1="24" x2="16" y2="24" stroke="#4a3014" strokeWidth="0.9" />
          <line x1="4" y1="0" x2="7" y2="28" stroke="#e4c878" strokeWidth="0.7" />
        </pattern>
        <clipPath id={`${uid}-side`}>
          <path d={SIDE_WALL} />
        </clipPath>
        <clipPath id={`${uid}-left`}>
          <path d={LEFT_WALL} />
        </clipPath>
        <clipPath id={`${uid}-header`}>
          <path d={HEADER} />
        </clipPath>
        <clipPath id={`${uid}-right`}>
          <path d={RIGHT_WALL} />
        </clipPath>
        <clipPath id={`${uid}-chala`}>
          <path d={CHALA} />
        </clipPath>
        <clipPath id={`${uid}-gable`}>
          <path d={GABLE} />
        </clipPath>
      </defs>

      <ContactShadow x={760} y={12} rx={340} ry={16} opacity={0.32} sunDir={-1} castStretch={1.25} />

      {/* room seen through the one door — the opening stays clear for Charu */}
      <path
        d={`M ${DOOR_L} ${SILL_Y} L ${DOOR_R} ${SILL_Y} L ${DOOR_R - 6} ${DOOR_TOP + 4} L ${DOOR_L + 8} ${DOOR_TOP + 6} Z`}
        fill={`url(#${uid}-room)`}
      />
      <path
        d={`M ${DOOR_L + 10} ${SILL_Y} L ${DOOR_R - 8} ${SILL_Y} L ${DOOR_R - 28} ${SILL_Y - 78} L ${DOOR_L + 24} ${SILL_Y - 78} Z`}
        fill="#a07848"
      />
      <ellipse cx={potX} cy={SILL_Y - 14} rx={14} ry={4.5} fill="#2a1608" opacity={0.35} />
      <ellipse cx={potX} cy={SILL_Y - 30} rx={11} ry={15} fill="#a8522c" />
      <ellipse cx={potX} cy={SILL_Y - 44} rx={6.5} ry={3.2} fill="#d4a070" />

      {/* left side wall — a real return, darker, so the hut is not a flat front */}
      <path d={SIDE_WALL} fill={`url(#${uid}-side)`} />
      <g clipPath={`url(#${uid}-side)`}>
        <MudMottle x={400} y={-500} w={180} h={510} seed={41} />
        <path d="M 470 -300 q 18 16 6 40" fill="none" stroke="#4a301c" strokeWidth={1.15} opacity={0.35} />
        <path d="M 500 -160 q -16 20 -4 42" fill="none" stroke="#5a3824" strokeWidth={1} opacity={0.28} />
      </g>
      {/* soffit: thatch sits on the side wall, no sky gap along the top */}
      <path d={`M ${FRONT_L} -496 L 468 -486 L 426 -464 L 408 -478 L ${EAVE.x0.toFixed(1)} ${EAVE.y0.toFixed(1)} L ${FRONT_L} -512 Z`} fill="#4a301c" />
      {/* small barred hole in the side wall, no glass */}
      <g transform="translate(456 -292) skewX(-8)">
        <rect x={0} y={0} width={46} height={36} fill="#24160c" />
        <rect x={-3} y={-4} width={52} height={6} fill="#5a3820" />
        <rect x={-3} y={34} width={52} height={5} fill="#5a3820" />
        {[0, 1, 2].map((i) => (
          <BambooBar key={i} x={8 + i * 13} y={3} h={30} seed={70 + i} />
        ))}
      </g>

      {/* seam plug so the header join never opens on sky */}
      <path
        d={`M ${LEFT_J - 8} ${DOOR_TOP} L ${RIGHT_J + 8} ${DOOR_TOP} L ${RIGHT_J + 4} -506 L ${LEFT_J - 4} -512 Z`}
        fill="#8f6842"
      />

      {/* mud bases under the walls only — not a yard */}
      <path d={`M ${SIDE_B - 4} 2 L ${FRONT_L} ${SILL_Y} L ${FRONT_L - 8} -16 L ${SIDE_B - 12} 8 Z`} fill="#7a5434" />
      <path d={`M ${FRONT_L} ${SILL_Y} L ${LEFT_J - 8} ${SILL_Y} L ${LEFT_J - 4} -16 L ${FRONT_L - 6} -16 Z`} fill="#a67c52" />
      <path d={`M ${RIGHT_J + 6} ${SILL_Y} L ${FRONT_R + 12} ${SILL_Y + 1} L ${FRONT_R + 18} -14 L ${RIGHT_J + 10} -16 Z`} fill="#a67c52" />
      <g opacity={0.8}>{bricks(590, -34, 110, 20, 164)}</g>

      <path d={LEFT_WALL} fill={`url(#${uid}-mud)`} />
      <g clipPath={`url(#${uid}-left)`}>
        <MudMottle x={540} y={-520} w={260} h={500} seed={27} />
        <rect x={540} y={-530} width={260} height={510} fill={`url(#${uid}-sun)`} />
        <path d="M 620 -200 q 22 16 6 40" fill="none" stroke="#6a4428" strokeWidth={1.15} opacity={0.32} />
      </g>
      <path d={`M ${FRONT_L} -496 Q 670 -512 ${LEFT_J} -496 L ${LEFT_J - 2} -482 Q 668 -496 ${FRONT_L + 6} -480 Z`} fill="#2a1608" opacity={0.2} />

      <path d={HEADER} fill={`url(#${uid}-mud)`} />
      <g clipPath={`url(#${uid}-header)`}>
        <MudMottle x={LEFT_J} y={-530} w={OPEN_W + 36} h={100} seed={31} />
        <rect x={LEFT_J} y={-540} width={OPEN_W + 40} height={110} fill={`url(#${uid}-sun)`} />
      </g>

      <path d={RIGHT_WALL} fill={`url(#${uid}-mud)`} />
      <g clipPath={`url(#${uid}-right)`}>
        <MudMottle x={RIGHT_J} y={-510} w={120} h={490} seed={37} />
        <rect x={RIGHT_J} y={-510} width={120} height={490} fill={`url(#${uid}-sun)`} />
      </g>
      <path d={`M ${RIGHT_J} -484 Q 1060 -494 ${FRONT_R} -470 L ${FRONT_R - 4} -456 Q 1058 -478 ${RIGHT_J + 2} -470 Z`} fill="#2a1608" opacity={0.22} />
      {/* right corner thickness — short, clear of Balak at x = 1180 */}
      <path d={`M ${FRONT_R} -470 L 1122 -456 L 1128 -14 L ${FRONT_R + 12} ${SILL_Y} Z`} fill="#6a4a32" />
      <path d={`M ${FRONT_R} -470 L 1122 -456 L 1114 -448 L ${FRONT_R - 2} -460 Z`} fill="#4e3422" opacity={0.5} />

      {posts.map((p) => (
        <path
          key={`sh${p.x}`}
          d={`M ${p.x - 7} ${p.top + 18} L ${p.x + 6} ${p.top + 20} L ${p.x - 22} ${SILL_Y + 2} L ${p.x - 36} ${SILL_Y + 2} Z`}
          fill="#4a2a10"
          opacity={0.12}
        />
      ))}

      {/* one barred hole on the front bay, clear of the door */}
      <BarredHole x={648} y={-286} w={50} h={44} seed={44} />

      {/* the door: 210 × DOOR_H, leaf swung left, opening empty */}
      <path
        d={`M ${DOOR_L} ${DOOR_TOP} L ${DOOR_R} ${DOOR_TOP} L ${DOOR_R} ${DOOR_TOP + 64} L ${DOOR_L} ${DOOR_TOP + 56} Z`}
        fill="#120c08"
        opacity={0.35}
      />
      <rect x={DOOR_L} y={DOOR_TOP} width={7} height={DOOR_H} fill="#0a0604" opacity={0.26} />
      <rect x={DOOR_R - 8} y={DOOR_TOP} width={8} height={DOOR_H} fill="#1a0e06" opacity={0.16} />
      <path
        d={`M ${DOOR_L} ${DOOR_TOP + 12} L ${DOOR_L - 40} ${DOOR_TOP + 34} L ${DOOR_L - 52} ${SILL_Y - 14} L ${DOOR_L} ${SILL_Y} Z`}
        fill="#7a5232"
      />
      <path
        d={`M ${DOOR_L - 40} ${DOOR_TOP + 34} L ${DOOR_L - 48} ${DOOR_TOP + 40} L ${DOOR_L - 60} ${SILL_Y - 10} L ${DOOR_L - 52} ${SILL_Y - 14} Z`}
        fill="#5a3820"
      />
      {[0, 1, 2, 3].map((i) => (
        <line
          key={`plank${i}`}
          x1={DOOR_L - 38}
          y1={DOOR_TOP + 58 + i * 78}
          x2={DOOR_L - 4}
          y2={DOOR_TOP + 48 + i * 78}
          stroke="#5a3820"
          strokeWidth={2}
          opacity={0.42}
        />
      ))}
      <rect x={DOOR_L - 16} y={DOOR_TOP - 14} width={OPEN_W + 32} height={14} fill="#6b4528" />
      <rect x={DOOR_L - 16} y={DOOR_TOP - 14} width={OPEN_W + 32} height={3.5} fill="#c4a070" opacity={0.35} />
      <rect x={LEFT_J} y={DOOR_TOP} width={JAMB} height={DOOR_H} fill="#6b4528" />
      <rect x={DOOR_R} y={DOOR_TOP} width={JAMB} height={DOOR_H} fill="#6b4528" />
      <rect x={DOOR_L + 2} y={DOOR_TOP} width={3} height={DOOR_H} fill="#c4a070" opacity={0.28} />
      <rect x={DOOR_L - 8} y={SILL_Y} width={OPEN_W + 16} height={8} rx={1} fill="#7a5230" />
      <rect x={DOOR_L - 8} y={SILL_Y} width={OPEN_W + 16} height={3} fill="#c09060" opacity={0.7} />
      <path
        d={`M ${DOOR_L - 24} ${SILL_Y} L ${DOOR_R + 20} ${SILL_Y} L ${DOOR_R + 48} 5 L ${DOOR_L - 44} 7 Z`}
        fill="#c9a06c"
      />
      <path
        d={`M ${DOOR_L - 44} 5 L ${DOOR_R + 48} 5 L ${DOOR_R + 56} 12 L ${DOOR_L - 52} 13 Z`}
        fill="#97693f"
      />

      {/* worn earth path from the door step into the yard, clear of Balak at 1180 */}
      {(() => {
        const foot = [0, 1, 2, 3, 4, 5].map((i) => {
          const t = i / 5;
          const yy = 10 + t * 95;
          const centre = 980 + noise2D("friend-path", t * 2.2, 0.3) * 8 + t * 18;
          return {
            y: yy,
            l: centre - lerp(36, 58, t) + noise2D("friend-path-l", t * 3, 1) * 5,
            r: centre + lerp(34, 54, t) + noise2D("friend-path-r", t * 3, 2) * 5,
          };
        });
        const d = `M ${foot.map((p) => `${p.l.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")} L ${[...foot].reverse().map((p) => `${p.r.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")} Z`;
        return (
          <g>
            <path d={d} fill="none" stroke="#8aa454" strokeWidth={14} opacity={0.28} strokeLinejoin="round" />
            <path d={d} fill="#b89060" />
            <path
              d={`M ${foot[0].l + 18} ${foot[0].y} L ${foot[5].l + 22} ${foot[5].y}`}
              fill="none"
              stroke="#d4b48a"
              strokeWidth={18}
              opacity={0.45}
              strokeLinecap="round"
            />
          </g>
        );
      })()}

      {/* shade under the eave. Across the door it stops at the head of the opening. */}
      <path
        d={`M ${EAVE.x0.toFixed(1)} ${EAVE.y0.toFixed(1)} Q ${EAVE.xc} ${EAVE.yc.toFixed(1)} ${EAVE.x1.toFixed(1)} ${EAVE.y1.toFixed(1)} L ${FRONT_R + 8} -456 Q 1064 -478 ${RIGHT_J} ${DOOR_TOP} L ${LEFT_J} ${DOOR_TOP} Q 680 -500 ${FRONT_L} -476 Z`}
        fill={`url(#${uid}-eave)`}
      />

      {/* gable thatch — the steep end over the side wall */}
      <path d={GABLE} fill={`url(#${uid}-khor-gable)`} />
      <path d={GABLE} fill="#6a4c22" opacity={0.22} />
      <g clipPath={`url(#${uid}-gable)`}>
        {Array.from({ length: 6 }, (_, i) => {
          const s = (i + 1) / 7;
          const wob = noise2D("friend-gable", i * 0.35, 0.2) * 4;
          const ax = lerp(EAVE.x0, RIDGE.x0, s);
          const ay = lerp(EAVE.y0, RIDGE.y0, s) + wob;
          const bx = lerp(416, RIDGE.x0, s);
          const by = lerp(-476, RIDGE.y0, s) + wob * 0.6;
          return (
            <path
              key={`gc${i}`}
              d={`M ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${((ax + bx) / 2).toFixed(1)} ${((ay + by) / 2 - 6).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`}
              fill="none"
              stroke={i % 2 ? "#4a3014" : "#e4c878"}
              strokeWidth={i % 2 ? 2.2 : 1.15}
              opacity={0.7}
            />
          );
        })}
      </g>
      <path d={`M ${EAVE.x0.toFixed(1)} ${EAVE.y0.toFixed(1)} L ${RIDGE.x0.toFixed(1)} ${RIDGE.y0.toFixed(1)} L ${(RIDGE.x0 - 16).toFixed(1)} ${(RIDGE.y0 - 10).toFixed(1)} L ${(EAVE.x0 - 16).toFixed(1)} ${(EAVE.y0 - 8).toFixed(1)} Z`} fill="#a07c3c" />

      <path d={FAR_CHALA} fill={`url(#${uid}-khor-far)`} />
      <path d={FAR_CHALA} fill="#4a3014" opacity={0.28} />

      <path d={CHALA} fill={`url(#${uid}-thatch)`} />
      <g clipPath={`url(#${uid}-chala)`}>
        <path d={CHALA} fill={`url(#${uid}-khor)`} opacity={0.55} />
        {Array.from({ length: 8 }, (_, c) => {
          const s0 = 0.06 + c * 0.1;
          const wob = noise2D("friend-course", c * 0.45, 0.3) * 3;
          const a = mainBand(s0);
          const b = mainBand(Math.min(0.98, s0 + 0.045));
          a.y0 += wob;
          a.yc += wob;
          a.y1 += wob;
          return (
            <g key={`mc${c}`}>
              <path
                d={bandPath(a, b)}
                fill={c % 2 ? "#6a4a20" : "#d8b46a"}
                opacity={0.16 + (c % 3) * 0.04}
              />
              <path
                d={`M ${a.x0.toFixed(1)} ${a.y0.toFixed(1)} Q ${a.xc.toFixed(1)} ${a.yc.toFixed(1)} ${a.x1.toFixed(1)} ${a.y1.toFixed(1)}`}
                fill="none"
                stroke="#4e3414"
                strokeWidth={2.3}
                opacity={0.55}
              />
              <path
                d={`M ${a.x0.toFixed(1)} ${(a.y0 - 3).toFixed(1)} Q ${a.xc.toFixed(1)} ${(a.yc - 3).toFixed(1)} ${a.x1.toFixed(1)} ${(a.y1 - 3).toFixed(1)}`}
                fill="none"
                stroke="#f2e0a4"
                strokeWidth={1}
                opacity={0.4}
              />
            </g>
          );
        })}
        {Array.from({ length: 36 }, (_, i) => {
          const t = (i + hash(i) * 0.45) / 36;
          const j0 = noise2D("friend-thatch", i * 0.21, 0.15);
          const j1 = noise2D("friend-thatch", i * 0.21, 0.85);
          const a = mainBand(0.08 + hash(i + 2) * 0.1);
          const b = mainBand(0.55 + hash(i + 4) * 0.32);
          const x0 = qAt(t, a.x0, a.xc, a.x1) + j0 * 10;
          const y0 = qAt(t, a.y0, a.yc, a.y1);
          const x1 = qAt(t, b.x0, b.xc, b.x1) + j1 * 12;
          const y1 = qAt(t, b.y0, b.yc, b.y1);
          const col = hash(i) > 0.66 ? "#7a5424" : hash(i) > 0.33 ? "#f0d48a" : "#c4a05a";
          return (
            <path
              key={`ms${i}`}
              d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${(x0 + j0 * 8).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`}
              stroke={col}
              strokeWidth={hash(i) > 0.5 ? 1.3 : 0.8}
              fill="none"
              opacity={0.28 + hash(i + 6) * 0.32}
            />
          );
        })}
        <rect x={420} y={-980} width={820} height={280} fill={`url(#${uid}-roofsun)`} />
      </g>

      {/* eave roll and the cut ends of the straw */}
      <path
        d={`M ${EAVE.x0.toFixed(1)} ${EAVE.y0.toFixed(1)} Q ${EAVE.xc} ${EAVE.yc.toFixed(1)} ${EAVE.x1.toFixed(1)} ${EAVE.y1.toFixed(1)} L ${(EAVE.x1 + 4).toFixed(1)} ${(EAVE.y1 + 14).toFixed(1)} Q ${EAVE.xc} ${(EAVE.yc + 16).toFixed(1)} ${(EAVE.x0 - 6).toFixed(1)} ${(EAVE.y0 + 12).toFixed(1)} Z`}
        fill="#6a4a22"
      />
      <path
        d={`M ${EAVE.x0.toFixed(1)} ${EAVE.y0.toFixed(1)} Q ${EAVE.xc} ${EAVE.yc.toFixed(1)} ${EAVE.x1.toFixed(1)} ${EAVE.y1.toFixed(1)}`}
        fill="none"
        stroke="#f2d890"
        strokeWidth={2.2}
        opacity={0.75}
      />
      <path d={`M ${EAVE.x0.toFixed(1)} ${(EAVE.y0 + 6).toFixed(1)} Q ${EAVE.xc} ${(EAVE.yc + 8).toFixed(1)} ${EAVE.x1.toFixed(1)} ${(EAVE.y1 + 6).toFixed(1)}`} stroke="#c6a056" strokeWidth={8} fill="none" strokeLinecap="round" />
      {Array.from({ length: 42 }, (_, i) => {
        const t = (i + hash(i * 3) * 0.45) / 42;
        const px = eaveX(t);
        const py = eaveY(t);
        const overDoor = px > DOOR_L - 20 && px < DOOR_R + 20;
        const nearBoy = px > 1100;
        const len = overDoor || nearBoy ? 6 + hash(i + 5) * 5 : 12 + hash(i + 5) * 10;
        return (
          <line
            key={`mf${i}`}
            x1={px}
            y1={py + 4}
            x2={px + (hash(i) - 0.5) * 3}
            y2={py + 4 + len}
            stroke={i % 3 ? "#5a3c16" : "#e0c078"}
            strokeWidth={1.15}
            opacity={0.75}
          />
        );
      })}

      {/* ridge pole */}
      <path
        d={`M ${RIDGE.x0.toFixed(1)} ${RIDGE.y0.toFixed(1)} Q ${RIDGE.xc} ${RIDGE.yc.toFixed(1)} ${RIDGE.x1.toFixed(1)} ${RIDGE.y1.toFixed(1)}`}
        stroke="#c6a056"
        strokeWidth={7}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M ${RIDGE.x0.toFixed(1)} ${(RIDGE.y0 - 1).toFixed(1)} Q ${RIDGE.xc} ${(RIDGE.yc - 2).toFixed(1)} ${RIDGE.x1.toFixed(1)} ${(RIDGE.y1 - 1).toFixed(1)}`}
        stroke="#f0dc9a"
        strokeWidth={1.6}
        fill="none"
        opacity={0.45}
        strokeLinecap="round"
      />
      {Array.from({ length: 5 }, (_, i) => {
        const t = (i + 0.5) / 5;
        const px = ridgeX(t);
        const py = ridgeY(t);
        return (
          <g key={`tuft${i}`}>
            {[0, 1, 2, 3].map((k) => (
              <path
                key={k}
                d={`M ${px.toFixed(1)} ${py.toFixed(1)} L ${(px + (k - 1.5) * 3.5 + (hash(i + k) - 0.5) * 2).toFixed(1)} ${(py - 6 - hash(i + k) * 4).toFixed(1)}`}
                stroke={k % 2 ? "#e8c878" : "#6a4a20"}
                strokeWidth={1.15}
                strokeLinecap="round"
              />
            ))}
          </g>
        );
      })}

      {posts.map((p) => (
        <BambooPost key={p.x} x={p.x} top={p.top} bot={-4} lean={p.lean} seed={p.seed} />
      ))}

      {/* firewood against the side wall, clear of the door */}
      <ellipse cx={490} cy={2} rx={70} ry={7} fill="#3a2410" opacity={0.26} />
      {Array.from({ length: 5 }, (_, row) => {
        const yy = -10 - row * 13;
        const x0 = 444 + (row % 2) * 8;
        const x1 = 552 - (row % 3) * 6;
        const tone = hash(row + 4) > 0.5 ? "#6a4424" : "#8a5a32";
        return (
          <g key={`log${row}`}>
            <line x1={x0} y1={yy} x2={x1} y2={yy - 2} stroke={tone} strokeWidth={11} strokeLinecap="round" />
            <line x1={x0 + 8} y1={yy - 2} x2={x1 - 10} y2={yy - 3} stroke="#e0c49a" strokeWidth={1.2} opacity={0.32} />
            <ellipse cx={x0} cy={yy} rx={5.5} ry={5.2} fill="#4a3018" />
            <ellipse cx={x1} cy={yy - 2} rx={5.5} ry={5.2} fill="#3e2814" />
          </g>
        );
      })}
      <path d="M 452 -16 Q 498 -62 546 -14" fill="none" stroke="#8a6238" strokeWidth={2} />

      {/* blue gamcha on the right pier — stays blue, not a red cloth */}
      <line x1={1054} y1={-276} x2={1096} y2={-272} stroke="#7a5a32" strokeWidth={3} />
      <path
        d={`M 1060 -274 Q ${1074 + sway} ${-220} ${1066 + sway * 1.1} ${-168} Q ${1090 + sway} ${-204} ${1094 + sway * 0.35} ${-164} Q ${1086 + sway * 0.25} ${-222} 1092 -274 Z`}
        fill="#3a4a78"
        opacity={0.92}
      />
      <path
        d={`M 1068 -256 Q ${1080 + sway} ${-214} ${1076 + sway * 0.6} ${-176}`}
        fill="none"
        stroke="#e4e8f4"
        strokeWidth={1.6}
        opacity={0.7}
      />
      <path
        d={`M 1062 -230 Q ${1076 + sway * 0.4} ${-210} 1088 -232`}
        fill="none"
        stroke="#2a3558"
        strokeWidth={1.3}
        opacity={0.45}
      />

      {[0, 1, 2].map((k) => {
        const t = ((f + k * 28) % 100) / 100;
        return (
          <ellipse
            key={`sm${k}`}
            cx={760 + Math.sin(t * 3.2 + k) * 8 + t * 12}
            cy={-800 - t * 48}
            rx={6 + t * 8}
            ry={4 + t * 5}
            fill="#f4efe8"
            opacity={0.14 * (1 - t)}
          />
        );
      })}
    </g>
  );
};
