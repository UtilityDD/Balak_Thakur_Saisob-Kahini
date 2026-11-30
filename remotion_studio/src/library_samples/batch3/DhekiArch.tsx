/**
 * Dheki shed — the open pounding shed under a mango (place 13).
 * The mango is drawn in the mid file. This file draws no people, no
 * flowers, and no second shed. Not the family veranda, not a closed
 * house front, not Sample 1. No steel, no wing roof, no mud walls.
 *
 * Open sides, six bamboo posts, a low split-bamboo roof with a straw
 * edge, packed earth. One wooden dheki: a long lever, a pestle raised
 * on the upstroke, a sunken mortar.
 *
 * Origin (x, y) is the yard ground. Default y is ROOM_GROUND (930).
 * Local y = 0 is the earth. Negative local y is up.
 *
 * DHEKI_WORKER — Charu at the lever, feet on the earth:
 *   local x = 620, local y = 0
 *   The lever tip sits at her right foot, about local (642, -32).
 *   No post in the pad local x 581–659.
 *
 * DHEKI_STAND — Balak on the earth, clear of the pestle:
 *   local x = 980, local y = 0
 *   The pestle hangs near local x 854. The mortar rim stays left of
 *   local x 900. No post in the pad local x 941–1019.
 *
 * The front eave is DOOR_H above the earth, so an adult at ROOM_K
 * stands in the opening. The pestle's pounding face sits at local
 * y = -128, above the caption band. The mortar is sunk in the yard.
 */
import React, { useId } from "react";
import { hash, lerp } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { BambooBar, BambooPost, DOOR_H, MudMottle, ROOM_GROUND, ROOM_K, bricks } from "../SvgRooms";

/** Charu at the lever. Feet on the yard, local to DhekiShedArch. */
export const DHEKI_WORKER = { x: 620, y: 0 } as const;
/** Balak on the earth, clear of the pestle. Local to DhekiShedArch. */
export const DHEKI_STAND = { x: 980, y: 0 } as const;

/** Half-width of the clear pad under each standing spot. */
const FOOT = Math.round(46 * ROOM_K);
/** Front eave. The opening under it is DOOR_H tall. */
const EAVE = -DOOR_H;
const RIDGE = -518;
/** Hand rail, chest height for an adult at ROOM_K. */
const HAND = -Math.round(DOOR_H * (0.42 + ROOM_K * 0.16));

const nearSpot = (px: number, py: number) => {
  const feet = (sx: number) => Math.abs(px - sx) < FOOT + 8 && py > -18 && py < 20;
  return feet(DHEKI_WORKER.x) || feet(DHEKI_STAND.x);
};

/** Long end beside the worker; short end up, pestle raised. */
const TIP = { x: 642, y: -32 };
const HEAD = { x: 854, y: -246 };
const PIVOT_T = 0.64;
const PIVOT = {
  x: TIP.x + (HEAD.x - TIP.x) * PIVOT_T,
  y: TIP.y + (HEAD.y - TIP.y) * PIVOT_T,
};
const PESTLE_BOT = -128;
const MORTAR_X = HEAD.x;
const BEAM_HALF = 12;

function qAt(t: number, a: number, c: number, b: number) {
  const u = 1 - t;
  return u * u * a + 2 * u * t * c + t * t * b;
}

/** s = 0 is the front eave, s = 1 is the ridge. */
function shedBand(s: number) {
  const bow = Math.sin(s * Math.PI) * 4.5;
  return {
    x0: lerp(248, 462, s),
    xc: 830,
    x1: lerp(1428, 1224, s),
    y0: lerp(-394, -502, s) - bow,
    yc: lerp(-438, -552, s) - bow,
    y1: lerp(-382, -494, s) - bow,
  };
}

const CHALA = "M 248 -394 Q 830 -438 1428 -382 L 1224 -494 Q 830 -552 462 -502 Z";
const FAR_ROOF = "M 462 -502 Q 830 -552 1224 -494 L 1162 -540 Q 830 -588 524 -532 Z";
const SCREEN = "M 470 -34 L 1166 -26 L 1132 -272 L 504 -284 Z";

const eaveX = (t: number) => qAt(t, 248, 830, 1428);
const eaveY = (t: number) => qAt(t, -394, -438, -382);

function beamShape() {
  const dx = HEAD.x - TIP.x;
  const dy = HEAD.y - TIP.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len) * BEAM_HALF;
  const ny = (dx / len) * BEAM_HALF;
  const sag = 8;
  const a = { x: TIP.x + nx, y: TIP.y + ny };
  const b = { x: HEAD.x + nx, y: HEAD.y + ny };
  const c = { x: HEAD.x - nx, y: HEAD.y - ny };
  const d = { x: TIP.x - nx, y: TIP.y - ny };
  const m1 = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 + sag };
  const m2 = { x: (c.x + d.x) / 2, y: (c.y + d.y) / 2 + sag };
  const n = (p: { x: number; y: number }) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  const path = `M ${n(a)} Q ${n(m1)} ${n(b)} L ${n(c)} Q ${n(m2)} ${n(d)} Z`;
  const upper = `M ${n(d)} Q ${n(m2)} ${n(c)}`;
  const grain = (k: number) => {
    const o = (k - 1) * 3.2;
    const p0 = { x: TIP.x - ny * 0.15 + nx * (o / BEAM_HALF), y: TIP.y + nx * 0.15 + ny * (o / BEAM_HALF) };
    const p1 = { x: HEAD.x - ny * 0.15 + nx * (o / BEAM_HALF), y: HEAD.y + nx * 0.15 + ny * (o / BEAM_HALF) };
    const pm = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 + sag * 0.85 };
    return `M ${n(p0)} Q ${n(pm)} ${n(p1)}`;
  };
  return { path, upper, grain };
}

const BEAM = beamShape();

const POSTS = [
  { x: 268, top: EAVE + 6, bot: 10, lean: -0.42, seed: 11 },
  { x: 390, top: -446, bot: 6, lean: -0.28, seed: 13 },
  { x: 452, top: RIDGE + 16, bot: 2, lean: -0.16, seed: 17 },
  { x: 1204, top: RIDGE + 24, bot: 2, lean: 0.3, seed: 19 },
  { x: 1296, top: -438, bot: 6, lean: 0.26, seed: 23 },
  { x: 1404, top: EAVE + 18, bot: 10, lean: 0.48, seed: 29 },
];

const SPECKS = Array.from({ length: 26 }, (_, i) => {
  const x = 250 + hash(80 + i) * 1100;
  const y = -26 + hash(120 + i) * 48;
  return {
    x,
    y,
    rx: 1.8 + hash(140 + i) * 3.4,
    ry: 0.9 + hash(160 + i) * 1.4,
    fill: hash(i) > 0.55 ? "#e6d2a4" : "#6a4428",
    o: 0.28 + hash(180 + i) * 0.4,
  };
}).filter((p) => !nearSpot(p.x, p.y) && Math.hypot(p.x - MORTAR_X, p.y) > 50);

const RAIL_A = DHEKI_WORKER.x - FOOT - 73;
const RAIL_B = DHEKI_WORKER.x - FOOT - 25;

export const DhekiShedArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `dk${useId().replace(/:/g, "")}`;
  const sway = Math.sin(f * 0.06) * 1.6;
  const forkL = PIVOT.x - 16;
  const forkR = PIVOT.x + 16;

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <linearGradient id={`${uid}-earth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4a06c" />
          <stop offset="45%" stopColor="#a67b4c" />
          <stop offset="100%" stopColor="#7a5434" />
        </linearGradient>
        <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a1e08" stopOpacity={0.2} />
          <stop offset="55%" stopColor="#ffd890" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff0c4" stopOpacity={0.2} />
        </linearGradient>
        <linearGradient id={`${uid}-eave`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e0e02" stopOpacity={0.5} />
          <stop offset="55%" stopColor="#1e0e02" stopOpacity={0.16} />
          <stop offset="100%" stopColor="#1e0e02" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-roofsun`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a2204" stopOpacity={0.28} />
          <stop offset="48%" stopColor="#3a2204" stopOpacity={0} />
          <stop offset="100%" stopColor="#fff0b4" stopOpacity={0.24} />
        </linearGradient>
        <linearGradient id={`${uid}-wood`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a06a3c" />
          <stop offset="42%" stopColor="#7a4e2a" />
          <stop offset="100%" stopColor="#4e3018" />
        </linearGradient>
        <linearGradient id={`${uid}-fade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="7%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="93%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
        </linearGradient>
        <pattern id={`${uid}-slat`} width="26" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <rect width="26" height="16" fill="#c9a45c" />
          <rect y="12.5" width="26" height="3.5" fill="#7a5428" />
          <line x1="0" y1="5" x2="26" y2="4.2" stroke="#f0dc9a" strokeWidth="0.9" opacity="0.55" />
          <line x1="13" y1="0" x2="12.4" y2="12" stroke="#5a3c1c" strokeWidth="0.7" opacity="0.4" />
        </pattern>
        <pattern id={`${uid}-slat-far`} width="18" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(7)">
          <rect width="18" height="12" fill="#8a6234" />
          <rect y="9" width="18" height="3" fill="#5a3c18" />
          <line x1="0" y1="4" x2="18" y2="4" stroke="#c4a060" strokeWidth="0.7" opacity="0.4" />
        </pattern>
        <pattern id={`${uid}-weave`} width="18" height="14" patternUnits="userSpaceOnUse">
          <rect width="18" height="14" fill="#c4a25a" />
          <rect width="18" height="6" fill="#d8bc74" />
          <rect y="7" width="8" height="7" fill="#a88444" />
          <rect x="9" y="7" width="9" height="7" fill="#b89450" />
          <line x1="0" y1="7" x2="18" y2="7" stroke="#6a4420" strokeWidth="0.8" />
          <line x1="8.5" y1="7" x2="8.5" y2="14" stroke="#5a3818" strokeWidth="0.6" opacity="0.7" />
        </pattern>
        <clipPath id={`${uid}-roof`}>
          <path d={CHALA} />
        </clipPath>
        <clipPath id={`${uid}-screen`}>
          <path d={SCREEN} />
        </clipPath>
        <mask id={`${uid}-wide`} maskUnits="userSpaceOnUse">
          <rect x={-200} y={-16} width={2300} height={64} fill={`url(#${uid}-fade)`} />
        </mask>
      </defs>

      <ContactShadow x={830} y={16} rx={540} ry={20} opacity={0.32} sunDir={1} />
      <ContactShadow x={760} y={8} rx={200} ry={11} opacity={0.26} sunDir={1} />

      {/* yard stain, wide and low, so a zoom meets no hard edge */}
      <g mask={`url(#${uid}-wide)`}>
        <path
          d="M -200 8 C 160 18, 520 8, 860 14 C 1220 22, 1640 8, 2100 16 L 2100 30 C 1680 22, 1240 36, 840 28 C 480 22, 120 20, -200 16 Z"
          fill="#8a6240"
          opacity={0.2}
        />
      </g>

      {/* packed earth under the shed — the standing line is y = 0 */}
      <path
        d="M 214 18 C 340 40, 540 34, 740 24 C 960 14, 1180 30, 1400 16 C 1504 8, 1536 -4, 1472 -16 C 1320 -36, 1080 -46, 840 -40 C 600 -34, 380 -18, 268 -2 C 220 8, 188 10, 214 18 Z"
        fill={`url(#${uid}-earth)`}
      />
      <path
        d="M 214 18 C 340 40, 540 34, 740 24 C 960 14, 1180 30, 1400 16 L 1384 32 C 1160 46, 940 30, 720 38 C 500 46, 320 44, 200 26 Z"
        fill="#6e4a2e"
        opacity={0.55}
      />
      <MudMottle x={240} y={-44} w={1180} h={78} seed={21} />
      <path
        d="M 300 -6 L 1360 -2 L 1290 -340 Q 830 -392 348 -332 Z"
        fill="#3a220c"
        opacity={0.08}
      />
      <ellipse cx={740} cy={2} rx={150} ry={14} fill="#5a3818" opacity={0.16} />
      {SPECKS.map((p, i) => (
        <ellipse key={`sp${i}`} cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} fill={p.fill} opacity={p.o} />
      ))}
      {POSTS.map((p) => (
        <path
          key={`psh${p.x}`}
          d={`M ${p.x - 8} -8 L ${p.x + 5} -8 L ${p.x - 34} 10 L ${p.x - 50} 10 Z`}
          fill="#4a2a10"
          opacity={0.14}
        />
      ))}

      {/* sunken mortar — rim stays left of the standing pad */}
      <ellipse cx={MORTAR_X} cy={4} rx={58} ry={18} fill="#6a4a30" opacity={0.4} />
      <ellipse cx={MORTAR_X} cy={6} rx={34} ry={12} fill="#140c08" />
      <ellipse cx={MORTAR_X} cy={-2} rx={28} ry={9} fill="#3a2416" />
      <ellipse cx={MORTAR_X - 4} cy={-6} rx={14} ry={4} fill="#5a3a22" opacity={0.55} />
      <path
        d={`M ${MORTAR_X - 40} -8 Q ${MORTAR_X} -22 ${MORTAR_X + 36} -7`}
        fill="none"
        stroke="#5c4c40"
        strokeWidth={6}
        strokeLinecap="round"
      />
      <path
        d={`M ${MORTAR_X - 44} 2 Q ${MORTAR_X} 20 ${MORTAR_X + 40} 3`}
        fill="none"
        stroke="#8d7b68"
        strokeWidth={7}
        strokeLinecap="round"
      />
      <path
        d={`M ${MORTAR_X - 40} 1 Q ${MORTAR_X - 8} 12 ${MORTAR_X + 18} 2`}
        fill="none"
        stroke="#c4b4a2"
        strokeWidth={1.6}
        opacity={0.55}
        strokeLinecap="round"
      />
      <path
        d={`M ${MORTAR_X + 22} 4 Q ${MORTAR_X + 34} 8 ${MORTAR_X + 30} 1`}
        fill="none"
        stroke="#4a3c32"
        strokeWidth={2}
        strokeLinecap="round"
      />
      {[
        { dx: -8, dy: 0, rx: 3.1 },
        { dx: 5, dy: 2, rx: 2.4 },
        { dx: -1, dy: 4, rx: 2 },
        { dx: 10, dy: -1, rx: 1.7 },
      ].map((g, i) => (
        <ellipse
          key={`gr${i}`}
          cx={MORTAR_X + g.dx}
          cy={g.dy}
          rx={g.rx}
          ry={g.rx * 0.55}
          fill={i % 2 ? "#f4e6c4" : "#e4d0a0"}
          opacity={0.85}
        />
      ))}

      {/* bricks bed the fulcrum, left of the mortar */}
      <g>{bricks(700, -2, 68, 14, 7)}</g>

      {/* low woven back — open bays remain on both sides */}
      <path d="M 1166 -26 L 1186 -16 L 1154 -260 L 1132 -272 Z" fill="#8a6840" />
      <path d="M 470 -34 L 452 -24 L 486 -270 L 504 -284 Z" fill="#6e5230" />
      <path d={SCREEN} fill={`url(#${uid}-weave)`} />
      <g clipPath={`url(#${uid}-screen)`}>
        {Array.from({ length: 16 }, (_, i) => (
          <line
            key={`wl${i}`}
            x1={478}
            y1={-46 - i * 14}
            x2={1154}
            y2={-40 - i * 14}
            stroke={i % 2 ? "#6a4420" : "#e6cc88"}
            strokeWidth={i % 2 ? 1.3 : 0.8}
            opacity={0.45}
          />
        ))}
        {Array.from({ length: 18 }, (_, i) => (
          <BambooBar key={`wb${i}`} x={492 + i * 36} y={-268} h={250 - (i % 3) * 8} seed={30 + i} />
        ))}
        <rect x={490} y={-80} width={640} height={56} fill="#5a3a22" opacity={0.08} />
      </g>
      <path d="M 478 -18 L 1174 -10 L 1166 8 L 486 6 Z" fill="#a07848" />
      <MudMottle x={490} y={-24} w={660} h={34} seed={27} />

      {POSTS.slice(1, 5).map((p) => (
        <g key={`pm${p.x}`}>
          <ellipse cx={p.x} cy={7} rx={15} ry={4.5} fill="#5a3818" opacity={0.4} />
          <BambooPost x={p.x} top={p.top} bot={p.bot} lean={p.lean} seed={p.seed} />
        </g>
      ))}

      {/* far slope of the low roof, darker split bamboo */}
      <path d={FAR_ROOF} fill={`url(#${uid}-slat-far)`} />
      <path d={FAR_ROOF} fill="#4a3014" opacity={0.28} />

      {/* side plates: the roof's bamboo ties, with open air underneath */}
      <path d="M 268 -394 Q 390 -446 452 -502" stroke="#6a4a28" strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d="M 268 -394 Q 390 -446 452 -502" stroke="#c6a056" strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d="M 270 -396 Q 390 -448 450 -500" stroke="#f0dc9a" strokeWidth={2.4} fill="none" opacity={0.4} strokeLinecap="round" />
      <path d="M 1404 -382 Q 1296 -438 1204 -494" stroke="#6a4a28" strokeWidth={16} fill="none" strokeLinecap="round" />
      <path d="M 1404 -382 Q 1296 -438 1204 -494" stroke="#c6a056" strokeWidth={11} fill="none" strokeLinecap="round" />
      <path d="M 1402 -384 Q 1296 -440 1206 -492" stroke="#f0dc9a" strokeWidth={2.4} fill="none" opacity={0.4} strokeLinecap="round" />

      {/* fulcrum: two hardwood forks and a wooden axle */}
      {[forkL, forkR].map((fx, i) => (
        <g key={`fk${fx}`}>
          <path
            d={`M ${fx - 12} 4 L ${fx + 12} 4 L ${fx + 8 + (i === 0 ? -2 : 2)} -188 L ${fx - 8 + (i === 0 ? -2 : 2)} -188 Z`}
            fill="#5c3a22"
          />
          <path
            d={`M ${fx - 8} 4 L ${fx - 2} 4 L ${fx - 4} -184 L ${fx - 9} -184 Z`}
            fill="#2e1c10"
            opacity={0.35}
          />
          <path
            d={`M ${fx + 1} 2 L ${fx + 5} 2 L ${fx + 4} -180 L ${fx + 1} -180 Z`}
            fill="#e6c898"
            opacity={0.28}
          />
          <path
            d={`M ${fx - 14} -176 L ${fx - 6} -196 L ${fx - 2} -178 Z`}
            fill="#4a2e18"
          />
          <path
            d={`M ${fx + 14} -176 L ${fx + 6} -196 L ${fx + 2} -178 Z`}
            fill="#3e2814"
          />
        </g>
      ))}
      <path
        d={`M ${PIVOT.x - 40} ${PIVOT.y + 8} Q ${PIVOT.x} ${PIVOT.y + 16} ${PIVOT.x + 40} ${PIVOT.y + 7} L ${PIVOT.x + 40} ${PIVOT.y - 8} Q ${PIVOT.x} ${PIVOT.y - 16} ${PIVOT.x - 40} ${PIVOT.y - 7} Z`}
        fill="#6b4428"
      />
      <path
        d={`M ${PIVOT.x - 36} ${PIVOT.y - 4} Q ${PIVOT.x} ${PIVOT.y - 10} ${PIVOT.x + 36} ${PIVOT.y - 3}`}
        fill="none"
        stroke="#e2c49a"
        strokeWidth={2}
        opacity={0.4}
        strokeLinecap="round"
      />

      {/* pestle, raised clear of the mortar and of Balak */}
      <path
        d={`M ${HEAD.x - 7} ${HEAD.y + 8}
            C ${HEAD.x - 9} ${HEAD.y + 46}, ${HEAD.x - 11} ${PESTLE_BOT - 36}, ${HEAD.x - 14} ${PESTLE_BOT - 10}
            Q ${HEAD.x - 16} ${PESTLE_BOT}, ${HEAD.x} ${PESTLE_BOT + 1}
            Q ${HEAD.x + 17} ${PESTLE_BOT}, ${HEAD.x + 14} ${PESTLE_BOT - 10}
            C ${HEAD.x + 11} ${PESTLE_BOT - 36}, ${HEAD.x + 9} ${HEAD.y + 48}, ${HEAD.x + 8} ${HEAD.y + 6} Z`}
        fill={`url(#${uid}-wood)`}
      />
      <path
        d={`M ${HEAD.x - 3} ${HEAD.y + 18} C ${HEAD.x - 4} ${PESTLE_BOT - 40}, ${HEAD.x - 5} ${PESTLE_BOT - 18}, ${HEAD.x - 7} ${PESTLE_BOT - 8}`}
        fill="none"
        stroke="#2a160c"
        strokeWidth={1.3}
        opacity={0.4}
      />
      <path
        d={`M ${HEAD.x + 2} ${HEAD.y + 22} C ${HEAD.x + 3} ${PESTLE_BOT - 44}, ${HEAD.x + 4} ${PESTLE_BOT - 20}, ${HEAD.x + 6} ${PESTLE_BOT - 8}`}
        fill="none"
        stroke="#f0dc9a"
        strokeWidth={1.6}
        opacity={0.35}
      />
      <ellipse cx={HEAD.x + 1} cy={PESTLE_BOT - 2} rx={15} ry={6.5} fill="#3a2412" />
      <ellipse cx={HEAD.x} cy={PESTLE_BOT - 3} rx={10} ry={3.2} fill="#c4a070" opacity={0.45} />
      <ellipse cx={HEAD.x - 3} cy={PESTLE_BOT - 4} rx={3} ry={1.2} fill="#f2e2c4" opacity={0.7} />

      {/* lever */}
      <path d={BEAM.path} fill={`url(#${uid}-wood)`} />
      <path d={BEAM.upper} fill="none" stroke="#f0dc9a" strokeWidth={2.2} opacity={0.45} strokeLinecap="round" />
      <path d={BEAM.grain(0)} fill="none" stroke="#3a2410" strokeWidth={1.15} opacity={0.35} />
      <path d={BEAM.grain(2)} fill="none" stroke="#e6c898" strokeWidth={1.2} opacity={0.28} />
      <ellipse cx={TIP.x + 2} cy={TIP.y + 2} rx={14} ry={9} fill="#8a5a34" />
      <ellipse cx={TIP.x} cy={TIP.y} rx={8} ry={4.5} fill="#d4b48a" opacity={0.55} />
      <ellipse cx={HEAD.x} cy={HEAD.y} rx={13} ry={8} fill="#5c3a22" />
      <ellipse cx={PIVOT.x} cy={PIVOT.y} rx={7} ry={7} fill="#2a180c" />
      <ellipse cx={PIVOT.x - 1.4} cy={PIVOT.y - 1.4} rx={2.8} ry={2.8} fill="#c4a070" />
      {[0, 1, 2, 3].map((k) => (
        <ellipse
          key={`ls${k}`}
          cx={HEAD.x + (k - 1.5) * 1.2}
          cy={HEAD.y + 8 + k * 5}
          rx={12 - k * 0.4}
          ry={3.1}
          fill="none"
          stroke={k % 2 ? "#8a6238" : "#d4b46a"}
          strokeWidth={1.5}
        />
      ))}
      <path
        d={`M ${PIVOT.x - 22} ${PIVOT.y - 14} Q ${PIVOT.x} ${PIVOT.y - 26} ${PIVOT.x + 22} ${PIVOT.y - 12}`}
        fill="none"
        stroke="#6a4428"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
      <path
        d={`M ${PIVOT.x - 20} ${PIVOT.y + 14} Q ${PIVOT.x} ${PIVOT.y + 24} ${PIVOT.x + 20} ${PIVOT.y + 12}`}
        fill="none"
        stroke="#5a3c1c"
        strokeWidth={1.8}
        strokeLinecap="round"
      />

      {/* rail she holds while she works the lever — posts stay off her feet */}
      <BambooPost x={RAIL_A} top={HAND + 4} bot={2} lean={-0.35} seed={41} thin />
      <BambooPost x={RAIL_B} top={HAND + 2} bot={2} lean={0.22} seed={43} thin />
      <path
        d={`M ${RAIL_A - 8} ${HAND} Q ${DHEKI_WORKER.x} ${HAND - 8} ${DHEKI_WORKER.x + 88} ${HAND + 5}`}
        stroke="#6a4a28"
        strokeWidth={11}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M ${RAIL_A - 6} ${HAND} Q ${DHEKI_WORKER.x} ${HAND - 8} ${DHEKI_WORKER.x + 86} ${HAND + 4}`}
        stroke="#c6a056"
        strokeWidth={7}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M ${RAIL_A - 4} ${HAND - 2} Q ${DHEKI_WORKER.x} ${HAND - 10} ${DHEKI_WORKER.x + 84} ${HAND + 2}`}
        stroke="#f0dc9a"
        strokeWidth={1.8}
        fill="none"
        opacity={0.45}
        strokeLinecap="round"
      />

      {POSTS.filter((_, i) => i === 0 || i === 5).map((p) => (
        <g key={`pf${p.x}`}>
          <ellipse cx={p.x} cy={8} rx={16} ry={5} fill="#5a3818" opacity={0.45} />
          <BambooPost x={p.x} top={p.top} bot={p.bot} lean={p.lean} seed={p.seed} />
        </g>
      ))}

      {/* eave shade, then the split-bamboo roof */}
      <path d="M 248 -394 Q 830 -438 1428 -382 L 1436 -348 Q 830 -400 240 -358 Z" fill={`url(#${uid}-eave)`} />
      <path d="M 248 -394 Q 830 -438 1428 -382 L 1432 -368 Q 830 -418 244 -376 Z" fill="#3a2410" opacity={0.45} />
      {Array.from({ length: 9 }, (_, i) => {
        const t = 0.08 + i * 0.09;
        const px = eaveX(t);
        const py = eaveY(t);
        return (
          <g key={`rf${i}`} transform={`translate(${px.toFixed(1)}, ${(py + 6).toFixed(1)}) rotate(${-16 + (i % 3) * 4})`}>
            <BambooBar x={-3} y={0} h={34} seed={60 + i} />
          </g>
        );
      })}

      <path d={CHALA} fill="#c9a45c" />
      <g clipPath={`url(#${uid}-roof)`}>
        <path d={CHALA} fill={`url(#${uid}-slat)`} opacity={0.88} />
        {Array.from({ length: 7 }, (_, c) => {
          const s0 = 0.06 + c * 0.12;
          const a = shedBand(s0);
          const b = shedBand(s0 + 0.045);
          return (
            <path
              key={`sl${c}`}
              d={`M ${a.x0.toFixed(1)} ${a.y0.toFixed(1)} Q ${a.xc} ${a.yc.toFixed(1)} ${a.x1.toFixed(1)} ${a.y1.toFixed(1)} L ${b.x1.toFixed(1)} ${b.y1.toFixed(1)} Q ${b.xc} ${b.yc.toFixed(1)} ${b.x0.toFixed(1)} ${b.y0.toFixed(1)} Z`}
              fill={c % 2 ? "#6a4a20" : "#e8d090"}
              opacity={c % 2 ? 0.16 : 0.1}
            />
          );
        })}
        {Array.from({ length: 18 }, (_, i) => {
          const t = (i + 0.5) / 18;
          const a = shedBand(0.08);
          const b = shedBand(0.92);
          const x0 = qAt(t, a.x0, a.xc, a.x1);
          const y0 = qAt(t, a.y0, a.yc, a.y1);
          const x1 = qAt(t, b.x0, b.xc, b.x1);
          const y1 = qAt(t, b.y0, b.yc, b.y1);
          return (
            <path
              key={`ln${i}`}
              d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} Q ${((x0 + x1) / 2).toFixed(1)} ${((y0 + y1) / 2).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`}
              stroke={hash(i + 4) > 0.5 ? "#f2e0a8" : "#6a4420"}
              strokeWidth={hash(i) > 0.6 ? 1.3 : 0.7}
              fill="none"
              opacity={0.28 + hash(i + 2) * 0.3}
            />
          );
        })}
        <ellipse cx={1088} cy={-460} rx={70} ry={16} fill="#4a3014" opacity={0.22} />
        <rect x={200} y={-620} width={1300} height={260} fill={`url(#${uid}-roofsun)`} />
      </g>
      <path d="M 248 -394 Q 830 -438 1428 -382 L 1430 -370 Q 830 -424 246 -380 Z" fill="#8a662c" />
      <path d="M 248 -394 Q 830 -438 1428 -382" fill="none" stroke="#f2d890" strokeWidth={2.4} opacity={0.7} />

      {Array.from({ length: 40 }, (_, i) => {
        const t = (i + hash(i * 3) * 0.4) / 40;
        const px = eaveX(t);
        const py = eaveY(t);
        const len = 8 + hash(i + 5) * 12;
        const lean = (hash(i) - 0.5) * 5 + sway * (0.35 + hash(i + 1));
        return (
          <path
            key={`fr${i}`}
            d={`M ${px.toFixed(1)} ${py.toFixed(1)} Q ${(px + lean * 0.4).toFixed(1)} ${(py + len * 0.45).toFixed(1)} ${(px + lean).toFixed(1)} ${(py + len).toFixed(1)}`}
            stroke={i % 3 ? "#8e6a32" : "#d4b46a"}
            strokeWidth={1.15 + hash(i + 2)}
            fill="none"
            strokeLinecap="round"
            opacity={0.78}
          />
        );
      })}

      <path d="M 248 -394 L 462 -502 L 440 -516 L 226 -406 Z" fill="#a88444" />
      <path d="M 1428 -382 L 1224 -494 L 1244 -508 L 1450 -392 Z" fill="#c4a060" />
      {[0, 1, 2, 3].map((i) => (
        <line
          key={`gl${i}`}
          x1={lerp(248, 462, i / 3)}
          y1={lerp(-394, -502, i / 3)}
          x2={lerp(230, 444, i / 3)}
          y2={lerp(-404, -514, i / 3)}
          stroke="#5a3c18"
          strokeWidth={1.1}
          opacity={0.5}
        />
      ))}

      <path d="M 478 -508 Q 830 -566 1208 -500 Q 830 -548 490 -514 Z" fill="#c9a45c" />
      <path d="M 478 -508 Q 830 -566 1208 -500 Q 830 -548 490 -514 Z" fill={`url(#${uid}-slat)`} opacity={0.55} />
      <path d="M 474 -504 Q 830 -558 1212 -496" stroke="#c6a056" strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M 480 -506 Q 830 -556 1204 -498" stroke="#f0dc9a" strokeWidth={1.8} fill="none" opacity={0.4} strokeLinecap="round" />
      {Array.from({ length: 5 }, (_, i) => {
        const t = (i + 0.5) / 5;
        const px = qAt(t, 520, 830, 1160);
        const py = qAt(t, -508, -560, -500) + sway * 0.25;
        return (
          <g key={`tie${i}`}>
            {[0, 1, 2, 3].map((k) => (
              <path
                key={k}
                d={`M ${px} ${py} L ${px + (k - 1.5) * 3.6} ${py - 7 - hash(i + k) * 4}`}
                stroke={k % 2 ? "#e8c878" : "#8e6a32"}
                strokeWidth={1.15}
                strokeLinecap="round"
              />
            ))}
            <path
              d={`M ${px - 6} ${py + 1} Q ${px} ${py - 4} ${px + 6} ${py + 2}`}
              stroke="#8a6238"
              strokeWidth={1.7}
              fill="none"
            />
          </g>
        );
      })}

      {/* chaff lifted off the mortar — it does not cross Balak's pad */}
      {[0, 1, 2, 3].map((k) => {
        const t = ((f * 0.35 + k * 28) % 120) / 120;
        return (
          <ellipse
            key={`ch${k}`}
            cx={MORTAR_X - 8 + Math.sin(t * 5 + k) * 7 + t * 4}
            cy={-6 - t * 64}
            rx={2 + t * 1.6}
            ry={1.2 + t}
            fill="#e6d2a8"
            opacity={0.32 * (1 - t)}
          />
        );
      })}
    </g>
  );
};
