/**
 * Vedic-house cook-room (রান্নার ঘর): the mud service wing of the twelve
 * brothers' Medinimandal house. Soot-stained mud, bamboo, do-chala thatch,
 * one clay chulha, one handi. Smoke leaves under the eave. Not a steel
 * kitchen, not a gas range, not tile, not the Ujanchar family hut, and not
 * the front terracotta facade (that is VedicHouseArch).
 *
 * Origin (x, y) is the yard ground. Negative local y is up.
 * The packed-earth floor and the timber sill are the same standing line.
 *
 * Doorway — Balak stands in the opening, feet on the sill.
 *   local x = 529 (centre of the clear opening, x 424..634)
 *   local y = -40
 *   Clear height is DOOR_H (400): head of the opening is local y = -440.
 *   The outer mud step (local y = -18) is in front of the jamb. His feet
 *   are on the sill, not on that step and not on the yard.
 *   Arch at world (0, ROOM_GROUND) puts this spot at world (529, 890).
 *
 * Charu at the stove — feet on that same floor, to the left of the chulha,
 * clear of the mouth. She can reach the handi; she does not stand on the clay.
 *   local x = 1124
 *   local y = -40
 *   Chulha body is about local x 1224..1480. Mouth glow is about (1352, -184),
 *   a small warm light above the caption band, not a bonfire. The handi sits above it.
 *   Arch at world (0, ROOM_GROUND) puts her feet at world (1124, 890).
 */
import React, { useId } from "react";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { BambooBar, BambooPost, DOOR_H, MudMottle, ROOM_GROUND, ROOM_K, bricks } from "../SvgRooms";

/** Standing line: sill and packed-earth floor, px above the yard origin. */
export const KITCHEN_FLOOR = -40;
const FLOOR_Y = KITCHEN_FLOOR;
/** Wider than an adult at ROOM_K. 210px when ROOM_K is 0.85. Height is DOOR_H. */
const DOOR_CLEAR = Math.round(200 * ROOM_K + 40);
const DOOR_L = 424;
const DOOR_R = DOOR_L + DOOR_CLEAR;
const DOOR_CX = DOOR_L + DOOR_CLEAR / 2;
/** Centre of the clear opening. Feet on KITCHEN_FLOOR. */
export const KITCHEN_DOOR_X = DOOR_CX;
const DOOR_TOP = FLOOR_Y - DOOR_H;

/** Charu's feet. Left of the chulha, on the floor, not in the doorway. */
/** Charu's feet, left of the chulha, on the same floor. */
export const KITCHEN_CHARU_X = 1124;
const CHARU_X = KITCHEN_CHARU_X;
const CHARU_Y = FLOOR_Y;
/** Mouth of the chulha. Far enough right that her body stays off the clay. */
const CHULHA_CX = CHARU_X + Math.round(268 * ROOM_K);
const CHULHA_L = CHULHA_CX - 128;
const CHULHA_R = CHULHA_CX + 128;

const PLATE_Y = -508;
const EAVE_LIP = -456;
const RIDGE_Y = -694;
const KOLSHI_X = 824;
const JHURI_X = 956;
const DALA_X = 1608;

const FRONT_WALL = `M 248 ${PLATE_Y} L 748 ${PLATE_Y + 6} L 764 ${FLOOR_Y} L 236 ${FLOOR_Y} Z M ${DOOR_L} ${FLOOR_Y} L ${DOOR_L} ${DOOR_TOP} L ${DOOR_R} ${DOOR_TOP} L ${DOOR_R} ${FLOOR_Y} Z`;

function wisp(k: number, f: number) {
  const t = ((f * 0.62 + k * 17) % 96) / 96;
  const fromLid = k % 2 === 0;
  const x0 = fromLid ? CHULHA_CX + 6 : CHULHA_CX - 14;
  const y0 = fromLid ? -300 : -184;
  const sway = Math.sin(t * 5.4 + k * 1.3) * 9;
  let cx: number;
  let cy: number;
  let band: "in" | "out";
  if (t < 0.62) {
    const u = t / 0.62;
    cx = lerp(x0, CHULHA_CX - 70, u) + sway * 0.45;
    cy = lerp(y0, EAVE_LIP + 6, u);
    band = "in";
  } else {
    const u = (t - 0.62) / 0.38;
    cx = lerp(CHULHA_CX - 70, CHULHA_CX - 168, u) + sway + u * 18;
    cy = lerp(EAVE_LIP + 6, -676, u);
    band = "out";
  }
  return {
    k,
    t,
    cx,
    cy,
    rx: 7 + t * 20,
    ry: 5 + t * 12,
    opacity: 0.26 * (1 - t),
    band,
  };
}

export const KitchenArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `kit${useId().replace(/:/g, "")}`;
  const glow = 0.8 + Math.sin(f * 0.31) * 0.06;
  const basketSway = Math.sin(f * 0.045) * 1.1;
  const wisps = [0, 1, 2, 3, 4, 5].map((k) => wisp(k, f));
  const smoke = (band: "in" | "out") =>
    wisps
      .filter((w) => w.band === band)
      .map((w) => (
        <ellipse
          key={`sm${w.k}`}
          cx={w.cx}
          cy={w.cy}
          rx={w.rx}
          ry={w.ry}
          fill={w.t < 0.4 ? "#f0e2d4" : "#f4f0ea"}
          opacity={w.opacity}
          filter={`url(#${uid}-smoke)`}
        />
      ));

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-mud`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4a06c" />
          <stop offset="48%" stopColor="#b48758" />
          <stop offset="100%" stopColor="#8d6240" />
        </linearGradient>
        <linearGradient id={`${uid}-inside`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2414" />
          <stop offset="42%" stopColor="#6a4630" />
          <stop offset="100%" stopColor="#8a5c3c" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a1e08" stopOpacity={0.22} />
          <stop offset="58%" stopColor="#ffd8a0" stopOpacity={0} />
          <stop offset="100%" stopColor="#ffe0b0" stopOpacity={0.2} />
        </linearGradient>
        <linearGradient id={`${uid}-eave`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a0c06" stopOpacity={0.62} />
          <stop offset="60%" stopColor="#1a0c06" stopOpacity={0.2} />
          <stop offset="100%" stopColor="#1a0c06" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-thatch`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e2c47a" />
          <stop offset="40%" stopColor="#c9a35a" />
          <stop offset="100%" stopColor="#8e6a32" />
        </linearGradient>
        <linearGradient id={`${uid}-clay`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e09868" />
          <stop offset="45%" stopColor="#c4683c" />
          <stop offset="100%" stopColor="#8a3c22" />
        </linearGradient>
        <linearGradient id={`${uid}-terra`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d09068" />
          <stop offset="100%" stopColor="#a85d3c" />
        </linearGradient>
        <radialGradient id={`${uid}-fire`} cx="50%" cy="58%" r="50%">
          <stop offset="0%" stopColor="#fff3cc" />
          <stop offset="38%" stopColor="#ffb15a" />
          <stop offset="72%" stopColor="#e07030" stopOpacity={0.45} />
          <stop offset="100%" stopColor="#e07030" stopOpacity={0} />
        </radialGradient>
        <pattern id={`${uid}-khor`} width="34" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-7)">
          <rect width="34" height="48" fill="#c9a35a" />
          <line x1="2" y1="-4" x2="6" y2="52" stroke="#e8c878" strokeWidth="1.3" />
          <line x1="8" y1="0" x2="9" y2="48" stroke="#a8823e" strokeWidth="1" />
          <line x1="14" y1="-6" x2="18" y2="54" stroke="#d4b46a" strokeWidth="1.35" />
          <line x1="22" y1="2" x2="23" y2="46" stroke="#8e6a32" strokeWidth="0.85" />
          <line x1="28" y1="-2" x2="32" y2="50" stroke="#b89048" strokeWidth="1.05" />
        </pattern>
        <pattern id={`${uid}-bond`} width="28" height="16" patternUnits="userSpaceOnUse">
          <rect width="28" height="16" fill="#b56a44" />
          <rect x="0.8" y="0.7" width="26.2" height="6.6" fill="#c47a52" />
          <rect x="0.8" y="8.6" width="12.2" height="6.4" fill="#a85d3c" />
          <rect x="14.8" y="8.6" width="12.4" height="6.4" fill="#9a5438" />
          <path d="M 0 8 H 28 M 14 0 V 8 M 0 8 V 16 M 28 8 V 16" stroke="#6a3220" strokeWidth="0.6" />
        </pattern>
        <clipPath id={`${uid}-front`} clipPathUnits="userSpaceOnUse">
          <path clipRule="evenodd" d={FRONT_WALL} />
        </clipPath>
        <clipPath id={`${uid}-chala`}>
          <path d={`M 150 ${EAVE_LIP} Q 980 ${EAVE_LIP - 36} 1808 ${EAVE_LIP + 14} L 1628 ${RIDGE_Y + 36} Q 980 ${RIDGE_Y - 8} 250 ${RIDGE_Y + 48} Z`} />
        </clipPath>
        <filter id={`${uid}-smoke`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>

      <ContactShadow x={760} y={12} rx={980} ry={26} opacity={0.36} sunDir={1} />

      {/* Party wall of the brick house. The cook-room is built against it. One storey, no arcade. */}
      <path d="M -420 -760 L 268 -748 L 286 -8 L -436 4 Z" fill={`url(#${uid}-terra)`} />
      <path d="M -420 -760 L 268 -748 L 286 -8 L -436 4 Z" fill={`url(#${uid}-bond)`} opacity={0.62} />
      <path d="M -420 -760 L 268 -748 L 250 -716 L -404 -726 Z" fill="#f3ead4" />
      <path d="M -404 -640 L 246 -630 L 248 -614 L -400 -622 Z" fill="#f3ead4" />
      <path d="M -404 -640 L 246 -630 L 244 -624 L -402 -634 Z" fill="#fff6e6" opacity={0.55} />
      <path d="M 40 -700 L 40 -560 Q 92 -520 144 -560 L 144 -700 Z" fill="#2a1810" />
      <path d="M 32 -560 Q 92 -508 152 -560" fill="none" stroke="#f3ead4" strokeWidth={7} />
      <path d="M 48 -692 L 136 -692 L 132 -682 L 52 -682 Z" fill="#6b4528" />
      {[0, 1, 2].map((i) => (
        <rect key={`bn${i}`} x={58 + i * 24} y={-686} width={5} height={48} rx={1.5} fill="#6b4528" />
      ))}
      <path d="M 188 -748 L 268 -744 L 286 -8 L 210 -12 Z" fill="#6a3220" opacity={0.28} />
      <path d="M 60 -420 q 8 28 -2 60" fill="none" stroke="#5a2c18" strokeWidth={1.2} opacity={0.35} />
      {[
        [-240, -280],
        [-80, -360],
        [120, -220],
      ].map(([bx, by], i) => (
        <rect key={`rep${i}`} x={bx} y={by} width={22} height={10} fill={i % 2 ? "#8a4a32" : "#d09068"} stroke="#6a3220" strokeWidth={0.4} />
      ))}
      {/* soot where the kitchen roof meets the house */}
      <path d="M 150 -690 L 270 -676 L 276 -620 L 168 -640 Z" fill="#2a160c" opacity={0.28} />

      {/* interior, seen through the door and the cutaway right side */}
      <path d={`M 300 ${FLOOR_Y} L 1708 ${FLOOR_Y} L 1568 -132 L 430 -128 Z`} fill="#a87848" />
      <path d={`M 300 ${FLOOR_Y} L 1708 ${FLOOR_Y} L 1696 ${FLOOR_Y - 8} L 314 ${FLOOR_Y - 8} Z`} fill="#6a4428" opacity={0.28} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={`sc${i}`}
          d={`M ${380 + i * 250} ${-70 - (i % 2) * 8} q ${30 + hash(i) * 16} -6 ${78} 3`}
          fill="none"
          stroke="#8a5a38"
          strokeWidth={5}
          opacity={0.2}
          strokeLinecap="round"
        />
      ))}
      <path d="M 360 -128 L 340 -560 L 1620 -568 L 1688 -132 Z" fill={`url(#${uid}-inside)`} />
      <MudMottle x={360} y={-548} w={1280} h={400} seed={19} />
      <path d="M 360 -128 L 340 -560 L 1620 -568 L 1688 -132 Z" fill="#2a160c" opacity={0.18} />
      <path d="M 1180 -520 L 1560 -528 L 1608 -200 L 1240 -188 Z" fill="#1a0c08" opacity={0.42} />
      <ellipse cx={CHULHA_CX} cy={-340} rx={150} ry={70} fill="#ffb060" opacity={0.1 * glow} />
      {/* rafters, bamboo, blackened over the stove */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const xx = 420 + i * 200;
        const sooty = xx > 1100;
        return (
          <g key={`rf${i}`} opacity={sooty ? 0.85 : 0.55}>
            <line x1={xx} y1={-548} x2={xx + 18} y2={-150} stroke={sooty ? "#3a2818" : "#9c7c42"} strokeWidth={7} strokeLinecap="round" />
            <line x1={xx + 2} y1={-546} x2={xx + 18} y2={-156} stroke={sooty ? "#6a5340" : "#f0dc9a"} strokeWidth={2} opacity={0.4} />
          </g>
        );
      })}
      <path d="M 380 -548 L 1600 -556 L 1592 -530 L 392 -522 Z" fill="#1a0c08" opacity={0.45} />
      {/* high vent on the back wall, in view through the doorway. Bamboo bars, no glass. */}
      <rect x={478} y={-400} width={78} height={52} fill="#140c08" />
      <rect x={474} y={-404} width={86} height={7} fill="#5a3820" />
      <rect x={474} y={-352} width={86} height={7} fill="#5a3820" />
      {[0, 1, 2, 3].map((i) => (
        <BambooBar key={`v${i}`} x={488 + i * 16} y={-398} h={44} seed={20 + i} />
      ))}
      <rect x={478} y={-400} width={7} height={52} fill="#0a0604" opacity={0.4} />

      {/* afternoon light just inside the door, on the floor */}
      <ellipse cx={DOOR_CX + 10} cy={FLOOR_Y - 18} rx={70} ry={14} fill="#ffe0b0" opacity={0.16} />
      {/* scuff at Charu's feet (CHARU_X, CHARU_Y); the clay starts well to her right */}
      <path
        d={`M ${CHARU_X - 28} ${CHARU_Y - 5} q 26 -4 58 2`}
        fill="none"
        stroke="#7a4e30"
        strokeWidth={4}
        opacity={0.16}
        strokeLinecap="round"
      />

      {/* clay chulha. Mouth faces us. Charu stands to its left, at CHARU_X. */}
      <ellipse cx={CHULHA_CX + 8} cy={FLOOR_Y - 6} rx={132} ry={13} fill="#2a1608" opacity={0.28} />
      <path
        d={`M ${CHULHA_L} -68 L ${CHULHA_L + 26} -214 Q ${CHULHA_CX} -242 ${CHULHA_R - 26} -214 L ${CHULHA_R} -68 Q ${CHULHA_CX} -48 ${CHULHA_L} -68 Z`}
        fill="#a86848"
      />
      <path
        d={`M ${CHULHA_L + 8} -74 L ${CHULHA_L + 32} -206 Q ${CHULHA_CX} -228 ${CHULHA_R - 34} -204 L ${CHULHA_R - 10} -70 Q ${CHULHA_CX} -54 ${CHULHA_L + 8} -74 Z`}
        fill={`url(#${uid}-clay)`}
      />
      <g>{bricks(CHULHA_L + 18, -66, 92, 20, 11)}</g>
      <g>{bricks(CHULHA_CX + 24, -64, 88, 18, 17)}</g>
      <path
        d={`M ${CHULHA_CX - 24} -206 Q ${CHULHA_CX + 28} -218 ${CHULHA_CX + 72} -194`}
        fill="none"
        stroke="#f0b07a"
        strokeWidth={3}
        opacity={0.45}
        strokeLinecap="round"
      />
      {[0, 1, 2, 3].map((i) => (
        <ellipse
          key={`fp${i}`}
          cx={CHULHA_L + 40 + hash(i + 3) * 160}
          cy={-150 - hash(i + 6) * 40}
          rx={8 + hash(i) * 7}
          ry={4}
          fill="#6a3018"
          opacity={0.25}
        />
      ))}
      <path d={`M ${CHULHA_CX - 8} -176 q 6 14 2 28`} fill="none" stroke="#5a2814" strokeWidth={1.1} opacity={0.45} />
      {/* mouth: dark, a small warm glow. The arch stays below the handi. No flame above it. */}
      <path
        d={`M ${CHULHA_CX - 52} -150 L ${CHULHA_CX - 52} -198 Q ${CHULHA_CX} -228 ${CHULHA_CX + 52} -198 L ${CHULHA_CX + 52} -150 Z`}
        fill="#140c08"
      />
      <path
        d={`M ${CHULHA_CX - 58} -150 L ${CHULHA_CX - 58} -202 Q ${CHULHA_CX} -238 ${CHULHA_CX + 58} -202 L ${CHULHA_CX + 58} -150`}
        fill="none"
        stroke="#6a3220"
        strokeWidth={7}
      />
      <ellipse cx={CHULHA_CX} cy={-184} rx={22} ry={12} fill={`url(#${uid}-fire)`} opacity={glow} />
      <ellipse cx={CHULHA_CX - 3} cy={-188} rx={7} ry={4} fill="#fff1c4" opacity={0.85 * glow} />
      <ellipse cx={CHULHA_CX + 14} cy={-156} rx={14} ry={4} fill="#c8b8a4" opacity={0.5} />
      <ellipse cx={CHULHA_CX - 16} cy={FLOOR_Y - 10} rx={48} ry={9} fill="#ffb060" opacity={0.14 * glow} />
      {/* one handi, sitting in the top hole */}
      <ellipse cx={CHULHA_CX + 4} cy={-248} rx={58} ry={10} fill="#2a140c" opacity={0.35} />
      <path
        d={`M ${CHULHA_CX - 46} -292 C ${CHULHA_CX - 62} -264 ${CHULHA_CX - 58} -240 ${CHULHA_CX - 34} -232 C ${CHULHA_CX - 10} -224 ${CHULHA_CX + 16} -224 ${CHULHA_CX + 40} -232 C ${CHULHA_CX + 64} -240 ${CHULHA_CX + 66} -266 ${CHULHA_CX + 50} -292 Z`}
        fill={`url(#${uid}-clay)`}
        stroke="#5a2818"
        strokeWidth={0.8}
      />
      <path
        d={`M ${CHULHA_CX + 8} -284 C ${CHULHA_CX + 36} -270 ${CHULHA_CX + 48} -252 ${CHULHA_CX + 36} -236`}
        fill="none"
        stroke="#8d3e1c"
        strokeWidth={8}
        opacity={0.35}
        strokeLinecap="round"
      />
      <path
        d={`M ${CHULHA_CX - 30} -274 C ${CHULHA_CX - 10} -268 ${CHULHA_CX + 8} -270 ${CHULHA_CX + 22} -278`}
        fill="none"
        stroke="#f0b07a"
        strokeWidth={2.4}
        opacity={0.65}
        strokeLinecap="round"
      />
      <ellipse cx={CHULHA_CX + 2} cy={-294} rx={40} ry={8} fill="#a85a32" stroke="#5a2818" strokeWidth={0.7} />
      <ellipse cx={CHULHA_CX + 2} cy={-296} rx={26} ry={4.2} fill="#3a2214" />
      {/* lid ajar, so the room is cooking */}
      <ellipse cx={CHULHA_CX + 8} cy={-302} rx={34} ry={7} fill="#c47848" stroke="#5a2818" strokeWidth={0.6} transform={`rotate(-8 ${CHULHA_CX + 8} -302)`} />
      <ellipse cx={CHULHA_CX + 6} cy={-306} rx={8} ry={3.2} fill="#8a4428" />
      {/* wooden hata, left clear of Charu's feet */}
      <g transform={`translate(${CHULHA_L - 8}, ${FLOOR_Y}) rotate(-16)`}>
        <rect x={-3} y={-168} width={6} height={150} rx={2} fill="#6b4528" />
        <rect x={-2} y={-166} width={2} height={140} fill="#c4a070" opacity={0.35} />
        <ellipse cx={0} cy={-172} rx={16} ry={8} fill="#8a5a32" />
        <ellipse cx={-4} cy={-174} rx={6} ry={3} fill="#e0c090" opacity={0.4} />
      </g>
      {/* a short stack of sticks, not a pyre */}
      <g transform={`translate(${CHULHA_R + 36}, ${FLOOR_Y})`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={-8 + (i % 2) * 3}
            y={-18 - i * 7}
            width={46}
            height={7}
            rx={3}
            fill={i % 2 ? "#6b4428" : "#8a6240"}
            transform={`rotate(${(i - 2) * 3} 16 ${-14 - i * 7})`}
          />
        ))}
      </g>

      {/* smoke still inside the room, rising off the mouth and the lid */}
      {smoke("in")}

      {/* water kolshi, clay, on the floor just inside the cutaway */}
      <g transform={`translate(${KOLSHI_X}, ${FLOOR_Y})`}>
        <ellipse cx={2} cy={3} rx={18} ry={4} fill="#2a1608" opacity={0.25} />
        <path
          d="M -9 -52 C -9 -42 -20 -38 -20 -22 C -20 -6 -11 0 0 0 C 11 0 20 -6 20 -22 C 20 -38 9 -42 9 -52 Z"
          fill={`url(#${uid}-clay)`}
          stroke="#5a2818"
          strokeWidth={0.8}
        />
        <path d="M 2 -46 C 10 -38 15 -28 15 -18 C 15 -8 9 -2 2 0" fill="#8d3e1c" opacity={0.3} />
        <path d="M -14 -30 C -6 -36 2 -38 8 -34" stroke="#f0b07a" strokeWidth={2.3} fill="none" strokeLinecap="round" opacity={0.7} />
        <path d="M -16 -24 C -4 -20 6 -20 16 -24" stroke="#7a3818" strokeWidth={1.3} fill="none" opacity={0.45} />
        <ellipse cx={0} cy={-53} rx={11} ry={3.4} fill="#8d3e1c" stroke="#5a2818" strokeWidth={0.6} />
        <ellipse cx={0} cy={-54.2} rx={6.4} ry={1.7} fill="#1a3344" />
        <ellipse cx={-2} cy={-54.6} rx={2.2} ry={0.5} fill="#d5e8f2" opacity={0.5} />
        <ellipse cx={0} cy={2} rx={16} ry={3.2} fill="#3a6a78" opacity={0.16} />
      </g>

      {/* tall cane jhuri */}
      <g transform={`translate(${JHURI_X}, ${FLOOR_Y})`}>
        <ellipse cx={3} cy={3} rx={30} ry={5} fill="#2a1608" opacity={0.22} />
        <path d="M -22 -8 C -26 -40 -20 -78 -12 -96 L 14 -96 C 22 -78 28 -40 24 -8 Z" fill="#d7bc78" stroke="#6a4a24" strokeWidth={0.8} />
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={`wh${i}`}
            d={`M ${-20 + i * 0.4} ${-14 - i * 9} C ${-6} ${-18 - i * 9} ${8} ${-16 - i * 9} ${18 - i * 0.3} ${-12 - i * 9}`}
            fill="none"
            stroke={i % 2 ? "#a88448" : "#f0dc9a"}
            strokeWidth={1.3}
            opacity={0.7}
          />
        ))}
        {Array.from({ length: 7 }, (_, i) => (
          <path key={`wv${i}`} d={`M ${-16 + i * 5.4} -14 L ${-12 + i * 4.6} -94`} stroke="#8a6234" strokeWidth={0.7} opacity={0.35} />
        ))}
        <ellipse cx={1} cy={-96} rx={16} ry={5} fill="#e4cc8e" stroke="#6a4a24" strokeWidth={0.7} />
        <ellipse cx={1} cy={-98} rx={10} ry={2.4} fill="#c9a45e" />
      </g>

      {/* shallow dala, a gourd in it, right of the stove */}
      <g transform={`translate(${DALA_X}, ${FLOOR_Y})`}>
        <ellipse cx={4} cy={4} rx={46} ry={8} fill="#2a1608" opacity={0.2} />
        <path d="M -34 -6 L 34 -8 L 48 2 L -46 4 Z" fill="#e4cc8e" stroke="#6a4a24" strokeWidth={0.8} />
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={`dl${i}`}
            d={`M ${-40 + i * 11} 2 L ${-30 + i * 9} -7`}
            stroke={i % 2 ? "#a88448" : "#f3e2b0"}
            strokeWidth={1.4}
            opacity={0.75}
          />
        ))}
        <ellipse cx={-6} cy={-10} rx={12} ry={6} fill="#d8d0a8" />
        <path d="M -6 -14 q 2 -8 1 -12" stroke="#6a8a48" strokeWidth={1.2} fill="none" />
        <ellipse cx={12} cy={-6} rx={6} ry={4} fill="#c47a52" />
      </g>

      {/* cutaway side walls, mud thickness */}
      <path d={`M 300 ${FLOOR_Y} L 236 ${FLOOR_Y + 8} L 228 ${PLATE_Y + 20} L 292 ${PLATE_Y} Z`} fill="#7a5638" />
      <path d={`M 1688 ${FLOOR_Y} L 1772 ${FLOOR_Y + 18} L 1764 ${PLATE_Y + 28} L 1668 ${PLATE_Y} Z`} fill="#8a6244" />
      <MudMottle x={1688} y={PLATE_Y} w={80} h={PLATE_Y * -1 + FLOOR_Y} seed={27} />
      <path d={`M 1688 ${FLOOR_Y} L 1772 ${FLOOR_Y + 18} L 1766 ${FLOOR_Y + 8} L 1696 ${FLOOR_Y - 4} Z`} fill="#c4a06c" opacity={0.45} />

      {/* front mud wall, door punched out. Balak's opening is DOOR_L..DOOR_R, sill at FLOOR_Y. */}
      <g clipPath={`url(#${uid}-front)`}>
        <rect x={230} y={PLATE_Y} width={540} height={PLATE_Y * -1 + FLOOR_Y + 8} fill={`url(#${uid}-mud)`} />
        <MudMottle x={236} y={PLATE_Y} w={520} h={470} seed={33} />
        <rect x={230} y={PLATE_Y} width={540} height={PLATE_Y * -1 + FLOOR_Y + 8} fill={`url(#${uid}-sun)`} />
        <rect x={230} y={PLATE_Y} width={540} height={36} fill="#2a1608" opacity={0.28} />
        <path d={`M 248 ${DOOR_TOP - 20} L 748 ${DOOR_TOP - 14} L 756 ${FLOOR_Y} L 236 ${FLOOR_Y} Z`} fill={`url(#${uid}-eave)`} opacity={0.45} />
        {[
          [280, -180, 36, 14],
          [640, -260, 28, 12],
          [520, -340, 22, 10],
        ].map(([cx, cy, rx, ry], i) => (
          <ellipse key={`chip${i}`} cx={cx} cy={cy} rx={rx} ry={ry} fill="#8a5a38" opacity={0.4} />
        ))}
        <path d="M 300 -220 q 8 20 2 40" fill="none" stroke="#5a3820" strokeWidth={1} opacity={0.35} />
      </g>
      {/* jamb thickness inside the hole, sun from the right */}
      <path d={`M ${DOOR_L} ${DOOR_TOP} L ${DOOR_L + 12} ${DOOR_TOP + 6} L ${DOOR_L + 8} ${FLOOR_Y} L ${DOOR_L} ${FLOOR_Y} Z`} fill="#4a2c18" opacity={0.45} />
      <path d={`M ${DOOR_R - 8} ${DOOR_TOP} L ${DOOR_R} ${DOOR_TOP + 4} L ${DOOR_R} ${FLOOR_Y} L ${DOOR_R - 10} ${FLOOR_Y - 2} Z`} fill="#f0d8b8" opacity={0.18} />

      {/* timber door, one leaf open inward to the left so the opening stays clear */}
      <path d={`M ${DOOR_L + 4} ${DOOR_TOP + 6} L ${DOOR_L - 46} ${DOOR_TOP + 24} L ${DOOR_L - 62} ${FLOOR_Y - 16} L ${DOOR_L + 4} ${FLOOR_Y} Z`} fill="#7a5232" />
      <path d={`M ${DOOR_L - 46} ${DOOR_TOP + 24} L ${DOOR_L - 54} ${DOOR_TOP + 30} L ${DOOR_L - 70} ${FLOOR_Y - 18} L ${DOOR_L - 62} ${FLOOR_Y - 16} Z`} fill="#4a2c18" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={`pl${i}`}
          x1={DOOR_L - 6}
          y1={DOOR_TOP + 36 + i * 72}
          x2={DOOR_L - 48}
          y2={DOOR_TOP + 52 + i * 70}
          stroke="#5a3820"
          strokeWidth={1.5}
          opacity={0.5}
        />
      ))}
      <path d={`M ${DOOR_L} ${DOOR_TOP + 18} L ${DOOR_L - 40} ${DOOR_TOP + 32}`} stroke="#c4a070" strokeWidth={2} opacity={0.4} />
      <rect x={DOOR_L - 8} y={DOOR_TOP - 12} width={DOOR_CLEAR + 16} height={12} fill="#6b4528" />
      <rect x={DOOR_L - 8} y={DOOR_TOP - 12} width={DOOR_CLEAR + 16} height={3} fill="#c4a070" opacity={0.55} />
      <rect x={DOOR_L - 8} y={DOOR_TOP} width={10} height={DOOR_H} fill="#6b4528" />
      <rect x={DOOR_R - 2} y={DOOR_TOP} width={10} height={DOOR_H} fill="#5a3820" />
      <rect x={DOOR_L - 8} y={DOOR_TOP} width={4} height={DOOR_H} fill="#2a140c" opacity={0.4} />
      {[0.28, 0.66].map((k, i) => (
        <g key={`hg${i}`}>
          <rect x={DOOR_L - 16} y={DOOR_TOP + DOOR_H * k} width={20} height={6} rx={1} fill="#2c241c" />
          <circle cx={DOOR_L - 4} cy={DOOR_TOP + DOOR_H * k + 3} r={1.4} fill="#5a5148" />
        </g>
      ))}
      <rect x={DOOR_R - 8} y={DOOR_TOP + DOOR_H * 0.52} width={7} height={14} rx={1} fill="#2c241c" />
      {/* sill top is FLOOR_Y, the standing line */}
      <rect x={DOOR_L - 8} y={FLOOR_Y} width={DOOR_CLEAR + 16} height={8} fill="#6b4528" />
      <rect x={DOOR_L - 8} y={FLOOR_Y} width={DOOR_CLEAR + 16} height={3} fill="#c4a070" opacity={0.7} />

      {/* bamboo wall plate, not a steel lintel */}
      <path d={`M 220 ${PLATE_Y} Q 980 ${PLATE_Y - 16} 1720 ${PLATE_Y + 8}`} stroke="#c6a056" strokeWidth={12} fill="none" strokeLinecap="round" />
      <path d={`M 220 ${PLATE_Y - 3} Q 980 ${PLATE_Y - 19} 1720 ${PLATE_Y + 5}`} stroke="#f0dc9a" strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={`nd${i}`} cx={360 + i * 300} cy={PLATE_Y - 4} rx={8} ry={4.2} fill="#5a3c1c" />
      ))}

      {/* dark soffit. The slot above the stove is where the smoke slips out. It is not a metal flue. */}
      <path d={`M 160 ${PLATE_Y + 8} Q 980 ${PLATE_Y - 28} 1788 ${EAVE_LIP + 8} L 1800 ${EAVE_LIP - 8} Q 980 ${PLATE_Y - 46} 150 ${PLATE_Y - 10} Z`} fill="#2a1c10" />
      <path d={`M 160 ${PLATE_Y + 8} Q 980 ${PLATE_Y - 28} 1788 ${EAVE_LIP + 8} L 1794 ${EAVE_LIP + 2} Q 980 ${PLATE_Y - 18} 168 ${PLATE_Y + 14} Z`} fill="#1a1008" opacity={0.65} />
      <path
        d={`M ${CHULHA_CX - 120} ${PLATE_Y + 4} Q ${CHULHA_CX} ${PLATE_Y - 22} ${CHULHA_CX + 110} ${PLATE_Y + 8} Q ${CHULHA_CX} ${PLATE_Y + 16} ${CHULHA_CX - 120} ${PLATE_Y + 4} Z`}
        fill="#120c08"
      />
      <ellipse cx={CHULHA_CX - 20} cy={EAVE_LIP + 6} rx={150} ry={16} fill="#d8d0c6" opacity={0.1} />

      {/* do-chala thatch */}
      <path d={`M 250 ${RIDGE_Y + 48} Q 980 ${RIDGE_Y - 20} 1628 ${RIDGE_Y + 36} L 1500 ${RIDGE_Y + 90} Q 980 ${RIDGE_Y + 36} 340 ${RIDGE_Y + 96} Z`} fill="#7a5a30" />
      <path d={`M 250 ${RIDGE_Y + 48} Q 980 ${RIDGE_Y - 20} 1628 ${RIDGE_Y + 36} L 1500 ${RIDGE_Y + 90} Q 980 ${RIDGE_Y + 36} 340 ${RIDGE_Y + 96} Z`} fill={`url(#${uid}-khor)`} opacity={0.35} />
      <path d={`M 150 ${EAVE_LIP} Q 980 ${EAVE_LIP - 36} 1808 ${EAVE_LIP + 14} L 1628 ${RIDGE_Y + 36} Q 980 ${RIDGE_Y - 8} 250 ${RIDGE_Y + 48} Z`} fill={`url(#${uid}-thatch)`} />
      <g clipPath={`url(#${uid}-chala)`}>
        <rect x={80} y={RIDGE_Y - 40} width={1800} height={280} fill={`url(#${uid}-khor)`} opacity={0.55} />
        {Array.from({ length: 8 }, (_, c) => {
          const t = (c + 0.35) / 8.4;
          const yL = lerp(EAVE_LIP, RIDGE_Y + 48, t);
          const yR = lerp(EAVE_LIP + 14, RIDGE_Y + 36, t);
          const yM = lerp(EAVE_LIP - 36, RIDGE_Y - 8, t);
          return (
            <path
              key={`co${c}`}
              d={`M ${lerp(160, 260, t)} ${yL} Q 980 ${yM} ${lerp(1790, 1610, t)} ${yR}`}
              fill="none"
              stroke="#5a3c18"
              strokeWidth={2.2}
              opacity={0.28}
            />
          );
        })}
        {Array.from({ length: 70 }, (_, i) => {
          const t = (i + hash(i) * 0.35) / 70;
          const x0 = lerp(160, 1780, t);
          const y0 = lerp(EAVE_LIP + 4, EAVE_LIP + 10, t) - Math.sin(t * Math.PI) * 18;
          const x1 = lerp(280, 1580, t);
          const y1 = lerp(RIDGE_Y + 40, RIDGE_Y + 28, t) - Math.sin(t * Math.PI) * 24;
          const col = hash(i) > 0.66 ? "#8e6a32" : hash(i) > 0.33 ? "#e8c878" : "#b89048";
          return (
            <path
              key={`st${i}`}
              d={`M ${x0} ${y0} Q ${(x0 + x1) / 2 + (hash(i + 2) - 0.5) * 16} ${(y0 + y1) / 2} ${x1} ${y1}`}
              stroke={col}
              strokeWidth={hash(i) > 0.5 ? 1.4 : 0.9}
              fill="none"
              opacity={0.35 + hash(i + 4) * 0.35}
            />
          );
        })}
        <path d={`M ${CHULHA_CX - 180} ${EAVE_LIP - 10} Q ${CHULHA_CX} ${RIDGE_Y + 80} ${CHULHA_CX + 160} ${EAVE_LIP}`} fill="#2a1c10" opacity={0.18} />
      </g>
      <path d={`M 150 ${EAVE_LIP} Q 980 ${EAVE_LIP - 36} 1808 ${EAVE_LIP + 14}`} fill="none" stroke="#f2d890" strokeWidth={2.6} opacity={0.7} />
      <path d={`M 150 ${EAVE_LIP + 8} Q 980 ${EAVE_LIP - 24} 1810 ${EAVE_LIP + 22}`} fill="none" stroke="#4e3414" strokeWidth={8} opacity={0.45} />
      {Array.from({ length: 64 }, (_, i) => {
        const t = i / 63;
        const px = lerp(160, 1790, t) + (hash(i) - 0.5) * 6;
        const py = lerp(EAVE_LIP + 2, EAVE_LIP + 16, t) - Math.sin(t * Math.PI) * 16;
        const len = 8 + hash(i + 2) * 14;
        return (
          <path
            key={`fr${i}`}
            d={`M ${px} ${py} Q ${px + (hash(i) - 0.5) * 4} ${py + len * 0.5} ${px + (hash(i + 1) - 0.5) * 5} ${py + len}`}
            stroke={hash(i) > 0.5 ? "#8e6a32" : "#d4b46a"}
            strokeWidth={1.15}
            fill="none"
            strokeLinecap="round"
            opacity={0.75}
          />
        );
      })}
      {/* ridge cap, jute, no metal flashing */}
      <path d={`M 260 ${RIDGE_Y + 36} Q 980 ${RIDGE_Y - 28} 1600 ${RIDGE_Y + 24} Q 980 ${RIDGE_Y - 6} 280 ${RIDGE_Y + 52} Z`} fill="#c9a35a" />
      <path d={`M 260 ${RIDGE_Y + 36} Q 980 ${RIDGE_Y - 28} 1600 ${RIDGE_Y + 24} Q 980 ${RIDGE_Y - 6} 280 ${RIDGE_Y + 52} Z`} fill={`url(#${uid}-khor)`} opacity={0.55} />
      <path d={`M 270 ${RIDGE_Y + 30} Q 980 ${RIDGE_Y - 22} 1590 ${RIDGE_Y + 20}`} stroke="#c6a056" strokeWidth={6} fill="none" strokeLinecap="round" />
      {[0.15, 0.32, 0.5, 0.68, 0.84].map((t, i) => {
        const px = lerp(340, 1520, t);
        const py = lerp(RIDGE_Y + 28, RIDGE_Y + 18, t) - Math.sin(t * Math.PI) * 22;
        return (
          <path key={`jt${i}`} d={`M ${px - 8} ${py + 4} Q ${px} ${py + 10} ${px + 8} ${py + 3}`} stroke="#6a4a24" strokeWidth={1.6} fill="none" />
        );
      })}

      {/* the gap under the eave above the stove. Smoke leaves here. Not a flue. */}
      <path
        d={`M ${CHULHA_CX - 160} ${EAVE_LIP + 12} Q ${CHULHA_CX - 16} ${EAVE_LIP - 10} ${CHULHA_CX + 130} ${EAVE_LIP + 18} Q ${CHULHA_CX - 8} ${EAVE_LIP + 26} ${CHULHA_CX - 160} ${EAVE_LIP + 12} Z`}
        fill="#140c08"
        opacity={0.78}
      />
      <ellipse cx={CHULHA_CX - 36} cy={EAVE_LIP + 4} rx={150} ry={16} fill="#efe8e0" opacity={0.12} filter={`url(#${uid}-smoke)`} />
      {smoke("out")}

      {/* posts on the yard, holding the plate. None stands on Charu's spot or in the doorway. */}
      <BambooPost x={232} top={PLATE_Y + 6} bot={-4} lean={-0.5} seed={3} />
      <BambooPost x={736} top={PLATE_Y + 2} bot={-4} lean={0.4} seed={6} />
      <BambooPost x={1696} top={PLATE_Y + 10} bot={-4} lean={0.6} seed={9} />

      {/* a shallow basket on the plate, a breath of sway, clear of the smoke slot */}
      <g transform={`translate(688, ${PLATE_Y + 18}) rotate(${basketSway})`}>
        <path d="M -16 0 L 16 0 L 12 16 L -12 16 Z" fill="#d7bc78" stroke="#6a4a24" strokeWidth={0.7} />
        <path d="M -14 4 L 14 4 M -13 9 L 13 9 M -12 13 L 12 13" stroke="#8a6234" strokeWidth={0.7} />
        <path d="M -8 0 Q 0 -10 8 0" fill="none" stroke="#6a4a24" strokeWidth={1.2} />
      </g>

      {/* mud plinth, worn, a few bricks where the plaster has gone */}
      <path d="M -40 -8 L 1860 -4 L 1880 14 L -56 16 Z" fill="#a8794a" />
      <path d="M -40 -8 L 1860 -4 L 1848 2 L -28 0 Z" fill="#c9a06c" />
      <MudMottle x={-20} y={-16} w={1860} h={32} seed={8} />
      <g>{bricks(-80, -18, 280, 18, 5)}</g>
      <g>{bricks(980, -14, 220, 16, 15)}</g>
      {[420, 760, 1280, 1640].map((bx, i) => (
        <rect
          key={`wb${i}`}
          x={bx}
          y={-12 + (i % 2) * 4}
          width={26 + hash(i) * 8}
          height={11}
          rx={1}
          fill={hash(i + 2) > 0.5 ? "#c47a52" : "#a85d3c"}
          opacity={0.55}
          stroke="#6a3220"
          strokeWidth={0.4}
        />
      ))}
      {/* floor lip, the standing surface, from the door across to Charu */}
      <path d={`M 248 ${FLOOR_Y} L 1788 ${FLOOR_Y} L 1804 ${FLOOR_Y + 10} L 236 ${FLOOR_Y + 12} Z`} fill="#b88a58" />
      <path d={`M 248 ${FLOOR_Y} L 1788 ${FLOOR_Y} L 1780 ${FLOOR_Y + 3} L 256 ${FLOOR_Y + 3} Z`} fill="#e2c49a" opacity={0.35} />

      {/* outer step in front of the door only. Top is -18. Balak does not stand here. */}
      <path d={`M ${DOOR_L - 28} -18 L ${DOOR_R + 28} -18 L ${DOOR_R + 40} 6 L ${DOOR_L - 40} 6 Z`} fill="#97693f" />
      <path d={`M ${DOOR_L - 28} -18 L ${DOOR_R + 28} -18 L ${DOOR_R + 22} -12 L ${DOOR_L - 22} -12 Z`} fill="#c9a06c" />
      <path d={`M ${DOOR_CX - 20} -16 l 18 0 l -4 6 Z`} fill="#8a5a38" opacity={0.7} />

      <path d="M -80 6 Q 900 16 1900 6 L 1890 18 L -70 18 Z" fill="#5c4030" opacity={0.28} />
      {Array.from({ length: 10 }, (_, i) => (
        <ellipse
          key={`pb${i}`}
          cx={-20 + i * 180 + hash(i) * 20}
          cy={8 + hash(i + 3) * 5}
          rx={2.5 + hash(i + 1) * 2.5}
          ry={1.6 + hash(i + 2)}
          fill={hash(i) > 0.5 ? "#8a7a68" : "#d8d0c4"}
          opacity={0.7}
        />
      ))}
    </g>
  );
};
