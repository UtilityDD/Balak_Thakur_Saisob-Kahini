import React from "react";
import { staticFile, useCurrentFrame } from "remotion";
import { clamp, EASE, hash, lerp, noise1, track } from "../../../cinematic/core/anim";
import type { Cam } from "../../../cinematic/core/Stage";
import { Crow, Hen, Sparrow } from "../../../cinematic/life/VillageLife";
import { MOUTH_REST, type MouthState } from "../../../cinematic/rig/lipsync";
import { headNods, type Pose, walkPose, walkTravel, type WalkOpts } from "../../../cinematic/rig/Puppet";
import { seatedChildHands, type SeatedChildProps } from "../../../episode03/rig/SeatedChild";
import type { StandingChildProps } from "../../../episode05/rig/StandingChild";
import { ContactShadow, GhibliCutout, GhibliGrade, GhibliLayer, GhibliPreload, GhibliStage } from "../../GhibliStage";
import { ghibliClock, withGhibliActing } from "../../core/ghibliActing";
import { GhibliBirdFlock, GhibliCloudShadows, GhibliDappledLight, GhibliGroundCover } from "../../core/GhibliLifeKit";
import { PondButterflies } from "../../episode04/Ep04PondLife";
import { zoomProportionalDof } from "../../core/ghibliMotion";
import {
  GhibliKachariBackdrop,
  GhibliKachariFloorLayer,
  GhibliKachariForegroundAndGrade,
  GhibliTippedBasket,
  KACHARI,
  KACHARI_BG,
  kachariKeepInSet,
} from "../../episode05/GhibliKachariSet";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { EP05R_CAST, EP05R_GESTURES, EP05R_LIGHT, EP05R_SCALE, Ep05Person, Ep05SeatedBalak, Ep05StandingBalak, ep05SeatedProps } from "../Ep05RewriteCast";
import { Ep05MangoLeaf, Ep05PalmFan, Ep05Tortoise, makePalmFanInHand } from "../Ep05RewriteProps";
import { useS01VerandaMarks } from "../layoutMarks";
import { ep05rPhraseLocal } from "../subtitles";
import { ep05rScene } from "../timing";
import { camAt, CuDetailScreen, cuDetailActive, FigureDefs, frameOn, PLATE_RECT, PaintedPlate, plateKeep, ramp, roleMouth, type Shot, shotAt, SkeletonTag, span } from "./RewriteKit";

/**
 * Scene 01 `01_kachari_chat_and_slip` (blueprint section 5; book chapter 8, first lines). Late morning.
 * Beats: AG1 (world open) · 01a · 01b · 01c + P1 · AG2 (the slip) · 01d + P2 · AG3 · 01e (Binoy off-screen) · 01f ·
 * 01g · AG4 (the run). Every key is tied to a generated span or a caption phrase (never a raw frame number).
 *
 * SETS (stand-ins, no new paintings): AG1 on the Ghibli kachari compound (clerk at his desk dipping the pen, the tipped
 * basket and three tortoises small by the corner room, a hen pecking, pigeons lifting off the kachari roof) with the
 * motivated truck right toward the family's house; the cut to the veranda (ep06 `ujanchar_veranda_back`, Episode 4
 * madur) keeps the move going (a short matching drift right that settles). The two veranda posts nearest the family are
 * redrawn from the plate after the figures (POST_OCCLUDERS), so the mat and Balak pass BEHIND them.
 *
 * GEOGRAPHY: the neighbour's house (Binoy, the corner room) is to the LEFT of the family's veranda (AG1 trucks right
 * from it to the family's house). So Balak slips out to the left, Binoy's shout comes from the left, both parents'
 * heads turn left and they run out left (the skeleton ran them right: changed for continuity with AG1 and scene 02).
 *
 * BLOCKING: Charu kneels on the mat (left, turned to her husband) winnowing rice in a kula on her lap (both hands on the
 * rim, little tosses; she rests it to wag a finger at Balak, sets it on the floor at the alarm). Surendra sits
 * cross-legged (right, turned to her) fanning himself with a palm fan (stops dead at the shout; he drops it on the mat as
 * he gets up). Balak sits at Charu's back facing the yard, twirling a mango leaf, restless (watches a sparrow, a hen).
 * AG2: he comes up on his knees, the leaf drops, he stands (kneel-to-stand drive, feet planted), and tiptoes off left
 * (foot-locked legDrive steps up on his toes) with one look back over his shoulder, behind the left post and out of
 * frame, before "কখন যে বীরু টুক করে বেরিয়ে গেছে". The parents chat on (silent walla mouths) and laugh in AG3.
 * 01e: they freeze, heads snap left, the hens scatter, the crow lifts off. 01f: Charu's close-up, she sets the kula
 * down, her eyes find the empty spot and the leaf, hand to her mouth. 01g: Surendra springs up and points next door;
 * Charu rises; AG4 both run out left (walkPose run: planted strides, her sari hem lifts by itself), the camera pans with
 * them.
 *
 * CAMERA (CAM-13): AG1 held wide + truck right; Shot 1 medium wide (match drift), push toward Balak on
 * "আর ছোট্ট বীরু?"; Shot 2 two-shot cut 6 f before 01b, held through 01c, P1, AG2 (deep staging) and 01d with a
 * soft rack (the parents go soft, the empty spot and the leaf stay sharp) on "কখন যে বীরু", through P2; AG3 held wide;
 * Shot 5 cut on the shout to a medium of both; Shot 6 close-up Charu 6 f before 01f; Shot 7 medium Surendra rising; AG4
 * a pan left with the run.
 */

const SCENE_ID = "01_kachari_chat_and_slip";

const PRELOAD = [
  "images/ghibli_ep06/ujanchar_veranda_back.png",
  "images/ghibli_ep04/madur_mat_veranda_sketch.png",
  "images/ghibli_ep05r/cu/s01_shot2_charu.png",
  "images/ghibli_ep05r/cu/s01_shot3_suren.png",
  "images/ghibli_ep05r/cu/s01_shot6_charu_cu.png",
  "images/ghibli_ep05r/cu/s01_shot7_suren.png",
] as const;
const PLATE = "images/ghibli_ep06/ujanchar_veranda_back.png";

/* ------------------------------------------------------------------ */
/* Layout (world px on the plate drawn at PLATE_RECT)                   */
/* ------------------------------------------------------------------ */

const K = 0.78; // adult Puppet scale on the veranda floor
const SEAT_S = EP05R_SCALE.seatedBalak.s * K;
const STAND_S = EP05R_SCALE.standingBalak.s * K;
// Kept-house plate: marks live in public/ep05r_layout/s01_veranda.json (Ep05RLayoutEditor).
// Left post x 312, the next post x 749, the door opens around x 885. Binoy's house is off left.

/** Veranda posts redrawn over the figures (rects on the plate, world px). */
const POST_OCCLUDERS = [
  { x: 298, y: 520, w: 28, h: 380 },
  { x: 736, y: 530, w: 26, h: 370 },
];

/** Exact-match CU plates (bake_ep05r_cu_plates.py) — full-bleed screen swaps for soft zooms. */
const S01_CU_DETAILS: Array<{ match: (name: string) => boolean; href: string; zoom: number }> = [
  { match: (n) => n.startsWith("Shot 2"), href: "images/ghibli_ep05r/cu/s01_shot2_charu.png", zoom: 2.7 },
  { match: (n) => n.startsWith("Shot 3"), href: "images/ghibli_ep05r/cu/s01_shot3_suren.png", zoom: 2.6 },
  { match: (n) => n.startsWith("Shot 6"), href: "images/ghibli_ep05r/cu/s01_shot6_charu_cu.png", zoom: 3.0 },
  { match: (n) => n.startsWith("Shot 7"), href: "images/ghibli_ep05r/cu/s01_shot7_suren.png", zoom: 2.55 },
];

const VERANDA_WIDE: Cam = frameOn(860, 682, 1.0);

/* ------------------------------------------------------------------ */
/* Small helpers                                                        */
/* ------------------------------------------------------------------ */

const smooth = (u: number) => {
  const t = clamp(u);
  return t * t * (3 - 2 * t);
};

/* ---------------- Charu's kula (winnowing rice on her lap) ---------------- */

/** sin² bump on [a, b] (0 outside, smooth at both ends). */
const bump = (u: number, a: number, b: number): number => (u <= a || u >= b ? 0 : Math.sin((Math.PI * (u - a)) / (b - a)) ** 2);

/** Kula local frame: +x = the open front lip (the way she faces), y down; back wall round at x -37, lip at x +37. */
const KULA_L = 34;
const KULA_W = 16; // half width, foreshortened (seen from above and in front)
/** The kula pivots (and is placed) at its back, between her hands: local x of that point. */
const KULA_PIVOT = -24;
/** Where her hands hold the kula (local): the two back corners of the raised wall, as for winnowing. */
const KULA_GRIP = { near: { x: -24, y: KULA_W * 0.96 }, far: { x: -22, y: -KULA_W * 0.94 } };
/** Rice mound + a few dark husks (local), fixed so grains never pop. */
const KULA_RICE = Array.from({ length: 46 }, (_, i) => {
  const a = hash(i * 3.17 + 0.4) * Math.PI * 2;
  const r = Math.sqrt(hash(i * 5.71 + 1.3));
  return { x: -7 + Math.cos(a) * r * 19, y: Math.sin(a) * r * 10, rot: hash(i * 2.3) * 180, dark: i % 11 === 5 };
});

interface KulaState {
  x: number;
  y: number;
  rot: number;
  /** toss phase 0..1 and its effective amplitude (for grains / chaff / body follow-through) */
  ph: number;
  amp: number;
}

/** World point of a local kula point ((x, y) of the state = the pivot at the back, between the hands). */
const kulaWorld = (k: KulaState, p: { x: number; y: number }, s: number) => {
  const r = (k.rot * Math.PI) / 180;
  const px = p.x - KULA_PIVOT;
  return { x: k.x + s * (px * Math.cos(r) - p.y * Math.sin(r)), y: k.y + s * (px * Math.sin(r) + p.y * Math.cos(r)) };
};

/** A Bengali kula (bamboo winnowing fan): broad, the back curved up in a cane-bound wall, the front a flat open lip. */
const Kula: React.FC<{ k: KulaState; s: number }> = ({ k, s }) => {
  const L = KULA_L;
  const W = KULA_W;
  const outline = `M ${-L} 0 C ${-L} ${-W * 0.9} ${-L * 0.62} ${-W * 1.08} ${-L * 0.2} ${-W * 1.1} L ${L * 0.82} ${-W * 0.92} Q ${L} ${-W * 0.86} ${L} ${-W * 0.3} L ${L} ${W * 0.3} Q ${L} ${W * 0.9} ${L * 0.82} ${W * 0.95} L ${-L * 0.2} ${W * 1.1} C ${-L * 0.62} ${W * 1.08} ${-L} ${W * 0.9} ${-L} 0 Z`;
  const inner = `M ${-L + 8} 0 C ${-L + 8} ${-W * 0.7} ${-L * 0.55} ${-W * 0.84} ${-L * 0.2} ${-W * 0.86} L ${L * 0.7} ${-W * 0.8} Q ${L * 0.94} ${-W * 0.72} ${L * 0.95} 0 Q ${L * 0.94} ${W * 0.72} ${L * 0.7} ${W * 0.82} L ${-L * 0.2} ${W * 0.88} C ${-L * 0.55} ${W * 0.86} ${-L + 8} ${W * 0.7} ${-L + 8} 0 Z`;
  // the inner face of the raised back wall (lit, toward the camera)
  const wall = `M ${-L * 0.2} ${-W * 1.1} C ${-L * 0.62} ${-W * 1.08} ${-L} ${-W * 0.9} ${-L} 0 C ${-L} ${W * 0.9} ${-L * 0.62} ${W * 1.08} ${-L * 0.2} ${W * 1.1} L ${-L * 0.2} ${W * 0.88} C ${-L * 0.55} ${W * 0.86} ${-L + 8} ${W * 0.7} ${-L + 8} 0 C ${-L + 8} ${-W * 0.7} ${-L * 0.55} ${-W * 0.84} ${-L * 0.2} ${-W * 0.86} Z`;
  const cid = "ep05r-s01-kula-clip";
  // grains settle a touch after each toss (a little shimmer on the mound)
  const settle = k.amp * bump(k.ph, 0.5, 0.78);
  return (
    <g transform={`translate(${k.x.toFixed(2)} ${k.y.toFixed(2)}) rotate(${k.rot.toFixed(2)}) scale(${s}) translate(${-KULA_PIVOT} 0)`}>
      <defs>
        <clipPath id={cid}>
          <path d={inner} />
        </clipPath>
      </defs>
      {/* body: woven bamboo */}
      <path d={outline} fill="#c79b55" stroke="#4a3018" strokeWidth={0.9} strokeOpacity={0.75} strokeLinejoin="round" />
      <path d={inner} fill="#dcb46e" />
      <g clipPath={`url(#${cid})`} opacity={0.5}>
        {Array.from({ length: 15 }, (_, i) => (
          <path key={`a${i}`} d={`M ${-L + i * 5.6} ${-W - 2} l ${-9} ${2 * W + 4}`} stroke="#9a7238" strokeWidth={0.45} />
        ))}
        {Array.from({ length: 15 }, (_, i) => (
          <path key={`b${i}`} d={`M ${-L + i * 5.6 - 9} ${-W - 2} l ${9} ${2 * W + 4}`} stroke="#b08446" strokeWidth={0.4} />
        ))}
      </g>
      {/* the raised back wall (inner face lit, darker band at the base of the wall) */}
      <path d={wall} fill="#e6c27e" />
      <path d={wall} fill="none" stroke="#a87c3e" strokeWidth={0.5} opacity={0.6} />
      {Array.from({ length: 9 }, (_, i) => {
        const t = -0.85 + i * 0.21;
        const a = (t * Math.PI) / 2;
        return <path key={`w${i}`} d={`M ${(-L * 0.6 - L * 0.4 * Math.cos(a)).toFixed(2)} ${(W * 1.05 * Math.sin(a)).toFixed(2)} L ${(-L * 0.55 - (L * 0.45 - 8) * Math.cos(a)).toFixed(2)} ${(W * 0.82 * Math.sin(a)).toFixed(2)}`} stroke="#b8904e" strokeWidth={0.45} opacity={0.7} />;
      })}
      <path d={`M ${-L * 0.2} ${-W * 0.86} C ${-L * 0.55} ${-W * 0.84} ${-L + 8} ${-W * 0.7} ${-L + 8} 0 C ${-L + 8} ${W * 0.7} ${-L * 0.55} ${W * 0.86} ${-L * 0.2} ${W * 0.88}`} fill="none" stroke="#8a6232" strokeWidth={1.1} opacity={0.45} />
      {/* rice: a soft mound toward the back, grains catching the light */}
      <ellipse cx={-6} cy={1.5} rx={21} ry={10.5} fill="#d9c79e" opacity={0.55} />
      <ellipse cx={-7} cy={0.5} rx={19} ry={9.5} fill="#efe3c4" opacity={0.95} />
      <ellipse cx={-9} cy={-1.5} rx={12} ry={5.5} fill="#fbf5e4" opacity={0.9} />
      {KULA_RICE.map((g, i) => (
        <ellipse
          key={i}
          cx={(g.x + settle * 0.8 * Math.sin(i * 2.1)).toFixed(2)}
          cy={(g.y - settle * 0.6 * hash(i * 1.9)).toFixed(2)}
          rx={g.dark ? 1.1 : 1.35}
          ry={0.62}
          fill={g.dark ? "#6b5132" : "#fffaf0"}
          stroke={g.dark ? "none" : "#c9b48a"}
          strokeWidth={0.25}
          transform={`rotate(${g.rot.toFixed(0)} ${g.x.toFixed(2)} ${g.y.toFixed(2)})`}
        />
      ))}
      {/* cane rim binding round the back and sides; the front lip is a thin flat edge */}
      <path d={`M ${L * 0.82} ${-W * 0.92} L ${-L * 0.2} ${-W * 1.1} C ${-L * 0.62} ${-W * 1.08} ${-L} ${-W * 0.9} ${-L} 0 C ${-L} ${W * 0.9} ${-L * 0.62} ${W * 1.08} ${-L * 0.2} ${W * 1.1} L ${L * 0.82} ${W * 0.95}`} fill="none" stroke="#7a5226" strokeWidth={2.1} strokeLinecap="round" />
      <path d={`M ${L * 0.82} ${-W * 0.92} L ${-L * 0.2} ${-W * 1.1} C ${-L * 0.62} ${-W * 1.08} ${-L} ${-W * 0.9} ${-L} 0`} fill="none" stroke="#c99a5a" strokeWidth={0.7} opacity={0.8} />
      {[-0.7, -0.35, 0.05, 0.45].map((t) => (
        <path key={t} d={`M ${L * t} ${-W * 1.12} l 1.2 2.2`} stroke="#4a3018" strokeWidth={0.5} opacity={0.6} />
      ))}
      <path d={`M ${L} ${-W * 0.3} L ${L} ${W * 0.3}`} stroke="#8a6232" strokeWidth={1.1} />
    </g>
  );
};

/** Grains thrown up off the kula on each toss (they rise and fall back), drawn in front of her. */
const KulaGrains: React.FC<{ k: KulaState; s: number }> = ({ k, s }) => {
  if (k.amp < 0.12) return null;
  return (
    <g pointerEvents="none">
      {Array.from({ length: 16 }, (_, i) => {
        const h = hash(i * 4.37 + 2.1);
        const a = 0.22 + 0.06 * h;
        const b = a + 0.3 + 0.08 * hash(i * 1.3);
        const u = clamp((k.ph - a) / (b - a));
        if (u <= 0 || u >= 1) return null;
        const lx = -16 + 26 * hash(i * 7.1) + 6 * u;
        const ly = -2 + 4 * hash(i * 2.9);
        const p = kulaWorld(k, { x: lx, y: ly }, s);
        const up = 4 + 9 * h;
        return <ellipse key={i} cx={p.x.toFixed(2)} cy={(p.y - k.amp * s * up * Math.sin(Math.PI * u)).toFixed(2)} rx={1.5 * s} ry={0.8 * s} fill="#fffaf0" stroke="#bfa77a" strokeWidth={0.2} opacity={0.95} />;
      })}
    </g>
  );
};

/** Husk and dust flecks blown off the front lip after each toss, drifting away and down (the last two tosses). */
const KulaChaff: React.FC<{ fq: number; period: number; t0: number; amp: (q: number) => number; at: (q: number) => KulaState; s: number }> = ({ fq, period, t0, amp, at, s }) => {
  const n0 = Math.floor((fq - t0) / period);
  const out: React.ReactNode[] = [];
  for (let n = n0; n >= n0 - 1; n--) {
    const rel = t0 + n * period + Math.round(period * 0.36); // the moment the lip comes up
    const age = fq - rel;
    if (age < 0 || age > 34) continue;
    const a = amp(rel);
    if (a < 0.3) continue;
    const src = at(rel);
    for (let j = 0; j < 4; j++) {
      const h = hash(n * 3.3 + j * 1.71);
      const lip = kulaWorld(src, { x: KULA_L - 4, y: -6 + 12 * h }, s);
      const u = age / 34;
      out.push(
        <ellipse
          key={`${n}-${j}`}
          cx={(lip.x + (10 + 16 * h) * u * s).toFixed(2)}
          cy={(lip.y - 5 * s * Math.sin(Math.PI * Math.min(1, u * 1.6)) + 14 * s * u * u).toFixed(2)}
          rx={(1.3 + h) * s * 0.6}
          ry={0.5 * s}
          fill={j % 2 ? "#b89a62" : "#d8c08a"}
          opacity={0.75 * a * (1 - u)}
          transform={`rotate(${(age * 9 + j * 40).toFixed(0)} ${(lip.x + (10 + 16 * h) * u * s).toFixed(2)} ${lip.y.toFixed(2)})`}
        />,
      );
    }
  }
  return <g pointerEvents="none">{out}</g>;
};

/* ---------------- Bengal village life (fine-tune 2026-11-28): watercolour fills, thin warm ink ---------------- */

const LIFE_INK = "#3A2618";
/** Painted cut-outs reused from earlier Ghibli episodes (anchors measured from the PNGs: bottom-centre of the art). */
const CUT = {
  jaba: { file: "images/ghibli_ep03/tree_jaba_sketch.png", a: { width: 919, height: 1240, anchorX: 0.4778, anchorY: 0.9847 } },
  tulsi: { file: "images/ghibli_ep04/tulsi_mancha_ep04_sketch.png", a: { width: 944, height: 1400, anchorX: 0.4985, anchorY: 0.9871 } },
  mango: { file: "images/ghibli_ep05/tree_mango_sketch.png", a: { width: 1291, height: 1240, anchorX: 0.5078, anchorY: 0.9847 } },
  mandar: { file: "images/ghibli_ep04/tree_mandar_bloom_sketch.png", a: { width: 1474, height: 1350, anchorX: 0.5046, anchorY: 0.98 } },
  kolshi: { file: "images/ghibli_ep06/prop_clay_kolshi.png", a: { width: 337, height: 340, anchorX: 0.5, anchorY: 0.965 } },
  basket: { file: "images/ghibli_ep06/prop_bamboo_basket.png", a: { width: 426, height: 320, anchorX: 0.47, anchorY: 0.955 } },
} as const;
const NATURE_FILES = Object.values(CUT).map((c) => c.file);

/** A painted cut-out grounded with a contact shadow and grass tufts over its base. */
const Grounded: React.FC<{ cut: keyof typeof CUT; x: number; y: number; h: number; lifeF: number; shadowW?: number; tufts?: number; opacity?: number }> = ({
  cut,
  x,
  y,
  h,
  lifeF,
  shadowW,
  tufts,
  opacity = 1,
}) => {
  const c = CUT[cut];
  const w = shadowW ?? h * 0.42;
  return (
    <g>
      <ContactShadow x={x} y={y + 2} rx={w * 0.55} ry={Math.max(4, w * 0.09)} opacity={0.32} sunDir={-1} />
      <GhibliCutout file={c.file} anchor={c.a} x={x} y={y} targetHeight={h} opacity={opacity} />
      {tufts !== 0 && <GhibliGroundCover x={x} y={y + 3} w={tufts ?? w * 1.1} lifeF={lifeF} s={Math.max(0.6, h / 300)} preset="garden" part="front" />}
    </g>
  );
};

/** Marigold (গাঁদা) bush: a low mound of dark cut leaves with orange and yellow pompoms; (x, y) = base centre. */
const MarigoldBush: React.FC<{ x: number; y: number; s?: number; lifeF: number; seed?: number; yellow?: number }> = ({ x, y, s = 1, lifeF, seed = 1, yellow = 0.35 }) => {
  const sway = Math.sin(lifeF * 0.045 + seed) * 1.2;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`} pointerEvents="none">
      <ellipse cx={0} cy={1} rx={30} ry={5} fill="#2a2a14" opacity={0.25} />
      {Array.from({ length: 16 }, (_, i) => {
        const h = hash(seed * 5.3 + i * 1.91);
        const lx = (h - 0.5) * 52;
        const ly = -6 - hash(seed + i * 3.3) * 22 + Math.abs(lx) * 0.25;
        return (
          <ellipse
            key={i}
            cx={(lx + sway * (-ly / 28)).toFixed(1)}
            cy={ly.toFixed(1)}
            rx={7 + 4 * h}
            ry={4.5 + 2 * h}
            fill={["#4f6b2c", "#5d7a33", "#46612a", "#6a8a3a"][i % 4]}
            stroke={LIFE_INK}
            strokeWidth={0.4}
            strokeOpacity={0.35}
            transform={`rotate(${((h - 0.5) * 60).toFixed(0)} ${lx.toFixed(1)} ${ly.toFixed(1)})`}
          />
        );
      })}
      {Array.from({ length: 9 }, (_, i) => {
        const h = hash(seed * 7.7 + i * 2.37);
        const fx = (h - 0.5) * 46 + sway * 1.2;
        const fy = -14 - hash(seed * 2 + i * 5.1) * 20 + Math.abs(fx) * 0.2;
        const yel = hash(seed + i * 9.1) < yellow;
        const r = 4.6 + 1.6 * hash(i * 1.3 + seed);
        return (
          <g key={`m${i}`} transform={`translate(${fx.toFixed(1)} ${fy.toFixed(1)})`}>
            <circle r={r} fill={yel ? "#f2c531" : "#ee8a1c"} stroke={LIFE_INK} strokeWidth={0.45} strokeOpacity={0.5} />
            <circle r={r * 0.68} fill={yel ? "#f7d758" : "#f5a334"} opacity={0.85} />
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <path key={k} d={`M 0 0 L ${(Math.cos(k + h * 6) * r * 0.85).toFixed(2)} ${(Math.sin(k + h * 6) * r * 0.85).toFixed(2)}`} stroke={yel ? "#c99618" : "#c4620f"} strokeWidth={0.45} opacity={0.6} />
            ))}
            <circle r={r * 0.22} fill={yel ? "#b9860f" : "#a8500c"} opacity={0.8} />
          </g>
        );
      })}
    </g>
  );
};

/** Bougainvillea climbing a post from (x, y1) up to (x, y0), spilling its magenta bracts along the eave toward `spill`. */
const Bougainvillea: React.FC<{ x: number; y0: number; y1: number; spill: number; lifeF: number; seed?: number }> = ({ x, y0, y1, spill, lifeF, seed = 3 }) => {
  const H = y1 - y0;
  const stem = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return { x: x + 7 * Math.sin(t * 9 + seed), y: y1 - t * H };
  });
  const eave = Array.from({ length: 8 }, (_, i) => {
    const t = i / 7;
    return { x: x + (spill - x) * t, y: y0 + 6 + 10 * Math.sin(t * Math.PI) + 4 * Math.sin(t * 7) };
  });
  const path = [...stem, ...eave];
  const d = `M ${path.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")}`;
  return (
    <g pointerEvents="none">
      <path d={d} fill="none" stroke="#6a4a2a" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
      {path.map((p, i) => {
        const h = hash(seed * 3.1 + i * 2.7);
        const sway = Math.sin(lifeF * 0.05 + i * 0.7) * (i > 12 ? 2.2 : 0.8);
        const n = i > 9 ? 3 : i > 4 ? 2 : 1;
        return (
          <g key={i} transform={`translate(${(p.x + sway).toFixed(1)} ${p.y.toFixed(1)})`}>
            {Array.from({ length: n + 1 }, (_, j) => (
              <ellipse key={`l${j}`} cx={(j - n / 2) * 8 + (h - 0.5) * 6} cy={4 + j * 3} rx={4.5} ry={2.6} fill={j % 2 ? "#5f7f34" : "#4c6a2b"} transform={`rotate(${(h * 80 - 40 + j * 30).toFixed(0)})`} opacity={0.9} />
            ))}
            {Array.from({ length: n * 2 + (i > 12 ? 3 : 0) }, (_, j) => {
              const hj = hash(seed + i * 5.3 + j * 1.7);
              const bx = (hj - 0.5) * 22;
              const by = (hash(i * 2.2 + j * 3.9) - 0.3) * (i > 12 ? 26 : 14);
              return (
                <g key={`b${j}`} transform={`translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${(hj * 120).toFixed(0)})`}>
                  {[0, 120, 240].map((r) => (
                    <path key={r} d="M 0 0 C 2.5 -2 4.5 -4.5 0 -6.5 C -4.5 -4.5 -2.5 -2 0 0 Z" fill={hj > 0.5 ? "#d23a86" : "#e45f9f"} stroke="#7a1a48" strokeWidth={0.35} strokeOpacity={0.5} transform={`rotate(${r})`} />
                  ))}
                  <circle r={0.9} fill="#f6efd2" />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

/** Deterministic little bird life: peck / look / hop events from the life clock. */
const birdLife = (t: number, seed: number) => {
  const bucket = (period: number, sd: number) => {
    const k = Math.floor(t / period);
    return { k, at: k * period + Math.floor(hash(k * 1.97 + sd * 11.3) * period * 0.5) };
  };
  const pk = bucket(40, seed);
  const peckT = t - pk.at;
  const peck = peckT >= 0 && peckT < 10 ? Math.sin((peckT / 10) * Math.PI) : 0;
  const lk = bucket(23, seed + 4);
  const look = (hash(lk.k * 3.1 + seed) - 0.5) * 2;
  const hp = bucket(70, seed + 9);
  const hopT = t - hp.at;
  const hopsDone = hp.k + (hopT >= 6 ? 1 : 0);
  const hopU = hopT >= 0 && hopT < 6 ? hopT / 6 : hopT >= 6 ? 1 : 0;
  return { peck, look, hopX: (hopsDone - 1 + hopU) * 5, hopY: hopT >= 0 && hopT < 6 ? -4 * Math.sin(Math.PI * hopU) : 0 };
};

/** Common myna (শালিক): brown, black head, yellow bill and eye patch, white wing flash; walks and pecks. */
const Myna: React.FC<{ x: number; y: number; s?: number; lifeF: number; seed?: number; flip?: boolean; range?: number }> = ({ x, y, s = 1, lifeF, seed = 1, flip = false, range = 40 }) => {
  const b = birdLife(lifeF + seed * 37, seed);
  const dx = ((((b.hopX % (2 * range)) + 2 * range) % (2 * range)) - range) * 1;
  const dir = Math.floor(b.hopX / (2 * range)) % 2 === 0 ? 1 : -1;
  const face = (flip ? -1 : 1) * dir;
  const head = -32 * b.peck;
  return (
    <g transform={`translate(${(x + dx * dir * s).toFixed(1)} ${(y + b.hopY * s).toFixed(1)}) scale(${(face * s).toFixed(2)} ${s.toFixed(2)})`} pointerEvents="none">
      <ellipse cx={0} cy={0.5} rx={9} ry={2} fill="#2a2010" opacity={0.25} />
      <path d="M -2 -1 L -3 -7 M 2 -1 L 2.5 -7" stroke="#e0b02a" strokeWidth={1.1} strokeLinecap="round" />
      <path d="M -13 -12 L -6 -11 L -6 -9 Z" fill="#2a1d14" />
      <ellipse cx={-1} cy={-11} rx={9.5} ry={6} fill="#6e4a30" stroke={LIFE_INK} strokeWidth={0.5} strokeOpacity={0.5} />
      <path d="M -6 -12 Q 0 -15 5 -11" stroke="#f3eee2" strokeWidth={1.4} fill="none" opacity={0.9} />
      <ellipse cx={-2} cy={-7.5} rx={5} ry={2.2} fill="#f1ece0" opacity={0.75} />
      <g transform={`rotate(${head.toFixed(1)} 6 -14)`}>
        <circle cx={8} cy={-17} r={4.6} fill="#1f1914" />
        <path d="M 9 -18 L 11 -19 L 11.4 -16.6 Z" fill="#f0c230" />
        <circle cx={10} cy={-17.8} r={0.8} fill="#1a120c" />
        <path d={`M 12 -17.5 L 16.5 ${(-16.6 + b.look * 0.4).toFixed(2)} L 12 -15.6 Z`} fill="#f0c230" stroke="#9a7410" strokeWidth={0.3} />
      </g>
    </g>
  );
};

/** Oriental magpie-robin (দোয়েল) on a perch: black and white, tail cocked and flicked, sings now and then. */
const Doel: React.FC<{ x: number; y: number; s?: number; lifeF: number; seed?: number; flip?: boolean }> = ({ x, y, s = 1, lifeF, seed = 2, flip = false }) => {
  const t = lifeF + seed * 41;
  const flickT = t % 52;
  const tail = -55 - 30 * (flickT < 8 ? Math.sin((flickT / 8) * Math.PI) : 0) + 4 * Math.sin(t * 0.07);
  const singT = t % 130;
  const sing = singT > 80 && singT < 110 ? Math.abs(Math.sin((singT - 80) * 0.6)) : 0;
  const look = Math.floor(t / 31) % 3 === 1 ? 10 : Math.floor(t / 31) % 3 === 2 ? -6 : 0;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${((flip ? -1 : 1) * s).toFixed(2)} ${s.toFixed(2)})`} pointerEvents="none">
      <path d="M -1 0 L -2 -5 M 2 0 L 2 -5" stroke="#3a2c22" strokeWidth={1} strokeLinecap="round" />
      <g transform={`rotate(${tail.toFixed(1)} -6 -10)`}>
        <path d="M -6 -10 L -22 -12 L -22 -8 Z" fill="#17171c" />
        <path d="M -20 -12.2 L -22.5 -12 L -22.5 -8 L -20 -8.3 Z" fill="#f4f2ec" />
      </g>
      <ellipse cx={0} cy={-10} rx={8} ry={5.4} fill="#f4f2ec" stroke={LIFE_INK} strokeWidth={0.45} strokeOpacity={0.5} />
      <path d="M -8 -10 Q -2 -17 7 -13 L 6 -10 Q 0 -12 -8 -9 Z" fill="#17171c" />
      <path d="M -5 -12 L 2 -13" stroke="#f4f2ec" strokeWidth={1.6} strokeLinecap="round" />
      <g transform={`rotate(${look} 6 -14)`}>
        <circle cx={7} cy={-16} r={4} fill="#17171c" />
        <circle cx={8.6} cy={-16.8} r={0.7} fill="#f2ede0" opacity={0.7} />
        <path d={`M 10.5 -16.8 L 14 ${(-16.4 - sing * 1.2).toFixed(2)} L 10.6 -15.8 Z`} fill="#202024" />
        {sing > 0.1 && <path d="M 10.5 -15.8 L 13.6 -14.6 L 10.6 -15.2 Z" fill="#202024" />}
      </g>
    </g>
  );
};

/** A foreground clump of grass and small wildflowers at a frame edge (it sways; drawn over everything, out of focus). */
const FgGrassClump: React.FC<{ x: number; y: number; w: number; h: number; lifeF: number; seed?: number; flowers?: "marigold" | "wild" | "none" }> = ({
  x,
  y,
  w,
  h,
  lifeF,
  seed = 1,
  flowers = "wild",
}) => {
  const n = Math.round(w / 9);
  return (
    <g pointerEvents="none">
      <ellipse cx={x} cy={y + 6} rx={w * 0.6} ry={h * 0.18} fill="#3d4a22" opacity={0.55} />
      {Array.from({ length: n }, (_, i) => {
        const hh = hash(seed * 4.1 + i * 1.37);
        const bx = x - w / 2 + (i / Math.max(1, n - 1)) * w + (hh - 0.5) * 8;
        const bh = h * (0.45 + 0.55 * hash(seed + i * 2.9)) * (1 - 0.35 * Math.abs((bx - x) / (w / 2)));
        const lean = (hh - 0.5) * 0.9 + Math.sin(lifeF * 0.04 + i * 0.6 + seed) * 0.12;
        const tipX = bx + lean * bh;
        return (
          <path
            key={i}
            d={`M ${(bx - 3).toFixed(1)} ${y.toFixed(1)} Q ${(bx + lean * bh * 0.3).toFixed(1)} ${(y - bh * 0.6).toFixed(1)} ${tipX.toFixed(1)} ${(y - bh).toFixed(1)} Q ${(bx + lean * bh * 0.35 + 3).toFixed(1)} ${(y - bh * 0.55).toFixed(1)} ${(bx + 4).toFixed(1)} ${y.toFixed(1)} Z`}
            fill={["#55702f", "#64813a", "#4a6328", "#728f44", "#3f5624"][i % 5]}
            stroke={LIFE_INK}
            strokeWidth={0.5}
            strokeOpacity={0.3}
          />
        );
      })}
      {flowers !== "none" &&
        Array.from({ length: Math.round(w / 45) }, (_, i) => {
          const hh = hash(seed * 9.3 + i * 4.7);
          const fx = x - w * 0.4 + hh * w * 0.8;
          const fy = y - h * (0.35 + 0.4 * hash(i * 3.3 + seed)) + Math.sin(lifeF * 0.05 + i) * 1.5;
          if (flowers === "marigold") return <MarigoldBush key={i} x={fx} y={fy + 18} s={0.75} lifeF={lifeF} seed={seed * 10 + i} />;
          const col = ["#f4f0e2", "#f2c94a", "#c99adf"][i % 3];
          return (
            <g key={i} transform={`translate(${fx.toFixed(1)} ${fy.toFixed(1)})`}>
              <path d={`M 0 0 L ${(hh * 4 - 2).toFixed(1)} ${(h * 0.3).toFixed(1)}`} stroke="#4c6a2b" strokeWidth={1.2} />
              {[0, 72, 144, 216, 288].map((r) => (
                <ellipse key={r} cx={0} cy={-3.2} rx={1.9} ry={3.2} fill={col} stroke={LIFE_INK} strokeWidth={0.3} strokeOpacity={0.4} transform={`rotate(${r + hh * 40})`} />
              ))}
              <circle r={1.6} fill="#d39a22" />
            </g>
          );
        })}
    </g>
  );
};

/** A bamboo stake the doel perches on. */
const Stake: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <g pointerEvents="none">
    <ContactShadow x={x} y={y + 1} rx={9} ry={2.5} opacity={0.3} sunDir={-1} />
    <path d={`M ${x} ${y} L ${x + 1.5} ${y - h}`} stroke="#8a6a3a" strokeWidth={4} strokeLinecap="round" />
    <path d={`M ${x - 1} ${y} L ${x + 0.5} ${y - h}`} stroke="#c2a15f" strokeWidth={1.2} strokeLinecap="round" opacity={0.8} />
  </g>
);

/** Ground-level village nature for the compound (AG1) and the veranda yard. Plates differ, so each set gives its own marks. */
const YardNature: React.FC<{ marks: "compound" | "veranda"; lifeF: number }> = ({ marks, lifeF }) => {
  const C = marks === "compound";
  return (
    <g>
      {C ? (
        <g>
          <Grounded cut="tulsi" x={-10} y={935} h={215} lifeF={lifeF} />
          <Grounded cut="jaba" x={1440} y={928} h={300} lifeF={lifeF} shadowW={150} />
          <Grounded cut="kolshi" x={262} y={948} h={46} lifeF={lifeF} tufts={40} />
          <Grounded cut="kolshi" x={1015} y={962} h={44} lifeF={lifeF} tufts={40} />
          {[300, 790, 1000, 1540].map((mx, i) => (
            <MarigoldBush key={mx} x={mx} y={940 + (i % 2) * 14} s={0.62} lifeF={lifeF} seed={i + 2} />
          ))}
          <Stake x={1595} y={948} h={44} />
          <Doel x={1596.5} y={904} s={0.8} lifeF={lifeF} seed={2} flip />
          <Myna x={870} y={980} s={0.8} lifeF={lifeF} seed={1} range={34} />
          <Myna x={935} y={992} s={0.74} lifeF={lifeF} seed={5} flip range={30} />
          <Sparrow x={720} y={968} s={0.55} lifeF={lifeF} seed={11} auto />
          <Sparrow x={1330} y={976} s={0.55} lifeF={lifeF} seed={12} auto flip />
          <PondButterflies flowers={[{ x: 790, y: 930 }, { x: 1540, y: 930 }, { x: 300, y: 928 }]} lifeF={lifeF} s={0.8} />
        </g>
      ) : (
        <g>
          <Grounded cut="tulsi" x={1500} y={1034} h={300} lifeF={lifeF} />
          <Grounded cut="jaba" x={1770} y={1012} h={400} lifeF={lifeF} shadowW={190} />
          <Grounded cut="kolshi" x={1172} y={966} h={64} lifeF={lifeF} tufts={50} />
          <Grounded cut="kolshi" x={1222} y={974} h={54} lifeF={lifeF} tufts={44} />
          {[1300, 880, 1390, 250].map((mx, i) => (
            <MarigoldBush key={mx} x={mx} y={998 + (i % 2) * 12} s={0.95} lifeF={lifeF} seed={i + 7} />
          ))}
          <Stake x={1000} y={1004} h={62} />
          <Doel x={1001.5} y={942} s={1.6} lifeF={lifeF} seed={2} flip />
          <Myna x={720} y={1030} s={1.6} lifeF={lifeF} seed={1} range={50} />
          <Myna x={1090} y={1052} s={1.6} lifeF={lifeF} seed={5} flip range={44} />
          <Sparrow x={560} y={1046} s={0.8} lifeF={lifeF} seed={11} auto />
          <Sparrow x={1350} y={1066} s={0.8} lifeF={lifeF} seed={12} auto flip />
          <PondButterflies flowers={[{ x: 1300, y: 960 }, { x: 880, y: 960 }, { x: 330, y: 930 }]} lifeF={lifeF} s={1.15} />
          <Bougainvillea x={1113} y0={548} y1={892} spill={1370} lifeF={lifeF} seed={3} />
        </g>
      )}
    </g>
  );
};

/** Foreground grass and flower occluders at the screen corners (a depth > 1 layer): out of focus, below the faces and the captions' faces line. */
const FgScreenPos = (cam: Cam, d: number, sx: number, sy: number) => {
  const z = Math.pow(cam.zoom, d);
  return { x: cam.x * d + 960 + (sx - 960) / z, y: cam.y * d + 540 + (sy - 540) / z, k: 1 / z };
};

/** Fake chatting mouth (walla: the sound pass lays the murmur), 0 outside the given windows. */
const chatRms = (fr: number, windows: ReadonlyArray<readonly [number, number]>, seed: number): number => {
  for (const [a, b] of windows) {
    if (fr >= a && fr < b) {
      const env = smooth((fr - a) / 4) * smooth((b - fr) / 4);
      return env * (0.16 + 0.18 * Math.abs(Math.sin(fr * 0.66 + seed)) * (0.6 + 0.4 * noise1(fr * 0.1, seed)));
    }
  }
  return 0;
};

/** A silent open-mouthed laugh. */
const laughMouth = (fr: number, k: number): MouthState =>
  k <= 0.01 ? MOUTH_REST : { open: k * (0.26 + 0.12 * Math.abs(Math.sin(fr * 0.85))), width: 1 + 0.22 * k, round: 0.08, teeth: 0.6 * k };

/* ------------------------------------------------------------------ */
/* Scene                                                                */
/* ------------------------------------------------------------------ */

export const Scene01RewriteKachariChat: React.FC = () => {
  const f = useCurrentFrame();
  const marks = useS01VerandaMarks();
  const PORCH = marks.porch;
  const CHARU = marks.charu;
  const SUREN = marks.suren;
  const BALAK = marks.balak;
  const MAT = marks.mat;
  const NEXT_DOOR = marks.nextDoor;
  const PORCH_EXIT = marks.porchExit;
  const PORCH_EDGE = PORCH - 6;
  const LEAF_REST = { x: BALAK.x + 36, y: PORCH + 6 };
  const FAN_REST = { x: SUREN.x + 48, y: PORCH + 8 };
  const dur = ep05rScene(SCENE_ID).durationFrames;
  const ag1 = span(SCENE_ID, "AG1_world_open");
  const l1a = span(SCENE_ID, "01a_Narrator_Kachari.wav");
  const l1b = span(SCENE_ID, "01b_Charu_EyeOnHim.wav");
  const l1c = span(SCENE_ID, "01c_Surendra_Chuckle.wav");
  const p1 = span(SCENE_ID, "P1");
  const ag2 = span(SCENE_ID, "AG2_the_slip");
  const l1d = span(SCENE_ID, "01d_Narrator_Slip.wav");
  const p2 = span(SCENE_ID, "P2");
  const ag3 = span(SCENE_ID, "AG3_time_passes");
  const l1e = span(SCENE_ID, "01e_Binoy_Shout.wav");
  const l1f = span(SCENE_ID, "01f_Charu_Alarm.wav");
  const l1g = span(SCENE_ID, "01g_Surendra_Run.wav");
  const ag4 = span(SCENE_ID, "AG4_the_run");

  // caption phrases (CAM-13 keys and gesture cues)
  const chotto = ep05rPhraseLocal(SCENE_ID, "আর ছোট্ট বীরু", l1a.from + Math.round(l1a.frames * 0.53));
  const surenBabu = ep05rPhraseLocal(SCENE_ID, "বীরুর বাবা সুরেনবাবু", l1a.from + 58);
  const dushtu = ep05rPhraseLocal(SCENE_ID, "সে এখন বেশ", l1a.from + 184);
  const ajkal = ep05rPhraseLocal(SCENE_ID, "আজকাল ওকে", l1b.from);
  const fak = ep05rPhraseLocal(SCENE_ID, "একটু ফাঁক", l1b.from + 116);
  const tuk = ep05rPhraseLocal(SCENE_ID, "টুক করে বেরিয়ে যায়", l1b.from + 190);
  const chokhe = ep05rPhraseLocal(SCENE_ID, "তবে তো ওকে", l1c.from + 62);
  const kokhon = ep05rPhraseLocal(SCENE_ID, "কখন যে বীরু", l1d.from + 108);
  const keu = ep05rPhraseLocal(SCENE_ID, "কেউ টেরই", l1d.from + 198);
  const biru = ep05rPhraseLocal(SCENE_ID, "বীরু... বীরু", l1f.from + 55);
  const cholo = ep05rPhraseLocal(SCENE_ID, "চলো, শিগগির", l1g.from + 26);

  /* ---------------- camera (Y keyed off porch sit marks so CUs track the brick) ---------------- */
  const SHOT2 = l1b.from - 6;
  const SHOT6 = l1f.from - 6;
  // World-space sit→face. This afternoon's talking CUs used 640 with porch 786 (= 146). Do not divide by zoom:
  // frameOn's wy is world px, so a zoom-scaled offset dropped Shot 2/3/6/7 onto the chest and misplaced the first lines.
  const SEATED_HEAD = 146;
  const faceY = (sitY: number, drop = 0) => sitY - SEATED_HEAD + drop;
  const CHARU_CU: Cam = frameOn(CHARU.x + 18, faceY(CHARU.y, 10), 3.0);
  const SHOTS: Shot[] = [
    {
      name: "AG1",
      from: 0,
      view: "compound",
      cam: { ...KACHARI.compound.cam, x: -90 },
      push: { to: { ...KACHARI.compound.cam, x: 70 }, a: Math.round(ag1.frames * 0.22), b: ag1.to - 12 },
      note: "held wide, then a slow truck that eases out before the cut",
    },
    {
      name: "Shot 1",
      from: l1a.from,
      view: "veranda",
      cam: { ...VERANDA_WIDE, x: VERANDA_WIDE.x - 22, y: VERANDA_WIDE.y + (PORCH - 858) * 0.35 },
      push: { to: { ...VERANDA_WIDE, y: VERANDA_WIDE.y + (PORCH - 858) * 0.35 }, a: l1a.from, b: l1a.from + 36 },
      note: "medium wide, the truck settles",
    },
    {
      name: "Shot 1 push",
      from: chotto - 4,
      view: "veranda",
      cam: { ...VERANDA_WIDE, y: VERANDA_WIDE.y + (PORCH - 858) * 0.35 },
      push: { to: frameOn(640, faceY(PORCH, 10), 1.32), a: chotto - 4, b: chotto + 44 },
      note: "push toward Balak on 'আর ছোট্ট বীরু?'",
    },
    { name: "Shot 2 · Charu", from: SHOT2, view: "veranda", cam: frameOn(CHARU.x + 8, faceY(CHARU.y), 2.7), note: "close on Ma as she starts" },
    { name: "Shot 3 · Surendra", from: l1c.from - 7, view: "veranda", cam: frameOn(SUREN.x, faceY(SUREN.y, 4), 2.6), note: "close on Baba" },
    { name: "P1", from: p1.from - 4, view: "veranda", cam: frameOn(640, faceY(PORCH, 20), 1.75), note: "two-shot while they laugh, backs to Biru" },
    { name: "AG2 · the slip", from: ag2.from, view: "veranda", cam: frameOn(BALAK.x, faceY(BALAK.y, 40), 1.9), note: "on Biru as he rises and slips along the porch" },
    { name: "Shot 4 · P2", from: l1d.from - 6, view: "veranda", cam: frameOn(MAT.x, faceY(PORCH, 50), 1.6), note: "the empty mat and the leaf" },
    { name: "AG3", from: ag3.from, view: "veranda", cam: { ...VERANDA_WIDE, y: VERANDA_WIDE.y + (PORCH - 858) * 0.35 }, note: "held wide, time passes" },
    { name: "Shot 5", from: l1e.from, view: "veranda", cam: frameOn(640, faceY(PORCH), 2.35), note: "cut on the shout: heads snap left" },
    { name: "Shot 6", from: SHOT6, view: "veranda", cam: CHARU_CU, note: "close-up Charu" },
    { name: "Shot 7", from: l1g.from - 4, view: "veranda", cam: frameOn(SUREN.x, faceY(SUREN.y, -20), 2.55), note: "close on Surendra rising" },
    {
      name: "AG4",
      from: ag4.from - 6,
      view: "veranda",
      cam: frameOn(800, faceY(PORCH), 1.4),
      push: { to: frameOn(470, faceY(PORCH, 10), 1.4), a: ag4.from - 2, b: dur },
      note: "pan left with the run (stay on porch planks)",
    },
  ];
  const shot = shotAt(f, SHOTS);
  const raw = camAt(f, shot);

  /* ================================================================ */
  /* AG1: the kachari compound                                         */
  /* ================================================================ */
  if (shot.view === "compound") {
    const cam = kachariKeepInSet("compound", { ...raw, focus: 0.65, dof: zoomProportionalDof(raw.zoom) });
    const C = KACHARI.compound;
    // the clerk dips his reed pen and writes (life clock = scene frame)
    const dip = 0.5 - 0.5 * Math.cos((f / 34) * Math.PI * 2);
    const clerk = (
      <Ep05Person
        cast={EP05R_CAST.seniorClerk}
        f={f}
        lifeF={f}
        x={C.clerk.x}
        y={C.clerk.y}
        scale={C.clerk.s ?? 0.26}
        seated
        sitStyle="crossLegged"
        light={EP05R_LIGHT.lateMorning}
        shadow={false}
        acting={() => ({ ...EP05R_GESTURES.seniorClerkWrite, rS: 34 - 10 * dip, rE: 78 + 14 * dip, headNod: 7 + 2 * dip })}
      />
    );
    const yard = null;
    const nearTortoises = (
      <g>
        <GhibliTippedBasket x={1180} y={948} s={0.55} />
        {C.tortoises.slice(0, 3).map((t, i) => (
          <Ep05Tortoise key={i} x={1080 + i * 110} y={930 + (i === 1 ? 14 : 0)} s={0.85} lifeF={f + i * 37} seed={11 + i} view="side" flip={i === 1} neck={0.6 + 0.4 * Math.sin(f * 0.03 + i)} />
        ))}
      </g>
    );
    return (
      <div style={{ position: "absolute", inset: 0, background: KACHARI_BG.compound, overflow: "hidden" }}>
        <GhibliStage cam={cam} background={KACHARI_BG.compound}>
          <GhibliKachariBackdrop view="compound" f={f} cam={cam} veranda={clerk} yard={yard} basket={false} />
          <GhibliLayer depth={0.65}>
            {/* pigeons lift off the kachari roof */}
            <GhibliBirdFlock f={f} start={ag1.from + 14} dur={72} from={{ x: 120, y: 470 }} to={{ x: 760, y: 150 }} count={6} s={0.7} lifeF={f} />
          </GhibliLayer>
          <GhibliKachariFloorLayer view="compound" f={f} under={<YardNature marks="compound" lifeF={f} />}>
            {nearTortoises}
            <Hen x={460} y={918} s={0.55} lifeF={f} seed={3} variant={0} autoPeck autoCluck={false} />
            <Hen x={610} y={940} s={0.58} lifeF={f + 40} seed={9} variant={2} flip autoPeck autoCluck={false} />
          </GhibliKachariFloorLayer>
          <GhibliLayer depth={1.14} extraBlur={2.6} opacity={0.95}>
            {(() => {
              const a = FgScreenPos(cam, 1.14, 120, 1090);
              const b = FgScreenPos(cam, 1.14, 1800, 1095);
              return (
                <g>
                  <FgGrassClump x={a.x} y={a.y} w={330 * a.k} h={170 * a.k} lifeF={f} seed={3} flowers="wild" />
                  <FgGrassClump x={b.x} y={b.y} w={380 * b.k} h={150 * b.k} lifeF={f} seed={8} flowers="wild" />
                </g>
              );
            })()}
          </GhibliLayer>
          <GhibliKachariForegroundAndGrade view="compound" f={f} zoom={cam.zoom} />
        </GhibliStage>
        <SkeletonTag sceneId={SCENE_ID} shot={shot} f={f} />
      </div>
    );
  }

  /* ================================================================ */
  /* The veranda                                                        */
  /* ================================================================ */
  // the soft rack on "কখন যে বীরু" (Shot 4): the parents go soft, the empty spot and the leaf stay sharp (until AG3's cut)
  const rack = f < ag3.from ? ramp(f, kokhon - 6, kokhon + 12) : 0;
  const cam = plateKeep({ ...raw, focus: 1, dof: 0 }, PLATE_RECT);

  /* ---------------- Balak's timeline ---------------- */
  const KNEEL_UP = { a: ag2.from + 2, b: ag2.from + 16 };
  const LEAF_DROP = { a: ag2.from + 9, b: ag2.from + 18 };
  const SWAP = ag2.from + 16;
  const RISE = { a: SWAP, b: SWAP + 22 };
  const WALK0 = RISE.b + 2;
  const STEP_T = 6;
  const SWING = 4;
  const STRIDE = 128;
  const NSTEP = 16;
  const LOOK_AFTER = 4;
  const LOOK_HOLD = 8;
  const stepT0 = (k: number) => WALK0 + k * STEP_T + (k >= LOOK_AFTER ? LOOK_HOLD : 0);
  const LOOK = { a: stepT0(LOOK_AFTER) - LOOK_HOLD - 2, b: stepT0(LOOK_AFTER) + 2 };
  const walkD = (fr: number): number => {
    let d = 0;
    for (let k = 0; k < NSTEP; k++) {
      const t0 = stepT0(k);
      if (fr < t0) break;
      if (fr < t0 + SWING) return k * STRIDE + smooth((fr - t0) / SWING) * STRIDE;
      d = (k + 1) * STRIDE;
    }
    return d;
  };
  const TIPTOE = 0.2; // heel up on the planted feet
  const footAt = (fr: number, near: boolean): { d: number; lift: number; pitch: number } => {
    let plant = 0;
    for (let k = near ? 0 : 1; k < NSTEP; k += 2) {
      const t0 = stepT0(k);
      if (fr < t0) break;
      const land = (k + 1) * STRIDE;
      if (fr < t0 + SWING) {
        const u = (fr - t0) / SWING;
        const e = smooth(u);
        return { d: lerp(plant, land, e), lift: 7 * Math.sin(Math.PI * u) + 1.5 * (1 - e), pitch: TIPTOE + 0.12 * Math.sin(Math.PI * u) };
      }
      plant = land;
    }
    return { d: plant, lift: 0, pitch: TIPTOE * clamp((fr - (WALK0 - 6)) / 6) };
  };
  const CA = Math.cos((55 * Math.PI) / 180);
  const SA = Math.sin((55 * Math.PI) / 180);
  const balakStandX = (fr: number) => BALAK.x - STAND_S * walkD(fr);
  const seatedPhase = f < SWAP;
  const standingVisible = !seatedPhase && balakStandX(f) > PORCH_EXIT;

  // seated: twirling the leaf (01a), glancing at the sparrow and the hen, restless in 01c / P1
  const leafInHand = f < LEAF_DROP.a;
  const nearLift = track(f, [
    [0, 1],
    [l1c.from + 20, 1],
    [l1c.from + 40, 0.35, "inOut"],
    [l1c.to - 30, 0.35],
    [l1c.to - 10, 1, "inOut"],
    [KNEEL_UP.a, 1],
    [KNEEL_UP.b, 0.15, "inOut"],
  ]);
  const twirl = (f * 0.035) % 1;
  const seatedLook = track(f, [
    [l1a.from, 0.1],
    [chotto - 10, 0.15],
    [chotto + 2, 0.55, "inOut"], // to the sparrow
    [chotto + 60, 0.55],
    [chotto + 76, 0.05, "inOut"], // back to his leaf
    [l1b.from + 30, 0.05],
    [l1b.from + 46, 0.6, "inOut"], // the hen on the edge
    [l1b.to - 30, 0.6],
    [l1b.to - 12, -0.45, "inOut"], // over his shoulder at his parents
    [l1c.from + 30, -0.45],
    [l1c.from + 46, 0.55, "inOut"], // out to the yard
    [p1.from + 6, 0.55],
    [p1.from + 14, -0.5, "inOut"], // they are laughing, backs to him
    [p1.to - 6, -0.5],
    [ag2.from - 2, 0.6, "inOut"], // decided
  ]);
  const seatedProps: SeatedChildProps = ep05SeatedProps({
    x: BALAK.x,
    y: BALAK.y,
    s: SEAT_S,
    f,
    lifeF: f,
    flip: true,
    pose: "handsTo",
    poseStart: 0,
    kneel: 2 * smooth((f - KNEEL_UP.a) / (KNEEL_UP.b - KNEEL_UP.a)),
    handTargets: { near: { x: lerp(56, 46, nearLift), y: lerp(-34, -112, nearLift) + 4 * Math.sin(f * 0.07) } },
    handShapes: { near: leafInHand ? "grip" : "open" },
    handTurns: { near: -1.4 },
    face: {
      lookX: seatedLook,
      smile: track(f, [
        [chotto, 0.3],
        [chotto + 10, 0.55, "inOut"],
        [chotto + 60, 0.4, "inOut"],
        [p1.from + 10, 0.4],
        [p1.to, 0.6, "inOut"],
      ]),
      eyesDown: track(f, [
        [chotto - 10, 0.35],
        [chotto + 2, 0.1, "inOut"],
        [chotto + 60, 0.1],
        [chotto + 76, 0.4, "inOut"],
        [l1b.from + 30, 0.4],
        [l1b.from + 46, 0.2, "inOut"],
      ]),
    },
    expression: f >= p1.from ? "playful" : "serene",
    expressionStart: p1.from,
    prevExpression: "serene",
    mouth: 0,
  });
  const hands = seatedPhase ? seatedChildHands(seatedProps) : null;
  // restless: a small rock on the seat in 01c and P1 (around the seat point)
  const rock = f >= l1c.from && f < ag2.from ? 1.6 * Math.sin((f - l1c.from) * 0.09) * smooth((f - l1c.from) / 20) : 0;

  // the leaf: in his fingers, then it drops to the floor and lies there (it stirs in P2)
  let leaf: React.ReactNode = null;
  {
    const dropFrom = (() => {
      const h = seatedChildHands({ ...seatedProps, f: LEAF_DROP.a, lifeF: LEAF_DROP.a, kneel: 2 * smooth((LEAF_DROP.a - KNEEL_UP.a) / (KNEEL_UP.b - KNEEL_UP.a)) });
      return h.nearPalm;
    })();
    if (leafInHand && hands) {
      leaf = <Ep05MangoLeaf x={hands.nearPalm.x} y={hands.nearPalm.y - 2} s={0.62} rot={-150 + 10 * Math.sin(f * 0.05)} twirl={twirl} />;
    } else {
      const u = clamp((f - LEAF_DROP.a) / (LEAF_DROP.b - LEAF_DROP.a));
      const flutter = (1 - u) * 14 * Math.sin(u * 9);
      const stir = f >= p2.from - 6 ? 6 * Math.sin((f - p2.from) * 0.32) * Math.exp(-Math.max(0, f - p2.from - 18) / 20) : 0;
      leaf = (
        <Ep05MangoLeaf
          x={lerp(dropFrom.x, LEAF_REST.x, u) + flutter * 0.4}
          y={lerp(dropFrom.y, LEAF_REST.y, u * u)}
          s={0.62}
          rot={lerp(-150, -8, u) + flutter + stir}
          twirl={u < 1 ? (u * 1.6) % 1 : 0}
        />
      );
    }
  }

  // standing: kneel-to-stand, then the tiptoe walk-off with a look back
  let standing: StandingChildProps | null = null;
  if (standingVisible) {
    const KNEEL_DROP = 128;
    const rise = EASE.inOut(clamp((f - RISE.a - 2) / (RISE.b - RISE.a - 2)));
    const walking = f >= WALK0 - 6;
    const D = walkD(f);
    let near = { x: 0, z: 0, lift: 0, pitch: 0 };
    let far = { x: 0, z: 0, lift: 0, pitch: 0 };
    let drop = 0;
    let shiftX = 0;
    let hipTilt = 0;
    if (!walking) {
      near = { x: lerp(2, 14, rise), z: lerp(-50, 12, rise), lift: 0, pitch: lerp(0.2, 0.04, rise) };
      far = { x: -2, z: lerp(-48, 0, rise), lift: 0, pitch: lerp(0.2, 0.04, rise) };
      drop = KNEEL_DROP * (1 - rise);
    } else {
      const n = footAt(f, true);
      const fs = footAt(f, false);
      near = { x: (n.d - D) * CA, z: (n.d - D) * SA, lift: n.lift, pitch: n.pitch };
      far = { x: (fs.d - D) * CA, z: (fs.d - D) * SA, lift: fs.lift, pitch: fs.pitch };
      const t = f - WALK0;
      const k = Math.max(0, [...Array(NSTEP).keys()].filter((i) => f >= stepT0(i)).length - 1);
      const loc = f - stepT0(k);
      const swingU = t >= 0 && loc < SWING ? loc / SWING : 1;
      const ramp6 = clamp((f - (WALK0 - 6)) / 6);
      drop = ramp6 * (-3 + (t >= 0 && loc < SWING ? 1.2 * Math.sin(Math.PI * swingU) : 0)); // up on the toes
      const stanceNear = k % 2 === 1;
      const weight = t >= 0 && loc < SWING ? Math.sin(Math.PI * swingU) : 0.15;
      shiftX = ramp6 * (stanceNear ? -2 : 2) * weight;
      hipTilt = ramp6 * (stanceNear ? 1.4 : -1.4) * weight;
    }
    const lookK = track(f, [
      [LOOK.a, 0],
      [LOOK.a + 4, 1, "inOut"],
      [LOOK.b - 4, 1],
      [LOOK.b + 2, 0, "inOut"],
    ]);
    standing = {
      x: balakStandX(f),
      y: BALAK.y,
      s: STAND_S,
      headScale: EP05R_SCALE.standingBalak.headScale,
      f,
      lifeF: f,
      flip: true,
      yaw: 1 - 0.5 * lookK,
      pose: "standIdle",
      expression: "playful",
      mouth: 0,
      face: { smile: 0.55, lookX: lerp(0.15, -0.6, lookK), lookY: lerp(0.12, -0.05, lookK) },
      gaze: [
        { at: { x: -620, y: -220 }, start: LOOK.a },
        { start: LOOK.b - 2 },
      ],
      legDrive: {
        near,
        far,
        pelvisDrop: drop,
        lean: walking ? 0.1 : lerp(0.42, 0.06, rise),
        shiftX,
        hipTilt,
      },
      bodyLean: "auto",
    };
  }

  /* ---------------- Charu ---------------- */
  // WINNOWING (the director, fine-tune 2026-11-28): she winnows rice in the kula on her lap, both hands on its sides
  // (far hand under the far rim, near hand gripping the near rim), a soft rhythmic toss: a little dip, the lip comes up,
  // the grains jump and settle, two small side shakes, husk drifts off the lip. Her shoulders and head ride the toss.
  // She lets the kula rest on her lap while she says "আজকাল ওকে..." (head up to Surendra, a glance at Balak), picks it
  // up absently on "একটু ফাঁক পেলেই", slows on "টুক করে", and works on through Surendra's line and the chatter. The kula
  // and both hand targets come from ONE function on the same twos clock as her acting, so the hands never slip.
  const charuRise = { a: cholo - 10, b: cholo + 16 };
  const CHARU_FAST: Array<[number, number]> = [
    [l1e.from, l1e.from + 20],
    [charuRise.a, dur],
  ];
  const cq = (fr: number) => ghibliClock(fr, "twos", CHARU_FAST);
  const KULA_S = 0.82;
  const LAP = { x: CHARU.x + 36, y: CHARU.y - 38 }; // the kula's back, between her hands, over her knees
  const FLOOR = { x: CHARU.x + 50, y: CHARU.y + 4 };
  const SET_DOWN = { a: l1f.from + 2, b: l1f.from + 22 };
  const TOSS_P = 26;
  const TOSS_T0 = 4;
  const work = (fr: number) =>
    track(fr, [
      [0, 1],
      [ajkal - 6, 1],
      [ajkal + 10, 0, "inOut"], // rests it on her lap to talk
      [fak - 2, 0],
      [fak + 10, 0.45, "inOut"], // picks it up again, absently
      [tuk - 6, 0.45],
      [tuk + 6, 0.15, "inOut"], // slows on "টুক করে বেরিয়ে যায়"
      [l1b.to - 4, 0.15],
      [l1b.to + 18, 1, "inOut"], // and works on through his line
      [p1.from - 2, 1],
      [p1.from + 8, 0.15, "inOut"], // laughing
      [p1.to - 6, 0.15],
      [p1.to + 12, 0.9, "inOut"],
      [ag3.from + 4, 0.9],
      [ag3.from + 14, 0.2, "inOut"], // laughing again
      [ag3.to - 6, 0.2],
      [l1e.from, 0.6, "inOut"],
      [l1e.from + 3, 0, "linear"], // the shout: she freezes
    ]);
  const kulaAt = (fr: number): KulaState => {
    const q = cq(fr);
    const amp = work(q);
    const ph = ((((q - TOSS_T0) % TOSS_P) + TOSS_P) % TOSS_P) / TOSS_P;
    const lift = -9.5 * bump(ph, 0.16, 0.56) + 1.8 * bump(ph, 0, 0.18) + 1.5 * bump(ph, 0.52, 0.72);
    const rot = -10 * bump(ph, 0.14, 0.5) + 2.8 * bump(ph, 0.46, 0.74);
    const shake = 1.8 * Math.sin((2 * Math.PI * 2 * (ph - 0.62)) / 0.38) * bump(ph, 0.62, 1);
    // resting on her lap it never quite stops: a slow settle and drift, so the held hands are never frozen
    const rest = 1 - amp;
    const driftX = rest * (1.1 * Math.sin(q * 0.045) + 0.5 * noise1(q * 0.02, 7));
    const driftR = rest * (1.4 * Math.sin(q * 0.033 + 1.2));
    const down = smooth((q - SET_DOWN.a) / (SET_DOWN.b - SET_DOWN.a));
    const up = 1 - down;
    return {
      x: lerp(LAP.x, FLOOR.x, down) + up * (amp * shake + driftX),
      y: lerp(LAP.y, FLOOR.y, down) + up * amp * lift * KULA_S - 5 * Math.sin(Math.PI * down),
      rot: lerp(-4, 0, down) + up * (amp * rot + driftR),
      ph,
      amp: amp * up,
    };
  };
  const kulaGripAt = (which: "near" | "far") => (fr: number) => kulaWorld(kulaAt(fr), KULA_GRIP[which], KULA_S);
  const charuHold = (fr: number) =>
    track(fr, [
      [SET_DOWN.b, 1],
      [SET_DOWN.b + 10, 0, "inOut"],
    ]);
  // Run only as far as the left porch post — past that the plate is bamboo / jungle, not a path.
  const charuRun: WalkOpts = {
    start: ag4.from - 6,
    dur: 80,
    fromX: 0,
    toX: -(CHARU.x - (PORCH_EXIT - 40)),
    scale: K,
    height: EP05R_CAST.charu.height,
    seed: EP05R_CAST.charu.seed,
    kind: "run",
    bodyTurn: -0.85,
    startIn: 12,
  };
  const charuBase = (fr: number): Partial<Pose> => {
    // turned toward Surendra over her work (>= 0.42 keeps her right arm the far arm while she holds the kula)
    const toSuren = track(fr, [
      [0, 0.44],
      [surenBabu, 0.44],
      [surenBabu + 14, 0.5, "inOut"],
      [l1e.from + 2, 0.5],
    ]);
    const k = kulaAt(fr);
    const wk = work(fr);
    const tossBody = k.amp * bump(k.ph, 0.1, 0.52);
    // talking to him over the rested kula: head up to Surendra, a glance at Balak on "চোখের আড়াল"
    const talkUp = track(fr, [
      [ajkal - 8, 0],
      [ajkal + 6, 1, "inOut"],
      [fak - 4, 1],
      [fak + 10, 0.35, "inOut"],
      [tuk - 10, 0.35],
      [tuk + 4, 0.85, "inOut"],
      [l1b.to + 4, 0.85],
      [l1b.to + 20, 0, "inOut"],
    ]);
    const atBalakGlance = track(fr, [
      [ajkal + 46, 0],
      [ajkal + 56, 1, "inOut"],
      [ajkal + 80, 1],
      [ajkal + 92, 0, "inOut"],
    ]);
    const tukShake = fr >= tuk && fr < tuk + 28 ? Math.sin(((fr - tuk) / 28) * Math.PI * 3) * bump((fr - tuk) / 28, 0, 1) : 0;
    const snap = track(fr, [
      [l1e.from + 2, 0],
      [l1e.from + 7, 1, "out"],
      [l1f.from + 4, 1],
      [l1f.from + 14, 0.2, "inOut"], // "বিনয়ের গলা না?" to her husband
      [biru - 8, 0.2],
      [biru + 4, 0.85, "inOut"], // the empty spot
    ]);
    const spot = track(fr, [
      [biru - 8, 0],
      [biru + 4, 1, "inOut"],
    ]);
    const laugh = track(fr, [
      [p1.from - 4, 0],
      [p1.from + 4, 1, "inOut"],
      [p1.to - 6, 1],
      [p1.to + 6, 0, "inOut"],
      [ag3.from + 6, 0],
      [ag3.from + 14, 0.8, "inOut"],
      [ag3.to - 10, 0.8],
      [ag3.to, 0.2, "inOut"],
      [l1e.from, 0],
    ]);
    const fear = track(fr, [
      [l1e.from + 2, 0],
      [l1e.from + 8, 0.8, "out"],
      [biru, 0.8],
      [biru + 10, 1, "inOut"],
    ]);
    const handMouth = track(fr, [
      [l1f.to - 2, 0],
      [l1f.to + 10, 1, "inOut"],
      [charuRise.a - 2, 1],
      [charuRise.a + 6, 0, "inOut"],
    ]);
    const kneel = 1 - smooth((fr - charuRise.a) / (charuRise.b - charuRise.a));
    const run = fr >= charuRun.start ? walkPose(fr, charuRun) : {};
    const turnLeft = smooth((fr - (charuRise.a + 6)) / 16);
    const speak = roleMouth(SCENE_ID, "charu", fr);
    const holdW = charuHold(fr) * (1 - handMouth) * kneel;
    // eyes on her work while she winnows (not while she talks, laughs or is afraid)
    const onWork = clamp(0.25 + wk) * (1 - talkUp) * (1 - laugh) * (1 - fear) * (1 - spot);
    return {
      kneel,
      bodyTurn: lerp(toSuren, -0.6, turnLeft),
      lean: 4 + 3 * onWork + 1.8 * tossBody + 3 * laugh - 2 * talkUp + 9 * smooth((fr - SET_DOWN.a) / 8) * (1 - smooth((fr - SET_DOWN.b) / 10)) + 3 * fear * (1 - turnLeft),
      headTurn: lerp(lerp(0.05 + 0.08 * Math.sin(fr * 0.013) + 0.12 * talkUp - 0.5 * atBalakGlance, -0.62, snap), 0, turnLeft),
      headTilt: 3 + 5 * laugh + 2 * Math.sin(fr * 0.021) + 3 * tukShake - 2 * atBalakGlance,
      headNod:
        -3 * laugh + 3 * spot + 5 * onWork + 1.4 * tossBody - 2 * talkUp + headNods(fr, l1c.from + 30, 2, 14, 4) + headNods(fr, chokhe + 10, 2, 14, 4) - 4 * fear * (1 - spot),
      eyeY: 0.35 * spot + 0.55 * onWork,
      eyeX: -0.3 * spot - 0.45 * atBalakGlance,
      brow: lerp(0.15 + 0.25 * talkUp + 0.2 * atBalakGlance, 0.85, fear),
      browTilt: lerp(0.1 - 0.15 * atBalakGlance, 0.55, fear),
      smile: lerp(0.4 + 0.4 * laugh + 0.12 * talkUp + 0.12 * Math.abs(tukShake), 0.02, fear),
      lid: 0.25 * laugh + 0.12 * onWork,
      gasp: 0.3 * fear * (speak > 0.05 ? 0.4 : 1),
      bodyY: laugh * 1.4 * Math.abs(Math.sin(fr * 0.5)) + 0.8 * tossBody,
      // both hands on the kula: the far (right) hand under the far rim, the near (left) hand gripping the near rim
      hold: holdW,
      reach: -holdW,
      reachUp: 0,
      mouthHand: -handMouth,
      rHand: "relaxed",
      lHand: holdW > 0.3 ? "hold" : "relaxed",
      ...run,
    };
  };
  const charuActing = withGhibliActing(charuBase, { personality: "mother", seed: 51, wind: 0.2, fastWindows: CHARU_FAST });
  const charuWalla: Array<[number, number]> = [
    [ag2.from + 4, ag2.from + 38],
    [ag2.from + 74, l1d.from + 40],
    [l1d.from + 86, kokhon - 4],
  ];
  const charuMouth = (fr: number): MouthState => {
    const m = roleMouth(SCENE_ID, "charu", fr);
    if (m > 0.01) return mouthFromRms(m, fr);
    const lk = fr >= p1.from && fr < p1.to + 4 ? smooth((fr - p1.from) / 4) * smooth((p1.to + 4 - fr) / 6) : 0;
    const lk3 = fr >= ag3.from + 8 && fr < ag3.to - 4 ? 0.7 : 0;
    if (lk + lk3 > 0) return laughMouth(fr, Math.max(lk, lk3));
    const w = chatRms(fr, charuWalla, 1.3);
    return w > 0 ? mouthFromRms(w, fr) : MOUTH_REST;
  };
  const charuX = CHARU.x + (f >= charuRun.start ? walkTravel(f, charuRun).bodyX : 0);
  const charuOnPorch = charuX > PORCH_EXIT;

  /* ---------------- Surendra ---------------- */
  const FAN_DROP = l1f.from + 30;
  const surenRise = { a: l1g.from + 2, b: l1g.from + 18 };
  const surenRun: WalkOpts = {
    start: ag4.from - 2,
    dur: 84,
    fromX: 0,
    toX: -(SUREN.x - (PORCH_EXIT - 40)),
    scale: K,
    height: EP05R_CAST.surendra.height,
    seed: EP05R_CAST.surendra.seed,
    kind: "run",
    bodyTurn: -0.85,
    startIn: 10,
  };
  const fanAmp = (fr: number) =>
    track(fr, [
      [0, 1],
      [l1c.from - 4, 1],
      [l1c.from + 6, 0.2, "inOut"],
      [l1c.to, 0.2],
      [p1.to, 1, "inOut"],
      [l1e.from, 1],
      [l1e.from + 3, 0, "linear"],
    ]);
  const surenBase = (fr: number): Partial<Pose> => {
    const toCharu = track(fr, [
      [0, -0.24],
      [l1b.from - 10, -0.24],
      [l1b.from + 4, -0.32, "inOut"],
    ]);
    const atBalak = track(fr, [
      [chotto + 4, 0],
      [chotto + 16, 1, "inOut"],
      [chotto + 56, 1],
      [chotto + 70, 0, "inOut"],
    ]);
    const laugh = track(fr, [
      [l1c.from - 2, 0],
      [l1c.from + 6, 0.9, "inOut"],
      [l1c.from + 40, 0.5, "inOut"],
      [chokhe, 0.2, "inOut"],
      [p1.from - 4, 0.2],
      [p1.from + 4, 1, "inOut"],
      [p1.to - 6, 1],
      [p1.to + 6, 0, "inOut"],
      [ag3.from + 4, 0],
      [ag3.from + 12, 0.9, "inOut"],
      [ag3.to - 10, 0.9],
      [ag3.to, 0.2, "inOut"],
      [l1e.from, 0],
    ]);
    const snap = track(fr, [
      [l1e.from + 3, 0],
      [l1e.from + 8, 1, "out"],
    ]);
    const half = track(fr, [
      [l1e.from + 6, 0],
      [l1e.from + 18, 1, "inOut"],
    ]);
    const tap = fr >= chokhe + 6 && fr < l1c.to - 6 ? smooth((fr - chokhe - 6) / 8) * smooth((l1c.to - 6 - fr) / 10) : 0;
    const fanDown = track(fr, [
      [FAN_DROP - 14, 0],
      [FAN_DROP, 1, "inOut"],
    ]);
    const point = fr >= l1g.from + 2 && fr < cholo + 2 ? smooth((fr - l1g.from - 2) / 6) * smooth((cholo + 2 - fr) / 8) : 0;
    const beckon = fr >= cholo + 2 && fr < ag4.from ? Math.sin((fr - cholo) * 0.42) * smooth((fr - cholo - 2) / 6) : 0;
    const kneel = lerp(1, 0.78, half) * (1 - smooth((fr - surenRise.a) / (surenRise.b - surenRise.a)));
    const run = fr >= surenRun.start ? walkPose(fr, surenRun) : {};
    const speak = roleMouth(SCENE_ID, "surendra", fr);
    return {
      kneel,
      bodyTurn: lerp(toCharu, -0.36, snap),
      lean: -3 * laugh + 9 * half * kneel + 6 * fanDown * (1 - smooth((fr - FAN_DROP) / 10)),
      headTurn: lerp(toCharu * 0.6 + 0.2 * atBalak + 0.04 * Math.sin(fr * 0.017), -0.3, snap),
      headTilt: -4 * laugh + 2 * Math.sin(fr * 0.019),
      headNod: -5 * laugh + headNods(fr, ajkal + 20, 2, 16, 4) + headNods(fr, tuk + 12, 3, 12, 5) + 3 * atBalak,
      eyeX: -0.2 * atBalak,
      brow: lerp(0.1 + 0.15 * tap, 0.9, snap),
      browTilt: lerp(0, 0.4, snap),
      smile: lerp(0.4 + 0.45 * laugh, 0.02, snap),
      lid: 0.25 * laugh,
      gasp: 0.25 * snap * (speak > 0.05 ? 0.4 : 1),
      bodyY: laugh * 1.6 * Math.abs(Math.sin(fr * 0.46)),
      rProp: fr < FAN_DROP ? "palmFan" : "",
      rHand: fr < FAN_DROP ? "hold" : point > 0.3 ? "point" : "relaxed",
      rS: lerp(lerp(14, 4, tap), -2, fanDown) + 6 * beckon,
      rE: lerp(lerp(126, 104, tap), -10, fanDown) - 12 * Math.abs(beckon),
      jab: point,
      lS: 4,
      lE: -30,
      ...run,
    };
  };
  const surenActing = withGhibliActing(surenBase, { personality: "adult", seed: 23, wind: 0.2, fastWindows: [[l1e.from, l1e.from + 20], [surenRise.a, dur]] });
  const surenWalla: Array<[number, number]> = [
    [ag2.from + 40, ag2.from + 72],
    [l1d.from + 42, l1d.from + 84],
    [kokhon - 4, kokhon + 30],
  ];
  const surenMouth = (fr: number): MouthState => {
    const m = roleMouth(SCENE_ID, "surendra", fr);
    if (m > 0.01) return mouthFromRms(m, fr);
    const lk = fr >= p1.from && fr < p1.to + 4 ? smooth((fr - p1.from) / 4) * smooth((p1.to + 4 - fr) / 6) : 0;
    const lk3 = fr >= ag3.from + 6 && fr < ag3.to - 4 ? 0.8 : 0;
    if (lk + lk3 > 0) return laughMouth(fr + 7, Math.max(lk, lk3));
    const w = chatRms(fr, surenWalla, 4.1);
    return w > 0 ? mouthFromRms(w, fr) : MOUTH_REST;
  };
  const surenX = SUREN.x + (f >= surenRun.start ? walkTravel(f, surenRun).bodyX : 0);
  const surenOnPorch = surenX > PORCH_EXIT;
  const fanProps = { palmFan: makePalmFanInHand((fr) => fanAmp(fr) * (16 * Math.sin(fr * 0.42) + 3 * noise1(fr * 0.05, 4))) };

  /* ---------------- figures ---------------- */
  const kula = kulaAt(f);
  const charuEl = (
    <Ep05Person
      cast={EP05R_CAST.charu}
      sitStyle="kneel"
      softSleeves
      x={charuX}
      y={CHARU.y}
      scale={K}
      f={f}
      lifeF={f}
      light={EP05R_LIGHT.lateMorning}
      acting={charuActing}
      mouth={charuMouth}
      talk={(fr) => roleMouth(SCENE_ID, "charu", fr)}
      holdAt={kulaGripAt("far")}
      reachAt={kulaGripAt("near")}
      reachExact
      breathRate={f >= l1e.from ? 1.7 : 1}
      shadowRx={70 * K}
    />
  );
  const surenEl = (
    <Ep05Person
      cast={EP05R_CAST.surendra}
      sitStyle="crossLegged"
      x={surenX}
      y={SUREN.y}
      scale={K}
      f={f}
      lifeF={f}
      light={EP05R_LIGHT.lateMorning}
      acting={surenActing}
      mouth={surenMouth}
      talk={(fr) => roleMouth(SCENE_ID, "surendra", fr)}
      props={fanProps}
      pointAt={() => NEXT_DOOR}
      pointReach={0.9}
      breathRate={f >= l1e.from ? 1.6 : 1}
      shadowRx={74 * K}
    />
  );

  // hens: one wanders along the veranda edge in 01b (Balak watches it); one pecks right of Surendra and scatters at the shout
  const henA = (
    <Hen
      x={0}
      y={0}
      s={K * 0.95}
      lifeF={f}
      seed={5}
      variant={1}
      path={[
        { f: l1b.from - 30, x: 1040, y: PORCH_EDGE },
        { f: l1b.from + 70, x: 900, y: PORCH_EDGE },
        { f: l1b.to + 10, x: 860, y: PORCH_EDGE + 2 },
        { f: l1c.to, x: 1100, y: PORCH_EDGE },
      ]}
      peckAt={[l1b.from + 80, l1b.from + 120, l1b.from + 168]}
      autoCluck={false}
    />
  );
  const henB = (
    <Hen
      x={1080}
      y={PORCH_EDGE + 2}
      s={K * 0.95}
      lifeF={f}
      seed={8}
      variant={0}
      flip
      autoPeck
      autoCluck={false}
      scatterAt={l1e.from + 3}
      scatterDir={1}
      scatterDist={260}
    />
  );

  const occluders = (
    <g>
      <defs>
        <clipPath id="ep05r-s01-posts">
          {POST_OCCLUDERS.map((r, i) => (
            <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} />
          ))}
        </clipPath>
      </defs>
      <image
        href={staticFile(PLATE)}
        x={PLATE_RECT.x}
        y={PLATE_RECT.y}
        width={PLATE_RECT.w}
        height={PLATE_RECT.h}
        preserveAspectRatio="xMidYMid slice"
        clipPath="url(#ep05r-s01-posts)"
      />
    </g>
  );

  const figureBlur = 2.2 * rack;
  const cu = S01_CU_DETAILS.find((d) => d.match(shot.name) && cuDetailActive(cam.zoom, d.zoom));

  return (
    <div style={{ position: "absolute", inset: 0, background: "#e9d6b4", overflow: "hidden" }}>
      <GhibliStage cam={cam} background="#e9d6b4" stable={Boolean(cu)}>
        <GhibliPreload files={[...PRELOAD, ...NATURE_FILES]} />
        {cu ? <CuDetailScreen href={cu.href} /> : <PaintedPlate href={PLATE} />}
        {/* sky life: a few birds over the bamboo (Shot 1) — skip over CU so soft flock art doesn't muddy the plate */}
        {!cu && (
          <GhibliLayer depth={1}>
            <GhibliBirdFlock f={f} start={l1a.from + 10} dur={170} from={{ x: 1520, y: 150 }} to={{ x: 2250, y: 70 }} count={5} s={0.8} lifeF={f} />
            <GhibliBirdFlock f={f} start={ag3.from + 10} dur={150} from={{ x: -160, y: 190 }} to={{ x: 900, y: 70 }} count={4} s={0.7} lifeF={f} />
            <GhibliCloudShadows region={{ x: -240, y: PORCH - 40, w: 2400, h: 460 }} lifeF={f} speed={0.9} opacity={f >= ag3.from - 40 && f < l1e.from + 40 ? 0.16 : 0.08} />
          </GhibliLayer>
        )}
        {!cu && (
          <GhibliLayer depth={1}>
            <GhibliDappledLight region={{ x: 120, y: 1000, w: 1650, h: 220 }} lifeF={f} intensity={0.28} density={0.8} seed={21} />
            <YardNature marks="veranda" lifeF={f} />
          </GhibliLayer>
        )}
        <GhibliLayer depth={1}>
          <FigureDefs f={f} zoom={cam.zoom} />
          <GhibliCutout
            file="images/ghibli_ep04/madur_mat_veranda_sketch.png"
            anchor={{ width: 1529, height: 600, anchorX: 0.5, anchorY: 0.62 }}
            x={MAT.x}
            y={MAT.y}
            targetHeight={MAT.h}
          />
          {f >= FAN_DROP && <Ep05PalmFan x={FAN_REST.x} y={FAN_REST.y} s={0.8 * K} rot={-78} />}
          {!leafInHand && leaf}
          {/* the crow on the eave (caws in AG3, lifts off at the shout) */}
          <Crow x={1180} y={440} s={0.62} lifeF={f} seed={4} cawAt={[ag3.from + 14, ag3.from + 30]} lookAt={[ag3.from + 4, l1d.from + 40]} takeOffAt={l1e.from + 4} takeOffDir={1} />
          {/* a sparrow hops on the veranda edge by Balak (01a) and flies at the hen */}
          <Sparrow
            x={390}
            y={PORCH_EDGE}
            s={K}
            lifeF={f}
            seed={6}
            hopAt={[l1a.from + 30, chotto - 6, chotto + 40, l1a.to - 20]}
            hopLen={[5, 4, -5, 6]}
            peckAt={[l1a.from + 60, chotto + 14, chotto + 70]}
            tiltAt={[chotto + 4]}
            flutterAt={[l1b.from + 36]}
            flutterLen={-120}
            opacity={1 - clamp((f - l1b.from - 36) / 10)}
          />
        </GhibliLayer>
        <GhibliLayer depth={1} extraBlur={0}>
          {/* Balak (behind the parents' line), sharp through the rack */}
          {seatedPhase && (
            <g transform={`rotate(${rock.toFixed(3)} ${BALAK.x} ${BALAK.y})`}>
              <Ep05SeatedBalak {...seatedProps} zoom={cam.zoom} />
              {leafInHand && leaf}
            </g>
          )}
          {standing && <Ep05StandingBalak {...standing} zoom={cam.zoom} />}
        </GhibliLayer>
        <GhibliLayer depth={1} extraBlur={figureBlur}>
          <FigureDefs f={f} zoom={cam.zoom} />
          {henA}
          {surenOnPorch && surenEl}
          <Kula k={kula} s={KULA_S} />
          {charuOnPorch && charuEl}
          <KulaGrains k={kula} s={KULA_S} />
          <KulaChaff fq={cq(f)} period={TOSS_P} t0={TOSS_T0} amp={(q) => work(q) * (1 - smooth((q - SET_DOWN.a) / (SET_DOWN.b - SET_DOWN.a)))} at={kulaAt} s={KULA_S} />
          {henB}
        </GhibliLayer>
        {!cu && <GhibliLayer depth={1}>{occluders}</GhibliLayer>}
        {!cu && cam.zoom < 1.5 && (
          <GhibliLayer depth={1.14} extraBlur={2.6} opacity={1 - clamp((cam.zoom - 1.2) / 0.3)}>
            {(() => {
              const a = FgScreenPos(cam, 1.14, 90, 1085);
              const b = FgScreenPos(cam, 1.14, 1830, 1090);
              return (
                <g>
                  <FgGrassClump x={a.x} y={a.y} w={360 * a.k} h={190 * a.k} lifeF={f} seed={3} flowers="wild" />
                  <FgGrassClump x={b.x} y={b.y} w={400 * b.k} h={170 * b.k} lifeF={f} seed={8} flowers="marigold" />
                </g>
              );
            })()}
          </GhibliLayer>
        )}
        <GhibliGrade warmth={0.14} vignette={0.24} paperOpacity={0.08} />
      </GhibliStage>
      <SkeletonTag sceneId={SCENE_ID} shot={shot} f={f} />
    </div>
  );
};

