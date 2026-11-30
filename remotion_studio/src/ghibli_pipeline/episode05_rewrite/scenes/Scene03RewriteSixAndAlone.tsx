import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { clamp, EASE, hash, lerp, noise1 } from "../../../cinematic/core/anim";
import type { Cam } from "../../../cinematic/core/Stage";
import type { HandShape } from "../../../cinematic/rig/Hand";
import { GESTURES6, type Pose, headShake, throwUpPulse, walkPose, walkTravel, type WalkOpts } from "../../../cinematic/rig/Puppet";
import { Hen, kolshiWalkPose, makeKolshiProp, Sparrow } from "../../../cinematic/life/VillageLife";
import { sighCurve } from "../../../episode03/rig/SeatedChild";
import type { StandingChildProps } from "../../../episode05/rig/StandingChild";
import { ContactShadow, GhibliAtmosphericHaze, GhibliCharFilterDefs, GhibliCutout, GhibliGrade, GhibliJabaBlossom, GhibliLayer, GhibliPreload, GhibliStage } from "../../GhibliStage";
import { GhibliBirdFlock, GhibliCloudShadows, GhibliDappledLight, GhibliGroundCover, GhibliSunRays } from "../../core/GhibliLifeKit";
import { PondBankGroundCover, type PondCoverPatch, PondButterflies, PondKingfisher } from "../../episode04/Ep04PondLife";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { GHIBLI_ANCHORS as A3 } from "../../episode03/plateAnchors";
import { GHIBLI_ANCHORS as A4 } from "../../episode04/plateAnchors";
import { GHIBLI_ANCHORS as A5 } from "../../episode05/plateAnchors";
import { GHIBLI_ANCHORS as A6 } from "../../episode06/plateAnchors";
import { EP05R_CAST, EP05R_LIGHT, EP05R_SCALE, Ep05Person, Ep05SeatedBalak, Ep05StandingBalak } from "../Ep05RewriteCast";
import { Ep05MangoLeaf } from "../Ep05RewriteProps";
import { useS03YardMarks } from "../layoutMarks";
import { EP05_RIVER_FILES, RiverbankLiving } from "../Ep05RiverLife";
import { ep05rCueLocal, ep05rPhraseLocal } from "../subtitles";
import { camAt, CuDetailScreen, cuDetailActive, frameOn, PaintedPlate, PLATE_RECT, plateKeep, ramp, roleMouth, type Shot, shotAt, SkeletonTag, span, WarmWash } from "./RewriteKit";

/**
 * Scene 03 `03_six_and_alone` (blueprint section 5; chapter নয়, opening): Ujanchar, the family yard in afternoon light,
 * the lane, and the three quiet places. Mostly mood: held wides, one slow drift per shot, the life layer carries it.
 *
 * BEATS (all keyed to generated spans / caption phrases, never raw frames):
 *   AG8   held wide of the yard: Charu carries a kolshi along the veranda into the house, a hen pecks, washing on the
 *         line stirs, birds cross the sky; Balak (six) sits on the veranda edge gazing up at the sky (pose lookUp).
 *   17    03a: hold, then ONE slow push to a medium on Balak on "চুপচাপ ভাব" (everyone moves, he is still).
 *   18    03b: medium Surendra in the yard (cut 6 f before): beckons palm up ("এই বীরু!"), fists to hips ("কাজের কথায়
 *         মন নেই"), the near hand flung up and a head shake ("খালি খেয়াল আর দুষ্টুমি!"). NO hitting (Q9).
 *   18 r  reaction medium on Balak on "খালি খেয়াল": eyes turn to his father, then lower; a small breath.
 *   18 b  wide again at the end of the line: Balak already standing (the rise is elided by the cut: the seated and the
 *         standing rigs are different), head low; he turns away and walks off along the veranda (foot-locked steps);
 *         Surendra shakes his head and turns away. 03c's first phrase plays over it.
 *   19    "কখনো কখনো মারও জুটত": wide of the lane, Balak small, walking alone left to right (foot-locked, slow), his
 *         long afternoon shadow ahead of him, a leaf tumbling across; the camera drifts with him.
 *   20abc 03d: three calm pictures with 30 f cross-dissolves centred on each place word: (a) the banana grove behind
 *         the kachari, (b) the field's end under a big tree, (c) the jam tree by the river; Balak small, seated
 *         cross-legged, hands in his lap, still; one slow drift each. Life: leaves / butterflies / sun shafts (a), a kite
 *         bird circling, cloud shadows, grass (b), a sail far off, water glints, the kingfisher's dive in P5, fallen
 *         jamun by his knee (c).
 *   21    03e + P6: medium Charu kneeling on the veranda over a brass thali of rice (cut 6 f before): she stops, glances
 *         toward the grove (screen right), a relieved half-sigh and a half smile, then back to sifting the rice; P6 holds.
 *         (The blueprint's 30 f dissolve to the grove at the scene end belongs in Episode05Rewrite.tsx DISSOLVE_INTO.)
 *
 * STAND-INS (no new paintings yet): yard = ghibli_ep06/ujanchar_veranda_back; lane = ghibli_ep06/village_lane_back;
 * (a) the Ghibli kachari grove set; (b) ghibli_ep06/village_field_edge_back + the debdaru on a paddy bund;
 * (c) Ep05RiverLife on the Padma plate (afternoon), the jamun, পানকৌড়ি and রাজহাঁস.
 * CLOCKS: no pause falls inside a voice clip here (P5 and P6 follow their lines), so the story clock is the local frame
 * and life runs on the same frame.
 */

const SCENE_ID = "03_six_and_alone";
const LIGHT = EP05R_LIGHT.afternoon;

/* ---------------- yard layout (world px of the veranda plate, PLATE_RECT) ---------------- */
const K_VER = 0.78; // adult scale on the veranda plinth
const K_YARD = 0.9; // adult scale in the near yard
// Marks live in public/ep05r_layout/s03_yard.json (Ep05RLayoutEditor).
const BALAK_SEAT_S = EP05R_SCALE.seatedBalak.s * K_VER;
const BALAK_STAND_S = EP05R_SCALE.standingBalak.s * K_VER;

/* ---------------- lane ---------------- */
// on the open lane floor right of the gate (the gate leaf and the near fence cover x < 1170 down to y 1125)
const K_LANE = 0.7;
const LANE = { x0: 1560, y: 1040 };

/* ---------------- quiet places ---------------- */
// (a) the grove: banana clumps in three depth rows on one receding grass floor (horizon about y 520, px per metre
// grows about 0.5 per px of depth below it), Balak seated in the clearing between the rows
const GROVE_SEAT = { x: 990, y: 900, s: EP05R_SCALE.seatedBalak.s * 1.0 };
// (b) the field's end: a grass bund (আল) across the right of the paddy, the debdaru on it at the bund's scale
const DEBDARU = { width: 321, height: 1014, anchorX: 0.5, anchorY: 0.99 };
const BUND = { x0: 860, x1: 2200, y: 848 };
const FIELD_TREE = { x: 1590, y: 856, h: 1180 };
const FIELD_SEAT = { x: 1430, y: 852, s: EP05R_SCALE.seatedBalak.s * 0.56 };
const RIVER_TREE = { x: 1610, y: 912, h: 860 };
const RIVER_SEAT = { x: 1400, y: 912, s: EP05R_SCALE.seatedBalak.s * 0.8 };
const KF_PERCH = { x: 560, y: 792 };
const KF_TARGET = { x: 470, y: 838 };

const IMG = {
  tulsi: "images/ghibli_ep04/tulsi_mancha_ep04_sketch.png",
  jaba: "images/ghibli_ep03/tree_jaba_sketch.png",
  jhumko: "images/ghibli_ep03/tree_jhumko_sketch.png",
  banana: "images/ghibli_ep05/banana_clump_sketch.png",
  bananaWide: "images/ghibli_ep04/banana_clump_pond_sketch.png",
  kolshi: "images/ghibli_ep06/prop_clay_kolshi.png",
  fence: "images/ghibli_ep05/prop_bamboo_fence.png",
  sky: "images/ghibli_ep05/sky_grove_afternoon.png",
  farTrees: "images/ghibli_ep05/far_trees_sketch.png",
  groveFloor: "images/ghibli_ep05/grove_floor_sketch.png",
} as const;
const ANCH = {
  tulsi: A4.tulsi_mancha_ep04_sketch,
  jaba: A3.tree_jaba_sketch,
  jhumko: A3.tree_jhumko_sketch,
  banana: A5.banana_clump_sketch,
  bananaWide: A4.banana_clump_pond_sketch,
  kolshi: A6.prop_clay_kolshi,
  fence: A5.prop_bamboo_fence,
};

const PRELOAD = [
  "images/ghibli_ep06/ujanchar_veranda_back.png",
  "images/ghibli_ep06/village_lane_back.png",
  "images/ghibli_ep06/village_field_edge_back.png",
  "images/ghibli_ep05/tree_debdaru_sketch.png",
  "images/ghibli_ep05/tree_jamun_sketch.png",
  "images/ghibli_ep06/prop_brass_thali.png",
  ...EP05_RIVER_FILES,
  "images/ghibli_ep05r/cu/s03_shot18_suren.png",
  "images/ghibli_ep05r/cu/s03_shot21_charu.png",
  ...Object.values(IMG),
] as const;

const S03_CU_DETAILS: Array<{ match: (name: string) => boolean; href: string; zoom: number }> = [
  { match: (n) => n === "Shot 18", href: "images/ghibli_ep05r/cu/s03_shot18_suren.png", zoom: 2.6 },
  { match: (n) => n.startsWith("Shot 21"), href: "images/ghibli_ep05r/cu/s03_shot21_charu.png", zoom: 2.6 },
];

const smooth = (t: number) => {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
};

/* ================================================================================================================ */
/* Foot-locked child walk (StandingChild legDrive), as Ghibli Episode 4 scene 01's walk-in                           */
/* ================================================================================================================ */

interface ChildWalk {
  start: number;
  steps: number;
  stepF: number;
  /** body advance per step, figure units */
  stepLen: number;
  swing: number;
  lift: number;
}
const YAW_CA = Math.cos((55 * Math.PI) / 180);
const YAW_SA = Math.sin((55 * Math.PI) / 180);

/** Body travel (figure units) since the walk's start: trapezoid speed (one step to speed up, one to slow down). */
const walkD = (w: ChildWalk, fr: number): number => {
  const T = w.steps * w.stepF;
  const a = w.stepF;
  const b = w.stepF;
  const D = w.steps * w.stepLen;
  const vmax = D / (T - (a + b) / 2);
  const u = clamp(fr - w.start, 0, T);
  if (u < a) return (vmax * u * u) / (2 * a);
  if (u < T - b) return vmax * (a / 2 + (u - a));
  const r = T - u;
  return D - (vmax * r * r) / (2 * b);
};
const walkLand = (w: ChildWalk, k: number): number => {
  const D = w.steps * w.stepLen;
  return k >= w.steps - 2 ? D : Math.min(D, walkD(w, w.start + (k + 1.5) * w.stepF));
};
const walkFoot = (w: ChildWalk, fr: number, near: boolean): { d: number; lift: number; pitch: number } => {
  let plant = 0;
  for (let k = near ? 0 : 1; k < w.steps; k += 2) {
    const t0 = w.start + k * w.stepF;
    if (fr < t0) break;
    const land = walkLand(w, k);
    if (fr < t0 + w.swing) {
      const u = (fr - t0) / w.swing;
      const e = u * u * (3 - 2 * u);
      const pitch = u < 0.5 ? 0.24 * (1 - u / 0.5) : -0.18 * Math.sin(((u - 0.5) / 0.5) * (Math.PI / 2));
      return { d: lerp(plant, land, e), lift: 3 * (1 - e) + w.lift * Math.sin(Math.PI * u), pitch };
    }
    plant = land;
  }
  return { d: plant, lift: 0, pitch: 0 };
};
const walkDrive = (w: ChildWalk, fr: number): StandingChildProps["legDrive"] => {
  if (fr < w.start) return undefined;
  const D = walkD(w, fr);
  const n = walkFoot(w, fr, true);
  const fs = walkFoot(w, fr, false);
  const t = fr - w.start;
  const loc = t % w.stepF;
  const swingU = loc < w.swing ? loc / w.swing : 1;
  const live = 1 - clamp((fr - (w.start + w.steps * w.stepF - 4)) / 6);
  const stanceNear = Math.floor(t / w.stepF) % 2 === 1;
  const weight = loc < w.swing ? Math.sin(Math.PI * swingU) : 0.15;
  return {
    near: { x: (n.d - D) * YAW_CA, z: (n.d - D) * YAW_SA, lift: n.lift, pitch: n.pitch },
    far: { x: (fs.d - D) * YAW_CA, z: (fs.d - D) * YAW_SA, lift: fs.lift, pitch: fs.pitch },
    pelvisDrop: live * (loc < w.swing ? 1.2 + 1.8 * Math.sin(Math.PI * swingU) : 0.8),
    lean: 0.05 * live,
    shiftX: live * (stanceNear ? -2.2 : 2.2) * weight,
    hipTilt: live * (stanceNear ? 1.5 : -1.5) * weight,
  };
};

/* ================================================================================================================ */
/* Small life pieces drawn here (no shared file edited)                                                              */
/* ================================================================================================================ */

/** Washing on a line from the veranda's end post to a bamboo off frame right: a checked gamchha, a dhoti and a towel that stir. */
const WashingLine: React.FC<{ lf: number }> = ({ lf }) => {
  const a = { x: 1588, y: 596 };
  const b = { x: 2140, y: 578 };
  const sag = 30;
  const yAt = (x: number) => {
    const u = (x - a.x) / (b.x - a.x);
    return lerp(a.y, b.y, u) + sag * 4 * u * (1 - u);
  };
  const cloth = (x: number, w: number, h: number, fill: string, stripe: string | null, seed: number) => {
    const y = yAt(x + w / 2);
    const sway = 5 * noise1(lf * 0.03, seed) + 2.5 * Math.sin(lf * 0.07 + seed);
    const lift = 3 * Math.max(0, noise1(lf * 0.025, seed + 3));
    const d = `M ${x} ${y} L ${x + w} ${y + 1} L ${x + w + sway} ${y + h - lift} Q ${x + w / 2 + sway * 0.8} ${y + h + 6 - lift} ${x + sway * 0.9} ${y + h - 2 - lift} Z`;
    return (
      <g key={seed}>
        <path d={d} fill={fill} stroke="#3A2618" strokeWidth={1.1} strokeOpacity={0.7} strokeLinejoin="round" opacity={0.92} />
        <path d={`M ${x + w * 0.62} ${y + 3} Q ${x + w * 0.66 + sway * 0.5} ${y + h * 0.5} ${x + w * 0.6 + sway * 0.8} ${y + h - 4 - lift} L ${x + w + sway - 2} ${y + h - 3 - lift} L ${x + w - 1} ${y + 2} Z`} fill="#a88452" opacity={0.18} />
        <path d={`M ${x + w * 0.3} ${y + 4} Q ${x + w * 0.28 + sway * 0.4} ${y + h * 0.55} ${x + w * 0.33 + sway * 0.8} ${y + h - 6 - lift}`} stroke="#8a6a44" strokeWidth={1} opacity={0.35} fill="none" />
        {stripe && (
          <path
            d={`M ${x + 2} ${y + h * 0.3} L ${x + w + sway * 0.4} ${y + h * 0.3 + 1} M ${x + 2} ${y + h * 0.62} L ${x + w + sway * 0.7} ${y + h * 0.62 + 1}`}
            stroke={stripe}
            strokeWidth={5}
            opacity={0.75}
          />
        )}
      </g>
    );
  };
  return (
    <g>
      <path d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + sag * 2} ${b.x} ${b.y}`} stroke="#4a3624" strokeWidth={1.4} fill="none" opacity={0.8} />
      {cloth(1640, 58, 92, "#f3ead7", "#b8392e", 11)}
      {cloth(1730, 120, 150, "#faf5ea", null, 23)}
      {cloth(1880, 44, 70, "#e9dcc0", null, 37)}
    </g>
  );
};

/** A black kite (চিল) circling high on still wings: slow ellipse, banking with the turn. */
const ChilBird: React.FC<{ lf: number; cx: number; cy: number; rx: number; ry: number; s?: number; period?: number; phase?: number }> = ({
  lf,
  cx,
  cy,
  rx,
  ry,
  s = 1,
  period = 320,
  phase = 0,
}) => {
  const a = (lf / period) * Math.PI * 2 + phase;
  const x = cx + rx * Math.cos(a);
  const y = cy + ry * Math.sin(a);
  const dir = -Math.sin(a) >= 0 ? 1 : -1;
  const bank = 10 * Math.cos(a);
  const flap = Math.sin(lf * 0.5) * Math.max(0, Math.sin(a * 2.3)) * 3;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${bank.toFixed(1)}) scale(${(s * dir).toFixed(3)} ${s})`} opacity={0.82}>
      <path
        d={`M -26 ${2 - flap} Q -14 ${-5 - flap} -3 -1 Q 0 -2.5 3 -1 Q 14 ${-5 - flap} 26 ${2 - flap} Q 14 ${-1 - flap * 0.5} 3 2 L 1 9 L 3 12 L 0 11 L -3 12 L -1 9 L -3 2 Q -14 ${-1 - flap * 0.5} -26 ${2 - flap} Z`}
        fill="#4a3022"
        stroke="#2a1a10"
        strokeWidth={0.6}
      />
    </g>
  );
};

/** A few fallen jamun (dark purple berries) on the bank. */
const FallenJamun: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[
      [0, 0, -10],
      [13, 3, 20],
      [-9, 5, 60],
      [24, -1, -30],
    ].map(([dx, dy, r], i) => (
      <g key={i} transform={`translate(${dx} ${dy}) rotate(${r})`}>
        <ellipse rx={4.6} ry={3.4} fill="#3b1f3e" stroke="#1f1020" strokeWidth={0.6} />
        <ellipse cx={-1.4} cy={-1.1} rx={1.3} ry={0.8} fill="#a07aa8" opacity={0.7} />
      </g>
    ))}
  </g>
);

/** Balak's long late-afternoon shadow on the ground, falling ahead of him (sun from the upper left). */
const LongShadow: React.FC<{ x: number; y: number; h: number; step: number }> = ({ x, y, h, step }) => (
  <g opacity={0.2}>
    <path
      d={`M ${x - 10} ${y} Q ${x + h * 0.9} ${y + 4 + step} ${x + h * 1.9} ${y + 10} Q ${x + h * 2.05} ${y + 16} ${x + h * 1.85} ${y + 19} Q ${x + h * 0.9} ${y + 16} ${x + 6} ${y + 6} Z`}
      fill="#3b2a1c"
    />
  </g>
);

/* ================================================================================================================ */
/* Bengal homestead life (fine-tune pass): watercolour fills, thin warm ink, no hard black outlines                  */
/* ================================================================================================================ */

const INK = "#3A2618";
const sstep = (t: number) => {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
};
const r1 = (v: number) => Math.round(v * 10) / 10;

/** Wind sway angle (deg) for a plant rooted at its base: slow gusts plus a light flutter, life clock. */
const swayDeg = (lf: number, seed: number, amp: number) => amp * (0.7 * noise1(lf * 0.016, seed) + 0.3 * Math.sin(lf * 0.047 + seed * 1.7));

/** A painted cut-out rooted at (x, y) that sways gently about its base. */
const SwayCutout: React.FC<{
  file: string;
  anchor: { width: number; height: number; anchorX: number; anchorY: number };
  x: number;
  y: number;
  h: number;
  lf: number;
  seed: number;
  amp?: number;
  filter?: string;
  flip?: boolean;
  opacity?: number;
}> = ({ file, anchor, x, y, h, lf, seed, amp = 0.6, filter, flip, opacity }) => (
  <g transform={`rotate(${r1(swayDeg(lf, seed, amp) * 10) / 10} ${x} ${y})${flip ? ` translate(${2 * x} 0) scale(-1 1)` : ""}`} filter={filter}>
    <GhibliCutout file={file} anchor={anchor} x={x} y={y} targetHeight={h} opacity={opacity} />
  </g>
);

/** Grass verge along a receding polyline: [x, y, scale] points, filled tufts, ferns and small weeds in flower. */
const Verge: React.FC<{ pts: Array<[number, number, number]>; lf: number; seed: number; ferns?: number; flowers?: number; shadows?: boolean }> = ({
  pts,
  lf,
  seed,
  ferns = 1,
  flowers = 2,
  shadows = false,
}) => {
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
  return <PondBankGroundCover patches={patches} lifeF={lf} shadows={shadows} />;
};

/** A soft green carpet (blurred watercolour wash) laid on bare earth under a verge, so dry ground greens over. */
const GreenWash: React.FC<{ id: string; pts: Array<[number, number]>; color?: string; opacity?: number; blur?: number }> = ({ id, pts, color = "#7d9a46", opacity = 0.5, blur = 14 }) => (
  <g>
    <defs>
      <filter id={id} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation={blur} />
      </filter>
    </defs>
    <path d={`M ${pts.map(([x, y]) => `${x} ${y}`).join(" L ")} Z`} fill={color} opacity={opacity} filter={`url(#${id})`} />
  </g>
);

/** Marigolds (গাঁদা): bushy feathery plants with orange and yellow pompoms, each plant swaying on its own. */
const Marigolds: React.FC<{ x: number; y: number; w: number; s?: number; lf: number; seed?: number; n?: number }> = ({ x, y, w, s = 1, lf, seed = 3, n = 5 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const h1 = hash(seed * 3.1 + i * 7.7);
      const h2 = hash(seed * 1.3 + i * 4.9);
      const px = x - w / 2 + ((i + 0.5) / n) * w + (h1 - 0.5) * 14 * s;
      const py = y + (h2 - 0.5) * 6 * s;
      const H = (34 + h1 * 22) * s;
      const rot = 2.2 * Math.sin(lf * 0.05 + i * 1.9 + seed) + 1.2 * noise1(lf * 0.02, seed + i);
      const blooms = 2 + Math.round(h2 * 2);
      return (
        <g key={i} transform={`rotate(${r1(rot)} ${r1(px)} ${r1(py)})`}>
          <ellipse cx={px} cy={py + 1} rx={16 * s} ry={3.5 * s} fill="#2f3a1c" opacity={0.22} />
          {/* feathery leaves */}
          {Array.from({ length: 9 }, (_, k) => {
            const a = -Math.PI / 2 + (k - 4) * 0.33 + (hash(i * 3 + k) - 0.5) * 0.3;
            const L = H * (0.45 + 0.35 * hash(k * 5.3 + i));
            const ex = px + Math.cos(a) * L * 0.55;
            const ey = py + Math.sin(a) * L * 0.75;
            return (
              <ellipse
                key={k}
                cx={r1(ex)}
                cy={r1(ey)}
                rx={r1(3.2 * s)}
                ry={r1(L * 0.32)}
                fill={["#3f6128", "#4d7230", "#5d833a"][k % 3]}
                transform={`rotate(${r1((a * 180) / Math.PI + 90)} ${r1(ex)} ${r1(ey)})`}
                opacity={0.95}
              />
            );
          })}
          {Array.from({ length: blooms }, (_, k) => {
            const bx = px + (k - (blooms - 1) / 2) * 9 * s + (hash(i * 7 + k) - 0.5) * 4 * s;
            const by = py - H * (0.82 + 0.18 * hash(k * 2.3 + i));
            const r = (5.2 + 2 * hash(i + k * 11)) * s;
            const orange = hash(seed + i * 2 + k) > 0.45;
            const c1 = orange ? "#ec8418" : "#f4b41e";
            const c2 = orange ? "#c95f12" : "#d98a14";
            return (
              <g key={`b${k}`}>
                <path d={`M ${r1(px)} ${r1(py - H * 0.3)} Q ${r1((px + bx) / 2)} ${r1(by + H * 0.25)} ${r1(bx)} ${r1(by)}`} stroke="#4a6a2c" strokeWidth={1.1 * s} fill="none" />
                {Array.from({ length: 9 }, (_, q) => {
                  const a = (q / 9) * Math.PI * 2;
                  return <circle key={q} cx={r1(bx + Math.cos(a) * r * 0.62)} cy={r1(by + Math.sin(a) * r * 0.5)} r={r1(r * 0.48)} fill={c1} stroke={INK} strokeWidth={0.35} strokeOpacity={0.45} />;
                })}
                <circle cx={bx} cy={by} r={r * 0.62} fill={c1} />
                <circle cx={bx} cy={by - r * 0.1} r={r * 0.34} fill={c2} opacity={0.8} />
              </g>
            );
          })}
        </g>
      );
    })}
  </g>
);

/** A flowering creeper along a fence rail: a vine through the points, heart leaves, flowers (blue অপরাজিতা or red জবা-buds). */
const FlowerCreeper: React.FC<{ pts: Array<[number, number]>; s?: number; lf: number; seed?: number; kind?: "aparajita" | "jaba" }> = ({ pts, s = 1, lf, seed = 5, kind = "aparajita" }) => {
  const d = pts.map(([x, y], i) => (i === 0 ? `M ${x} ${y}` : `Q ${(pts[i - 1][0] + x) / 2} ${(pts[i - 1][1] + y) / 2 + 7 * s * (i % 2 ? 1 : -1)} ${x} ${y}`)).join(" ");
  const nodes: Array<{ x: number; y: number; k: number }> = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[i + 1];
    const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / (13 * s)));
    for (let k = 0; k < n; k++) nodes.push({ x: lerp(ax, bx, k / n), y: lerp(ay, by, k / n), k: nodes.length });
  }
  return (
    <g>
      <path d={d} stroke="#4c6a2e" strokeWidth={1.6 * s} fill="none" strokeLinecap="round" />
      {nodes.map(({ x, y, k }) => {
        const h = hash(seed * 2.7 + k * 3.3);
        const side = k % 2 ? 1 : -1;
        const sw = 6 * Math.sin(lf * 0.05 + k * 0.7) * s;
        const hang = h > 0.78;
        const lx = x + (hang ? sw * 0.5 : 0);
        const ly = y + side * 6 * s + (hang ? 16 * s : 0);
        const rot = side * 35 + sw * 2;
        return (
          <g key={k}>
            {hang && <path d={`M ${r1(x)} ${r1(y)} Q ${r1(x + sw)} ${r1(y + 9 * s)} ${r1(lx)} ${r1(ly)}`} stroke="#557532" strokeWidth={1 * s} fill="none" />}
            <path
              d={`M 0 0 C ${-5 * s} ${-4 * s} ${-7 * s} ${4 * s} 0 ${9 * s} C ${7 * s} ${4 * s} ${5 * s} ${-4 * s} 0 0 Z`}
              transform={`translate(${r1(lx)} ${r1(ly)}) rotate(${r1(rot)})`}
              fill={["#4f7a32", "#5e8a3a", "#6c9744"][k % 3]}
              stroke={INK}
              strokeWidth={0.3}
              strokeOpacity={0.4}
            />
            {h > 0.6 &&
              (kind === "aparajita" ? (
                <g transform={`translate(${r1(lx + 4 * s)} ${r1(ly - 3 * s)}) rotate(${r1(h * 60 - 30)})`}>
                  <path d={`M 0 0 C ${-6 * s} ${-2 * s} ${-6 * s} ${-9 * s} 0 ${-9 * s} C ${6 * s} ${-9 * s} ${6 * s} ${-2 * s} 0 0 Z`} fill="#2d3f9a" stroke={INK} strokeWidth={0.35} strokeOpacity={0.5} />
                  <ellipse cx={0} cy={-3.2 * s} rx={2 * s} ry={2.6 * s} fill="#f4f1e6" />
                  <circle cx={0} cy={-2.6 * s} r={0.9 * s} fill="#e9c24a" />
                </g>
              ) : (
                <GhibliJabaBlossom x={lx + 4 * s} y={ly - 2 * s} r={5.5 * s} rot={h * 90} />
              ))}
          </g>
        );
      })}
    </g>
  );
};

/** Common myna (শালিক): walks a little, stops, pecks; brown body, black head, yellow bill and eye patch, white wing flash. */
const Myna: React.FC<{ x: number; y: number; s?: number; lf: number; seed?: number; range?: number }> = ({ x, y, s = 1, lf, seed = 1, range = 40 }) => {
  const P = 120 + seed * 9;
  const T = lf + seed * 37;
  const cyc = Math.floor(T / P);
  const t = T - cyc * P;
  const walkU = clamp(t / 46);
  const off = cyc % 2 === 0 ? range * sstep(walkU) : range * (1 - sstep(walkU));
  const face = cyc % 2 === 0 ? 1 : -1;
  const walking = t < 46;
  const bob = walking ? Math.abs(Math.sin(t * 0.55)) * 1.6 : 0;
  const peck = t > 58 && t < 100 ? Math.pow(Math.max(0, Math.sin((t - 58) * 0.36)), 3) : 0;
  const legA = walking ? Math.sin(t * 0.55) * 3 : 0;
  const k = s;
  return (
    <g transform={`translate(${r1(x + off * k)} ${r1(y)}) scale(${r1(face * k * 100) / 100} ${k})`}>
      <ellipse cx={0} cy={0.5} rx={13} ry={2.6} fill="#2a2016" opacity={0.25} />
      <path d={`M -2 -10 L ${-3 + legA} 0 M 3 -10 L ${4 - legA} 0`} stroke="#d9a93a" strokeWidth={1.6} strokeLinecap="round" />
      <g transform={`translate(0 ${-bob}) rotate(${12 * peck} 4 -14)`}>
        <path d="M -12 -16 L -25 -12 L -24 -18 Z" fill="#3a2a1e" />
        <ellipse cx={0} cy={-17} rx={14} ry={9} fill="#7b5336" stroke={INK} strokeWidth={0.5} strokeOpacity={0.5} />
        <path d="M -10 -19 Q 0 -25 9 -18 Q 1 -14 -10 -15 Z" fill="#5a3b26" />
        <ellipse cx={-5} cy={-16.5} rx={3.4} ry={1.5} fill="#f2ede0" />
        <g transform={`rotate(${38 * peck} 9 -21)`}>
          <circle cx={11} cy={-25} r={6.4} fill="#1f1812" />
          <ellipse cx={13.2} cy={-25} rx={2.8} ry={2.1} fill="#e8b93a" />
          <circle cx={13.6} cy={-25.2} r={0.9} fill="#1a120c" />
          <path d="M 16.5 -26 L 23 -24 L 16.5 -22.6 Z" fill="#efc23c" stroke={INK} strokeWidth={0.3} />
        </g>
      </g>
    </g>
  );
};

/** Oriental magpie-robin (দোয়েল) on a perch: the cocked tail flicks up and sinks back, the head turns, now and then a song. */
const Doel: React.FC<{ x: number; y: number; s?: number; lf: number; seed?: number }> = ({ x, y, s = 1, lf, seed = 2 }) => {
  const T = lf + seed * 53;
  const pf = 64 + seed * 5;
  const tf = (T % pf) / pf;
  const cock = tf < 0.08 ? sstep(tf / 0.08) : 1 - sstep((tf - 0.08) / 0.5);
  const turnSeg = Math.floor(T / 150);
  const face = hash(turnSeg + seed) > 0.5 ? 1 : -1;
  const turnU = clamp(((T % 150) - 0) / 6);
  const prevFace = hash(turnSeg - 1 + seed) > 0.5 ? 1 : -1;
  const fx = prevFace === face ? face : lerp(prevFace, face, sstep(turnU));
  const sing = Math.max(0, Math.sin(T * 0.05)) > 0.93 ? Math.abs(Math.sin(T * 0.9)) : 0;
  const tailA = 30 + 38 * cock;
  const bob = 1.2 * cock;
  return (
    <g transform={`translate(${r1(x)} ${r1(y)}) scale(${r1(Math.max(0.15, Math.abs(fx)) * Math.sign(fx || 1) * s * 100) / 100} ${s})`}>
      <path d="M -2 -6 L -2 0 M 2 -6 L 3 0" stroke="#4a4038" strokeWidth={1.2} />
      <g transform={`translate(0 ${-bob})`}>
        <g transform={`rotate(${r1(tailA)} -6 -10.5)`}>
          <path d="M -6 -12.2 L -26 -13.6 Q -27.5 -11.5 -26 -9.4 L -6 -8.8 Z" fill="#191717" />
          <path d="M -26 -9.6 L -9 -8.9" stroke="#f1efe8" strokeWidth={1.1} opacity={0.9} />
        </g>
        <ellipse cx={0} cy={-11} rx={10} ry={6.5} fill="#1d1b1b" transform="rotate(-18 0 -11)" />
        <path d="M -6 -9 Q 1 -3 9 -9 Q 4 -6 -6 -8 Z" fill="#f4f2ec" />
        <path d="M -7 -13 L 4 -12.5" stroke="#f1efe8" strokeWidth={1.6} strokeLinecap="round" />
        <circle cx={8} cy={-17.5} r={4.8} fill="#1d1b1b" />
        <circle cx={9.6} cy={-18.4} r={0.8} fill="#eae4d4" opacity={0.8} />
        <path d={`M 12 -18.5 L 17 ${-18 - sing * 1.2} M 12 -17.4 L 16.6 ${-16.8 + sing * 1.4}`} stroke="#141212" strokeWidth={1.1} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** A white egret (বক) standing in the paddy: slow steps, a long still watch, a quick neck strike now and then. */
const Egret: React.FC<{ x: number; y: number; s?: number; lf: number; seed?: number; flip?: boolean }> = ({ x, y, s = 1, lf, seed = 1, flip }) => {
  const T = lf + seed * 71;
  const P = 170 + seed * 23;
  const cyc = Math.floor(T / P);
  const t = T - cyc * P;
  const stepU = clamp((t - 20) / 26);
  const walkX = (cyc + sstep(stepU)) * 12;
  const legLift = Math.sin(Math.PI * stepU) * 9;
  const strike = t > 110 && t < 132 ? Math.sin(Math.PI * ((t - 110) / 22)) : 0;
  const look = 0.3 * noise1(T * 0.01, seed);
  const hx = lerp(20 + look * 6, 46, strike);
  const hy = lerp(-124, -60, strike);
  // slow forward wade (about 12 px a step every 7 s): over a whole scene it stays within a few steps of (x, y)
  const face = flip ? -1 : 1;
  const xx = x + face * (walkX - 60) * s;
  return (
    <g transform={`translate(${r1(xx)} ${r1(y)}) scale(${face * s} ${s})`}>
      <path d={`M -3 -56 L -4 0 M 4 -56 L ${6 + legLift * 0.4} ${-legLift}`} stroke="#2a2420" strokeWidth={2.4} strokeLinecap="round" />
      <ellipse cx={0} cy={-68} rx={23} ry={13} fill="#f6f4ec" stroke="#6a6458" strokeWidth={0.7} strokeOpacity={0.6} transform="rotate(-14 0 -68)" />
      <path d="M -20 -62 Q -6 -56 14 -64" stroke="#cfcabc" strokeWidth={2} fill="none" opacity={0.7} />
      <path d={`M 14 -76 C ${lerp(32, 40, strike)} ${lerp(-92, -70, strike)} ${lerp(2, 30, strike)} ${lerp(-106, -64, strike)} ${hx - 2} ${hy + 2}`} stroke="#f6f4ec" strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={`M 14 -76 C ${lerp(32, 40, strike)} ${lerp(-92, -70, strike)} ${lerp(2, 30, strike)} ${lerp(-106, -64, strike)} ${hx - 2} ${hy + 2}`} stroke="#8a8478" strokeWidth={0.6} fill="none" opacity={0.5} transform="translate(3 1)" />
      <ellipse cx={hx} cy={hy} rx={7.5} ry={5.2} fill="#f8f6ee" transform={`rotate(${r1(60 * strike)} ${r1(hx)} ${r1(hy)})`} />
      <circle cx={hx + 2} cy={hy - 1} r={1} fill="#2a1a10" />
      <path d={`M ${hx + 5} ${hy} L ${hx + 5 + lerp(18, 6, strike)} ${hy + lerp(3, 17, strike)}`} stroke="#e7b737" strokeWidth={3} strokeLinecap="round" />
    </g>
  );
};

/** Egrets flying in a loose line, slow deep wing beats, neck tucked, legs trailing (crosses `from` to `to`, looped). */
const EgretsFlying: React.FC<{ lf: number; from: { x: number; y: number }; to: { x: number; y: number }; period: number; phase?: number; count?: number; s?: number }> = ({
  lf,
  from,
  to,
  period,
  phase = 0,
  count = 3,
  s = 1,
}) => {
  const u = (((lf + phase) % period) + period) % period / period;
  const fade = sstep(u / 0.08) * (1 - sstep((u - 0.92) / 0.08));
  const dir = to.x < from.x ? -1 : 1;
  return (
    <g opacity={fade}>
      {Array.from({ length: count }, (_, i) => {
        const lag = i * 0.035;
        const v = clamp(u - lag);
        const px = lerp(from.x, to.x, v) + i * 34 * s * -dir;
        const py = lerp(from.y, to.y, v) + i * 16 * s + 6 * Math.sin(lf * 0.03 + i);
        const flap = Math.sin(lf * 0.21 + i * 1.3);
        const k = s * (1 - i * 0.08);
        return (
          <g key={i} transform={`translate(${r1(px)} ${r1(py)}) scale(${r1(dir * k * 100) / 100} ${r1(k * 100) / 100})`}>
            <path d={`M -4 0 Q -26 ${-14 * flap - 4} -44 ${-20 * flap} Q -24 ${-4 * flap + 4} -2 5 Z`} fill="#f6f4ec" stroke="#8a8478" strokeWidth={0.6} />
            <path d={`M 4 0 Q 22 ${-12 * flap - 3} 38 ${-18 * flap} Q 20 ${-3 * flap + 4} 2 5 Z`} fill="#ebe7dc" stroke="#8a8478" strokeWidth={0.6} />
            <ellipse cx={0} cy={2} rx={14} ry={5} fill="#f8f6ee" />
            <path d="M 12 1 Q 18 -4 22 1" stroke="#f8f6ee" strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d="M 23 1 L 31 2" stroke="#e7b737" strokeWidth={2} strokeLinecap="round" />
            <path d="M -13 3 L -30 6" stroke="#2a2420" strokeWidth={1.4} />
          </g>
        );
      })}
    </g>
  );
};

/** Paddy / tall grass along a ground line, blades leaning with travelling gusts (the wind wave reads across the field). */
const PaddyBand: React.FC<{ x0: number; x1: number; y: number; lf: number; s?: number; seed?: number; density?: number; colors?: string[] }> = ({
  x0,
  x1,
  y,
  lf,
  s = 1,
  seed = 7,
  density = 7,
  colors = ["#5d7d30", "#73933c", "#8eaa4c", "#a9bd5e", "#4f6e2a"],
}) => {
  const n = Math.round((x1 - x0) / (density * s));
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const h1 = hash(seed * 1.7 + i * 3.1);
        const h2 = hash(seed * 2.9 + i * 5.3);
        const px = x0 + ((i + h1) / n) * (x1 - x0);
        const py = y + (h2 - 0.5) * 10 * s;
        const H = (44 + h1 * 46) * s;
        const wind = 0.62 * Math.sin(px * 0.0055 - lf * 0.065) + 0.38 * noise1(lf * 0.02 + px * 0.004, seed);
        const lean = (h2 - 0.45) * H * 0.35 + (0.25 + wind * 0.3) * H * 0.4;
        const w = (1.8 + h2 * 1.3) * s;
        return (
          <path
            key={i}
            d={`M ${r1(px - w)} ${r1(py)} Q ${r1(px + lean * 0.3)} ${r1(py - H * 0.6)} ${r1(px + lean)} ${r1(py - H)} Q ${r1(px + lean * 0.3 + w * 0.5)} ${r1(py - H * 0.55)} ${r1(px + w)} ${r1(py)} Z`}
            fill={colors[i % colors.length]}
            opacity={0.95}
          />
        );
      })}
    </g>
  );
};

/** The brass thali's rice bed: grains spread by the far hand, a few dark stones, specks that shift as she works. */
const RiceBed: React.FC<{ x: number; y: number; spread: number; picked: number }> = ({ x, y, spread, picked }) => (
  <g>
    <ellipse cx={x + 2} cy={y - 4} rx={27} ry={6.6} fill="#efe5c8" stroke="#b49a62" strokeWidth={0.5} strokeOpacity={0.6} />
    <ellipse cx={x + 6 + spread * 0.4} cy={y - 5} rx={18} ry={4} fill="#f8f2df" opacity={0.85} />
    {Array.from({ length: 34 }, (_, i) => {
      const a = hash(i * 3.7) * Math.PI * 2;
      const r = Math.sqrt(hash(i * 5.1 + 2));
      const gx = x + 2 + Math.cos(a) * 25 * r + spread * 0.35 * (1 - r);
      const gy = y - 4 + Math.sin(a) * 5.6 * r;
      return <ellipse key={i} cx={r1(gx)} cy={r1(gy)} rx={1.3} ry={0.7} fill="#fffaf0" stroke="#9a8a60" strokeWidth={0.25} transform={`rotate(${r1(a * 57)} ${r1(gx)} ${r1(gy)})`} />;
    })}
    {/* the stones and husks still to pick: one fewer each time she flicks one out */}
    {Array.from({ length: 5 }, (_, i) => (i < 5 - (picked % 5) ? <circle key={i} cx={x - 8 + i * 6 + hash(i) * 3} cy={y - 4 + (hash(i * 2) - 0.5) * 4} r={0.9} fill="#6a5a48" /> : null))}
  </g>
);

/*
 * Yard dressing (veranda plate world px). The two baked close-up plates frame x 411-1149 / y 688-1104 (Shot 18,
 * Surendra) and x 751-1489 / y 594-1010 (Shot 21, Charu): everything here sits outside those windows, so the CU plates
 * still cut cleanly against the wides (and the yard props are skipped while a CU plate is on screen).
 */
const YardBack: React.FC<{ lf: number }> = ({ lf }) => (
  <g>
    {/* a flowering jaba by the plinth's left corner, marigolds in a bed along its foot */}
    <SwayCutout file={IMG.jaba} anchor={ANCH.jaba} x={118} y={1012} h={410} lf={lf} seed={11} amp={0.5} />
    <PondBankGroundCover lifeF={lf} patches={[{ x: 120, y: 1014, w: 190, s: 1, ferns: 1, flowers: 2, seed: 121 }]} />
    <Marigolds x={300} y={978} w={150} s={1} lf={lf} seed={13} n={4} />
    {/* earthen pots stacked by the veranda's end post */}
    <ContactShadow x={1526} y={880} rx={40} ry={6} opacity={0.3} />
    <GhibliCutout file={IMG.kolshi} anchor={ANCH.kolshi} x={1508} y={880} targetHeight={56} />
    <GhibliCutout file={IMG.kolshi} anchor={ANCH.kolshi} x={1546} y={877} targetHeight={44} />
    {/* a bamboo fence segment at the yard's right edge with a doel on its top */}
    <GhibliCutout file={IMG.fence} anchor={ANCH.fence} x={1890} y={1002} targetHeight={168} />
    <PondBankGroundCover lifeF={lf} patches={[{ x: 1890, y: 1004, w: 230, s: 1, ferns: 1, flowers: 1, seed: 131 }]} />
    <Doel x={1832} y={846} s={0.95} lf={lf} seed={3} />
  </g>
);

const YardFront: React.FC<{ lf: number }> = ({ lf }) => (
  <g>
    {/* the tulsi mancha in the yard, marigolds round its foot */}
    <ContactShadow x={1650} y={1024} rx={96} ry={14} opacity={0.32} castStretch={1.3} />
    <GhibliCutout file={IMG.tulsi} anchor={ANCH.tulsi} x={1640} y={1024} targetHeight={300} />
    <Marigolds x={1640} y={1034} w={220} s={0.9} lf={lf} seed={17} n={6} />
    <PondBankGroundCover lifeF={lf} patches={[{ x: 1640, y: 1038, w: 240, s: 0.9, ferns: 0, flowers: 2, seed: 141 }]} />
    {/* grass along the plinth's foot, outside the close-up windows */}
    <Verge pts={[[200, 968, 0.9], [400, 968, 0.9]]} lf={lf} seed={151} />
    <Verge pts={[[1500, 960, 0.85], [1580, 962, 0.85]]} lf={lf} seed={157} />
    {/* sparrows pecking in the near yard, a myna strolling on the left */}
    <Sparrow x={1330} y={1062} s={0.9} lifeF={lf} seed={4} />
    <Sparrow x={1388} y={1071} s={0.9} lifeF={lf} seed={9} flip />
    <Sparrow x={1262} y={1078} s={0.85} lifeF={lf} seed={15} />
    <Myna x={290} y={1074} s={0.9} lf={lf} seed={2} range={46} />
    {/* butterflies working the jaba, the marigold bed and the tulsi's marigolds */}
    <PondButterflies flowers={[{ x: 150, y: 770 }, { x: 310, y: 935 }, { x: 1610, y: 1000 }]} lifeF={lf} s={0.9} />
  </g>
);

/* ================================================================================================================ */
/* Scene                                                                                                             */
/* ================================================================================================================ */

type View = "yard" | "path" | "grove" | "field" | "river";
interface Shot3 extends Shot {
  view: View;
  /** cross-dissolve from the previous shot over this many frames (centred on nothing: starts at `from`) */
  dissolve?: number;
}

export const Scene03RewriteSixAndAlone: React.FC = () => {
  const f = useCurrentFrame();
  const lf = f;
  const marks = useS03YardMarks();
  const STEP = marks.balakSeat;
  const STAND = marks.balakStand;
  const SUREN = marks.suren;
  const CHARU_VER = marks.charu;
  const THALI = marks.thali;
  const DOOR_X = marks.doorX;
  const ag8 = span(SCENE_ID, "AG8_world_open");
  const l3a = span(SCENE_ID, "03a_Narrator_Six.wav");
  const l3b = span(SCENE_ID, "03b_Surendra_Scold.wav");
  const l3c = span(SCENE_ID, "03c_Narrator_Alone.wav");
  const l3d = span(SCENE_ID, "03d_Narrator_Places.wav");
  const p5 = span(SCENE_ID, "P5");
  const l3e = span(SCENE_ID, "03e_Charu_Relief.wav");

  // narration cues (CAM-13): camera keys and cuts ride the phrases
  const chupchap = ep05rPhraseLocal(SCENE_ID, "চুপচাপ ভাব", l3a.from + Math.round(l3a.frames * 0.6));
  const kajer = ep05rPhraseLocal(SCENE_ID, "কাজের কথায়", l3b.from + Math.round(l3b.frames * 0.23));
  const khali = ep05rPhraseLocal(SCENE_ID, "খালি খেয়াল", l3b.from + Math.round(l3b.frames * 0.6));
  const maro = ep05rPhraseLocal(SCENE_ID, "কখনো কখনো মারও", l3c.from + 58);
  const arEka = ep05rPhraseLocal(SCENE_ID, "আরও চুপচাপ", l3c.from + 140);
  const ekaBose = ep05rPhraseLocal(SCENE_ID, "একা, চুপটি", l3d.to - 90);
  // The three place pictures start DIS frames before their captions, so the dissolve is done when the line is on screen.
  const kola = ep05rCueLocal(SCENE_ID, "কলাবাগিচায়")?.from ?? l3d.from;
  const debdaru = ep05rCueLocal(SCENE_ID, "মাঠের শেষে")?.from ?? l3d.from + Math.round(l3d.frames * 0.29);
  const jam = ep05rCueLocal(SCENE_ID, "নদীর ধারে")?.from ?? l3d.from + Math.round(l3d.frames * 0.59);
  const notun = ep05rPhraseLocal(SCENE_ID, "নতুন কোনো", l3e.from + 70);
  const rokkhe = ep05rPhraseLocal(SCENE_ID, "তাতেই রক্ষে", l3e.to - 40);
  const DIS = 30;

  // Balak's yard exit and lane walk
  const standCut = l3b.to - 4;
  const turnA = standCut + 16;
  const exitWalk: ChildWalk = { start: turnA + 16, steps: 14, stepF: 12, stepLen: 74, swing: 7, lift: 8 };
  const laneWalk: ChildWalk = { start: maro - 6, steps: 40, stepF: 13, stepLen: 80, swing: 8, lift: 9 };

  const porchHead = (footY: number, drop = 0) => footY - 146 + drop;
  const SHOTS: Shot3[] = [
    { name: "AG8", from: ag8.from, view: "yard", cam: frameOn(960, 620, 1.0), note: "held wide, the yard in afternoon light" },
    {
      name: "Shot 17",
      from: l3a.from,
      view: "yard",
      cam: frameOn(960, 620, 1.0),
      push: { to: frameOn(STEP.x - 30, porchHead(STEP.y), 2.15), a: chupchap - 8, b: chupchap + 70 },
      note: "one slow push to Balak on 'চুপচাপ ভাব'",
    },
    { name: "Shot 18", from: l3b.from - 6, view: "yard", cam: frameOn(SUREN.x + 80, porchHead(SUREN.y), 2.6), note: "close on Surendra calling across the yard" },
    { name: "Shot 18 · reaction", from: khali - 2, view: "yard", cam: frameOn(STEP.x - 10, porchHead(STEP.y), 2.3), note: "Balak's eyes lower" },
    { name: "Shot 18 · he goes", from: standCut, view: "yard", cam: frameOn(980, 640, 1.08), note: "he turns and walks off along the veranda" },
    { name: "Shot 18 · the scolding", from: Math.max(l3c.from - 7, standCut + 12), view: "yard", cam: frameOn(STEP.x - 20, porchHead(STEP.y), 2.35), note: "close on Biru as the scolding is named" },
    {
      name: "Shot 19",
      from: maro - 8,
      view: "path",
      cam: frameOn(1560, 760, 1.15),
      push: { to: frameOn(1620, 770, 1.22), a: maro - 8, b: kola + 10 },
      note: "wide of the lane, Balak small, walking alone",
    },
    { name: "Shot 19 · alone", from: arEka - 7, view: "path", cam: frameOn(1680, 800, 1.7), note: "closer as the line says he grew quieter" },
    {
      name: "Shot 20a",
      from: kola - DIS,
      view: "grove",
      dissolve: DIS,
      cam: frameOn(GROVE_SEAT.x + 20, 650, 1.12),
      push: { to: frameOn(GROVE_SEAT.x + 10, 690, 1.2), a: kola - DIS, b: debdaru - DIS },
      note: "(a) the banana grove",
    },
    {
      name: "Shot 20b",
      from: debdaru - DIS,
      view: "field",
      dissolve: DIS,
      cam: frameOn(1130, 640, 1.1),
      push: { to: frameOn(1170, 646, 1.16), a: debdaru - DIS, b: jam - DIS },
      note: "(b) the field's end under the big tree",
    },
    {
      name: "Shot 20c · P5",
      from: jam - DIS,
      view: "river",
      dissolve: DIS,
      cam: frameOn(1000, 640, 1.06),
      push: { to: frameOn(RIVER_SEAT.x - 30, 760, 1.75), a: Math.max(ekaBose - 8, jam), b: p5.to },
      note: "(c) the jam tree by the river; P5 holds",
    },
    { name: "Shot 21 · P6", from: l3e.from - 6, view: "yard", cam: frameOn(CHARU_VER.x + 20, porchHead(CHARU_VER.y), 2.6), note: "close on Charu over the thali" },
  ];

  /* ---------------------------------------------------------------- characters ---------------------------------------------------------------- */

  // Charu along the veranda with the kolshi, into the house (AG8 / 03a)
  const charuWalk: WalkOpts = {
    start: 6,
    dur: Math.max(120, Math.round(l3a.from + l3a.frames * 0.42) - 6),
    fromX: 1280,
    toX: DOOR_X,
    scale: K_VER,
    height: EP05R_CAST.charu.height,
    seed: EP05R_CAST.charu.seed,
    flip: false,
    stopIn: 14,
  };
  const charuInDoor = charuWalk.start + charuWalk.dur;
  const charuWalkOpacity = 1 - smooth((f - (charuInDoor - 10)) / 14);

  // Surendra comes into the yard from the left near the end of 03a (unseen in the push), then calls (03b)
  const surWalk: WalkOpts = {
    start: l3a.to - 92,
    dur: 86,
    fromX: SUREN.x - 640,
    toX: SUREN.x,
    scale: K_YARD,
    height: EP05R_CAST.surendra.height,
    seed: EP05R_CAST.surendra.seed,
    stopIn: 12,
  };
  const surSigh = sighCurve(l3b.to + 30, 24, 48, 4);
  const surActing = (fr: number): Partial<Pose> => {
    if (fr < surWalk.start + surWalk.dur) return walkPose(fr, surWalk);
    const scoldW = smooth((fr - (l3b.from - 8)) / 10) * (1 - smooth((fr - (l3b.to + 30)) / 20));
    // "এই বীরু!": near (left, -1) arm out, palm up, beckoning (the fingers curl twice)
    const beckon = smooth((fr - (l3b.from - 8)) / 11) * (1 - smooth((fr - (kajer - 6)) / 10));
    const curl = beckon * Math.max(0, Math.sin((fr - l3b.from) * 0.42));
    // "কাজের কথায় মন নেই—": fists to the hips
    const hips = smooth((fr - (kajer - 4)) / 9) * (1 - smooth((fr - (khali + 2)) / 8)) + 0.75 * smooth((fr - (l3b.to + 6)) / 14);
    // "খালি খেয়াল আর দুষ্টুমি!": the near hand flung up, then a slow head shake
    const thr = throwUpPulse(fr, khali + 2, 12);
    const shake = headShake(fr, khali + 24, 40, 0.22) + headShake(fr, l3b.to + 30, 50, 0.16);
    // he turns away after Balak goes (18b)
    const away = smooth((fr - (exitWalk.start + 20)) / 16);
    const p: Partial<Pose> = {
      bodyTurn: lerp(0.7, 0.2, away),
      ...(scoldW > 0.01 ? GESTURES6.scold : {}),
      lean: lerp(0, 5 + 2 * hips + 2 * beckon, scoldW) - 2 * away,
      headTurn: shake + 0.04 * Math.sin(fr * 0.031),
      headNod: lerp(0, -2, scoldW) + 3 * away,
      reach: -beckon,
      reachUp: 1 - 0.35 * curl,
      lHand: beckon > 0.3 ? (curl > 0.5 ? "relaxed" : "open") : thr > 0.2 ? "open" : "relaxed",
      hips: clamp(hips) * (1 - thr),
      throwUp: -thr,
      brow: scoldW > 0.01 ? -0.15 + 0.5 * thr : 0.1,
      smile: 0,
    };
    return p;
  };
  const surReach = (fr: number) => ({ x: SUREN.x + 66, y: SUREN.y - 252 - 7 * Math.max(0, Math.sin((fr - l3b.from) * 0.42)) });

  // Charu kneeling at the thali (03e + P6): picking stones out of rice. The far hand spreads the grains in slow strokes;
  // the near hand hovers over them, dips, pinches a stone, carries it to the rim and flicks it aside onto a little heap
  // by her knee. Picks vary in length; every fourth beat she stops, rests the near hand on the rim and glances up. On her
  // line she stops, looks toward the grove (screen right), a relieved half-sigh and a half smile, then back to the rice.
  // All positions are continuous eased curves (no snaps); the work rhythm runs on the scene frame (life goes on in P6).
  const lineLook = (fr: number) => sstep((fr - (l3e.from - 2)) / 10) * (1 - sstep((fr - (notun - 8)) / 14));
  const charuSigh = sighCurve(l3e.from + 2, 22, 52, 4);
  const PICK_T0 = l3e.from - 120;
  const RIM = { x: THALI.x - 27, y: THALI.y - 6 };
  const FLICK = { x: THALI.x - 33, y: THALI.y - 11 };
  const HEAP = { x: THALI.x - 50, y: THALI.y + 8 };
  const hoverAt = (k: number) => ({ x: THALI.x - 6 + (hash(k * 5.17 + 2) - 0.5) * 20, y: THALI.y - 8 + (hash(k * 3.3 + 9) - 0.5) * 3 });
  type PickState = { near: { x: number; y: number }; hand: HandShape; rest: number; k: number; pebble: { x: number; y: number } | null };
  const pickAt = (fr: number): PickState => {
    const u0 = Math.max(fr, PICK_T0);
    let t = PICK_T0;
    for (let k = 0; k < 200; k++) {
      const rest = k % 4 === 2;
      const dur = rest ? 30 + Math.round(hash(k * 7.7) * 18) : 30 + Math.round(hash(k * 9.1 + 1) * 16);
      if (u0 >= t + dur) {
        t += dur;
        continue;
      }
      const u = u0 - t;
      const A = hoverAt(k);
      const B = hoverAt(k + 1);
      if (rest) {
        const inU = sstep(u / 8);
        const outU = sstep((u - (dur - 9)) / 9);
        const p = outU > 0 ? { x: lerp(RIM.x, B.x, outU), y: lerp(RIM.y, B.y, outU) } : { x: lerp(A.x, RIM.x, inU), y: lerp(A.y, RIM.y, inU) };
        return { near: p, hand: "relaxed", rest: inU * (1 - outU), k, pebble: null };
      }
      const t1 = dur * 0.34;
      const t2 = dur * 0.48;
      const t3 = dur * 0.72;
      const t4 = dur * 0.8;
      if (u < t1) {
        // fingers searching through the grains: small loops that start and end on the hover point
        const e = Math.sin((Math.PI * u) / t1);
        return { near: { x: A.x + 6 * Math.sin(u * 0.42) * e, y: A.y + 1.4 * Math.sin(u * 0.84) * e }, hand: "relaxed", rest: 0, k, pebble: null };
      }
      if (u < t2) {
        const v = (u - t1) / (t2 - t1);
        return { near: { x: A.x, y: A.y + 4.5 * Math.sin(Math.PI * v) }, hand: v > 0.5 ? "hold" : "relaxed", rest: 0, k, pebble: null };
      }
      if (u < t3) {
        const v = sstep((u - t2) / (t3 - t2));
        const p = { x: lerp(A.x, FLICK.x, v), y: lerp(A.y, FLICK.y, v) - 9 * Math.sin(Math.PI * v) };
        return { near: p, hand: "hold", rest: 0, k, pebble: { x: p.x + 3, y: p.y + 4 } };
      }
      if (u < t4) {
        const v = (u - t3) / (t4 - t3);
        const p = { x: FLICK.x - 8 * EASE.out(v), y: FLICK.y + 2 * v };
        const rel = clamp((v - 0.3) / 0.7);
        const pb = rel <= 0 ? { x: p.x + 3, y: p.y + 4 } : null;
        return { near: p, hand: v > 0.25 ? "open" : "hold", rest: 0, k, pebble: pb };
      }
      const v = sstep((u - t4) / (dur - t4));
      return { near: { x: lerp(FLICK.x - 8, B.x, v), y: lerp(FLICK.y + 2, B.y, v) - 4 * Math.sin(Math.PI * v) }, hand: "relaxed", rest: 0, k, pebble: null };
    }
    return { near: hoverAt(0), hand: "relaxed", rest: 0, k: 0, pebble: null };
  };
  /** The stone in flight after the flick (released at 30 % of the flick), arcing onto the heap. */
  const flyingStone = (fr: number): { x: number; y: number } | null => {
    for (let back = 0; back <= 10; back++) {
      const st = pickAt(fr - back);
      const st0 = pickAt(fr - back - 1);
      if (st0.pebble && !st.pebble && st.hand !== "relaxed" && st.k === st0.k) {
        const v = back / 9;
        if (v > 1) return null;
        const from = { x: st0.pebble.x, y: st0.pebble.y };
        const to = { x: HEAP.x + (hash(st.k) - 0.5) * 10, y: HEAP.y + (hash(st.k * 3) - 0.5) * 3 };
        return { x: lerp(from.x, to.x, v), y: lerp(from.y, to.y, v) - 10 * Math.sin(Math.PI * v) };
      }
    }
    return null;
  };
  const charuWork = (fr: number) => {
    const lk = lineLook(fr);
    const pk = pickAt(fr);
    const glance = Math.max(lk, pk.rest);
    return { lk, pk, glance, work: (1 - lk) * (1 - 0.85 * pk.rest) };
  };
  const charuActing = (fr: number): Partial<Pose> => {
    const { lk, pk, glance } = charuWork(fr);
    // the small glance in a rest beat: up and a little toward the yard, eyes first, the head following
    const g = pk.rest * (1 - lk);
    return {
      kneel: 1,
      bodyTurn: 0.3,
      lean: lerp(16, 7, glance) + 1.2 * Math.sin(fr * 0.11) * (1 - glance),
      headNod: lerp(9, -1, lk) - 5 * g,
      headTurn: 0.04 + 0.28 * lk + 0.08 * g + headShake(fr, rokkhe, 30, 0.1),
      eyeX: 0.55 * lk + 0.25 * g,
      eyeY: 0.55 * (1 - glance) - 0.1 * g,
      hold: 1,
      reach: -1,
      reachUp: 0,
      lHand: pk.hand,
      rHand: "open",
      smile: 0.08 + 0.3 * sstep((fr - (l3e.from + 20)) / 20) + 0.06 * g,
      brow: 0.25,
      browTilt: 0.35 * lk,
    };
  };
  // the far hand spreads the grains in slow strokes (stills in a rest or on the line)
  const spreadAt = (fr: number) => {
    const { work } = charuWork(fr);
    return { x: THALI.x + 12 + 8 * Math.sin(fr * 0.07) * work, y: THALI.y - 8 + 1.5 * Math.cos(fr * 0.14) * work };
  };
  const pickReach = (fr: number) => {
    const { lk, pk } = charuWork(fr);
    return { x: lerp(pk.near.x, RIM.x, lk), y: lerp(pk.near.y, RIM.y, lk) };
  };

  /* ---------------------------------------------------------------- views ---------------------------------------------------------------- */

  const drawYard = (fr: number, cam: Cam, shotName: string) => {
    const balakSeated = fr < standCut;
    const lookUpPose = fr < l3b.from - 2;
    const toFather = smooth((fr - (l3b.from + 2)) / 10);
    const eyesDown = 0.8 * smooth((fr - (khali + 6)) / 22);
    const sm = 0.12 * (1 - smooth((fr - l3b.from) / 10));
    // the standing exit: face his father (flipped), turn front, then away to the right and walk
    const turnU = smooth((fr - turnA) / 14);
    const standFlip = turnU < 0.5;
    const yaw = standFlip ? lerp(0.75, 0, turnU * 2) : lerp(0, 1, (turnU - 0.5) * 2);
    const exitX = STAND.x + BALAK_STAND_S * walkD(exitWalk, fr);
    const charuMouth = roleMouth(SCENE_ID, "charu", fr);
    const surMouth = roleMouth(SCENE_ID, "surendra", fr);
    const surX = fr < surWalk.start + surWalk.dur ? walkTravel(fr, surWalk).bodyX : SUREN.x;
    const showCharuWalk = fr < charuInDoor + 6;
    const showCharuThali = fr >= l3e.from - 6;
    const cuOn = S03_CU_DETAILS.some((d) => d.match(shotName) && cuDetailActive(cam.zoom, d.zoom));
    return (
      <>
        {!cuOn && <PaintedPlate href="images/ghibli_ep06/ujanchar_veranda_back.png" />}
        <GhibliLayer depth={1}>
          <GhibliCharFilterDefs f={fr} />
          {!cuOn && <GhibliCloudShadows region={{ x: -240, y: marks.porch - 10, w: 2400, h: 340 }} lifeF={lf} speed={0.35} count={2} opacity={0.1} />}
          {!cuOn && <YardBack lf={lf} />}
          {!cuOn && <WashingLine lf={lf} />}
          {/* Charu on the veranda with the kolshi, going in at the door */}
          {showCharuWalk && (
            <Ep05Person
              cast={EP05R_CAST.charu}
              f={fr}
              lifeF={lf}
              x={walkTravel(fr, charuWalk).bodyX}
              y={CHARU_VER.y}
              scale={K_VER}
              light={LIGHT}
              opacity={charuWalkOpacity}
              shadow={charuWalkOpacity > 0.5}
              props={{ kolshi: makeKolshiProp({ facing: -1 }) }}
              acting={(q) => ({ ...kolshiWalkPose(q, charuWalk), smile: 0.1 })}
              mouth={() => mouthFromRms(charuMouth, fr)}
            />
          )}
          {/* Charu kneeling at the thali (03e): the thali and its rice first, so her hands work over the grains */}
          {showCharuThali && (() => {
            const pk = pickAt(fr);
            const stone = flyingStone(fr);
            const sp = spreadAt(fr).x - (THALI.x + 12);
            return (
              <>
                <ellipse cx={THALI.x + 2} cy={THALI.y + 3} rx={40} ry={9} fill="#3b2a1c" opacity={0.22} />
                <image href={staticFile("images/ghibli_ep06/prop_brass_thali.png")} x={THALI.x - 37} y={THALI.y - 13} width={74} height={26} preserveAspectRatio="none" />
                <RiceBed x={THALI.x} y={THALI.y} spread={sp} picked={pk.k} />
                {/* the little heap of stones and husks she has flicked out, by her knee */}
                {Array.from({ length: 7 }, (_, i) => (
                  <ellipse key={i} cx={HEAP.x + (hash(i * 4.1) - 0.5) * 12} cy={HEAP.y + (hash(i * 2.3) - 0.5) * 3} rx={1.4} ry={1} fill={i % 3 ? "#6a5a48" : "#b39a62"} />
                ))}
                <Ep05Person
                  cast={EP05R_CAST.charu}
                  f={fr}
                  lifeF={lf}
                  x={CHARU_VER.x}
                  y={CHARU_VER.y}
                  scale={K_VER}
                  light={LIGHT}
                  sitStyle="kneel"
                  acting={charuActing}
                  holdAt={spreadAt}
                  reachAt={pickReach}
                  reachExact
                  sigh={charuSigh}
                  mouth={() => mouthFromRms(charuMouth, fr)}
                  talk={() => charuMouth}
                />
                {pk.pebble && <circle cx={pk.pebble.x} cy={pk.pebble.y} r={1.3} fill="#5a4a3a" />}
                {stone && <circle cx={stone.x} cy={stone.y} r={1.3} fill="#5a4a3a" />}
              </>
            );
          })()}
          {/* Balak */}
          {balakSeated ? (
            <Ep05SeatedBalak
              x={STEP.x}
              y={STEP.y}
              s={BALAK_SEAT_S}
              f={fr}
              lifeF={lf}
              flip
              pose={lookUpPose ? "lookUp" : "sitCross"}
              prevPose={lookUpPose ? undefined : "lookUp"}
              poseStart={lookUpPose ? 0 : l3b.from - 2}
              expression={fr < l3b.from ? "serene" : "thoughtful"}
              expressionStart={l3b.from}
              face={{ lookX: 0.35 * toFather * (1 - eyesDown), smile: sm, eyesDown }}
              sigh={sighCurve(khali + 26, 26, 46, 3)}
              zoom={cam.zoom}
            />
          ) : (
            fr < maro && (
              <Ep05StandingBalak
                x={exitX}
                y={STAND.y}
                s={BALAK_STAND_S}
                f={fr}
                lifeF={lf}
                flip={standFlip}
                yaw={yaw}
                pose="standScolded"
                expression="thoughtful"
                face={{ eyesDown: 0.6, smile: 0 }}
                legDrive={walkDrive(exitWalk, fr)}
                zoom={cam.zoom}
              />
            )
          )}
          {/* Surendra in the yard */}
          {fr >= surWalk.start && fr < maro && (
            <Ep05Person
              cast={EP05R_CAST.surendra}
              f={fr}
              lifeF={lf}
              x={surX}
              y={SUREN.y}
              scale={K_YARD}
              light={LIGHT}
              acting={surActing}
              reachAt={surReach}
              sigh={surSigh}
              mouth={() => mouthFromRms(surMouth, fr)}
              talk={() => surMouth}
            />
          )}
          {/* a hen pecking her way across the near yard (out of Charu's medium) */}
          {fr < l3e.from - 6 && <Hen
            x={1460}
            y={1000}
            s={K_YARD}
            lifeF={lf}
            variant={0}
            seed={5}
            path={[
              { f: 0, x: 1560, y: 1004 },
              { f: 150, x: 1420, y: 996 },
              { f: 420, x: 1300, y: 1008 },
              { f: 900, x: 1180, y: 1000 },
              { f: 1600, x: 1080, y: 1010 },
            ]}
          />}
          {!cuOn && <YardFront lf={lf} />}
        </GhibliLayer>
        {/* foreground marigolds and grass at the frame corners: they slide off as the camera pushes in (push-through) */}
        {!cuOn && cam.zoom < 1.7 && (
          <GhibliLayer depth={1.22} opacity={1 - sstep((cam.zoom - 1.25) / 0.4)}>
            <PondBankGroundCover
              lifeF={lf}
              shadows={false}
              patches={[
                { x: 70, y: 1205, w: 300, s: 2.2, ferns: 2, flowers: 3, seed: 401 },
                { x: 1880, y: 1210, w: 320, s: 2.3, ferns: 2, flowers: 2, seed: 409 },
              ]}
            />
            <Marigolds x={150} y={1212} w={170} s={1.9} lf={lf} seed={41} n={3} />
            <Marigolds x={1790} y={1215} w={150} s={2} lf={lf} seed={47} n={3} />
          </GhibliLayer>
        )}
        <GhibliLayer depth={1}>
          <GhibliBirdFlock f={fr} start={ag8.from + 4} dur={190} from={{ x: 2050, y: 150 }} to={{ x: 700, y: 70 }} count={5} s={0.55} lifeF={lf} />
          <GhibliAtmosphericHaze f={lf} intensity={0.55} seed={71} />
        </GhibliLayer>
        <GhibliGrade warmth={0.32} vignette={0.32} paperOpacity={0.2} bloomAt={[22, 14]} />
      </>
    );
  };

  const drawPath = (fr: number, cam: Cam) => {
    const D = walkD(laneWalk, fr);
    const s = EP05R_SCALE.standingBalak.s * K_LANE;
    const x = LANE.x0 + s * D;
    const h = 265 * K_LANE;
    const stepPh = Math.sin(((fr - laneWalk.start) / laneWalk.stepF) * Math.PI);
    // the leaf: blown across the lane on a gust, tumbling, settling
    const leafU = clamp((fr - (maro + 20)) / 120);
    const leafX = lerp(-120, 1500, EASE.out(leafU));
    const leafY = 1004 + 30 * leafU - 26 * Math.abs(Math.sin(leafU * 9)) * (1 - leafU);
    return (
      <>
        <PaintedPlate href="images/ghibli_ep06/village_lane_back.png" />
        <GhibliLayer depth={1}>
          <GhibliCharFilterDefs f={fr} />
          {/* the bare earth beside the lane greens over: soft grass washes under the verges (the lane itself stays earth) */}
          <GreenWash id="s03-lane-wash-l" pts={[[480, 1215], [480, 1100], [673, 1142], [1000, 1020], [1203, 942], [1300, 912], [1262, 985], [1015, 1132], [880, 1215]]} opacity={0.55} />
          <GreenWash id="s03-lane-wash-r" pts={[[1612, 952], [1998, 944], [2160, 962], [2160, 1006], [1950, 1010], [1700, 1000], [1630, 984]]} opacity={0.5} blur={10} />
          <GhibliDappledLight region={{ x: 980, y: 930, w: 980, h: 170 }} lifeF={lf} intensity={0.38} squash={0.34} />
          <GhibliCloudShadows region={{ x: -240, y: 840, w: 2400, h: 380 }} lifeF={lf} speed={0.4} count={2} opacity={0.12} />
          {/* flowering shrubs at the fences: a jaba at the right fence's corner, a jhumko at the left fence's far end */}
          <SwayCutout file={IMG.jhumko} anchor={ANCH.jhumko} x={1170} y={952} h={236} lf={lf} seed={21} amp={0.6} />
          <SwayCutout file={IMG.jaba} anchor={ANCH.jaba} x={2066} y={978} h={330} lf={lf} seed={23} amp={0.5} />
          {/* creepers in flower along the fences' top rails */}
          <FlowerCreeper pts={[[1664, 694], [1720, 680], [1790, 688], [1860, 674], [1930, 682], [2000, 676]]} lf={lf} s={1.05} seed={5} kind="aparajita" />
          <FlowerCreeper pts={[[1270, 796], [1330, 780], [1400, 770]]} lf={lf} s={0.7} seed={9} kind="jaba" />
          {/* grass verges along both edges of the lane, scale falling off toward its far end */}
          <Verge pts={[[560, 1188, 1.5], [800, 1096, 1.25], [1050, 1004, 0.9], [1240, 938, 0.6], [1320, 902, 0.48], [1440, 856, 0.36], [1520, 822, 0.28]]} lf={lf} seed={201} ferns={1} flowers={3} />
          <Verge pts={[[1650, 816, 0.3], [1630, 870, 0.4], [1628, 935, 0.52], [1760, 968, 0.68], [1960, 980, 0.84], [2150, 992, 0.95]]} lf={lf} seed={211} ferns={1} flowers={3} />
          {/* birds: a doel on the right fence, sparrows on the lane behind him, a myna further along */}
          <Doel x={1832} y={669} s={0.7} lf={lf} seed={5} />
          <Sparrow x={1352} y={1004} s={0.72} lifeF={lf} seed={6} />
          <Sparrow x={1398} y={1012} s={0.72} lifeF={lf} seed={12} flip />
          <Myna x={1468} y={934} s={0.58} lf={lf} seed={4} range={30} />
          <PondButterflies flowers={[{ x: 2010, y: 850 }, { x: 1215, y: 840 }]} lifeF={lf} s={0.8} />
          <LongShadow x={x} y={LANE.y} h={h} step={2 * stepPh} />
          <Ep05StandingBalak
            x={x}
            y={LANE.y}
            s={s}
            f={fr}
            lifeF={lf}
            pose="standQuiet"
            expression="thoughtful"
            face={{ eyesDown: 0.45, smile: 0.04 }}
            legDrive={walkDrive(laneWalk, fr)}
            zoom={cam.zoom}
          />
          {leafU > 0 && leafU < 1 && <Ep05MangoLeaf x={leafX} y={leafY} s={0.9} rot={leafU * 900} twirl={leafU * 5} />}
          {/* near grass over the bottom corners (never over the lane where he walks) */}
          <Verge pts={[[480, 1214, 1.7], [760, 1206, 1.7]]} lf={lf} seed={221} ferns={2} flowers={2} />
          <Verge pts={[[1990, 1186, 1.5], [2160, 1180, 1.6]]} lf={lf} seed={227} ferns={1} flowers={2} />
        </GhibliLayer>
        <GhibliLayer depth={1}>
          <GhibliBirdFlock f={fr} start={maro + 30} dur={240} from={{ x: 2000, y: 400 }} to={{ x: 1000, y: 300 }} count={4} s={0.5} lifeF={lf} />
          <GhibliAtmosphericHaze f={lf} intensity={0.62} seed={73} />
        </GhibliLayer>
        <GhibliGrade warmth={0.3} vignette={0.34} paperOpacity={0.2} bloomAt={[18, 12]} />
      </>
    );
  };

  /*
   * (a) The banana grove: sky, a far tree line, then banana clumps in three depth rows (far ~300 px tall and hazed,
   * mid ~470, near ~860 framing the edges), scale falling off with distance, each swaying about its own base. One
   * continuous floor: three bands of the grove grass painting, foreshortened more with distance, feathered into each
   * other and hidden at the top behind the far row, so there is no hard top edge. Balak sits in the clearing between
   * the rows with grass over his base; shafts of light fall through the leaves.
   */
  const drawGrove = (fr: number, cam: Cam) => {
    const B = GROVE_SEAT;
    const FAR_Y = 655;
    const MID_Y = 778;
    const NEAR_Y = 990;
    const far = [-140, 90, 310, 540, 760, 980, 1200, 1430, 1650, 1880, 2110];
    const mid = [70, 420, 1560, 1910];
    // scattered tufts: depth y from just in front of the far row to the near floor, scale growing with depth
    const groveTufts: PondCoverPatch[] = Array.from({ length: 30 }, (_, i) => {
      const y = lerp(672, 960, Math.pow(hash(i * 4.7 + 1), 1.4));
      const sc = clamp((y - 520) / 440, 0.3, 1.1);
      const x = lerp(-200, 2140, (i + hash(i * 2.9)) / 30);
      return { x, y, w: 110 * sc, s: sc * 0.9, ferns: hash(i * 6.1) > 0.7 ? 1 : 0, flowers: hash(i * 8.3) > 0.5 ? 2 : 0, seed: 300 + i * 3 };
    }).filter((q) => Math.abs(q.x - GROVE_SEAT.x) > 140 || q.y < GROVE_SEAT.y - 60);
    // the leaf-free middle of the grove floor painting (its ends carry two big banana leaves)
    const floorBand = (key: string, x: number, y: number, w: number, h: number, maskId?: string) => {
      const sliceW = w / 0.36;
      return (
        <g key={key} mask={maskId ? `url(#${maskId})` : undefined}>
          <svg x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" overflow="hidden">
            <image href={staticFile(IMG.groveFloor)} x={-sliceW * 0.31} y={0} width={sliceW} height={h} preserveAspectRatio="none" />
          </svg>
        </g>
      );
    };
    return (
      <>
        <PaintedPlate href={IMG.sky} />
        <GhibliLayer depth={1}>
          <defs>
            <filter id="s03-haze-far" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="0.6 0 0 0 0.33  0 0.62 0 0 0.32  0 0 0.58 0 0.26  0 0 0 1 0" />
            </filter>
            <filter id="s03-haze-mid" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="0.84 0 0 0 0.13  0 0.85 0 0 0.13  0 0 0.82 0 0.1  0 0 0 1 0" />
            </filter>
            <linearGradient id="s03-floor-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity={0} />
              <stop offset="0.3" stopColor="#fff" stopOpacity={1} />
              <stop offset="1" stopColor="#fff" stopOpacity={1} />
            </linearGradient>
            <mask id="s03-floor-mid" maskContentUnits="userSpaceOnUse">
              <rect x={-240} y={640} width={2400} height={360} fill="url(#s03-floor-fade)" />
            </mask>
            <mask id="s03-floor-near" maskContentUnits="userSpaceOnUse">
              <rect x={-240} y={770} width={2400} height={460} fill="url(#s03-floor-fade)" />
            </mask>
            <linearGradient id="s03-floor-air" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f3e2b4" stopOpacity={0.55} />
              <stop offset="0.35" stopColor="#f3e2b4" stopOpacity={0.12} />
              <stop offset="1" stopColor="#2c3a1a" stopOpacity={0.22} />
            </linearGradient>
          </defs>
          {/* the far tree line and the floor under everything */}
          <image href={staticFile(IMG.farTrees)} x={-440} y={330} width={2800} height={315} preserveAspectRatio="none" filter="url(#s03-haze-far)" />
          <rect x={-240} y={560} width={2400} height={660} fill="#8fa458" />
          {floorBand("far1", -240, 585, 1200, 150)}
          {floorBand("far2", 960, 585, 1200, 150)}
          {floorBand("mid", -240, 640, 2400, 360, "s03-floor-mid")}
          {floorBand("near", -240, 770, 2400, 460, "s03-floor-near")}
          <rect x={-240} y={560} width={2400} height={660} fill="url(#s03-floor-air)" />
          {/* receding tufts and weeds scattered over the floor, smaller toward the far row */}
          <PondBankGroundCover lifeF={lf} shadows={false} patches={groveTufts.filter((q) => q.y < MID_Y)} />
          {/* far row (hazed), then the mid row; every clump rooted with its own contact shadow and grass */}
          {far.map((x, i) => (
            <g key={`f${i}`}>
              <ellipse cx={x} cy={FAR_Y + 2 + (i % 3) * 4} rx={110} ry={9} fill="#3a4a22" opacity={0.18} />
              <SwayCutout
                file={i % 2 ? IMG.bananaWide : IMG.banana}
                anchor={i % 2 ? ANCH.bananaWide : ANCH.banana}
                x={x}
                y={FAR_Y + (i % 3) * 4}
                h={(i % 2 ? 250 : 300) + hash(i * 3.3) * 40}
                lf={lf}
                seed={40 + i}
                amp={0.45}
                filter="url(#s03-haze-far)"
                flip={i % 3 === 1}
              />
            </g>
          ))}
          <PondBankGroundCover lifeF={lf} shadows={false} patches={far.map((x, i) => ({ x: x + 10, y: FAR_Y + 6 + (i % 3) * 4, w: 150, s: 0.42, ferns: 0, flowers: 1, seed: 311 + i }))} />
          <GhibliDappledLight region={{ x: -100, y: 700, w: 2100, h: 160 }} lifeF={lf} intensity={0.32} squash={0.3} />
          {mid.map((x, i) => (
            <g key={`m${i}`}>
              <ContactShadow x={x} y={MID_Y + i * 6} rx={130} ry={13} opacity={0.26} castStretch={1.3} />
              <SwayCutout
                file={i % 2 ? IMG.banana : IMG.bananaWide}
                anchor={i % 2 ? ANCH.banana : ANCH.bananaWide}
                x={x}
                y={MID_Y + i * 6}
                h={i % 2 ? 480 : 430}
                lf={lf}
                seed={60 + i}
                amp={0.6}
                filter="url(#s03-haze-mid)"
                flip={i === 2}
              />
              <PondBankGroundCover lifeF={lf} shadows={false} patches={[{ x, y: MID_Y + i * 6 + 4, w: 230, s: 0.7, ferns: 1, flowers: 2, seed: 320 + i }]} />
            </g>
          ))}
          <PondBankGroundCover lifeF={lf} shadows={false} patches={groveTufts.filter((q) => q.y >= MID_Y)} />
        </GhibliLayer>
        <GhibliLayer depth={1}>
          <GhibliCharFilterDefs f={fr} dapple />
          <GhibliDappledLight region={{ x: B.x - 300, y: B.y - 46, w: 600, h: 100 }} lifeF={lf} intensity={0.42} squash={0.38} />
          <Ep05SeatedBalak x={B.x} y={B.y} s={B.s} f={fr} lifeF={lf} flip pose="sitCross" expression="serene" face={{ eyesDown: 0.35, smile: 0.1 }} zoom={cam.zoom} />
          {/* grass over his base, small flowers on either side for the two butterflies */}
          <PondBankGroundCover
            lifeF={lf}
            shadows={false}
            patches={[
              { x: B.x - 70, y: B.y + 8, w: 120, s: 0.8, ferns: 0, flowers: 2, seed: 341 },
              { x: B.x + 80, y: B.y + 10, w: 130, s: 0.8, ferns: 1, flowers: 2, seed: 347 },
            ]}
          />
          <GhibliGroundCover x={B.x} y={B.y + 6} w={260} lifeF={lf} s={0.9} preset="grove" part="front" />
          <PondButterflies flowers={[{ x: B.x - 150, y: B.y - 6 }, { x: B.x + 165, y: B.y - 2 }]} lifeF={lf} s={1.25} />
          {/* the near row framing the edges */}
          <ContactShadow x={90} y={NEAR_Y} rx={200} ry={20} opacity={0.3} castStretch={1.3} />
          <SwayCutout file={IMG.banana} anchor={ANCH.banana} x={90} y={NEAR_Y} h={860} lf={lf} seed={81} amp={0.8} />
          <ContactShadow x={1880} y={NEAR_Y + 10} rx={200} ry={20} opacity={0.3} castStretch={1.3} />
          <SwayCutout file={IMG.banana} anchor={ANCH.banana} x={1880} y={NEAR_Y + 10} h={880} lf={lf} seed={83} amp={0.8} flip />
          <PondBankGroundCover
            lifeF={lf}
            shadows={false}
            patches={[
              { x: 100, y: NEAR_Y + 6, w: 360, s: 1.3, ferns: 2, flowers: 3, seed: 351 },
              { x: 1870, y: NEAR_Y + 14, w: 360, s: 1.3, ferns: 2, flowers: 3, seed: 357 },
            ]}
          />
          {/* shafts of afternoon light through gaps in the leaves (sun upper left) */}
          <GhibliSunRays
            lifeF={lf}
            openings={[
              { x: 540, y: 300, w: 120, h: 50 },
              { x: 800, y: 250, w: 90, h: 40 },
              { x: 1270, y: 320, w: 100, h: 44 },
            ]}
            angle={74}
            length={820}
            intensity={0.75}
            motes={8}
            seed={7}
          />
        </GhibliLayer>
        <GhibliLayer depth={1.18}>
          <PondBankGroundCover
            lifeF={lf}
            shadows={false}
            patches={[
              { x: 160, y: 1235, w: 380, s: 2.3, ferns: 2, flowers: 3, seed: 361 },
              { x: 1800, y: 1240, w: 400, s: 2.4, ferns: 2, flowers: 2, seed: 367 },
            ]}
          />
        </GhibliLayer>
        <GhibliLayer depth={1}>
          <GhibliAtmosphericHaze f={lf} intensity={0.6} seed={67} />
        </GhibliLayer>
        <GhibliGrade warmth={0.24} vignette={0.34} paperOpacity={0.2} bloomAt={[30, 18]} />
      </>
    );
  };

  /*
   * (b) The field's end: the paddy runs up to a grass bund (আল) across the right of the frame; the debdaru stands on it
   * at the bund's own scale (Balak seated at K 0.56 there: a ~10 m tree, the top out of frame), its foot hidden in grass
   * and shrubs with a contact shadow and a cast shadow on the bund. Egrets in the paddy, egrets flying over, cloud
   * shadows, the near paddy leaning with travelling gusts.
   */
  const drawField = (fr: number, cam: Cam) => {
    const bundTop = (x: number) => BUND.y - 3 * Math.sin(x * 0.011) - 2 * Math.sin(x * 0.027 + 1);
    const bx = Array.from({ length: 28 }, (_, i) => lerp(BUND.x0, BUND.x1, i / 27));
    const topD = bx.map((x, i) => `${i ? "L" : "M"} ${r1(x)} ${r1(bundTop(x))}`).join(" ");
    const botD = [...bx].reverse().map((x) => `L ${r1(x)} ${r1(bundTop(x) + 22)}`).join(" ");
    return (
      <>
        <PaintedPlate href="images/ghibli_ep06/village_field_edge_back.png" />
        <GhibliLayer depth={1}>
          <ChilBird lf={lf} cx={760} cy={250} rx={170} ry={46} s={0.75} />
          <EgretsFlying lf={lf} from={{ x: 2150, y: 300 }} to={{ x: 200, y: 200 }} period={420} phase={-(debdaru - 40)} count={3} s={0.62} />
          <GhibliCloudShadows region={{ x: -240, y: 700, w: 2400, h: 520 }} lifeF={lf} speed={0.55} count={3} opacity={0.14} />
        </GhibliLayer>
        <GhibliLayer depth={1}>
          <GhibliCharFilterDefs f={fr} dapple />
          <defs>
            <linearGradient id="s03-bund" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8a9a4c" />
              <stop offset="0.45" stopColor="#7d8442" />
              <stop offset="1" stopColor="#6b5a34" />
            </linearGradient>
            <linearGradient id="s03-bund-fade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity={0} />
              <stop offset="0.12" stopColor="#fff" stopOpacity={1} />
              <stop offset="1" stopColor="#fff" stopOpacity={1} />
            </linearGradient>
            <mask id="s03-bund-mask" maskContentUnits="userSpaceOnUse">
              <rect x={BUND.x0} y={BUND.y - 40} width={BUND.x1 - BUND.x0} height={90} fill="url(#s03-bund-fade)" />
            </mask>
          </defs>
          {/* egrets wading in the paddy (their feet in the rice) */}
          <Egret x={430} y={826} s={0.42} lf={lf} seed={1} />
          <PaddyBand x0={380} x1={480} y={830} lf={lf} s={0.5} seed={11} density={5} />
          <Egret x={610} y={792} s={0.36} lf={lf} seed={2} flip />
          <PaddyBand x0={570} x1={650} y={796} lf={lf} s={0.42} seed={13} density={5} />
          <Egret x={1215} y={800} s={0.36} lf={lf} seed={3} />
          <PaddyBand x0={1180} x1={1250} y={804} lf={lf} s={0.42} seed={17} density={5} />
          {/* the bund: earth face, grassy top, feathered where it meets the path */}
          <g mask="url(#s03-bund-mask)">
            <path d={`${topD} ${botD} Z`} fill="url(#s03-bund)" />
            <path d={topD} stroke="#a7b468" strokeWidth={3} fill="none" opacity={0.6} />
          </g>
          <Verge pts={[[BUND.x0 + 60, BUND.y - 2, 0.42], [1300, BUND.y - 2, 0.5], [1700, BUND.y, 0.55], [2200, BUND.y - 2, 0.6]]} lf={lf} seed={401} ferns={0} flowers={2} />
          {/* the debdaru on the bund: contact shadow, cast shadow to the right (sun upper left), shrubs round its foot */}
          <ellipse cx={FIELD_TREE.x + 150} cy={FIELD_TREE.y + 4} rx={230} ry={14} fill="#2f3a1c" opacity={0.2} />
          <ContactShadow x={FIELD_TREE.x} y={FIELD_TREE.y} rx={70} ry={9} opacity={0.4} castStretch={1.4} />
          <SwayCutout file="images/ghibli_ep05/tree_debdaru_sketch.png" anchor={DEBDARU} x={FIELD_TREE.x} y={FIELD_TREE.y} h={FIELD_TREE.h} lf={lf} seed={91} amp={0.25} />
          <GhibliDappledLight region={{ x: FIELD_TREE.x - 330, y: FIELD_TREE.y - 26, w: 640, h: 60 }} lifeF={lf} intensity={0.42} squash={0.35} />
          <SwayCutout file={IMG.jhumko} anchor={ANCH.jhumko} x={FIELD_TREE.x + 92} y={FIELD_TREE.y + 4} h={150} lf={lf} seed={93} amp={0.7} />
          <SwayCutout file={IMG.jaba} anchor={ANCH.jaba} x={FIELD_TREE.x + 200} y={FIELD_TREE.y + 2} h={140} lf={lf} seed={95} amp={0.7} />
          <PondBankGroundCover
            lifeF={lf}
            patches={[
              { x: FIELD_TREE.x + 10, y: FIELD_TREE.y + 4, w: 200, s: 0.62, ferns: 2, flowers: 2, seed: 411 },
              { x: FIELD_TREE.x + 170, y: FIELD_TREE.y + 6, w: 180, s: 0.6, ferns: 1, flowers: 2, seed: 413 },
              { x: 1240, y: BUND.y + 2, w: 220, s: 0.55, ferns: 1, flowers: 2, seed: 417 },
              { x: 1960, y: BUND.y + 6, w: 260, s: 0.62, ferns: 1, flowers: 2, seed: 419 },
            ]}
          />
          <Ep05SeatedBalak x={FIELD_SEAT.x} y={FIELD_SEAT.y} s={FIELD_SEAT.s} f={fr} lifeF={lf} flip pose="sitCross" expression="serene" face={{ eyesDown: 0.25, smile: 0.08 }} zoom={cam.zoom} />
          <PondBankGroundCover lifeF={lf} shadows={false} patches={[{ x: FIELD_SEAT.x, y: FIELD_SEAT.y + 6, w: 120, s: 0.5, ferns: 0, flowers: 2, seed: 421 }]} />
          {/* the bund's front face half-hidden in paddy */}
          <PaddyBand x0={BUND.x0 + 40} x1={BUND.x1} y={BUND.y + 30} lf={lf} s={0.5} seed={23} density={6} />
          {/* the near paddy leaning in the gusts */}
          <PaddyBand x0={240} x1={2020} y={1070} lf={lf} s={1.1} seed={29} />
          <PaddyBand x0={240} x1={2020} y={1128} lf={lf} s={1.45} seed={31} density={6} />
        </GhibliLayer>
        <GhibliLayer depth={1}>
          <GhibliAtmosphericHaze f={lf} intensity={0.7} seed={79} />
        </GhibliLayer>
        <GhibliGrade warmth={0.3} vignette={0.34} paperOpacity={0.2} bloomAt={[20, 14]} />
      </>
    );
  };

  const drawRiver = (fr: number, cam: Cam) => (
    <>
      <RiverbankLiving f={fr} lifeF={lf} light="day" balak={RIVER_SEAT} tree={RIVER_TREE}>
        <path d={`M ${KF_PERCH.x + 2} ${KF_PERCH.y + 2} L ${KF_PERCH.x + 6} ${KF_PERCH.y + 92}`} stroke="#5a4028" strokeWidth={4} strokeLinecap="round" />
        <PondKingfisher f={fr} lifeF={lf} perch={KF_PERCH} target={KF_TARGET} diveAt={p5.from + 2} s={0.9} />
        <FallenJamun x={RIVER_SEAT.x - 92} y={RIVER_SEAT.y + 10} />
        <FallenJamun x={RIVER_SEAT.x + 120} y={RIVER_SEAT.y + 18} s={0.9} />
        <Ep05SeatedBalak x={RIVER_SEAT.x} y={RIVER_SEAT.y} s={RIVER_SEAT.s} f={fr} lifeF={lf} flip pose="sitCross" expression="serene" face={{ eyesDown: 0.15, smile: 0.12 }} zoom={cam.zoom} />
      </RiverbankLiving>
      <GhibliGrade warmth={0.36} vignette={0.36} paperOpacity={0.2} bloomAt={[30, 30]} />
    </>
  );

  const drawShot = (shot: Shot3, fr: number) => {
    const raw = camAt(fr, shot);
    const cam = plateKeep({ ...raw, focus: 1, dof: 0 }, PLATE_RECT);
    const cu = shot.view === "yard" ? S03_CU_DETAILS.find((d) => d.match(shot.name) && cuDetailActive(cam.zoom, d.zoom)) : undefined;
    const body =
      shot.view === "yard"
        ? drawYard(fr, cam, shot.name)
        : shot.view === "path"
          ? drawPath(fr, cam)
          : shot.view === "grove"
            ? drawGrove(fr, cam)
            : shot.view === "field"
              ? drawField(fr, cam)
              : drawRiver(fr, cam);
    return (
      <AbsoluteFill style={{ background: "#e6cfa4", overflow: "hidden" }}>
        <GhibliStage cam={cam} background="#e6cfa4" stable={Boolean(cu)}>
          <GhibliPreload files={PRELOAD} />
          {cu ? <CuDetailScreen href={cu.href} /> : null}
          {body}
        </GhibliStage>
        {(shot.view === "yard" || shot.view === "path") && <WarmWash amount={0.08} />}
      </AbsoluteFill>
    );
  };

  const shot = shotAt(f, SHOTS) as Shot3;
  const idx = SHOTS.indexOf(shot);
  const prev = idx > 0 ? SHOTS[idx - 1] : null;
  const dis = shot.dissolve ?? 0;
  const mix = dis > 0 && prev ? ramp(f, shot.from, shot.from + dis) : 1;

  return (
    <AbsoluteFill style={{ background: "#e6cfa4", overflow: "hidden" }}>
      {mix < 1 && prev && <AbsoluteFill>{drawShot(prev, f)}</AbsoluteFill>}
      <AbsoluteFill style={{ opacity: mix }}>{drawShot(shot, f)}</AbsoluteFill>
      <SkeletonTag sceneId={SCENE_ID} shot={shot} f={f} />
    </AbsoluteFill>
  );
};
