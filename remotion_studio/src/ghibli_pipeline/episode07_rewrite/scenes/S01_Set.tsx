import React from "react";
import { staticFile } from "remotion";
import { clamp, hash, lerp } from "../../../cinematic/core/anim";
import { ContactShadow, GhibliCutout } from "../../GhibliStage";
import { GHIBLI_ANCHORS as A5 } from "../../episode05/plateAnchors";
import { PondBankGroundCover, type PondCoverPatch } from "../../episode04/Ep04PondLife";
import { CalmGroundCover } from "../../episode06_rewrite/scenes/Ep06Calm";

/**
 * S01_Set: the places and props of Episode 7 Scene 01 (pathshala rules). Owned by the Scene 01 agent.
 *
 * EP07_VIEWS keeps EVERY stand-in plate path in one constant so a painted plate drops in (director paints these later):
 *   school   STAND-IN ghibli_ep06/glimpse_ep07_pathshala.png (open thatched shed under a banyan, 2560x1440). The BOOK wants a
 *            NEW TIN chouchala with painted bamboo walls, so TinRoof and PaintedBackWall below are drawn over the plate's
 *            thatch and open back (ink SVG, same plate coordinates). Missing plates to request:
 *            pathshala_interior_3tiers (+ tier rows), pathshala_chouchala_exterior.
 *   lane     STAND-IN ghibli_ep06/village_lane_back.png (the charity vignettes).
 *   field    STAND-IN ghibli_ep06/village_field_edge_back.png (the distant bier on the paddy path).
 * Plants stand still (CalmGroundCover, no Math.sin(f on foliage). Creatures move (hens, sparrows, a crow, butterflies).
 */

export const EP07_VIEWS = {
  school: "images/ghibli_ep06/glimpse_ep07_pathshala.png",
  lane: "images/ghibli_ep06/village_lane_back.png",
  field: "images/ghibli_ep06/village_field_edge_back.png",
} as const;
export const S01_BANANA = "images/ghibli_ep05/banana_clump_sketch.png";
export const S01_BAMBOO = "images/ghibli_ep06/bamboo_clump.png";
export const S01_PRELOAD: readonly string[] = [EP07_VIEWS.school, EP07_VIEWS.lane, EP07_VIEWS.field, S01_BANANA, S01_BAMBOO];

export const INK = "#5a3a22";
export const sm = (t: number) => {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
};
export const ramp = (f: number, a: number, b: number) => sm((f - a) / Math.max(1, b - a));
/** up over [a,b], down over [c,d] */
export const win = (f: number, a: number, b: number, c: number, d: number) => ramp(f, a, b) * (1 - ramp(f, c, d));

/** plate grid (1600 x 900 view of the 2560 x 1440 plate drawn 2400 x 1350 at -240,-135) to world */
export const gx = (v: number) => -240 + v * 1.5;
export const gy = (v: number) => -135 + v * 1.5;
const poly = (pts: Array<[number, number]>) => pts.map(([x, y]) => `${gx(x).toFixed(1)},${gy(y).toFixed(1)}`).join(" ");

/** classroom floor (the mats and the earth platform): where pupils sit */
export const FLOOR = { backY: 850, frontY: 1010, x0: 420, x1: 1700 };
/** scale of a person by ground y on the school plate */
export const Kd = (y: number) => 0.5 + (y - 800) * 0.00105;

/* ------------------------------------------------------------------ TIN ROOF over the plate's thatch */
const ROOF_A: Array<[number, number]> = [[495, 95], [1180, 238], [1412, 420], [975, 412], [690, 396], [690, 330], [655, 235], [560, 150], [515, 118]];
const ROOF_B: Array<[number, number]> = [[305, 397], [490, 95], [520, 118], [570, 165], [660, 262], [700, 335], [690, 396]];

export const TinRoof: React.FC = () => {
  const lines: React.ReactNode[] = [];
  // plane A: corrugation runs down the slope (near vertical, a slight lean)
  for (let i = 0; i < 100; i++) {
    const x = 500 + i * 9.4;
    lines.push(<line key={`a${i}`} x1={gx(x)} y1={gy(60)} x2={gx(x + 14)} y2={gy(450)} stroke={i % 2 ? "#eef3f0" : "#7c8c8f"} strokeWidth={i % 2 ? 2.2 : 3.2} opacity={i % 2 ? 0.34 : 0.3} />);
  }
  // plane B: corrugation parallel to its rising edge
  for (let i = 0; i < 40; i++) {
    const x = 300 + i * 11;
    lines.push(<line key={`b${i}`} x1={gx(x)} y1={gy(405)} x2={gx(x + 190)} y2={gy(95)} stroke={i % 2 ? "#e9efec" : "#7a898c"} strokeWidth={i % 2 ? 2 : 3} opacity={0.3} clipPath="url(#s01-roofB)" />);
  }
  return (
    <g pointerEvents="none">
      <defs>
        <clipPath id="s01-roofA"><polygon points={poly(ROOF_A)} /></clipPath>
        <clipPath id="s01-roofB"><polygon points={poly(ROOF_B)} /></clipPath>
        <linearGradient id="s01-tinA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c9d3cf" />
          <stop offset="0.45" stopColor="#a9b9b6" />
          <stop offset="0.8" stopColor="#9fb0ad" />
          <stop offset="1" stopColor="#8b9b97" />
        </linearGradient>
        <linearGradient id="s01-tinShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.78" stopColor="#3a2a1c" stopOpacity={0} />
          <stop offset="1" stopColor="#3a2a1c" stopOpacity={0.4} />
        </linearGradient>
        <linearGradient id="s01-tinB" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#8f9f9c" />
          <stop offset="1" stopColor="#b8c6c2" />
        </linearGradient>
      </defs>
      <polygon points={poly(ROOF_B)} fill="url(#s01-tinB)" />
      <g clipPath="url(#s01-roofB)">{lines.filter((l) => String((l as React.ReactElement).key).startsWith("b"))}</g>
      <polygon points={poly(ROOF_A)} fill="url(#s01-tinA)" />
      <g clipPath="url(#s01-roofA)">
        {lines.filter((l) => String((l as React.ReactElement).key).startsWith("a"))}
        <rect x={gx(480)} y={gy(60)} width={gx(1420) - gx(480)} height={gy(420) - gy(60)} fill="url(#s01-tinShade)" />
        {/* warm sunlit sheen and a few rust-ochre weathering streaks (new tin, so only a touch) */}
        <ellipse cx={gx(900)} cy={gy(200)} rx={260} ry={60} fill="#fff6e0" opacity={0.22} transform={`rotate(14 ${gx(900)} ${gy(200)})`} />
        <ellipse cx={gx(1150)} cy={gy(290)} rx={200} ry={40} fill="#fff6e0" opacity={0.16} transform={`rotate(14 ${gx(1150)} ${gy(290)})`} />
        {[760, 960, 1180].map((x, i) => (
          <path key={i} d={`M ${gx(x)} ${gy(300 + i * 12)} l 3 ${60 + i * 8}`} stroke="#b8845a" strokeWidth={5} opacity={0.12} strokeLinecap="round" />
        ))}
      </g>
      {/* ridge cap and the two bamboo purlins the plate had, redrawn over the tin */}
      <polyline points={poly([[490, 92], [1172, 236]])} fill="none" stroke="#a98f55" strokeWidth={8} strokeLinecap="round" />
      <polyline points={poly([[490, 92], [1172, 236]])} fill="none" stroke="#e8d79c" strokeWidth={2.4} strokeLinecap="round" opacity={0.7} />
      <polyline points={poly([[645, 241], [1305, 326]])} fill="none" stroke="#a98f55" strokeWidth={6} strokeLinecap="round" />
      <polyline points={poly([[975, 412], [1398, 412]])} fill="none" stroke={INK} strokeWidth={2} opacity={0.35} />
    </g>
  );
};

/* ------------------------------------------------------------------ PAINTED BAMBOO BACK WALL */
export const WALL = {
  x0: gx(404),
  x1: gx(1312),
  topL: gy(392),
  topR: gy(412),
  botL: gy(662),
  botR: gy(668),
  door: { x0: gx(1128), x1: gx(1218) },
  win1: { x0: gx(470), x1: gx(640), y0: gy(450), y1: gy(560) },
  win2: { x0: gx(790), x1: gx(950), y0: gy(450), y1: gy(560) },
};

const BambooPost: React.FC<{ x: number; top: number; bot: number; w?: number }> = ({ x, top, bot, w = 15 }) => (
  <g>
    <rect x={x - w / 2} y={top} width={w} height={bot - top} fill="#b9a15c" />
    <rect x={x - w / 2} y={top} width={w * 0.34} height={bot - top} fill="#e3d391" opacity={0.7} />
    <rect x={x + w * 0.18} y={top} width={w * 0.32} height={bot - top} fill="#7c6a38" opacity={0.45} />
    {Array.from({ length: Math.floor((bot - top) / 70) }, (_, i) => (
      <rect key={i} x={x - w / 2 - 1} y={top + 36 + i * 70} width={w + 2} height={4} rx={1.5} fill="#7a6636" opacity={0.75} />
    ))}
  </g>
);

export const PaintedBackWall: React.FC<{ doorOpen?: number }> = ({ doorOpen = 1 }) => {
  const { x0, x1, topL, topR, botL, botR, door, win1, win2 } = WALL;
  const yTop = (x: number) => lerp(topL, topR, (x - x0) / (x1 - x0));
  const yBot = (x: number) => lerp(botL, botR, (x - x0) / (x1 - x0));
  const slats: React.ReactNode[] = [];
  for (let x = x0 + 6; x < x1; x += 13) slats.push(<line key={x} x1={x} y1={yTop(x)} x2={x} y2={yBot(x)} stroke="#2f5b57" strokeWidth={1.2} opacity={0.35} />);
  const bands = [0.0, 0.33, 0.66, 1.0];
  const hole = (r: { x0: number; x1: number; y0?: number; y1?: number }, door2 = false) => {
    const y0 = door2 ? yTop(r.x0) + 70 : (r.y0 as number);
    const y1 = door2 ? yBot(r.x0) : (r.y1 as number);
    return `M ${r.x0} ${y0} L ${r.x1} ${y0} L ${r.x1} ${y1} L ${r.x0} ${y1} Z`;
  };
  const outer = `M ${x0} ${topL} L ${x1} ${topR} L ${x1} ${botR} L ${x0} ${botL} Z`;
  const holes = [hole(win1), hole(win2), hole(door, true)].join(" ");
  return (
    <g pointerEvents="none">
      <defs>
        <clipPath id="s01-wall"><path d={`${outer} ${holes}`} clipRule="evenodd" /></clipPath>
        <linearGradient id="s01-wallPaint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#93bba9" />
          <stop offset="0.55" stopColor="#7fab9a" />
          <stop offset="0.56" stopColor="#e3d2a2" />
          <stop offset="1" stopColor="#d3be8a" />
        </linearGradient>
        <linearGradient id="s01-wallShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2c1b10" stopOpacity={0.34} />
          <stop offset="0.35" stopColor="#2c1b10" stopOpacity={0.08} />
          <stop offset="1" stopColor="#2c1b10" stopOpacity={0.16} />
        </linearGradient>
      </defs>
      <g clipPath="url(#s01-wall)">
        <path d={outer} fill="url(#s01-wallPaint)" />
        {slats}
        {bands.map((b, i) => (
          <polyline key={i} points={`${x0},${lerp(topL, botL, b)} ${x1},${lerp(topR, botR, b)}`} fill="none" stroke="#6a5328" strokeWidth={i === 0 || i === 3 ? 7 : 4} opacity={0.6} />
        ))}
        <path d={outer} fill="url(#s01-wallShade)" />
      </g>
      {/* window frames and the door frame */}
      {[win1, win2].map((w, i) => (
        <g key={i}>
          <rect x={w.x0 - 4} y={w.y0 - 4} width={w.x1 - w.x0 + 8} height={w.y1 - w.y0 + 8} fill="none" stroke="#a98f55" strokeWidth={7} />
          <line x1={(w.x0 + w.x1) / 2} y1={w.y0} x2={(w.x0 + w.x1) / 2} y2={w.y1} stroke="#a98f55" strokeWidth={5} />
          <line x1={w.x0} y1={(w.y0 + w.y1) / 2} x2={w.x1} y2={(w.y0 + w.y1) / 2} stroke="#a98f55" strokeWidth={4} />
        </g>
      ))}
      <rect x={door.x0 - 6} y={yTop(door.x0) + 64} width={door.x1 - door.x0 + 12} height={yBot(door.x0) - yTop(door.x0) - 64} fill="none" stroke="#a98f55" strokeWidth={8} />
      {doorOpen < 1 && <rect x={door.x0} y={yTop(door.x0) + 70} width={door.x1 - door.x0} height={yBot(door.x0) - yTop(door.x0) - 70} fill="#7fab9a" opacity={1 - doorOpen} />}
      {/* eave beam and the posts (redrawn in front of the wall) */}
      <polyline points={`${x0 - 4},${topL + 4} ${x1 + 4},${topR + 4}`} fill="none" stroke="#9c8448" strokeWidth={10} strokeLinecap="round" />
      <BambooPost x={gx(400)} top={gy(380)} bot={gy(678)} />
      <BambooPost x={gx(1313)} top={gy(405)} bot={gy(668)} />
      <BambooPost x={gx(965)} top={gy(404)} bot={gy(652)} w={12} />
    </g>
  );
};

/** the near corner post (plate x 708) is part of the plate; it is redrawn here only where the wall paint would cover it (none: the wall stops behind it) */

/* ------------------------------------------------------------------ SEATING TIERS (chatai, gachha, macha) */
export const Chatai: React.FC<{ x: number; y: number; w?: number; tint?: number }> = ({ x, y, w = 210, tint = 0 }) => (
  <g pointerEvents="none">
    <path d={`M ${x - w / 2} ${y + 8} L ${x - w / 2 + 24} ${y - 14} L ${x + w / 2 + 24} ${y - 14} L ${x + w / 2} ${y + 8} Z`} fill={tint ? "#cdb877" : "#d8c486"} opacity={0.92} />
    {Array.from({ length: 9 }, (_, i) => (
      <line key={i} x1={x - w / 2 + 6 + i * (w / 8.6)} y1={y + 7} x2={x - w / 2 + 28 + i * (w / 8.6)} y2={y - 13} stroke="#8a7238" strokeWidth={1.1} opacity={0.5} />
    ))}
    <path d={`M ${x - w / 2} ${y + 8} L ${x + w / 2} ${y + 8}`} stroke={INK} strokeWidth={1.4} opacity={0.4} />
  </g>
);

/** a short stake set in the ground (gachha) under one pupil */
export const Gachha: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 74 }) => (
  <g pointerEvents="none">
    <ellipse cx={x} cy={y + 24} rx={w * 0.55} ry={9} fill="#2b1d12" opacity={0.28} />
    <path d={`M ${x - w / 2} ${y} L ${x - w / 2 + 4} ${y + 26} L ${x + w / 2 - 4} ${y + 26} L ${x + w / 2} ${y} Z`} fill="#a8905a" />
    <path d={`M ${x - w / 2} ${y} L ${x - w / 2 + 4} ${y + 26} L ${x - w / 2 + 14} ${y + 26} L ${x - w / 2 + 10} ${y} Z`} fill="#d6c58a" opacity={0.7} />
    <ellipse cx={x} cy={y} rx={w / 2} ry={7} fill="#c9b576" stroke={INK} strokeWidth={1} strokeOpacity={0.5} />
  </g>
);

/** the raised bamboo platform (macha): slatted front, a few legs, a flat top */
export const Macha: React.FC<{ x0: number; x1: number; y: number; h?: number }> = ({ x0, x1, y, h = 38 }) => (
  <g pointerEvents="none">
    <ellipse cx={(x0 + x1) / 2} cy={y + h + 4} rx={(x1 - x0) / 2} ry={11} fill="#2b1d12" opacity={0.26} />
    {[x0 + 14, (x0 + x1) / 2, x1 - 14].map((x, i) => (
      <rect key={i} x={x - 6} y={y} width={12} height={h + 6} fill="#9b8450" />
    ))}
    <rect x={x0} y={y - 4} width={x1 - x0} height={h * 0.55} fill="#c9b273" />
    <rect x={x0} y={y - 4 + h * 0.55} width={x1 - x0} height={h * 0.45} fill="#a68e56" />
    {Array.from({ length: Math.floor((x1 - x0) / 17) }, (_, i) => (
      <line key={i} x1={x0 + 8 + i * 17} y1={y - 3} x2={x0 + 8 + i * 17} y2={y + h * 0.95} stroke="#6f5a2c" strokeWidth={1.3} opacity={0.45} />
    ))}
    <rect x={x0} y={y - 6} width={x1 - x0} height={5} fill="#e2d196" opacity={0.85} />
    <rect x={x0} y={y - 6} width={x1 - x0} height={h + 4} fill="none" stroke={INK} strokeWidth={1.2} opacity={0.4} />
  </g>
);

/* ------------------------------------------------------------------ PROPS (ink SVG: things a hand touches) */
/** Labababu's bamboo cane (kanchi): a thin jointed bamboo of `len` px from its grip (0,0) along +x. */
export const Cane: React.FC<{ len?: number; broken?: number; s?: number }> = ({ len = 150, broken = 0, s = 1 }) => {
  const L = len * s;
  const bamboo = (l: number, key: string, splinter = false) => (
    <g key={key}>
      <path d={`M 0 -2.2 L ${l} -1.6 ${splinter ? `L ${l - 5} 0 L ${l - 2} 1.2` : `L ${l} 1.6`} L 0 2.2 Z`} fill="#c7a85e" stroke={INK} strokeWidth={0.7} />
      <path d={`M 0 -1.2 L ${l} -0.9`} stroke="#f0dc9a" strokeWidth={0.9} opacity={0.8} />
      {[0.28, 0.6, 0.86].map((t, i) => (
        <rect key={i} x={l * t - 1} y={-3} width={2.4} height={6} rx={1} fill="#8a6b32" />
      ))}
    </g>
  );
  if (broken <= 0) return bamboo(L, "w");
  const a = L * 0.55;
  return (
    <g>
      {bamboo(a, "n", true)}
      <g transform={`translate(${a + 6 + broken * 26} ${-broken * 26}) rotate(${-broken * 70})`}>{bamboo(L - a, "f", true)}</g>
    </g>
  );
};

/** the chara: a small flat clay shard balanced on the forehead */
export const Chara: React.FC<{ x: number; y: number; r?: number; tilt?: number; s?: number }> = ({ x, y, r = 0, tilt = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r + tilt}) scale(${s})`}>
    <path d="M -11 3 L -8 -4 L 3 -6 L 12 -2 L 10 4 L -2 5 Z" fill="#a8693f" stroke={INK} strokeWidth={0.9} />
    <path d="M -8 -3 L 2 -5 L 8 -2" fill="none" stroke="#e0a874" strokeWidth={1.2} opacity={0.8} />
    <path d="M -3 1 L 5 0" stroke="#6b4022" strokeWidth={0.8} opacity={0.5} />
  </g>
);

/** a bundle of folded cloth (a plain white and rust-bordered dhoti or sari) */
export const ClothBundle: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -26 8 Q -28 -8 -10 -12 Q 12 -16 26 -6 Q 30 6 18 10 Q -4 14 -26 8 Z" fill="#f1ead8" stroke={INK} strokeWidth={0.9} />
    <path d="M -24 4 Q -4 8 24 2" fill="none" stroke="#b0432e" strokeWidth={3} opacity={0.85} />
    <path d="M -20 -2 Q 0 2 20 -4" fill="none" stroke="#c8bb98" strokeWidth={1} />
    <path d="M -14 -9 Q 4 -13 18 -8" fill="none" stroke="#fffdf4" strokeWidth={2} opacity={0.7} />
  </g>
);

/** neem leaves tied over a doorway: the village sign of smallpox */
export const NeemSprig: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -34 0 Q 0 -8 34 0" fill="none" stroke="#6b5a2a" strokeWidth={2.2} />
    {Array.from({ length: 11 }, (_, i) => {
      const t = i / 10;
      const px = -30 + t * 60;
      const py = -4 * Math.sin(t * Math.PI) + 1;
      return <path key={i} d={`M ${px} ${py} q ${hash(i) > 0.5 ? 5 : -5} 12 ${hash(i + 3) * 4 - 2} 24`} fill="none" stroke={i % 2 ? "#5d8f3a" : "#79a84a"} strokeWidth={4.2} strokeLinecap="round" />;
    })}
  </g>
);

/** rice, dal and a little salt in a bamboo basket (plate cut-out is too small at wide: drawn) */
export const RiceBasket: React.FC<{ x: number; y: number; s?: number; lid?: number }> = ({ x, y, s = 1, lid = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={34} ry={7} fill="#2b1d12" opacity={0.26} />
    <path d="M -32 -26 L -26 0 L 26 0 L 32 -26 Z" fill="#c4a45e" stroke={INK} strokeWidth={1} />
    {Array.from({ length: 6 }, (_, i) => (
      <path key={i} d={`M ${-28 + i * 11} -25 L ${-23 + i * 10} -1`} stroke="#7c5f2c" strokeWidth={1} opacity={0.55} />
    ))}
    <path d="M -30 -13 L 30 -13" stroke="#7c5f2c" strokeWidth={1.2} opacity={0.6} />
    <ellipse cx={0} cy={-26} rx={32} ry={7} fill="#f3ecd6" stroke={INK} strokeWidth={0.8} />
    <path d="M -22 -28 Q 0 -40 22 -28 Q 0 -24 -22 -28 Z" fill="#fff9e4" opacity={0.85 - lid} />
    <ellipse cx={14} cy={-30} rx={9} ry={3} fill="#d9a441" opacity={0.85 - lid} />
  </g>
);

/** a little brass bowl and a wrapped parcel Labababu carries on his shoulder stick */
export const ShoulderLoad: React.FC<{ x: number; y: number; s?: number; flip?: boolean }> = ({ x, y, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
    <path d="M -80 6 L 90 -6" stroke="#8d7338" strokeWidth={5} strokeLinecap="round" />
    <path d="M -64 8 L -64 46" stroke="#6a5328" strokeWidth={1.6} />
    <path d="M -86 46 Q -64 66 -42 46 Z" fill="#d2b777" stroke={INK} strokeWidth={0.9} />
    <ellipse cx={-64} cy={46} rx={22} ry={4} fill="#f3ecd6" />
    <path d="M 72 -4 L 72 38" stroke="#6a5328" strokeWidth={1.6} />
    <path d="M 52 38 L 92 38 L 88 66 L 56 66 Z" fill="#efe6cf" stroke={INK} strokeWidth={0.9} />
    <path d="M 56 50 L 88 50" stroke="#b0432e" strokeWidth={2.2} />
  </g>
);

/* ------------------------------------------------------------------ GREENS (stand still) */
export const Verge: React.FC<{ pts: Array<[number, number, number]>; seed: number; ferns?: number; flowers?: number }> = ({ pts, seed, ferns = 1, flowers = 2 }) => {
  const patches: PondCoverPatch[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay, as] = pts[i];
    const [bx, by, bs] = pts[i + 1];
    const len = Math.hypot(bx - ax, by - ay);
    const n = Math.max(1, Math.round(len / (78 * (as + bs) * 0.5)));
    for (let k = 0; k < n; k++) {
      const u = (k + 0.5) / n;
      const s = lerp(as, bs, u);
      patches.push({ x: lerp(ax, bx, u), y: lerp(ay, by, u), w: 96 * s, s, ferns: hash(seed + i * 9 + k) > 0.55 ? ferns : 0, flowers, seed: seed + i * 31 + k * 7 });
    }
  }
  return <CalmGroundCover patches={patches} lifeF={0} shadows={false} />;
};

export const Banana: React.FC<{ x: number; y: number; h: number; seed: number; flip?: boolean; opacity?: number }> = ({ x, y, h, seed, flip, opacity = 1 }) => (
  <g opacity={opacity}>
    <ContactShadow x={x} y={y + 2} rx={h * 0.22} ry={h * 0.035} opacity={0.3} castStretch={1.2} />
    <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
      <GhibliCutout file={S01_BANANA} anchor={A5.banana_clump_sketch} x={x} y={y} targetHeight={h} />
    </g>
    <CalmGroundCover lifeF={0} shadows={false} patches={[{ x, y: y + 2, w: h * 0.62, s: h / 300, ferns: 1, flowers: 2, seed: seed * 7 + 1 }]} />
  </g>
);

/** a bamboo clump standing on the ground (cut-out 1029 x 1400, base at the bottom) */
export const BambooClump: React.FC<{ x: number; y: number; h: number; opacity?: number }> = ({ x, y, h, opacity = 1 }) => {
  const w = h * (1029 / 1400);
  return (
    <g opacity={opacity}>
      <ContactShadow x={x} y={y + 2} rx={h * 0.16} ry={h * 0.03} opacity={0.3} castStretch={1.2} />
      <image href={staticFile(S01_BAMBOO)} x={x - w / 2} y={y - h * 0.985} width={w} height={h} preserveAspectRatio="none" />
    </g>
  );
};

export { PondBankGroundCover };
