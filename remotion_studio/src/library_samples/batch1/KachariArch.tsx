/**
 * Krishnanagar kachari — kept lime-washed estate office (library batch 1).
 * Deep veranda, round plastered-brick columns, country terracotta tiles, cutaway office.
 * The right end is a side wall under a hip of the same red tiles, so the office is a
 * box. The veranda soffit shades the lime. The oxide floor and the office floor
 * recede to the sill. Not the Ujanchar mud hut, not a ruined shed, not a steel frame.
 *
 * Ground origin is the yard under the plinth. All y values are local, above that line.
 * Door left jamb: local x = 760. Clear opening x = 760..910 (DOOR_W), y = -464..-64 (DOOR_H).
 * Veranda floor, door sill, desk feet and column bases: 64px above the ground origin (local y = -64).
 * Entrance step in front of the door only: 32px above the ground origin (local y = -32).
 * Stand a figure in the doorway at y = ROOM_GROUND - 64. People are not placed in this file.
 */
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { DOOR_H, DOOR_W, ROOM_GROUND, bricks } from "../SvgRooms";

/** Left jamb of the clear door. Opening runs 760..910. */
const DOOR_X = 760;
/** Veranda floor and door sill, px above the ground origin. Local y = -VERANDA_H. */
const VERANDA_H = 64;
const SILL_Y = -VERANDA_H;
const DOOR_TOP = SILL_Y - DOOR_H;
const STEP_Y = -32;
const COL_TOP = -484;
const COLS = [520, 1044, 1268, 1492] as const;

/**
 * Right side wall. The front arris is the corner of the lime front (x = 1572).
 * The back edge is shorter and higher, so the floor beside it recedes.
 * Door, columns, bookshelf and clock stay on their existing coordinates.
 */
const SIDE_FT = { x: 1572, y: -508 };
const SIDE_BT = { x: 1812, y: -466 };
const SIDE_BB = { x: 1844, y: -100 };
const SIDE_FB = { x: 1572, y: SILL_Y };
const SIDE_ON = { x: 1688, y: SILL_Y + 40 };
const SIDE_OF = { x: 1920, y: SILL_Y + 6 };
const DECK_NL = { x: 500, y: SILL_Y + 34 };
const DECK_NR = SIDE_ON;
const DECK_FR = SIDE_FB;
const DECK_FL = { x: 508, y: SILL_Y };
const HIP_EAVE_BACK = { x: 1888, y: -488 };
const HIP_RIDGE_BACK = { x: 1748, y: -608 };

type Pt = { x: number; y: number };

function poly(pts: Pt[]) {
  return `M ${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")} Z`;
}

/** u along the side wall, v down the face. Both 0..1. */
function sideUV(u: number, v: number): Pt {
  const top = { x: lerp(SIDE_FT.x, SIDE_BT.x, u), y: lerp(SIDE_FT.y, SIDE_BT.y, u) };
  const bot = { x: lerp(SIDE_FB.x, SIDE_BB.x, u), y: lerp(SIDE_FB.y, SIDE_BB.y, u) };
  return { x: lerp(top.x, bot.x, v), y: lerp(top.y, bot.y, v) };
}

const TILE = ["#c45332", "#b4482e", "#d15e3c", "#a33e28", "#ce6844", "#9a3a26"];
const TILE_DARK = ["#7a3424", "#6a2c1e", "#8a3c28", "#5c2618"];

type Edge = (u: number) => number;

function edgePath(x0: Edge, y0: Edge, x1: Edge, y1: Edge, n = 24) {
  let d = "";
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    d += `${i === 0 ? "M" : "L"}${x1(u).toFixed(1)} ${y1(u).toFixed(1)}`;
  }
  for (let i = n; i >= 0; i--) {
    const u = i / n;
    d += `L${x0(u).toFixed(1)} ${y0(u).toFixed(1)}`;
  }
  return `${d}Z`;
}

/** Overlapping country pan-tiles clipped to a slope. t = 0 is the lower eave. */
function PanCourses({
  clipId, xE, yE, xR, yR, courses, seed, palette,
}: {
  clipId: string;
  xE: Edge; yE: Edge; xR: Edge; yR: Edge;
  courses: number;
  seed: number;
  palette: string[];
}) {
  const nodes: React.ReactNode[] = [];
  for (let c = courses - 1; c >= 0; c--) {
    const t = (c + 0.42) / courses;
    const span = lerp(xE(0), xR(0), t) - lerp(xE(1), xR(1), t);
    const n = Math.max(8, Math.round(Math.abs(span) / 26));
    const ch = 16;
    for (let i = 0; i < n; i++) {
      const u0 = i / n;
      const u1 = (i + 1) / n;
      const um = (u0 + u1) * 0.5;
      const xAt = (u: number) => lerp(xE(u), xR(u), t);
      const yAt = (u: number) => lerp(yE(u), yR(u), t);
      const xa = xAt(u0);
      const xb = xAt(u1);
      const ya = yAt(u0);
      const yb = yAt(u1);
      const xm = xAt(um);
      const ym = yAt(um);
      const k = hash(seed + c * 97 + i);
      const fill = palette[Math.floor(k * palette.length) % palette.length];
      const sag = 4.5 + k * 3.5;
      nodes.push(
        <g key={`${c}-${i}`}>
          <path
            d={`M ${xa.toFixed(1)} ${(ya + 1).toFixed(1)} Q ${xm.toFixed(1)} ${(ym - sag).toFixed(1)} ${xb.toFixed(1)} ${(yb + 1).toFixed(1)} L ${xb.toFixed(1)} ${(yb + ch).toFixed(1)} Q ${xm.toFixed(1)} ${(ym + ch - sag * 0.2).toFixed(1)} ${xa.toFixed(1)} ${(ya + ch).toFixed(1)} Z`}
            fill={fill}
          />
          <path
            d={`M ${xa.toFixed(1)} ${(ya + 1).toFixed(1)} Q ${xm.toFixed(1)} ${(ym - sag).toFixed(1)} ${xb.toFixed(1)} ${(yb + 1).toFixed(1)}`}
            fill="none"
            stroke={k > 0.5 ? "#f0c4a8" : "#6a2818"}
            strokeWidth={0.7}
            opacity={0.35}
          />
        </g>,
      );
    }
  }
  return <g clipPath={`url(#${clipId})`}>{nodes}</g>;
}

/** Round lime-plastered brick column: entasis, capital, worn base. Not a steel post. */
function PlasterColumn({ x, top, bot, seed }: { x: number; top: number; bot: number; seed: number }) {
  const r = 16 + hash(seed) * 2.4;
  const h = bot - top;
  const mid = top + h * 0.55;
  return (
    <g transform={`translate(${x}, 0)`}>
      <ellipse cx={-9} cy={bot + 3} rx={r + 11} ry={5.5} fill="#24180e" opacity={0.22} />
      <rect x={-r - 9} y={bot - 18} width={r * 2 + 18} height={18} fill="#e4dccf" />
      <rect x={-r - 9} y={bot - 18} width={7} height={18} fill="#6e685c" opacity={0.32} />
      <rect x={r + 2} y={bot - 18} width={7} height={18} fill="#fbf8f2" opacity={0.55} />
      <rect x={-r - 9} y={bot - 18} width={r * 2 + 18} height={3.2} fill="#f7f3ea" />
      <rect x={-r - 9} y={bot - 4} width={r * 2 + 18} height={4} fill="#b7ad9c" />
      <path
        d={`M ${-r + 0.6} ${top + 14} C ${-r - 1.8} ${top + h * 0.4} ${-r - 0.2} ${bot - 30} ${-r + 0.5} ${bot - 18} L ${r - 0.5} ${bot - 18} C ${r + 0.2} ${bot - 30} ${r + 1.6} ${top + h * 0.4} ${r - 0.6} ${top + 14} Z`}
        fill="#f3eee4"
      />
      <path
        d={`M ${-r + 0.8} ${top + 16} C ${-r - 1.2} ${top + h * 0.45} ${-r} ${bot - 24} ${-r + 0.6} ${bot - 18} L ${-r + r * 0.55} ${bot - 18} L ${-r + r * 0.42} ${top + 16} Z`}
        fill="#8a8478"
        opacity={0.3}
      />
      <path
        d={`M ${r * 0.28} ${top + 18} L ${r * 0.42} ${bot - 20} L ${r * 0.12} ${bot - 20} L ${r * 0.02} ${top + 18} Z`}
        fill="#ffffff"
        opacity={0.42}
      />
      <ellipse cx={0} cy={mid} rx={r + 1.6} ry={3.4} fill="#d9d0c2" />
      <path d={`M ${-r} ${mid - 1.2} Q 0 ${mid - 3.6} ${r} ${mid - 1.1}`} fill="none" stroke="#fbf8f2" strokeWidth={1.1} opacity={0.8} />
      {hash(seed + 2) > 0.35 && (
        <path
          d={`M ${-1.5} ${top + 48} q ${4 + hash(seed) * 3} 36 ${-1} 78`}
          fill="none"
          stroke="#8a8072"
          strokeWidth={0.75}
          opacity={0.4}
        />
      )}
      <rect x={-r + 1} y={bot - 42} width={r * 2 - 2} height={24} fill="#c47a52" />
      <rect x={-r + 2} y={bot - 41} width={r - 3} height={10} fill="#d09068" />
      <rect x={1} y={bot - 41} width={r - 3} height={10} fill="#a85d3c" />
      <rect x={-r * 0.2} y={bot - 29} width={r - 1} height={10} fill="#b56a44" />
      <path
        d={`M ${-r - 0.5} ${bot - 46} Q ${-r * 0.2} ${bot - 34} ${r * 0.35} ${bot - 40} T ${r + 0.5} ${bot - 44} L ${r + 0.5} ${bot - 48} L ${-r - 0.5} ${bot - 48} Z`}
        fill="#f3eee4"
      />
      <ellipse cx={0} cy={top + 16} rx={r + 3.5} ry={5.2} fill="#e3dbcd" />
      <rect x={-r - 8} y={top} width={r * 2 + 16} height={12} fill="#f6f1e6" />
      <rect x={-r - 8} y={top} width={r * 2 + 16} height={3} fill="#ffffff" opacity={0.7} />
      <rect x={-r - 8} y={top} width={6} height={12} fill="#6e685c" opacity={0.22} />
      <rect x={-r - 8} y={top + 9} width={r * 2 + 16} height={3} fill="#c4b8a6" />
    </g>
  );
}

export const KachariArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `kca${useId().replace(/:/g, "")}`;
  const sway = Math.sin(f * 0.07) * 1.6;
  const paper = Math.sin(f * 0.05 + 1.1) * 1.2;

  const eaveX: Edge = (u) => lerp(-32, 1636, u);
  const eaveY: Edge = (u) => lerp(-548, -536, u) - Math.sin(u * Math.PI) * 6;
  const ridgeX: Edge = (u) => lerp(58, 1554, u);
  const ridgeY: Edge = (u) => lerp(-670, -656, u) - Math.sin(u * Math.PI) * 68;
  const farX: Edge = (u) => lerp(150, 1460, u);
  const farY: Edge = (u) => ridgeY(u) - 30 - Math.sin(u * Math.PI) * 16;
  const pentEaveX: Edge = (u) => lerp(500, 1648, u);
  const pentEaveY: Edge = (u) => lerp(-496, -486, u);
  const pentWallX: Edge = (u) => lerp(548, 1596, u);
  const pentWallY: Edge = (u) => lerp(-546, -534, u);
  const hipEaveX: Edge = (u) => lerp(eaveX(1), HIP_EAVE_BACK.x, u);
  const hipEaveY: Edge = (u) => lerp(eaveY(1), HIP_EAVE_BACK.y, u);
  const hipRidgeX: Edge = (u) => lerp(ridgeX(1), HIP_RIDGE_BACK.x, u);
  const hipRidgeY: Edge = (u) => lerp(ridgeY(1), HIP_RIDGE_BACK.y, u);

  const slope = edgePath(eaveX, eaveY, ridgeX, ridgeY);
  const farSlope = edgePath(ridgeX, ridgeY, farX, farY);
  const pentSlope = edgePath(pentEaveX, pentEaveY, pentWallX, pentWallY);
  const hipSlope = edgePath(hipEaveX, hipEaveY, hipRidgeX, hipRidgeY, 10);
  const sideD = poly([SIDE_FT, SIDE_BT, SIDE_BB, SIDE_FB]);
  const soffitD = poly([
    { x: eaveX(1), y: eaveY(1) },
    HIP_EAVE_BACK,
    SIDE_BT,
    SIDE_FT,
  ]);

  const deskL = 730;
  const deskR = 1040;
  const deskUnder = SILL_Y - 148;
  const deskTop = deskUnder - 10;

  const plasterLip = Array.from({ length: 36 }, (_, i) => {
    const px = -20 + (i * 1720) / 35;
    const py = -38 - hash(41 + i) * 16;
    return `${px.toFixed(1)} ${py.toFixed(1)}`;
  });

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-lime`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f7f3ea" />
          <stop offset="55%" stopColor="#e7e0d2" />
          <stop offset="100%" stopColor="#d4cbb8" />
        </linearGradient>
        <linearGradient id={`${uid}-room`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe6d6" />
          <stop offset="100%" stopColor="#d5c8b2" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a3428" stopOpacity={0.16} />
          <stop offset="48%" stopColor="#fff6e4" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff6e4" stopOpacity={0.28} />
        </linearGradient>
        <linearGradient id={`${uid}-soffit`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a2218" stopOpacity={0.72} />
          <stop offset="46%" stopColor="#2a2218" stopOpacity={0.36} />
          <stop offset="100%" stopColor="#2a2218" stopOpacity={0.1} />
        </linearGradient>
        <linearGradient id={`${uid}-ifloor`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#e7dfd0" />
          <stop offset="100%" stopColor="#a89880" />
        </linearGradient>
        <linearGradient id={`${uid}-deck`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#d4724e" />
          <stop offset="58%" stopColor="#b55238" />
          <stop offset="100%" stopColor="#7a3424" />
        </linearGradient>
        <linearGradient id={`${uid}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e4dccf" />
          <stop offset="100%" stopColor="#b7ae9c" />
        </linearGradient>
        <clipPath id={`${uid}-slope`}><path d={slope} /></clipPath>
        <clipPath id={`${uid}-far`}><path d={farSlope} /></clipPath>
        <clipPath id={`${uid}-pent`}><path d={pentSlope} /></clipPath>
        <clipPath id={`${uid}-hip`}><path d={hipSlope} /></clipPath>
        <clipPath id={`${uid}-side`}><path d={sideD} /></clipPath>
        <clipPath id={`${uid}-plinth`}>
          <rect x={-24} y={-58} width={1720} height={70} />
        </clipPath>
        <clipPath id={`${uid}-step`}>
          <rect x={676} y={STEP_Y} width={430} height={48} />
        </clipPath>
      </defs>

      <ContactShadow x={900} y={12} rx={960} ry={28} opacity={0.34} />

      {/* far slope of the tile roof, darker, peeking over the ridge */}
      <path d={farSlope} fill="#6a3022" />
      <PanCourses clipId={`${uid}-far`} xE={ridgeX} yE={ridgeY} xR={farX} yR={farY} courses={5} seed={17} palette={TILE_DARK} />
      <path d={farSlope} fill="#3a1810" opacity={0.18} />

      {/* cutaway section: plaster skins and a brick core, so the open side is a cut, not a ruin */}
      <path d={`M 46 -572 L 12 -556 L -30 6 L 14 ${SILL_Y} L 38 -168 Z`} fill="#e4dccf" />
      <path d={`M 40 -566 L 22 -554 L -8 2 L 22 ${SILL_Y + 2} L 36 -162 Z`} fill="#b56a44" opacity={0.85} />
      <path d={`M 46 -572 L 38 -168 L 30 -166 L 40 -560 Z`} fill="#f4efe6" />
      <path d={`M 18 -540 L -16 -20`} stroke="#6a3220" strokeWidth={0.6} opacity={0.35} />

      {/* office floor recedes from the sill to the back wall: lighter at the feet, darker inside */}
      <path d={`M 18 -188 L 1140 -194 L 1204 ${SILL_Y} L -6 ${SILL_Y} Z`} fill={`url(#${uid}-ifloor)`} />
      <path d={`M 120 -176 L 1040 -180 L 980 -112 L 190 -108 Z`} fill="#6a5c48" opacity={0.14} />
      {Array.from({ length: 8 }, (_, i) => {
        const u = (i + 0.5) / 8;
        const jog = (hash(160 + i) - 0.5) * 8;
        const x0 = lerp(36, 1172, u) + jog;
        const x1 = lerp(150, 980, u);
        return (
          <line key={`fl${i}`} x1={x0} y1={SILL_Y + 1} x2={x1} y2={-174} stroke="#7a6b58" strokeWidth={1.55} opacity={0.62} />
        );
      })}
      {[0.24, 0.46, 0.68, 0.88].map((t, i) => {
        const y = lerp(SILL_Y, -174, t);
        return (
          <line
            key={`fc${i}`}
            x1={lerp(36, 150, t)}
            y1={y}
            x2={lerp(1172, 980, t)}
            y2={y - 1.6}
            stroke="#a09078"
            strokeWidth={1.15}
            opacity={0.48}
          />
        );
      })}
      {Array.from({ length: 6 }, (_, i) => {
        const nx = noise2D("kca-floor", i * 0.9, 0.6);
        const ny = noise2D("kca-floor", 2.2, i * 0.8);
        return (
          <ellipse
            key={`ifw${i}`}
            cx={200 + ((nx + 1) / 2) * 800}
            cy={-86 - ((ny + 1) / 2) * 68}
            rx={28 + hash(200 + i) * 46}
            ry={5 + hash(210 + i) * 4}
            fill="#6a5c48"
            opacity={0.05 + hash(220 + i) * 0.05}
          />
        );
      })}
      <path d={`M 40 -80 Q 280 -150 520 -168`} fill="none" stroke="#b7a890" strokeWidth={7} opacity={0.2} strokeLinecap="round" />

      {/* back wall of the office */}
      <path d={`M 40 -176 L 34 -574 L 1124 -580 L 1140 -180 Z`} fill={`url(#${uid}-room)`} />
      {Array.from({ length: 18 }, (_, i) => {
        const hx = hash(21 + i);
        const hy = hash(29 + i);
        return (
          <ellipse
            key={`lm${i}`}
            cx={70 + hx * 1000}
            cy={-540 + hy * 340}
            rx={18 + hx * 40}
            ry={8 + hy * 16}
            fill={hx > 0.55 ? "#fffaf2" : "#b7a78e"}
            opacity={0.07 + hy * 0.06}
          />
        );
      })}
      <path d="M 40 -176 L 90 -176 L 78 -560 L 34 -574 Z" fill="#2a241c" opacity={0.08} />
      <path d="M 1040 -180 L 1140 -180 L 1124 -580 L 1060 -572 Z" fill="#2a241c" opacity={0.1} />
      <path d="M 48 -560 L 700 -566 L 700 -530 L 48 -524 Z" fill="#2a2218" opacity={0.16} />
      <rect x={40} y={-574} width={1080} height={18} fill="#3a3428" opacity={0.18} />
      {/* dado rail */}
      <path d="M 48 -300 L 1100 -304" stroke="#8a6844" strokeWidth={7} strokeLinecap="round" />
      <path d="M 48 -303 L 1100 -307" stroke="#e6c898" strokeWidth={1.6} opacity={0.55} />
      <path d="M 48 -300 L 1100 -304 L 1104 -176 L 44 -172 Z" fill="#cbb892" opacity={0.18} />
      {/* timber ceiling beams in the open cutaway, just under the eave */}
      {[0, 1, 2].map((i) => (
        <g key={`bm${i}`}>
          <line x1={52} y1={-524 + i * 16} x2={470} y2={-530 + i * 14} stroke="#5a3c22" strokeWidth={8} strokeLinecap="round" />
          <line x1={52} y1={-526 + i * 16} x2={470} y2={-532 + i * 14} stroke="#c4a06a" strokeWidth={2} opacity={0.4} />
          <ellipse cx={140 + i * 120} cy={-522 + i * 14} rx={7} ry={4.2} fill="#3a2414" />
        </g>
      ))}

      {/* high window: dark hole, timber shutters, no glass */}
      <g>
        <rect x={338} y={-498} width={118} height={82} fill="#1a1612" />
        <rect x={330} y={-506} width={134} height={9} fill="#6b4528" />
        <rect x={330} y={-416} width={134} height={8} fill="#6b4528" />
        <rect x={330} y={-498} width={8} height={82} fill="#5a3820" />
        <rect x={456} y={-498} width={8} height={82} fill="#5a3820" />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={364 + i * 28} y1={-494} x2={364 + i * 28} y2={-420} stroke="#8a6840" strokeWidth={3.2} strokeLinecap="round" />
        ))}
        <path d="M 318 -498 L 302 -490 L 304 -424 L 318 -416 Z" fill="#7a5434" />
        <path d="M 468 -498 L 486 -492 L 484 -422 L 468 -416 Z" fill="#6a4428" />
        <path d="M 306 -470 L 314 -470 M 472 -468 L 480 -468" stroke="#c4a06a" strokeWidth={1.2} />
      </g>

      {/* almirah against the back wall, one leaf ajar */}
      <g>
        <ellipse cx={160} cy={-148} rx={78} ry={7} fill="#2a1c10" opacity={0.25} />
        <rect x={86} y={-352} width={154} height={196} fill="#4e321c" />
        <rect x={92} y={-346} width={68} height={184} fill="#6b4528" />
        <rect x={164} y={-346} width={70} height={184} fill="#5a3820" />
        <path d="M 160 -346 L 148 -338 L 150 -168 L 164 -162 Z" fill="#3a2414" />
        <rect x={152} y={-330} width={10} height={150} fill="#efe6d4" opacity={0.9} />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={154} y={-322 + i * 36} width={8} height={22} fill={i % 2 ? "#8d2e2e" : "#cbb892"} />
        ))}
        <rect x={100} y={-250} width={52} height={3} fill="#c4a06a" opacity={0.7} />
        <rect x={176} y={-250} width={48} height={3} fill="#c4a06a" opacity={0.55} />
        <circle cx={154} cy={-246} r={3.2} fill="#c4a05a" />
        <circle cx={170} cy={-246} r={3.2} fill="#c4a05a" />
        <rect x={86} y={-358} width={154} height={8} fill="#3a2414" />
        <rect x={92} y={-156} width={142} height={8} fill="#3a2414" />
      </g>

      {/* ledger shelves */}
      <g>
        {[0, 1, 2, 3].map((s) => (
          <g key={s}>
            <rect x={258} y={-312 + s * 38} width={230} height={7} fill="#6b4528" />
            <rect x={258} y={-314 + s * 38} width={230} height={2} fill="#e6c898" opacity={0.45} />
            {Array.from({ length: 9 }, (_, i) => {
              const k = hash(60 + s * 13 + i);
              const cols = ["#8d2e2e", "#2f5a3a", "#c4a05a", "#3a4660", "#6b3a28", "#8a5a32"];
              return (
                <rect
                  key={i}
                  x={264 + i * 24}
                  y={-340 + s * 38 + (k > 0.7 ? 6 : 0)}
                  width={16 + k * 4}
                  height={28 - (k > 0.7 ? 6 : 0)}
                  fill={cols[i % cols.length]}
                />
              );
            })}
          </g>
        ))}
        <rect x={256} y={-160} width={8} height={8} fill="#3a2414" />
        <rect x={480} y={-160} width={8} height={8} fill="#3a2414" />
      </g>

      {/* ruled notice, no lettering */}
      <g>
        <rect x={108} y={-492} width={78} height={96} fill="#f4efe2" />
        <rect x={108} y={-492} width={78} height={6} fill="#8d2e2e" opacity={0.65} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <line key={i} x1={116} y1={-474 + i * 12} x2={176} y2={-474 + i * 12} stroke="#4a3428" strokeWidth={0.7} opacity={0.45} />
        ))}
        <path d="M 112 -430 Q 146 -434 174 -428" stroke="#8d2e2e" strokeWidth={0.8} fill="none" opacity={0.4} />
      </g>

      {/* small office clock */}
      <g>
        <circle cx={620} cy={-450} r={26} fill="#5a3c22" />
        <circle cx={620} cy={-450} r={20} fill="#f6f1e4" />
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
          return (
            <line
              key={i}
              x1={620 + Math.cos(a) * 14}
              y1={-450 + Math.sin(a) * 14}
              x2={620 + Math.cos(a) * 17.5}
              y2={-450 + Math.sin(a) * 17.5}
              stroke="#3a2414"
              strokeWidth={i % 3 === 0 ? 1.4 : 0.6}
            />
          );
        })}
        <line x1={620} y1={-450} x2={620} y2={-462} stroke="#2a1c10" strokeWidth={1.6} />
        <line x1={620} y1={-450} x2={632} y2={-446} stroke="#2a1c10" strokeWidth={1.2} />
        <circle cx={620} cy={-450} r={1.6} fill="#c4a05a" />
      </g>

      {/* water pot in the back corner */}
      <g>
        <rect x={58} y={-168} width={36} height={8} fill="#6b4528" />
        <rect x={64} y={-160} width={6} height={14} fill="#5a3820" />
        <rect x={82} y={-160} width={6} height={14} fill="#5a3820" />
        <ellipse cx={76} cy={-186} rx={16} ry={18} fill="#8e4228" />
        <ellipse cx={76} cy={-200} rx={7} ry={4} fill="#6a3018" />
        <path d="M 66 -190 Q 74 -186 82 -192" stroke="#e8b090" strokeWidth={1.2} fill="none" opacity={0.5} />
      </g>

      {/* chair pulled out, left of the desk, feet on the sill line */}
      <g>
        <rect x={592} y={SILL_Y - 168} width={8} height={168} fill="#5a3820" />
        <rect x={668} y={SILL_Y - 168} width={8} height={168} fill="#4a3018" />
        <path d={`M 586 ${SILL_Y - 176} L 682 ${SILL_Y - 176} L 676 ${SILL_Y - 96} L 592 ${SILL_Y - 96} Z`} fill="#6b4528" />
        <path d={`M 596 ${SILL_Y - 168} L 674 ${SILL_Y - 168} L 670 ${SILL_Y - 108} L 600 ${SILL_Y - 108} Z`} fill="#8a5a32" />
        <rect x={598} y={SILL_Y - 92} width={74} height={10} fill="#7a5434" />
        <rect x={600} y={SILL_Y - 84} width={8} height={84} fill="#5a3820" />
        <rect x={666} y={SILL_Y - 84} width={8} height={84} fill="#4a3018" />
        {[0, 1, 2].map((i) => (
          <line key={i} x1={604} y1={SILL_Y - 160 + i * 16} x2={668} y2={SILL_Y - 160 + i * 16} stroke="#c4a06a" strokeWidth={1} opacity={0.4} />
        ))}
      </g>

      {/* clerk's desk: feet on the veranda/sill line, top and papers framed by the door */}
      <g>
        <ellipse cx={880} cy={SILL_Y + 2} rx={150} ry={8} fill="#2a1c10" opacity={0.22} />
        {[deskL + 22, deskL + 86, deskR - 86, deskR - 22].map((lx, i) => (
          <rect key={lx} x={lx} y={deskUnder} width={i % 2 ? 14 : 12} height={-deskUnder + SILL_Y} fill={i < 2 ? "#5a3820" : "#4a3018"} />
        ))}
        <path d={`M ${deskL + 16} ${deskUnder + 8} L ${deskR - 12} ${deskUnder + 8} L ${deskR - 12} ${deskUnder + 78} L ${deskL + 16} ${deskUnder + 78} Z`} fill="#6b4528" />
        <rect x={deskL + 36} y={deskUnder + 18} width={110} height={22} rx={1} fill="#7a5434" />
        <rect x={deskL + 168} y={deskUnder + 18} width={110} height={22} rx={1} fill="#6a4a2c" />
        <circle cx={deskL + 128} cy={deskUnder + 29} r={2.4} fill="#c4a05a" />
        <circle cx={deskL + 260} cy={deskUnder + 29} r={2.4} fill="#c4a05a" />
        <path
          d={`M ${deskL} ${deskTop + 8} L ${deskR} ${deskTop + 8} L ${deskR + 18} ${deskTop - 6} L ${deskL + 14} ${deskTop - 6} Z`}
          fill="#8a5e38"
        />
        <path
          d={`M ${deskL + 8} ${deskTop + 4} L ${deskR - 8} ${deskTop + 4} L ${deskR + 6} ${deskTop - 4} L ${deskL + 18} ${deskTop - 4} Z`}
          fill="#a87848"
        />
        <path d={`M ${deskL + 10} ${deskTop + 2} L ${deskR - 6} ${deskTop + 2}`} stroke="#e6c898" strokeWidth={1.3} opacity={0.55} />

        {/* file stack on the left of the top, in the cutaway */}
        <rect x={deskL + 24} y={deskTop - 28} width={46} height={22} fill="#f4efe2" />
        <rect x={deskL + 28} y={deskTop - 34} width={42} height={8} fill="#efe6d0" />
        <rect x={deskL + 26} y={deskTop - 22} width={40} height={2} fill="#8d2e2e" opacity={0.55} />
        <path d={`M ${deskL + 30} ${deskTop - 16} H ${deskL + 62} M ${deskL + 30} ${deskTop - 12} H ${deskL + 58}`} stroke="#4a3428" strokeWidth={0.6} opacity={0.4} />

        {/* open ledger centered in the door opening */}
        <g transform={`translate(804 ${deskTop - 8}) rotate(-4)`}>
          <path d="M -6 -34 L 78 -30 L 82 -6 L -2 -8 Z" fill="#f7f3e8" />
          <path d="M -8 0 L 84 2 L 80 30 L -10 26 Z" fill="#f3ecdc" />
          <path d="M -2 -8 L 82 -6 L 84 2 L -8 0 Z" fill="#e4d4b4" />
          <path d="M 38 -32 L 40 28" stroke="#6a3828" strokeWidth={1.1} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M 4 ${-24 + i * 5} H 70`} stroke="#4a3428" strokeWidth={0.55} opacity={0.45} />
          ))}
          {[0, 1, 2, 3].map((i) => (
            <path key={`b${i}`} d={`M 6 ${6 + i * 5} H 74`} stroke="#4a3428" strokeWidth={0.55} opacity={0.4} />
          ))}
          <path d="M 8 -32 V 24 M 22 -31 V 26" stroke="#8d2e2e" strokeWidth={0.7} opacity={0.5} />
        </g>

        {/* loose sheet in the opening, corner breathes */}
        <g transform={`translate(888 ${deskTop - 4}) rotate(${-8 + paper})`}>
          <rect x={0} y={-26} width={42} height={30} fill="#faf6ee" />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={4} y1={-20 + i * 5} x2={36} y2={-20 + i * 5} stroke="#5a4030" strokeWidth={0.55} opacity={0.4} />
          ))}
        </g>

        {/* brass inkpot and pen */}
        <g transform={`translate(770 ${deskTop - 2})`}>
          <ellipse cx={0} cy={4} rx={12} ry={3.2} fill="#3a2418" opacity={0.25} />
          <path d="M -10 2 Q -12 -10 -4 -14 L 6 -14 Q 14 -10 12 2 Q 0 5 -10 2 Z" fill="#c4a05a" />
          <path d="M -8 -4 Q 0 -1 8 -5" stroke="#f0dc9a" strokeWidth={1} fill="none" opacity={0.7} />
          <ellipse cx={0} cy={-14} rx={6} ry={2.2} fill="#8a6a30" />
          <ellipse cx={0} cy={-15} rx={3.4} ry={1.2} fill="#1c1410" />
          <line x1={16} y1={-16} x2={40} y2={2} stroke="#3a2414" strokeWidth={1.6} strokeLinecap="round" />
          <path d="M 16 -16 L 22 -18 L 20 -12 Z" fill="#c4a05a" />
        </g>

        {/* hand bell */}
        <g transform={`translate(${deskL + 8} ${deskTop - 2})`}>
          <ellipse cx={0} cy={3} rx={11} ry={3} fill="#3a2418" opacity={0.25} />
          <path d="M -9 2 Q -11 -12 0 -16 Q 11 -12 9 2 Z" fill="#d4b46a" />
          <rect x={-1.4} y={-22} width={2.8} height={8} fill="#8a6a30" />
          <circle cx={0} cy={-23} r={2.4} fill="#e6c898" />
          <path d="M -6 -6 Q 0 -2 6 -7" stroke="#f0dc9a" strokeWidth={1} fill="none" opacity={0.6} />
        </g>
      </g>

      {/* hurricane lantern in the upper doorway */}
      <g>
        <line x1={836} y1={-530} x2={836} y2={-470} stroke="#5a4630" strokeWidth={1.4} />
        <rect x={822} y={-470} width={28} height={6} rx={1} fill="#6a5a40" />
        <path d="M 826 -464 L 830 -424 L 842 -424 L 846 -464 Z" fill="#f4e2a8" opacity={0.85} />
        <path d="M 826 -464 L 830 -424 L 834 -424 L 830 -464 Z" fill="#fff6d0" opacity={0.55} />
        <rect x={824} y={-422} width={24} height={5} fill="#5a4630" />
        <ellipse cx={836} cy={-444} rx={16} ry={22} fill="#ffe6a0" opacity={0.18} />
      </g>

      {/* front wall, right of the door, and the band above the lintel */}
      <path d={`M 922 ${SILL_Y} L 922 -548 L 1572 -536 L 1572 ${SILL_Y} Z`} fill={`url(#${uid}-lime)`} />
      <path d={`M ${DOOR_X - 14} -548 L 922 -548 L 922 ${DOOR_TOP - 16} L ${DOOR_X - 14} ${DOOR_TOP - 16} Z`} fill={`url(#${uid}-lime)`} />
      {Array.from({ length: 14 }, (_, i) => {
        const hx = hash(80 + i);
        const hy = hash(90 + i);
        return (
          <ellipse
            key={`fw${i}`}
            cx={960 + hx * 560}
            cy={-520 + hy * 420}
            rx={16 + hx * 36}
            ry={7 + hy * 14}
            fill={hx > 0.6 ? "#fffaf2" : "#b7ae9e"}
            opacity={0.06 + hy * 0.05}
          />
        );
      })}
      <path d={`M 922 -548 L 1572 -536 L 1572 ${SILL_Y} L 922 ${SILL_Y} Z`} fill={`url(#${uid}-sun)`} />
      {Array.from({ length: 12 }, (_, i) => {
        const nx = noise2D("kca-lime", i * 0.73, 1.7);
        const ny = noise2D("kca-lime", 2.4, i * 0.58);
        const n2 = noise2D("kca-lime", i * 0.2, 8.1);
        return (
          <ellipse
            key={`np${i}`}
            cx={980 + ((nx + 1) / 2) * 520}
            cy={-490 + ((ny + 1) / 2) * 380}
            rx={20 + ((n2 + 1) / 2) * 42}
            ry={8 + Math.abs(ny) * 14}
            fill={n2 > 0 ? "#fffaf2" : "#c4b8a4"}
            opacity={0.07 + ((nx + 1) / 2) * 0.07}
          />
        );
      })}
      {/* neat repair patch */}
      <path d="M 1188 -360 L 1288 -356 L 1294 -250 L 1182 -256 Z" fill="#f3efe4" opacity={0.55} />
      <path d="M 1188 -360 Q 1240 -348 1288 -356" fill="none" stroke="#c8bfb0" strokeWidth={1.1} />
      {/* the front turns the corner: a soft shade before the side wall */}
      <path d={`M 1488 -524 L 1572 -512 L 1572 ${SILL_Y} L 1504 ${SILL_Y} Z`} fill="#5a5044" opacity={0.16} />
      {/* shade under the veranda: dark soffit just below the eave, then a wash down the lime */}
      <path d="M 936 -486 L 1572 -478 L 1572 -516 L 948 -526 Z" fill="#241c14" opacity={0.58} />
      <path d="M 930 -500 L 1572 -488 L 1572 -328 L 944 -342 Z" fill={`url(#${uid}-soffit)`} />
      <path d={`M ${DOOR_X - 18} -520 L ${DOOR_X + DOOR_W + 18} -510 L ${DOOR_X + DOOR_W + 18} ${DOOR_TOP - 8} L ${DOOR_X - 18} ${DOOR_TOP - 8} Z`} fill={`url(#${uid}-soffit)`} />
      {/* hairline crack and a soft water stain under the first window */}
      <path d="M 1164 -300 q 6 40 -2 90" fill="none" stroke="#8a8072" strokeWidth={0.8} opacity={0.35} />
      <path d="M 1128 -250 Q 1160 -180 1144 -140 Q 1110 -190 1128 -250 Z" fill="#9aaa8a" opacity={0.08} />
      {COLS.filter((c) => c > 960).map((c) => (
        <path key={`sh${c}`} d={`M ${c - 14} -498 L ${c + 12} -494 L ${c - 22} ${SILL_Y} L ${c - 68} ${SILL_Y} Z`} fill="#2a241c" opacity={0.24} />
      ))}

      {/* two shuttered windows, dark inside, no glass */}
      {[1116, 1356].map((wx) => (
        <g key={wx}>
          <rect x={wx} y={-392} width={86} height={112} fill="#16120e" />
          <rect x={wx - 6} y={-400} width={98} height={9} fill="#6b4528" />
          <rect x={wx - 6} y={-280} width={98} height={8} fill="#5a3820" />
          <rect x={wx - 6} y={-392} width={8} height={112} fill="#5a3820" />
          <rect x={wx + 84} y={-392} width={8} height={112} fill="#4a3018" />
          <line x1={wx + 43} y1={-388} x2={wx + 43} y2={-284} stroke="#8a6840" strokeWidth={3.4} strokeLinecap="round" />
          <line x1={wx + 8} y1={-340} x2={wx + 78} y2={-340} stroke="#6b4528" strokeWidth={2.4} />
          <path d={`M ${wx - 8} -390 L ${wx - 24} -382 L ${wx - 22} -286 L ${wx - 8} -280 Z`} fill="#7a5434" />
          <path d={`M ${wx + 94} -390 L ${wx + 112} -384 L ${wx + 110} -288 L ${wx + 94} -280 Z`} fill="#6a4428" />
          {[0, 1, 2].map((i) => (
            <line key={i} x1={wx - 20} y1={-360 + i * 22} x2={wx - 10} y2={-364 + i * 22} stroke="#c4a06a" strokeWidth={0.8} opacity={0.45} />
          ))}
        </g>
      ))}

      {/* cornice under the main eave */}
      <path d="M -16 -558 L 1588 -542 L 1594 -528 L -8 -544 Z" fill="#f7f3ea" />
      <path d="M -16 -546 L 1588 -530" stroke="#c4b8a4" strokeWidth={2} />
      <path d="M -8 -532 L 1592 -516 L 1596 -508 L -4 -524 Z" fill="#e4dccf" />

      {/* right side wall: the office turns the corner, shaded, with one shuttered window */}
      <path d={sideD} fill={`url(#${uid}-side)`} />
      <path d={sideD} fill="#3a3428" opacity={0.2} />
      <path d={poly([sideUV(0, 0), sideUV(1, 0), sideUV(1, 0.16), sideUV(0, 0.14)])} fill="#2a2218" opacity={0.34} />
      <g clipPath={`url(#${uid}-side)`}>
        {Array.from({ length: 8 }, (_, i) => {
          const u = Math.min(0.92, Math.max(0.08, 0.12 + (i % 4) * 0.2 + noise2D("kca-side", i * 0.8, 0.4) * 0.06));
          const v = Math.min(0.9, Math.max(0.1, 0.18 + (i % 3) * 0.24 + noise2D("kca-side", 1.2, i * 0.7) * 0.05));
          const p = sideUV(u, v);
          const k = noise2D("kca-side", i * 1.3, 3.3);
          return (
            <ellipse
              key={`sp${i}`}
              cx={p.x}
              cy={p.y}
              rx={14 + Math.abs(k) * 20}
              ry={7 + Math.abs(k) * 8}
              fill={k > 0 ? "#f4efe6" : "#a39888"}
              opacity={0.08 + Math.abs(k) * 0.06}
            />
          );
        })}
      </g>
      <path d={poly([sideUV(0.24, 0.3), sideUV(0.66, 0.28), sideUV(0.7, 0.66), sideUV(0.26, 0.68)])} fill="#5a3820" />
      <path d={poly([sideUV(0.3, 0.36), sideUV(0.6, 0.34), sideUV(0.64, 0.6), sideUV(0.32, 0.62)])} fill="#16120e" />
      {[0.38, 0.48, 0.56].map((u) => {
        const p = sideUV(u, 0.38);
        const q = sideUV(u + 0.02, 0.58);
        return <line key={`sb${u}`} x1={p.x} y1={p.y} x2={q.x} y2={q.y} stroke="#8a6840" strokeWidth={2.6} strokeLinecap="round" />;
      })}
      <path d={poly([sideUV(0.32, 0.46), sideUV(0.62, 0.45), sideUV(0.63, 0.5), sideUV(0.33, 0.51)])} fill="#6b4528" />
      <path d={poly([sideUV(0.14, 0.33), sideUV(0.26, 0.32), sideUV(0.28, 0.66), sideUV(0.16, 0.68)])} fill="#7a5434" />
      <path d={poly([sideUV(0.68, 0.3), sideUV(0.82, 0.28), sideUV(0.86, 0.62), sideUV(0.7, 0.64)])} fill="#6a4428" />
      <path
        d={`M ${sideUV(0.9, 0.24).x.toFixed(1)} ${sideUV(0.9, 0.24).y.toFixed(1)} Q ${sideUV(0.92, 0.42).x.toFixed(1)} ${sideUV(0.92, 0.42).y.toFixed(1)} ${sideUV(0.88, 0.58).x.toFixed(1)} ${sideUV(0.88, 0.58).y.toFixed(1)}`}
        fill="none"
        stroke="#8a8072"
        strokeWidth={0.8}
        opacity={0.4}
      />
      <line x1={SIDE_FB.x} y1={SIDE_FT.y} x2={SIDE_FB.x} y2={SIDE_FB.y} stroke="#fffaf2" strokeWidth={3} opacity={0.75} />
      <line x1={SIDE_FB.x} y1={SIDE_FB.y} x2={SIDE_BB.x} y2={SIDE_BB.y} stroke="#8a7e6c" strokeWidth={3.5} />

      {/* main country-tile roof */}
      <path d={slope} fill="#a84832" />
      <PanCourses clipId={`${uid}-slope`} xE={eaveX} yE={eaveY} xR={ridgeX} yR={ridgeY} courses={9} seed={23} palette={TILE} />
      <path d={slope} fill="#fff2d8" opacity={0.05} />
      {/* eave lip */}
      {Array.from({ length: 62 }, (_, i) => {
        const u = (i + 0.5) / 62;
        const px = eaveX(u);
        const py = eaveY(u);
        const k = hash(30 + i);
        return (
          <path
            key={`lip${i}`}
            d={`M ${px - 12} ${py + 2} Q ${px} ${py + 8 + k * 4} ${px + 12} ${py + 1}`}
            fill="none"
            stroke={k > 0.6 ? "#d46848" : "#8a3828"}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
        );
      })}
      {/* ridge tiles */}
      {Array.from({ length: 34 }, (_, i) => {
        const u = (i + 0.5) / 34;
        const px = ridgeX(u);
        const py = ridgeY(u);
        return (
          <path
            key={`rg${i}`}
            d={`M ${px - 16} ${py + 4} Q ${px} ${py - 12} ${px + 16} ${py + 3} Q ${px} ${py + 6} ${px - 16} ${py + 4} Z`}
            fill={i % 3 === 0 ? "#d46848" : "#b4482e"}
          />
        );
      })}
      <path d={Array.from({ length: 25 }, (_, i) => {
        const u = i / 24;
        return `${i === 0 ? "M" : "L"}${ridgeX(u).toFixed(1)} ${(ridgeY(u) - 6).toFixed(1)}`;
      }).join(" ")} fill="none" stroke="#f0c4a8" strokeWidth={1.4} opacity={0.45} />
      {/* tile ends at the left rake */}
      {Array.from({ length: 8 }, (_, i) => {
        const t = (i + 0.5) / 8;
        const x0 = lerp(eaveX(0), ridgeX(0), t);
        const y0 = lerp(eaveY(0), ridgeY(0), t);
        return (
          <line key={`rk${i}`} x1={x0} y1={y0} x2={x0 - 14} y2={y0 + 8} stroke="#6a3022" strokeWidth={2.4} strokeLinecap="round" />
        );
      })}

      {/* hip of the same red tiles, over the side wall, with the shaded soffit under the eave */}
      <path d={soffitD} fill="#3a3026" />
      <path d={soffitD} fill="#1a140e" opacity={0.38} />
      <path d={hipSlope} fill="#8a3828" />
      <PanCourses clipId={`${uid}-hip`} xE={hipEaveX} yE={hipEaveY} xR={hipRidgeX} yR={hipRidgeY} courses={6} seed={47} palette={TILE} />
      <path d={hipSlope} fill="#3a1810" opacity={0.14} />
      {Array.from({ length: 14 }, (_, i) => {
        const u = (i + 0.5) / 14;
        const px = hipEaveX(u);
        const py = hipEaveY(u);
        const k = hash(140 + i);
        return (
          <path
            key={`hlip${i}`}
            d={`M ${px - 8} ${py + 2} Q ${px} ${py + 7 + k * 3} ${px + 9} ${py + 1}`}
            fill="none"
            stroke={k > 0.55 ? "#d46848" : "#6a3022"}
            strokeWidth={2}
            strokeLinecap="round"
          />
        );
      })}
      {Array.from({ length: 8 }, (_, i) => {
        const u = (i + 0.5) / 8;
        const px = hipRidgeX(u);
        const py = hipRidgeY(u);
        return (
          <path
            key={`hrg${i}`}
            d={`M ${px - 12} ${py + 3} Q ${px} ${py - 9} ${px + 12} ${py + 2} Q ${px} ${py + 5} ${px - 12} ${py + 3} Z`}
            fill={i % 2 === 0 ? "#d46848" : "#a33e28"}
          />
        );
      })}

      {/* plastered brick plinth, full 64px, lime skim worn at the damp course */}
      <g clipPath={`url(#${uid}-plinth)`}>{bricks(-18, -52, 1700, 62, 41)}</g>
      <path
        d={`M -20 ${SILL_Y} L 1700 ${SILL_Y} L 1700 -30 ${plasterLip.slice().reverse().map((p) => `L ${p}`).join(" ")} Z`}
        fill="#f3eee4"
      />
      <path d="M -16 -8 Q 400 0 820 -6 T 1680 -4" fill="none" stroke="#6a8a48" strokeWidth={3} opacity={0.18} strokeLinecap="round" />

      {/* red-oxide floor: the sill is the far edge, the lip comes toward the yard, the side deck recedes */}
      <path d={poly([DECK_NL, DECK_NR, DECK_FR, DECK_FL])} fill={`url(#${uid}-deck)`} />
      <path d={poly([SIDE_FB, SIDE_BB, SIDE_OF, SIDE_ON])} fill={`url(#${uid}-deck)`} />
      <path
        d={poly([
          DECK_FL,
          DECK_FR,
          { x: lerp(DECK_FR.x, DECK_NR.x, 0.42), y: lerp(DECK_FR.y, DECK_NR.y, 0.42) },
          { x: lerp(DECK_FL.x, DECK_NL.x, 0.42), y: lerp(DECK_FL.y, DECK_NL.y, 0.42) },
        ])}
        fill="#4a2018"
        opacity={0.32}
      />
      <path
        d={poly([
          SIDE_FB,
          SIDE_BB,
          { x: lerp(SIDE_BB.x, SIDE_OF.x, 0.48), y: lerp(SIDE_BB.y, SIDE_OF.y, 0.48) },
          { x: lerp(SIDE_FB.x, SIDE_ON.x, 0.48), y: lerp(SIDE_FB.y, SIDE_ON.y, 0.48) },
        ])}
        fill="#4a2018"
        opacity={0.28}
      />
      {Array.from({ length: 11 }, (_, i) => {
        const u = (i + 0.5) / 11;
        const jog = (hash(180 + i) - 0.5) * 5;
        return (
          <line
            key={`dj${i}`}
            x1={lerp(DECK_NL.x, DECK_NR.x, u) + jog}
            y1={lerp(DECK_NL.y, DECK_NR.y, u)}
            x2={lerp(DECK_FL.x, DECK_FR.x, u)}
            y2={SILL_Y}
            stroke="#7a3428"
            strokeWidth={1.15}
            opacity={0.5}
          />
        );
      })}
      {Array.from({ length: 5 }, (_, i) => {
        const u = (i + 1) / 6;
        return (
          <line
            key={`sj${i}`}
            x1={lerp(SIDE_ON.x, SIDE_OF.x, u)}
            y1={lerp(SIDE_ON.y, SIDE_OF.y, u)}
            x2={lerp(SIDE_FB.x, SIDE_BB.x, u)}
            y2={lerp(SIDE_FB.y, SIDE_BB.y, u)}
            stroke="#6a2c22"
            strokeWidth={1.15}
            opacity={0.48}
          />
        );
      })}
      <path
        d={poly([
          DECK_NL,
          DECK_NR,
          { x: DECK_NR.x + 6, y: DECK_NR.y + 12 },
          { x: DECK_NL.x - 8, y: DECK_NL.y + 12 },
        ])}
        fill="#6a2c22"
      />
      <path
        d={poly([
          SIDE_ON,
          SIDE_OF,
          { x: SIDE_OF.x + 8, y: SIDE_OF.y + 12 },
          { x: SIDE_ON.x + 4, y: SIDE_ON.y + 12 },
        ])}
        fill="#5c2618"
      />
      <ellipse cx={835} cy={SILL_Y + 16} rx={72} ry={7} fill="#4a2018" opacity={0.22} />
      {COLS.filter((c) => c > 960).map((c) => (
        <ellipse key={`csh${c}`} cx={c - 10} cy={SILL_Y + 18} rx={26} ry={6.5} fill="#3a2018" opacity={0.2} />
      ))}
      <ellipse cx={1760} cy={16} rx={150} ry={14} fill="#24180e" opacity={0.16} />

      {/* one entrance step, tread 32px above the yard */}
      <g clipPath={`url(#${uid}-step)`}>{bricks(688, STEP_Y, 412, 44, 42)}</g>
      <path d={`M 672 ${STEP_Y} L 1112 ${STEP_Y} L 1144 ${STEP_Y + 12} L 646 ${STEP_Y + 14} Z`} fill="#e6dccb" />
      <path d={`M 672 ${STEP_Y} L 1112 ${STEP_Y}`} stroke="#f7f3ea" strokeWidth={2} />
      <path d={`M 646 ${STEP_Y + 12} L 1144 ${STEP_Y + 10} L 1152 10 L 640 12 Z`} fill="#b7a48c" opacity={0.35} />

      {/* round plastered columns on the floor line */}
      {COLS.map((cx, i) => (
        <PlasterColumn key={cx} x={cx} top={COL_TOP} bot={SILL_Y} seed={11 + i * 3} />
      ))}

      {/* veranda beam, rafter tails, pent tiles */}
      <path d="M 500 -534 Q 1040 -548 1640 -526" stroke="#6b4528" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M 500 -538 Q 1040 -552 1640 -530" stroke="#e6c898" strokeWidth={3} fill="none" opacity={0.4} strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx={620 + i * 220} cy={-536} rx={9} ry={5} fill="#3a2414" />
      ))}
      {Array.from({ length: 22 }, (_, i) => {
        const px = 530 + i * 50;
        return (
          <g key={`rf${i}`}>
            <line x1={px} y1={-536} x2={px + 18} y2={-476} stroke="#6b4528" strokeWidth={6} strokeLinecap="round" />
            <line x1={px + 1.4} y1={-534} x2={px + 18} y2={-478} stroke="#e6c898" strokeWidth={1.5} opacity={0.4} />
          </g>
        );
      })}
      <path d={pentSlope} fill="#8a3828" />
      <PanCourses clipId={`${uid}-pent`} xE={pentEaveX} yE={pentEaveY} xR={pentWallX} yR={pentWallY} courses={4} seed={29} palette={TILE} />

      {/* door frame. Clear opening is DOOR_X .. DOOR_X+DOOR_W, DOOR_TOP .. SILL_Y */}
      <path
        d={`M ${DOOR_X} ${DOOR_TOP + 10} L ${DOOR_X - 70} ${DOOR_TOP + 28} L ${DOOR_X - 78} ${SILL_Y - 8} L ${DOOR_X} ${SILL_Y} Z`}
        fill="#6b4528"
      />
      <path
        d={`M ${DOOR_X - 4} ${DOOR_TOP + 14} L ${DOOR_X - 62} ${DOOR_TOP + 30} L ${DOOR_X - 68} ${SILL_Y - 10} L ${DOOR_X - 8} ${SILL_Y - 2} Z`}
        fill="#7a5434"
      />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M ${DOOR_X - 8} ${DOOR_TOP + 40 + i * 86} L ${DOOR_X - 64} ${DOOR_TOP + 52 + i * 84}`}
          stroke="#5a3820"
          strokeWidth={1.6}
          opacity={0.55}
        />
      ))}
      <circle cx={DOOR_X - 18} cy={DOOR_TOP + 70} r={3} fill="#5a4630" />
      <circle cx={DOOR_X - 20} cy={SILL_Y - 80} r={3} fill="#5a4630" />
      <rect x={DOOR_X - 52} y={SILL_Y - 210} width={8} height={8} rx={1} fill="#c4a05a" />

      <rect x={DOOR_X - 16} y={DOOR_TOP - 18} width={DOOR_W + 32} height={16} fill="#5a3820" />
      <rect x={DOOR_X - 16} y={DOOR_TOP - 18} width={DOOR_W + 32} height={4} fill="#c4a06a" opacity={0.55} />
      <rect x={DOOR_X - 14} y={DOOR_TOP} width={14} height={DOOR_H} fill="#6b4528" />
      <rect x={DOOR_X + DOOR_W} y={DOOR_TOP} width={14} height={DOOR_H} fill="#5a3820" />
      <rect x={DOOR_X - 10} y={DOOR_TOP} width={6} height={DOOR_H} fill="#2a1c12" opacity={0.35} />
      <rect x={DOOR_X + DOOR_W + 4} y={DOOR_TOP + 36} width={7} height={16} rx={1} fill="#c4a05a" />
      {/* threshold board, flush with the veranda floor */}
      <rect x={DOOR_X - 18} y={SILL_Y} width={DOOR_W + 36} height={6} rx={1} fill="#7a5434" />
      <rect x={DOOR_X - 18} y={SILL_Y} width={DOOR_W + 36} height={2} fill="#e6c898" opacity={0.45} />

      {/* tied cotton curtain, breathes about a degree */}
      <g transform={`rotate(${sway} ${DOOR_X + 6} ${DOOR_TOP + 8})`}>
        <path
          d={`M ${DOOR_X + 4} ${DOOR_TOP + 6} Q ${DOOR_X + 28} ${DOOR_TOP + 80} ${DOOR_X + 10} ${DOOR_TOP + 150} Q ${DOOR_X + 36} ${DOOR_TOP + 120} ${DOOR_X + 22} ${DOOR_TOP + 8} Z`}
          fill="#efe6d4"
          opacity={0.9}
        />
        <path
          d={`M ${DOOR_X + 8} ${DOOR_TOP + 10} Q ${DOOR_X + 24} ${DOOR_TOP + 70} ${DOOR_X + 14} ${DOOR_TOP + 140}`}
          fill="none"
          stroke="#8d2e2e"
          strokeWidth={1.4}
          opacity={0.55}
        />
        <path d={`M ${DOOR_X + 2} ${DOOR_TOP + 18} Q ${DOOR_X + 16} ${DOOR_TOP + 28} ${DOOR_X + 8} ${DOOR_TOP + 40}`} stroke="#c4a06a" strokeWidth={1.6} fill="none" />
      </g>

      {/* inner jamb shadow so the opening has thickness without hiding the desk */}
      <rect x={DOOR_X} y={DOOR_TOP} width={12} height={DOOR_H} fill="#2a241c" opacity={0.16} />
    </g>
  );
};
