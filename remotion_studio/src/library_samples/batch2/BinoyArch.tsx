/**
 * Binoy's family home — a humble village house, wider than the friend's (place 10).
 * Mud walls, round bamboo posts, do-chala খড় in visible courses, a low mud plinth.
 * A corner room (কোণের ঘর) steps forward on the left; the right end is a side
 * wall under its own thatch slope. A shaded veranda runs under the eave, and a
 * short footpath comes up to the one door. Smaller than Sample 1, and a lower
 * roof than the friend's narrower house. About x 120–1575.
 *
 * This file does not call FamilyHouseRoom. Not the Ujanchar family house,
 * not the Krishnanagar kachari, not the age-10 tin hut. No steel, no lime
 * bungalow, no wing roof, no glass.
 *
 * Origin (x, y) is the yard ground. Default y is ROOM_GROUND (930).
 * Negative local y is above that ground.
 *
 * Door — Binoy stands in this opening:
 *   clear opening local x = 960–1110 (DOOR_W 150), centre local x = 1035
 *   sill local y = -32 (32 px above the yard origin)
 *   head of the opening local y = -432 (DOOR_H 400 above the sill)
 *   timber jambs sit just outside, at local x 948 and 1110
 *   feet in the door: world (x + 1035, y - 32)
 *   with the arch at x = 0 the opening is world x 960–1110, inside the
 *   yard gap 880–1280 left by the trees
 *
 * One mud step in front of that door only. At the sill it spans local x 928–1144
 * (y -32); the front lip reaches about local x 900–1174, down at the yard (y 0).
 * Balak on the yard, clear of that lip: local x = 1220, local y = 0.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { BambooBar, BambooPost, DOOR_H, DOOR_W, MudMottle, ROOM_GROUND } from "../SvgRooms";

/** Sill, px above the yard origin. Local y of the sill is -SILL. */
const SILL = 32;
const DOOR_L = 960;
const SILL_Y = -SILL;
const DOOR_TOP = SILL_Y - DOOR_H;

function qAt(t: number, a: number, c: number, b: number) {
  const u = 1 - t;
  return u * u * a + 2 * u * t * c + t * t * b;
}

/** A thatch course, nudged so the rows are not ruled lines. */
function waveY<T extends { y0: number; yc: number; y1: number }>(band: T, n: number): T {
  const w = noise2D("bn-khor", n * 0.8, 0.35) * 2.2;
  return { ...band, y0: band.y0 + w, yc: band.yc + w * 0.55, y1: band.y1 + noise2D("bn-khor", n * 0.8, 1.1) * 2.2 };
}

/** Main front chala. s = 0 is the eave, s = 1 is the ridge. */
function mainBand(s: number) {
  const bow = Math.sin(s * Math.PI) * 6;
  return {
    x0: lerp(120, 236, s),
    xc: 820,
    x1: lerp(1490, 1368, s),
    y0: lerp(-442, -552, s) - bow,
    yc: lerp(-486, -592, s) - bow * 1.15,
    y1: lerp(-430, -540, s) - bow,
  };
}

/** Lower chala of the corner room, in front of the main roof. */
function cornerBand(s: number) {
  const bow = Math.sin(s * Math.PI) * 5;
  return {
    x0: lerp(156, 198, s),
    xc: 370,
    x1: lerp(568, 524, s),
    y0: lerp(-366, -498, s) - bow,
    yc: lerp(-404, -530, s) - bow,
    y1: lerp(-358, -488, s) - bow,
  };
}

const MAIN_CHALA = "M 120 -442 Q 820 -486 1490 -430 L 1368 -540 Q 820 -592 236 -552 Z";
const MAIN_FAR = "M 236 -552 Q 820 -592 1368 -540 L 1324 -574 Q 820 -628 278 -580 Z";
const CORNER_CHALA = "M 156 -366 Q 370 -404 568 -358 L 524 -488 Q 370 -530 198 -498 Z";
/** Right gable wall. A deep return so the house is not a flat front; stops short of the palm at ~1680. */
const SIDE_WALL = "M 1434 -32 L 1426 -400 L 1618 -340 L 1648 -4 Z";
/** Side slope past the front gable: front eave, front ridge, back ridge, back eave. */
const SIDE_ROOF = "M 1494 -430 L 1376 -544 L 1570 -492 L 1668 -372 Z";

const mainEaveX = (t: number) => qAt(t, 120, 820, 1490);
const mainEaveY = (t: number) => qAt(t, -442, -486, -430);
const cornerEaveX = (t: number) => qAt(t, 156, 370, 568);
const cornerEaveY = (t: number) => qAt(t, -366, -404, -358);

function BarredHole({
  x, y, w, h, seed,
}: { x: number; y: number; w: number; h: number; seed: number }) {
  const bars = Math.max(3, Math.round(w / 16));
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#2c1c10" />
      <rect x={x} y={y} width={w} height={h * 0.4} fill="#3a2a1c" opacity={0.45} />
      <rect x={x - 4} y={y - 5} width={w + 8} height={7} fill="#6b4528" />
      <rect x={x - 4} y={y + h - 2} width={w + 8} height={7} fill="#6b4528" />
      {Array.from({ length: bars }, (_, i) => (
        <BambooBar
          key={i}
          x={x + 5 + (i * (w - 16)) / Math.max(1, bars - 1)}
          y={y + 2}
          h={h - 6}
          seed={seed + i}
        />
      ))}
      <rect x={x} y={y} width={5} height={h} fill="#0a0604" opacity={0.42} />
    </g>
  );
}

export const BinoyHouseArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `bn${useId().replace(/:/g, "")}`;
  const sway = Math.sin(f * 0.075) * 2.1 + noise2D("bn-cloth", f * 0.04, 0.6) * 0.9;
  const foot = [0, 1, 2, 3, 4, 5].map((i) => {
    const t = i / 5;
    const yy = 2 + t * 70;
    const centre = 1036 + noise2D("bn-path", t * 2.4, 0.2) * 7;
    return {
      y: yy,
      l: centre - lerp(42, 56, t) + noise2D("bn-path-l", t * 3, 1) * 5,
      r: centre + lerp(38, 52, t) + noise2D("bn-path-r", t * 3, 2) * 5,
    };
  });
  const footD = `M ${foot.map((p) => `${p.l.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")} L ${[...foot].reverse().map((p) => `${p.r.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")} Z`;
  const pier = `M 500 ${SILL_Y} L 512 -444 Q 720 -468 ${DOOR_L - 12} -450 L ${DOOR_L - 12} ${SILL_Y} Z`;
  const rightWall = `M ${DOOR_L + DOOR_W + 12} ${SILL_Y} L ${DOOR_L + DOOR_W + 12} -446 Q 1280 -462 1424 -428 L 1436 ${SILL_Y} Z`;
  const cornerWall = "M 160 -14 L 176 -358 Q 350 -400 530 -352 L 548 -16 Z";
  const posts = [
    { x: 228, top: -372, lean: -0.55, seed: 17 },
    { x: 492, top: -360, lean: 0.4, seed: 23 },
    { x: 932, top: -454, lean: -0.3, seed: 29 },
    { x: 1138, top: -448, lean: 0.22, seed: 31 },
    { x: 1356, top: -436, lean: 0.6, seed: 37 },
  ];

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-mud`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4a06a" />
          <stop offset="55%" stopColor="#b8875a" />
          <stop offset="100%" stopColor="#9e6e44" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a1e08" stopOpacity={0.22} />
          <stop offset="58%" stopColor="#ffd890" stopOpacity={0} />
          <stop offset="100%" stopColor="#ffd890" stopOpacity={0.22} />
        </linearGradient>
        <linearGradient id={`${uid}-eave`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e0e02" stopOpacity={0.55} />
          <stop offset="52%" stopColor="#1e0e02" stopOpacity={0.2} />
          <stop offset="100%" stopColor="#1e0e02" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-roofsun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a2204" stopOpacity={0.32} />
          <stop offset="50%" stopColor="#3a2204" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff0b4" stopOpacity={0.26} />
        </linearGradient>
        <linearGradient id={`${uid}-room`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8a6240" />
          <stop offset="100%" stopColor="#5c3a22" />
        </linearGradient>
        <linearGradient id={`${uid}-thatch`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e2c47a" />
          <stop offset="40%" stopColor="#c9a35a" />
          <stop offset="100%" stopColor="#9a7438" />
        </linearGradient>
        <pattern id={`${uid}-khor`} width="34" height="48" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)">
          <rect width="34" height="48" fill="#c9a35a" />
          <line x1="1" y1="-4" x2="5" y2="52" stroke="#e8c878" strokeWidth="1.3" />
          <line x1="7" y1="0" x2="8.5" y2="48" stroke="#a8823e" strokeWidth="1.05" />
          <line x1="12" y1="-6" x2="17" y2="54" stroke="#d4b46a" strokeWidth="1.4" />
          <line x1="19" y1="2" x2="20" y2="46" stroke="#8e6a32" strokeWidth="0.85" />
          <line x1="23" y1="-3" x2="28" y2="51" stroke="#b89048" strokeWidth="1.1" />
          <line x1="30" y1="1" x2="32" y2="47" stroke="#e8c878" strokeWidth="0.9" opacity="0.75" />
        </pattern>
        <pattern id={`${uid}-khor-far`} width="18" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <rect width="18" height="28" fill="#8e6a32" />
          <line x1="2" y1="0" x2="4" y2="28" stroke="#a8823e" strokeWidth="1.1" />
          <line x1="8" y1="0" x2="7" y2="28" stroke="#6a4a20" strokeWidth="0.9" />
          <line x1="13" y1="0" x2="15" y2="28" stroke="#c4a060" strokeWidth="0.8" opacity="0.7" />
        </pattern>
        <clipPath id={`${uid}-pier`}>
          <path d={pier} />
        </clipPath>
        <clipPath id={`${uid}-right`}>
          <path d={rightWall} />
        </clipPath>
        <clipPath id={`${uid}-corner`}>
          <path d={cornerWall} />
        </clipPath>
        <clipPath id={`${uid}-main`}>
          <path d={MAIN_CHALA} />
        </clipPath>
        <clipPath id={`${uid}-corner-roof`}>
          <path d={CORNER_CHALA} />
        </clipPath>
        <clipPath id={`${uid}-side`}>
          <path d={SIDE_WALL} />
        </clipPath>
        <clipPath id={`${uid}-side-roof`}>
          <path d={SIDE_ROOF} />
        </clipPath>
      </defs>

      <ContactShadow x={820} y={12} rx={700} ry={22} opacity={0.34} sunDir={1} />

      {/* room seen through the one door — centre of the opening stays clear */}
      <g>
        <path d="M 900 -160 L 1188 -156 L 1144 -470 L 938 -466 Z" fill={`url(#${uid}-room)`} />
        <MudMottle x={920} y={-460} w={240} h={300} seed={121} />
        <path d="M 938 -466 L 1144 -470 L 1144 -430 L 938 -426 Z" fill="#2a1608" opacity={0.28} />
        <path d={`M ${DOOR_L - 20} ${SILL_Y} L ${DOOR_L + DOOR_W + 24} ${SILL_Y} L 1104 -160 L 978 -160 Z`} fill="#b88a58" />
        <path d={`M ${DOOR_L - 10} ${SILL_Y} L ${DOOR_L + DOOR_W + 14} ${SILL_Y} L ${DOOR_L + DOOR_W + 8} ${SILL_Y - 8} L ${DOOR_L - 4} ${SILL_Y - 8} Z`} fill="#6a4428" opacity={0.28} />
        <line x1={960} y1={-400} x2={1136} y2={-404} stroke="#9c7c42" strokeWidth={5} opacity={0.45} strokeLinecap="round" />
        {[990, 1084].map((xx, i) => (
          <line
            key={`ir${i}`}
            x1={xx}
            y1={-456}
            x2={xx + (i === 0 ? -6 : 8)}
            y2={-168}
            stroke="#c6a056"
            strokeWidth={6}
            strokeLinecap="round"
            opacity={0.4}
          />
        ))}
        {/* kolshi on the floor at the right jamb, beside the standing spot */}
        <ellipse cx={1096} cy={SILL_Y - 18} rx={16} ry={5} fill="#2a1608" opacity={0.35} />
        <ellipse cx={1096} cy={SILL_Y - 36} rx={13} ry={18} fill="#b25a2e" />
        <ellipse cx={1096} cy={SILL_Y - 52} rx={8} ry={4} fill="#d4a070" />
        <ellipse cx={1035} cy={SILL_Y - 70} rx={64} ry={14} fill="#ffd8a8" opacity={0.1} />
      </g>

      {/* mud core so the join of corner room and main room never opens on sky */}
      <path d="M 480 -470 L 760 -476 L 760 -32 L 480 -32 Z" fill="#8f6842" />

      {/* low mud plinth: corner room bulges forward, main floor stays at the sill */}
      <path d={`M 140 -12 L 560 -14 L 640 ${SILL_Y} L 1460 ${SILL_Y - 2} L 1476 8 L 124 10 Z`} fill="#a8794a" />
      <path d={`M 148 -12 L 552 -14 L 636 ${SILL_Y + 4} L 1452 ${SILL_Y + 2} L 1446 ${SILL_Y + 10} L 632 ${SILL_Y + 10} L 548 -6 L 156 -4 Z`} fill="#c9a06c" />
      <path d="M 128 1 L 1472 2 L 1476 8 L 124 10 Z" fill="#7e5632" opacity={0.55} />
      <MudMottle x={140} y={-36} w={1320} h={46} seed={19} />
      {[260, 640, 900, 1220, 1404].map((bx, i) => (
        <rect
          key={bx}
          x={bx}
          y={-22 + (i % 2) * 5}
          width={22 + hash(i + 4) * 10}
          height={11}
          rx={1}
          fill={hash(i + 2) > 0.5 ? "#c47a52" : "#a85d3c"}
          opacity={0.5}
          stroke="#6a3220"
          strokeWidth={0.4}
        />
      ))}
      {/* shaded veranda: porch under the eave, either side of the door — not a yard of brown earth */}
      <path d="M 168 -26 L 900 -34 L 888 2 L 180 6 Z" fill="#2a1608" opacity={0.32} />
      <path d="M 1188 -30 L 1460 -24 L 1448 4 L 1176 2 Z" fill="#2a1608" opacity={0.34} />
      <path d="M 176 -6 L 876 -2 L 864 10 L 188 12 Z" fill="#5c3c20" opacity={0.16} />

      {/* main front: pier, then the wall to the right of the door */}
      <path d={pier} fill={`url(#${uid}-mud)`} />
      <g clipPath={`url(#${uid}-pier)`}>
        <MudMottle x={500} y={-468} w={460} h={440} seed={27} />
        <rect x={500} y={-468} width={460} height={440} fill={`url(#${uid}-sun)`} />
      </g>
      <path d="M 512 -444 Q 720 -468 948 -450 L 948 -432 Q 720 -448 518 -424 Z" fill="#2a1608" opacity={0.28} />
      <path d={rightWall} fill={`url(#${uid}-mud)`} />
      <g clipPath={`url(#${uid}-right)`}>
        <MudMottle x={1110} y={-462} w={330} h={430} seed={33} />
        <rect x={1110} y={-462} width={330} height={430} fill={`url(#${uid}-sun)`} />
      </g>
      <path d="M 1122 -446 Q 1280 -462 1424 -428 L 1420 -410 Q 1280 -442 1122 -428 Z" fill="#2a1608" opacity={0.26} />
      {/* right side wall: a lit return past the front, with its own thatch slope */}
      <path d={SIDE_WALL} fill="#d2ae78" />
      <g clipPath={`url(#${uid}-side)`}>
        <MudMottle x={1426} y={-400} w={240} h={410} seed={41} />
        <path d="M 1426 -400 L 1618 -340 L 1626 -300 L 1428 -360 Z" fill="#2a1608" opacity={0.3} />
        <path d="M 1440 -214 L 1600 -178" stroke="#9c7c42" strokeWidth={7} opacity={0.85} strokeLinecap="round" />
        <path d="M 1442 -118 L 1608 -88" stroke="#a88848" strokeWidth={5.5} opacity={0.6} strokeLinecap="round" />
      </g>
      <path d="M 1500 -286 L 1578 -268 L 1584 -214 L 1504 -232 Z" fill="#2c1c10" />
      <path d="M 1496 -292 L 1582 -272 L 1582 -276 L 1496 -296 Z" fill="#6b4528" />
      <path d="M 1500 -232 L 1584 -214 L 1584 -210 L 1500 -228 Z" fill="#6b4528" />
      {[0, 1, 2].map((i) => (
        <line
          key={`sb${i}`}
          x1={1512 + i * 18}
          y1={-278 + i}
          x2={1516 + i * 18}
          y2={-226 + i * 2}
          stroke="#c6a056"
          strokeWidth={3.2}
          strokeLinecap="round"
        />
      ))}
      <path d="M 1434 -32 L 1656 -2 L 1664 8 L 1446 6 Z" fill="#c4a06a" />
      <path d="M 1434 -32 L 1656 -2 L 1646 4 L 1438 -24 Z" fill="#8a6240" opacity={0.35} />

      {posts.slice(2).map((p) => (
        <path
          key={`sh${p.x}`}
          d={`M ${p.x - 10} -430 L ${p.x + 6} -430 L ${p.x - 36} 8 L ${p.x - 58} 8 Z`}
          fill="#4a2a10"
          opacity={0.15}
        />
      ))}

      {/* one small barred hole on the pier, one on the right wall — no glass */}
      <BarredHole x={700} y={-292} w={64} h={50} seed={44} />
      <BarredHole x={1236} y={-276} w={70} h={54} seed={52} />

      {/* the door: 400 px clear, leaf swung onto the pier, opening left empty */}
      <path
        d={`M ${DOOR_L} ${DOOR_TOP} L ${DOOR_L + DOOR_W} ${DOOR_TOP} L ${DOOR_L + DOOR_W} ${DOOR_TOP + 72} L ${DOOR_L} ${DOOR_TOP + 64} Z`}
        fill="#120c08"
        opacity={0.4}
      />
      <rect x={DOOR_L} y={DOOR_TOP} width={7} height={DOOR_H} fill="#0a0604" opacity={0.28} />
      <path
        d={`M ${DOOR_L} ${DOOR_TOP + 8} L ${DOOR_L - 42} ${DOOR_TOP + 30} L ${DOOR_L - 58} ${SILL_Y - 16} L ${DOOR_L} ${SILL_Y} Z`}
        fill="#7a5232"
      />
      <path
        d={`M ${DOOR_L - 42} ${DOOR_TOP + 30} L ${DOOR_L - 50} ${DOOR_TOP + 36} L ${DOOR_L - 66} ${SILL_Y - 12} L ${DOOR_L - 58} ${SILL_Y - 16} Z`}
        fill="#5a3820"
      />
      {[0, 1, 2, 3].map((i) => (
        <line
          key={`plank${i}`}
          x1={DOOR_L - 40}
          y1={DOOR_TOP + 56 + i * 82}
          x2={DOOR_L - 4}
          y2={DOOR_TOP + 46 + i * 82}
          stroke="#5a3820"
          strokeWidth={2}
          opacity={0.45}
        />
      ))}
      <rect x={DOOR_L - 16} y={DOOR_TOP - 16} width={DOOR_W + 32} height={16} fill="#6b4528" />
      <rect x={DOOR_L - 16} y={DOOR_TOP - 16} width={DOOR_W + 32} height={4} fill="#c4a070" opacity={0.35} />
      <rect x={DOOR_L - 12} y={DOOR_TOP} width={12} height={DOOR_H} fill="#6b4528" />
      <rect x={DOOR_L + DOOR_W} y={DOOR_TOP} width={12} height={DOOR_H} fill="#6b4528" />
      {/* sill: top edge is local y = -32, local x = 960–1110 inside the jambs */}
      <rect x={DOOR_L - 8} y={SILL_Y} width={DOOR_W + 16} height={8} rx={2} fill="#7a5230" />
      <rect x={DOOR_L - 8} y={SILL_Y} width={DOOR_W + 16} height={3} fill="#c09060" opacity={0.7} />
      <path
        d={`M ${DOOR_L - 32} ${SILL_Y} L ${DOOR_L + DOOR_W + 34} ${SILL_Y} L ${DOOR_L + DOOR_W + 52} -4 L ${DOOR_L - 48} -4 Z`}
        fill="#c9a06c"
      />
      <path
        d={`M ${DOOR_L - 48} -4 L ${DOOR_L + DOOR_W + 52} -4 L ${DOOR_L + DOOR_W + 64} 4 L ${DOOR_L - 60} 4 Z`}
        fill="#97693f"
      />

      {/* shallow tread under the right eave — the yard in front stays at y = 0 */}
      <path d={`M 1124 ${SILL_Y} L 1428 ${SILL_Y + 2} L 1440 ${SILL_Y + 16} L 1112 ${SILL_Y + 14} Z`} fill="#c4a078" />
      {[0, 1, 2].map((i) => (
        <path
          key={`scuff${i}`}
          d={`M ${1160 + i * 80} ${SILL_Y + 10} q 24 -4 48 2`}
          fill="none"
          stroke="#a8794a"
          strokeWidth={4}
          opacity={0.28}
          strokeLinecap="round"
        />
      ))}

      {/* short footpath up to the door; stays left of Balak at local x 1220 */}
      <path d={footD} fill="#c4a06c" />
      <path d={footD} fill="#edd4a4" opacity={0.35} />
      <path d={footD} fill="none" stroke="#8a6840" strokeWidth={2} opacity={0.35} />
      {foot.slice(0, -1).map((p, i) => {
        const next = foot[i + 1];
        const x0 = (p.l + p.r) / 2 - 6;
        const x1 = (next.l + next.r) / 2 + 4;
        return (
          <path
            key={`pw${i}`}
            d={`M ${x0.toFixed(1)} ${(p.y + 2).toFixed(1)} Q ${((x0 + x1) / 2).toFixed(1)} ${((p.y + next.y) / 2).toFixed(1)} ${x1.toFixed(1)} ${next.y.toFixed(1)}`}
            fill="none"
            stroke="#7a5430"
            strokeWidth={2.4}
            opacity={0.35}
            strokeLinecap="round"
          />
        );
      })}
      {Array.from({ length: 16 }, (_, i) => {
        const t = hash(i + 3);
        const row = foot[Math.min(foot.length - 1, Math.floor(t * (foot.length - 1)))];
        const nx = lerp(row.l + 6, row.r - 6, hash(i + 9));
        return (
          <ellipse
            key={`grit${i}`}
            cx={nx}
            cy={row.y + 2}
            rx={1.3 + hash(i) * 2.1}
            ry={0.9}
            fill={i % 2 ? "#7a5430" : "#efd7a8"}
            opacity={0.75}
          />
        );
      })}

      {/* round bamboo plate under the main eave */}
      <path d="M 150 -430 Q 820 -474 1470 -418" stroke="#c6a056" strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d="M 152 -432 Q 820 -476 1468 -420" stroke="#f0dc9a" strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" />
      {[0.18, 0.36, 0.54, 0.72, 0.88].map((t, i) => (
        <ellipse key={`en${i}`} cx={mainEaveX(t)} cy={mainEaveY(t) + 16} rx={7} ry={4} fill="#5a3c1c" />
      ))}
      {Array.from({ length: 8 }, (_, i) => {
        const t = 0.12 + i * 0.1;
        const px = mainEaveX(t);
        const py = mainEaveY(t);
        return (
          <g key={`rf${i}`}>
            <line x1={px} y1={py + 8} x2={px + 10} y2={py + 28} stroke="#c6a056" strokeWidth={6} strokeLinecap="round" />
            <line x1={px + 1.4} y1={py + 10} x2={px + 10} y2={py + 26} stroke="#f0dc9a" strokeWidth={1.6} opacity={0.4} />
          </g>
        );
      })}

      <path d="M 100 -430 Q 820 -490 1500 -416 L 1488 -340 Q 820 -400 112 -352 Z" fill={`url(#${uid}-eave)`} />

      {/* far slope of the main do-chala, darker */}
      <path d={MAIN_FAR} fill={`url(#${uid}-khor-far)`} />
      <path d={MAIN_FAR} fill="#5a3c18" opacity={0.28} />

      {/* front chala: courses, straw, fringe — not a gold slab */}
      <path d="M 120 -442 Q 820 -486 1490 -430 L 1496 -410 Q 820 -464 114 -422 Z" fill="#4a3018" opacity={0.5} />
      <path d={MAIN_CHALA} fill={`url(#${uid}-thatch)`} />
      <g clipPath={`url(#${uid}-main)`}>
        <path d={MAIN_CHALA} fill={`url(#${uid}-khor)`} opacity={0.55} />
        <path d="M 200 -500 Q 820 -590 1320 -492 Q 820 -548 230 -478 Z" fill="#f0dc9a" opacity={0.1} />
        <rect x={80} y={-660} width={1500} height={240} fill={`url(#${uid}-roofsun)`} />
        {Array.from({ length: 8 }, (_, c) => {
          const s0 = 0.1 + c * 0.095;
          const a = waveY(mainBand(s0), c);
          const b = waveY(mainBand(Math.min(0.97, s0 + 0.055)), c + 20);
          const lit = waveY(mainBand(Math.max(0.02, s0 - 0.026)), c + 40);
          const seam = `M ${a.x0.toFixed(1)} ${a.y0.toFixed(1)} Q ${a.xc} ${a.yc.toFixed(1)} ${a.x1.toFixed(1)} ${a.y1.toFixed(1)}`;
          return (
            <g key={`mc${c}`}>
              <path
                d={`${seam} L ${b.x1.toFixed(1)} ${b.y1.toFixed(1)} Q ${b.xc} ${b.yc.toFixed(1)} ${b.x0.toFixed(1)} ${b.y0.toFixed(1)} Z`}
                fill={c % 2 ? "#6a4a20" : "#8a6230"}
                opacity={0.34}
              />
              <path d={seam} fill="none" stroke="#3f2810" strokeWidth={5.5} opacity={0.78} strokeLinecap="round" />
              <path
                d={`M ${lit.x0.toFixed(1)} ${lit.y0.toFixed(1)} Q ${lit.xc} ${lit.yc.toFixed(1)} ${lit.x1.toFixed(1)} ${lit.y1.toFixed(1)}`}
                fill="none"
                stroke="#f4e0a4"
                strokeWidth={2.5}
                opacity={0.82}
                strokeLinecap="round"
              />
            </g>
          );
        })}
        {Array.from({ length: 56 }, (_, i) => {
          const t = (i + hash(i) * 0.45) / 56;
          const a = mainBand(0.05 + hash(i + 2) * 0.08);
          const b = mainBand(0.62 + hash(i + 4) * 0.28);
          const x0 = qAt(t, a.x0, a.xc, a.x1) + (hash(i + 1) - 0.5) * 14;
          const y0 = qAt(t, a.y0, a.yc, a.y1);
          const x1 = qAt(t, b.x0, b.xc, b.x1) + (hash(i + 5) - 0.5) * 16;
          const y1 = qAt(t, b.y0, b.yc, b.y1);
          const col = hash(i) > 0.66 ? "#8e6a32" : hash(i) > 0.33 ? "#e8c878" : "#b89048";
          return (
            <path
              key={`ms${i}`}
              d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${(x0 + (hash(i + 3) - 0.5) * 12).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`}
              stroke={col}
              strokeWidth={hash(i) > 0.5 ? 1.45 : 0.9}
              fill="none"
              opacity={0.34 + hash(i + 6) * 0.38}
            />
          );
        })}
        <ellipse cx={980} cy={-500} rx={80} ry={16} fill="#6a4a20" opacity={0.12} />
      </g>
      <path d="M 120 -442 Q 820 -486 1490 -430 L 1494 -414 Q 820 -468 116 -426 Z" fill="#8a662c" />
      <path d="M 118 -428 Q 820 -470 1492 -416 L 1494 -414 Q 820 -468 116 -426 Z" fill="#4e3414" />
      <path d="M 120 -442 Q 820 -486 1490 -430" fill="none" stroke="#f2d890" strokeWidth={2.6} opacity={0.72} />
      {Array.from({ length: 70 }, (_, i) => {
        const t = (i + hash(i * 3) * 0.55) / 70;
        const px = mainEaveX(t);
        const py = mainEaveY(t);
        return (
          <line
            key={`mf${i}`}
            x1={px}
            y1={py}
            x2={px + (hash(i) - 0.5) * 4}
            y2={py + 8 + hash(i + 5) * 8}
            stroke={i % 3 ? "#5a3c16" : "#d9b86c"}
            strokeWidth={1.2}
            opacity={0.7}
          />
        );
      })}
      {Array.from({ length: 48 }, (_, i) => {
        const t = i / 47;
        const clump = hash(i * 2) > 0.76;
        const px = mainEaveX(t) + (hash(i) - 0.5) * (clump ? 5 : 8);
        const py = mainEaveY(t);
        const len = 9 + hash(i + 2) * 16 + (clump ? 6 : 0);
        const col = hash(i) > 0.6 ? "#8e6a32" : hash(i) > 0.3 ? "#c9a35a" : "#d4b46a";
        return (
          <path
            key={`mw${i}`}
            d={`M ${px.toFixed(1)} ${py.toFixed(1)} Q ${(px + (hash(i) - 0.5) * 6).toFixed(1)} ${(py + len * 0.45).toFixed(1)} ${(px + (hash(i + 1) - 0.5) * 5).toFixed(1)} ${(py + len).toFixed(1)}`}
            stroke={col}
            strokeWidth={1.05 + hash(i) * 1}
            fill="none"
            strokeLinecap="round"
            opacity={0.78}
          />
        );
      })}
      {/* gable ends: straw thickness */}
      <path d="M 120 -442 L 236 -552 L 214 -566 L 96 -452 Z" fill="#a8823e" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={`gl${i}`}
          x1={lerp(120, 236, i / 4)}
          y1={lerp(-442, -552, i / 4)}
          x2={lerp(104, 218, i / 4)}
          y2={lerp(-450, -562, i / 4)}
          stroke="#6a4a20"
          strokeWidth={1.15}
          opacity={0.55}
        />
      ))}
      <path d="M 1490 -430 L 1368 -540 L 1388 -554 L 1510 -438 Z" fill="#8e6a32" />
      {[0, 1, 2, 3, 4].map((i) => (
        <line
          key={`gr${i}`}
          x1={lerp(1490, 1368, i / 4)}
          y1={lerp(-430, -540, i / 4)}
          x2={lerp(1506, 1386, i / 4)}
          y2={lerp(-438, -552, i / 4)}
          stroke="#5a3c18"
          strokeWidth={1.1}
          opacity={0.5}
        />
      ))}
      {/* side slope, drawn after the front gable so the return stays visible */}
      <path d="M 1426 -400 L 1496 -434 L 1620 -382 L 1618 -340 Z" fill="#241408" opacity={0.42} />
      <path d={SIDE_ROOF} fill={`url(#${uid}-thatch)`} />
      <g clipPath={`url(#${uid}-side-roof)`}>
        <path d={SIDE_ROOF} fill={`url(#${uid}-khor)`} opacity={0.55} />
        {Array.from({ length: 5 }, (_, c) => {
          const s = 0.14 + c * 0.16;
          const wob = noise2D("bn-side", c, 0.5) * 3;
          const x0 = lerp(1494, 1376, s);
          const y0 = lerp(-430, -544, s) + wob;
          const x1 = lerp(1668, 1570, s);
          const y1 = lerp(-372, -492, s) + wob * 0.6;
          return (
            <g key={`scourse${c}`}>
              <line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#3f2810" strokeWidth={5} opacity={0.75} strokeLinecap="round" />
              <line x1={x0} y1={y0 - 4} x2={x1} y2={y1 - 3} stroke="#f4e0a4" strokeWidth={2.2} opacity={0.8} strokeLinecap="round" />
            </g>
          );
        })}
      </g>
      <path d="M 1494 -430 L 1668 -372" stroke="#e6c676" strokeWidth={3.2} opacity={0.75} strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 0.35) / 9;
        const px = lerp(1504, 1640, t) + noise2D("bn-sfringe", i, 0.2) * 2;
        const py = lerp(-426, -380, t);
        return (
          <line
            key={`sfr${i}`}
            x1={px}
            y1={py}
            x2={px + 2}
            y2={py + 8 + hash(i + 12) * 7}
            stroke={i % 2 ? "#8e6a32" : "#d4b46a"}
            strokeWidth={1.35}
            strokeLinecap="round"
          />
        );
      })}
      {/* ridge cap, bamboo pole, jute */}
      <path d="M 250 -558 Q 820 -624 1350 -546 Q 820 -604 262 -566 Z" fill="#c9a35a" />
      <path d="M 250 -558 Q 820 -624 1350 -546 Q 820 -604 262 -566 Z" fill={`url(#${uid}-khor)`} opacity={0.62} />
      <path d="M 246 -552 Q 820 -612 1356 -540" stroke="#c6a056" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d="M 252 -556 Q 820 -616 1350 -544" stroke="#f0dc9a" strokeWidth={2} fill="none" opacity={0.45} strokeLinecap="round" />
      {Array.from({ length: 7 }, (_, i) => {
        const t = (i + 0.5) / 7;
        const px = lerp(320, 1280, t);
        const py = lerp(-556, -546, t) - Math.sin(t * Math.PI) * 58;
        return (
          <g key={`tuft${i}`}>
            {[0, 1, 2, 3, 4].map((k) => (
              <path
                key={k}
                d={`M ${px} ${py} L ${px + (k - 2) * 4.2 + (hash(i + k) - 0.5) * 3} ${py - 8 - hash(i + k) * 6}`}
                stroke={k % 2 ? "#e8c878" : "#8e6a32"}
                strokeWidth={1.25}
                strokeLinecap="round"
              />
            ))}
            <path d={`M ${px - 7} ${py + 1} Q ${px} ${py - 5} ${px + 7} ${py + 2}`} stroke="#8a6238" strokeWidth={1.9} fill="none" />
            <path d={`M ${px - 7} ${py + 5} Q ${px} ${py + 10} ${px + 7} ${py + 4}`} stroke="#5a3c1c" strokeWidth={1.6} fill="none" />
          </g>
        );
      })}
      <ellipse cx={248} cy={-560} rx={8} ry={6} fill="#5a3a18" />
      <ellipse cx={248} cy={-560} rx={4.2} ry={3} fill="#c6a056" />
      <ellipse cx={1348} cy={-548} rx={7} ry={5} fill="#5a3a18" />
      <ellipse cx={1348} cy={-548} rx={3.6} ry={2.5} fill="#c6a056" />

      {/* corner room, drawn in front: lower do-chala, one window, no second door */}
      <path d="M 530 -352 L 556 -16 L 668 -36 L 624 -420 Z" fill="#6e4c34" />
      <path d="M 530 -352 L 624 -420 L 612 -408 L 542 -344 Z" fill="#5a3c24" opacity={0.55} />
      <path d={cornerWall} fill={`url(#${uid}-mud)`} />
      <g clipPath={`url(#${uid}-corner)`}>
        <MudMottle x={160} y={-400} w={400} h={390} seed={43} />
        <rect x={160} y={-400} width={400} height={390} fill={`url(#${uid}-sun)`} />
      </g>
      <path d="M 176 -358 Q 350 -400 530 -352 L 524 -336 Q 350 -378 184 -340 Z" fill="#2a1608" opacity={0.24} />
      <path d="M 160 -358 L 132 -336 L 124 -10 L 168 -14 Z" fill="#7a5638" />
      <BarredHole x={292} y={-250} w={72} h={56} seed={61} />
      {posts.slice(0, 2).map((p) => (
        <path
          key={`csh${p.x}`}
          d={`M ${p.x - 8} -340 L ${p.x + 5} -340 L ${p.x - 26} 6 L ${p.x - 42} 6 Z`}
          fill="#4a2a10"
          opacity={0.14}
        />
      ))}

      <path d="M 150 -354 Q 370 -392 574 -346" stroke="#c6a056" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M 152 -356 Q 370 -394 572 -348" stroke="#f0dc9a" strokeWidth={2.6} fill="none" opacity={0.4} strokeLinecap="round" />
      <path d={CORNER_CHALA} fill={`url(#${uid}-thatch)`} />
      <g clipPath={`url(#${uid}-corner-roof)`}>
        <path d={CORNER_CHALA} fill={`url(#${uid}-khor)`} opacity={0.68} />
        {Array.from({ length: 5 }, (_, c) => {
          const s0 = 0.1 + c * 0.15;
          const a = waveY(cornerBand(s0), c + 60);
          const b = waveY(cornerBand(Math.min(0.96, s0 + 0.05)), c + 80);
          const lit = waveY(cornerBand(Math.max(0.02, s0 - 0.024)), c + 90);
          const seam = `M ${a.x0.toFixed(1)} ${a.y0.toFixed(1)} Q ${a.xc} ${a.yc.toFixed(1)} ${a.x1.toFixed(1)} ${a.y1.toFixed(1)}`;
          return (
            <g key={`cc${c}`}>
              <path
                d={`${seam} L ${b.x1.toFixed(1)} ${b.y1.toFixed(1)} Q ${b.xc} ${b.yc.toFixed(1)} ${b.x0.toFixed(1)} ${b.y0.toFixed(1)} Z`}
                fill="#6a4a20"
                opacity={0.32}
              />
              <path d={seam} fill="none" stroke="#3f2810" strokeWidth={4.2} opacity={0.75} strokeLinecap="round" />
              <path
                d={`M ${lit.x0.toFixed(1)} ${lit.y0.toFixed(1)} Q ${lit.xc} ${lit.yc.toFixed(1)} ${lit.x1.toFixed(1)} ${lit.y1.toFixed(1)}`}
                fill="none"
                stroke="#f4e0a4"
                strokeWidth={2}
                opacity={0.78}
                strokeLinecap="round"
              />
            </g>
          );
        })}
        {Array.from({ length: 22 }, (_, i) => {
          const t = (i + hash(i + 8)) / 22;
          const a = cornerBand(0.08);
          const b = cornerBand(0.72);
          const x0 = qAt(t, a.x0, a.xc, a.x1);
          const y0 = qAt(t, a.y0, a.yc, a.y1);
          const x1 = qAt(t, b.x0, b.xc, b.x1);
          const y1 = qAt(t, b.y0, b.yc, b.y1);
          return (
            <path
              key={`cs${i}`}
              d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${x0.toFixed(1)} ${((y0 + y1) / 2).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`}
              stroke={hash(i) > 0.5 ? "#e8c878" : "#8e6a32"}
              strokeWidth={1}
              fill="none"
              opacity={0.4}
            />
          );
        })}
      </g>
      <path d="M 156 -366 Q 370 -404 568 -358 L 570 -344 Q 370 -388 154 -352 Z" fill="#8a662c" />
      <path d="M 156 -366 Q 370 -404 568 -358" fill="none" stroke="#f2d890" strokeWidth={2.2} opacity={0.65} />
      {Array.from({ length: 28 }, (_, i) => {
        const t = i / 27;
        const px = cornerEaveX(t);
        const py = cornerEaveY(t);
        const len = 8 + hash(i + 9) * 12;
        return (
          <path
            key={`cf${i}`}
            d={`M ${px.toFixed(1)} ${py.toFixed(1)} Q ${px.toFixed(1)} ${(py + len * 0.5).toFixed(1)} ${(px + (hash(i) - 0.5) * 4).toFixed(1)} ${(py + len).toFixed(1)}`}
            stroke={i % 2 ? "#8e6a32" : "#d4b46a"}
            strokeWidth={1.15}
            fill="none"
            strokeLinecap="round"
            opacity={0.75}
          />
        );
      })}
      <path d="M 210 -504 Q 370 -540 520 -496 Q 370 -522 218 -508 Z" fill="#c9a35a" />
      <path d="M 206 -500 Q 370 -534 524 -492" stroke="#c6a056" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M 156 -366 L 198 -498 L 180 -508 L 136 -374 Z" fill="#a8823e" />
      <path d="M 568 -358 L 524 -488 L 542 -498 L 588 -366 Z" fill="#8e6a32" />

      {posts.map((p) => (
        <BambooPost key={p.x} x={p.x} top={p.top} bot={8} lean={p.lean} seed={p.seed} />
      ))}
      <BambooPost x={1542} top={-358} bot={-2} lean={0.45} seed={47} />

      {/* broom against the pier, clear of the opening */}
      <line x1={892} y1={-150} x2={874} y2={SILL_Y + 4} stroke="#7a5a32" strokeWidth={4} strokeLinecap="round" />
      {Array.from({ length: 7 }, (_, i) => (
        <line
          key={`br${i}`}
          x1={874}
          y1={SILL_Y + 2}
          x2={858 + i * 4}
          y2={SILL_Y + 28}
          stroke={i % 2 ? "#c9a85e" : "#a8874a"}
          strokeWidth={1.5}
        />
      ))}

      {/* gamcha on the end post — a small sway, not a dance */}
      <line x1={1336} y1={-268} x2={1384} y2={-264} stroke="#7a5a32" strokeWidth={3} />
      <path
        d={`M 1344 -266 Q ${1356 + sway} ${-210} ${1346 + sway * 1.3} ${-156} Q ${1374 + sway} ${-196} ${1380 + sway * 0.5} ${-154} Q ${1372 + sway * 0.3} ${-214} ${1376} -266 Z`}
        fill="#9a3a32"
        opacity={0.88}
      />
      <path
        d={`M 1352 -250 Q ${1364 + sway} ${-210} ${1360 + sway * 0.8} ${-168}`}
        fill="none"
        stroke="#f2e2c8"
        strokeWidth={1.4}
        opacity={0.45}
      />

      {/* a little kitchen smoke above the ridge */}
      {[0, 1, 2].map((k) => {
        const t = ((f + k * 32) % 108) / 108;
        return (
          <ellipse
            key={`sm${k}`}
            cx={1080 + Math.sin(t * 4.2 + k) * 12 + t * 18}
            cy={-620 - t * 90}
            rx={8 + t * 14}
            ry={6 + t * 10}
            fill="#f4efe8"
            opacity={0.22 * (1 - t)}
          />
        );
      })}
    </g>
  );
};
