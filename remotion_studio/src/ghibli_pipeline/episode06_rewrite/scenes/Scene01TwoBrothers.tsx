import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { clamp, EASE, hash, lerp, makeActing, noise1, track } from "../../../cinematic/core/anim";
import type { Cam } from "../../../cinematic/core/Stage";
import { CAST } from "../../../cinematic/rig/cast";
import { Crow as _UnusedCrow, HenFamily, Sparrow } from "../../../cinematic/life/VillageLife";
import { MOUTH_REST, type MouthState } from "../../../cinematic/rig/lipsync";
import {
  BASE_POSE,
  type CastMember,
  GESTURES6,
  type Lighting,
  type Pose,
  Puppet,
  type PropRenderer,
  scoldPulse,
  shoutMouth,
  SWAT,
  swatPulse,
  walkPose,
  walkTravel,
  type WalkOpts,
} from "../../../cinematic/rig/Puppet";
import { EP06_CHILD_SCALE } from "../../../cinematic/rig/cast";
import { StandingChild, standingChildJoints, standingLocal, type GazeKey, type StandingChildProps, type StandingPose } from "../../../episode05/rig/StandingChild";
import { Slate, BrassThali, PROP_REF } from "../../../episode06/props/Ep06Props";
import { ContactShadow, GhibliCharFilterDefs, GhibliGrade, GhibliLayer, GhibliPreload, GhibliStage } from "../../GhibliStage";
import { GhibliBirdFlock, GhibliCloudShadows, GhibliDappledLight, GhibliDustPuff } from "../../core/GhibliLifeKit";
import { PondButterflies } from "../../episode04/Ep04PondLife";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { EP05_BALAK_AGE, EP05_BALAK_LOOK } from "../../episode05_rewrite/ep05BalakLook";
import { EP05_BALAK_INK, EP05_GLOW, Ep05BalakDivine, Ep05BalakGroundGlow, Ep05BalakInkDefs, ep05GlowLevel } from "../../episode05_rewrite/Ep05BalakDivine";
import { camAt, frameOn, PaintedPlate, PLATE_RECT, plateKeep, SUN_AFTERNOON, type Shot, shotAt, WarmWash } from "../../episode05_rewrite/scenes/RewriteKit";
import { ep06rPhraseLocal } from "../subtitles";
import { EP06_CALM_RATE } from "./Ep06Calm";
import { ep06rSpan } from "../timing";
import { roleMouth6 } from "./Ep06Skel";

void _UnusedCrow;

/**
 * Ghibli Episode 6 rewrite, Scene 01 `01_two_brothers_and_khadam` (frames 679-1628; blueprint section 4, book chapter 10).
 *
 * BEATS: AG1 (the boys walk home along the lane with their slates, then into the courtyard with the two empty brass plates)
 * . 01a (the elder crouches by the plates, tapping one, impatient; the push toward Balak on "আর তারই পাশে") . 01b (he
 * stomps over and scolds, a finger jabbing) . AG2 (the single swat in wide shot, then a dead stop: nobody moves for a
 * few frames, the music stops) . 01c (Balak cries; the khadam clacks off screen left; the elder freezes, bolts right past
 * Balak behind the hut's corner; Balak's eyes follow him and find his hiding place, a face edges out for a moment).
 *
 * SETS (stand-ins, README): lane = ghibli_ep06/village_lane_back; courtyard = ujanchar_veranda_back; the hiding corner is
 * the right-hand hut (x >= HUT_X): HutOccluder redraws the plate over the figures there so whoever stands behind it is
 * hidden by the pole and the wall. Everything in this file also serves Scene 02 (exports: Yard, figures, props, life).
 *
 * SOUND NEEDS (scene-local frames, add 679): plate_clink at TAPS, slate_tap at SLATE_LAY, swat at HIT (music stops dead),
 * child_sniff at SNIFFS, khadam_step_1..3 at CLACKS (off screen left, nearer each time), hens_scatter at HEN_SCATTER,
 * sparrow flutter at CLACK1, elder_run footsteps from DART, ep06/khadam_pulse + tanpura_drone_low_hot from CLACK1.
 */
export const SC01 = "01_two_brothers_and_khadam";
const SC = SC01;
const span = ep06rSpan;
const ph = (snippet: string, fallback: number) => ep06rPhraseLocal(SC, snippet, fallback);

/* ============================================================================================================== */
/* Shared geometry (plate world px; the veranda plate is 2400 x 1350 drawn at x -240, y -135)                       */
/* ============================================================================================================== */

/** Adult Puppet scale at ground y (a gentle perspective: horizon about y 640, K = 0.8 at y 975). */
export const EP6_K = (y: number): number => 0.8 * clamp((y - 640) / 335, 0.35, 1.25);
/** Where the grown-ups and boys stand in the courtyard. */
export const BAL = { x: 1400, y: 985 };
/** The hiding corner: the hut's pole is at x about 2006; everything right of it is drawn under HutOccluder. */
export const HUT_X = 2006;
export const HIDE = { x: 2044, y: 962 };
export const BAL_S = (y = BAL.y) => EP06_CHILD_SCALE.standingBalak.s * EP6_K(y);
export const BAL_HS = EP06_CHILD_SCALE.standingBalak.headScale;
const PROP_S = (y = BAL.y) => BAL_S(y) / PROP_REF.childS;
export const SUN: Lighting = SUN_AFTERNOON;
const INK = "#3A2618";
const io = "inOut" as const;
const r1 = (v: number) => Math.round(v * 10) / 10;
const sstep = (t: number) => {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
};

/** The brass plates and slates lying in the courtyard (x, y on the grass in front of the porch). */
export const PLATES = [
  { x: 1088, y: 1012 },
  { x: 1172, y: 1016 },
];

/* ============================================================================================================== */
/* Foot-locked child walk for StandingChild (legDrive), as Ghibli Episode 4 scene 01 / Episode 5 scene 03          */
/* ============================================================================================================== */

export interface ChildWalk {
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
export const walkD = (w: ChildWalk, fr: number): number => {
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
export const walkEnd = (w: ChildWalk) => w.start + w.steps * w.stepF;
export const walkDrive = (w: ChildWalk, fr: number): StandingChildProps["legDrive"] => {
  if (fr < w.start || fr > walkEnd(w) + 8) return undefined;
  const D = walkD(w, fr);
  const n = walkFoot(w, fr, true);
  const fs = walkFoot(w, fr, false);
  const t = fr - w.start;
  const loc = t % w.stepF;
  const swingU = loc < w.swing ? loc / w.swing : 1;
  const live = 1 - clamp((fr - (walkEnd(w) - 4)) / 6);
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

/* ============================================================================================================== */
/* Figures                                                                                                          */
/* ============================================================================================================== */

/** A Puppet in the Ghibli ink with its contact shadow. */
export const Kid: React.FC<{
  cast: CastMember;
  f: number;
  x: number;
  y: number;
  scale: number;
  acting: (f: number) => Partial<Pose>;
  mouth?: MouthState;
  talk?: number;
  breathRate?: number;
  props?: Record<string, PropRenderer>;
  light?: Lighting;
  footwear?: "khadam";
  reachAt?: (f: number) => { x: number; y: number };
  swatAt?: (f: number) => { x: number; y: number };
  pointAt?: (f: number) => { x: number; y: number };
  opacity?: number;
  shadowW?: number;
}> = ({ cast, f, x, y, scale, acting, mouth, talk = 0, breathRate, props, light = SUN, footwear, reachAt, swatAt, pointAt, opacity, shadowW = 34 }) => (
  <g opacity={opacity}>
    <ContactShadow x={x} y={y + 2} rx={shadowW * scale} ry={9 * scale} opacity={0.3} castStretch={1.15} />
    <g filter="url(#ghibli-char-ink)">
      <Puppet
        cast={cast}
        f={f}
        lifeF={f}
        x={x}
        y={y}
        scale={scale}
        light={light}
        acting={acting}
        mouth={() => mouth ?? MOUTH_REST}
        talk={() => talk}
        breathRate={breathRate}
        props={props}
        footwear={footwear}
        reachAt={reachAt}
        swatAt={swatAt}
        pointAt={pointAt}
      />
    </g>
  </g>
);

/** Mouth of a role from the voice envelope. */
export const mouthOf = (sceneId: string, role: string, f: number): { m: MouthState; talk: number } => {
  const r = roleMouth6(sceneId, role, f);
  return { m: mouthFromRms(r, f), talk: r };
};

/** Standing Balak with his restrained halo, ground glow and contact shadow (glowBeat 0..1). */
export const BalakStand: React.FC<{ props: StandingChildProps; zoom: number; glowBeat?: number; slate?: React.ReactNode }> = ({ props, zoom, glowBeat = 0, slate }) => {
  const p: StandingChildProps = { ...props, ...EP05_BALAK_LOOK, age: EP05_BALAK_AGE, build: "healthy", sturdy: true, inkZoom: zoom };
  const j = standingChildJoints(p);
  const s = p.s ?? 1;
  return (
    <g>
      <Ep05BalakDivine cx={j.glowAnchor.x} cy={j.glowAnchor.y} r={EP05_GLOW.haloR * j.headScale} glow={ep05GlowLevel("halo", glowBeat)} f={p.f} />
      <ContactShadow x={p.x} y={p.y + 2} rx={40 * s} ry={9 * s} opacity={0.3} castStretch={1.15} />
      <Ep05BalakGroundGlow x={p.x} y={p.y + 4} rx={110 * s} ry={20 * s} level={ep05GlowLevel("ground", glowBeat)} />
      <g filter={`url(#${EP05_BALAK_INK})`}>
        <StandingChild {...p} />
      </g>
      {slate}
    </g>
  );
};

/** The slate the elder swings (a Puppet hand prop, hanging from its top edge). */
export const slateProp: PropRenderer = ({ worldRot, scale }) => {
  const u = 1.9 * scale;
  return (
    <g transform={`rotate(${-worldRot})`}>
      <Slate x={0} y={9 * u} s={u / 2} turnY={0.55} seed={1} />
    </g>
  );
};
export const ELDER_PROPS = { slate: slateProp };

/** Gaze target in figure units (head direction kept in the plate's good range; the eyes carry the rest). */
export const gazeAt = (P: { x: number; y: number }, bx: number, by: number, bs: number, flip = false): { x: number; y: number } => {
  const from = { x: bx + (flip ? -12 : 12), y: by - 140 * (bs / 0.45) * 0.45 };
  const dx = P.x - from.x;
  const dy = P.y - from.y;
  const l = Math.hypot(dx, dy) || 1;
  let ux = dx / l;
  let uy = dy / l;
  const UX = 0.72;
  if (Math.abs(ux) > UX) {
    ux = Math.sign(ux) * UX;
    uy = (uy > 0.2 ? 1 : -1) * Math.sqrt(1 - UX * UX);
  }
  return standingLocal({ x: from.x + ux * l, y: from.y + uy * l }, bx, by, bs, flip);
};
export type { GazeKey, StandingPose };

/* ============================================================================================================== */
/* Nature and props (STO-22c / the director's standing request: plenty of Bengal village life)                      */
/* ============================================================================================================== */

/** A hibiscus bush: dark leaves and red five-petal blooms (জবা). */
export const HibiscusBush: React.FC<{ x: number; y: number; s?: number; lf: number; seed?: number }> = ({ x, y, s = 1, lf, seed = 1 }) => {
  const sway = Math.sin(lf * 0.035 + seed) * 1.6;
  const leaves = Array.from({ length: 16 }, (_, i) => {
    const h = hash(i * 3.7 + seed);
    const a = -Math.PI / 2 + (h - 0.5) * 2.4;
    const l = (46 + hash(i + seed * 9) * 52) * s;
    return { a, l, i };
  });
  return (
    <g transform={`translate(${r1(x)} ${r1(y)})`} pointerEvents="none">
      <ellipse cx={0} cy={2} rx={70 * s} ry={9 * s} fill="#2a2a14" opacity={0.28} />
      {leaves.map((q) => {
        const ex = Math.cos(q.a) * q.l + sway * (q.l / 90);
        const ey = Math.sin(q.a) * q.l;
        return (
          <g key={q.i}>
            <path d={`M 0 0 Q ${r1(ex * 0.4)} ${r1(ey * 0.5)} ${r1(ex)} ${r1(ey)}`} stroke="#3c5a2a" strokeWidth={2 * s} fill="none" strokeLinecap="round" />
            <ellipse cx={ex} cy={ey} rx={13 * s} ry={7 * s} fill={q.i % 3 ? "#4b7332" : "#5a8438"} stroke={INK} strokeWidth={0.8} strokeOpacity={0.45} transform={`rotate(${r1((q.a * 180) / Math.PI + 90)} ${r1(ex)} ${r1(ey)})`} />
          </g>
        );
      })}
      {[0, 1, 2, 3].map((i) => {
        const h = hash(i * 5.1 + seed);
        const bx = (-36 + i * 24 + h * 10) * s + sway * 0.6;
        const by = (-48 - h * 42) * s;
        return (
          <g key={i} transform={`translate(${r1(bx)} ${r1(by)}) rotate(${r1(h * 70)}) scale(${r1(s * 100) / 100})`}>
            {[0, 1, 2, 3, 4].map((k) => (
              <ellipse key={k} cx={0} cy={-8} rx={6.4} ry={9} fill="#cf3b2e" stroke="#7a1d18" strokeWidth={0.6} strokeOpacity={0.6} transform={`rotate(${k * 72})`} />
            ))}
            <circle r={3} fill="#f6c24a" />
            <path d="M 0 0 L 2 -13" stroke="#a8321f" strokeWidth={1.2} />
          </g>
        );
      })}
    </g>
  );
};

/** A marigold (গাঁদা) clump: orange and yellow pom blooms on green stems. */
export const MarigoldClump: React.FC<{ x: number; y: number; s?: number; lf: number; seed?: number }> = ({ x, y, s = 1, lf, seed = 2 }) => (
  <g transform={`translate(${r1(x)} ${r1(y)})`} pointerEvents="none">
    <ellipse cx={0} cy={2} rx={34 * s} ry={5 * s} fill="#2a2a14" opacity={0.25} />
    {Array.from({ length: 7 }, (_, i) => {
      const h = hash(i * 2.9 + seed);
      const bx = (-26 + i * 9 + h * 4) * s;
      const sway = Math.sin(lf * 0.04 + i + seed) * 1.4;
      const by = (-26 - h * 22) * s;
      return (
        <g key={i}>
          <path d={`M ${r1(bx * 0.6)} 0 Q ${r1(bx * 0.8)} ${r1(by * 0.5)} ${r1(bx + sway)} ${r1(by)}`} stroke="#4a6e2e" strokeWidth={1.8 * s} fill="none" />
          <ellipse cx={bx * 0.8} cy={by * 0.45} rx={9 * s} ry={4 * s} fill="#5a8238" transform={`rotate(${r1(-30 + i * 14)} ${r1(bx * 0.8)} ${r1(by * 0.45)})`} />
          <circle cx={bx + sway} cy={by} r={8.5 * s} fill={i % 2 ? "#e8941c" : "#f1b52a"} stroke="#a4560f" strokeWidth={0.7} strokeOpacity={0.55} />
          <circle cx={bx + sway} cy={by} r={5 * s} fill={i % 2 ? "#f4b33a" : "#f8cf4a"} opacity={0.9} />
        </g>
      );
    })}
  </g>
);

/** A tulsi mancha (তুলসীমঞ্চ): a small clay pedestal with a leafy tulsi plant. */
export const TulsiMancha: React.FC<{ x: number; y: number; s?: number; lf: number }> = ({ x, y, s = 1, lf }) => (
  <g transform={`translate(${r1(x)} ${r1(y)}) scale(${s})`} pointerEvents="none">
    <ellipse cx={0} cy={3} rx={44} ry={7} fill="#2a2014" opacity={0.3} />
    <path d="M -26 0 L -22 -40 L 22 -40 L 26 0 Z" fill="#c9a07a" stroke={INK} strokeWidth={1} strokeOpacity={0.55} />
    <path d="M -22 -40 L 22 -40 L 22 -34 L -22 -34 Z" fill="#b88a64" />
    <path d="M -17 -48 L -15 -62 L 15 -62 L 17 -48 Z" fill="#d6b08a" stroke={INK} strokeWidth={0.8} strokeOpacity={0.5} />
    <path d="M -26 -2 L 26 -2" stroke="#8a5a3a" strokeWidth={2} opacity={0.5} />
    {Array.from({ length: 14 }, (_, i) => {
      const h = hash(i * 1.7 + 4);
      const a = -Math.PI / 2 + (h - 0.5) * 2.2;
      const l = 14 + hash(i + 9) * 22;
      const sw = Math.sin(lf * 0.05 + i) * 1.4;
      return <ellipse key={i} cx={Math.cos(a) * l + sw} cy={-60 + Math.sin(a) * l} rx={7} ry={4} fill={i % 2 ? "#5d8a3a" : "#6f9a44"} stroke={INK} strokeWidth={0.5} strokeOpacity={0.4} transform={`rotate(${r1((a * 180) / Math.PI + 90)} ${r1(Math.cos(a) * l + sw)} ${r1(-60 + Math.sin(a) * l)})`} />;
    })}
  </g>
);

/** Grass tufts along a ground line (soft watercolour blades leaning in the breeze). */
export const GrassTufts: React.FC<{ x0: number; x1: number; y: number; lf: number; s?: number; seed?: number; step?: number; hMin?: number; hMax?: number; flowers?: boolean }> = ({
  x0,
  x1,
  y,
  lf,
  s = 1,
  seed = 3,
  step = 46,
  hMin = 18,
  hMax = 40,
  flowers = false,
}) => {
  const n = Math.max(2, Math.round((x1 - x0) / step));
  const cols = ["#4f7a2c", "#628a34", "#78994a", "#8aa856"];
  return (
    <g pointerEvents="none">
      {Array.from({ length: n }, (_, i) => {
        const h = hash(i * 3.3 + seed);
        const px = x0 + ((i + 0.2 + h * 0.6) / n) * (x1 - x0);
        const py = y + (hash(i + seed * 5) - 0.5) * 8;
        const bh = (hMin + h * (hMax - hMin)) * s;
        const sw = Math.sin(lf * 0.045 + i * 0.8 + seed) * 3 * s + noise1(lf * 0.02, i + seed) * 2;
        return (
          <g key={i}>
            {[-2, -1, 0, 1, 2, 3].map((k) => {
              const bx = px + k * 4.5 * s;
              const hh = bh * (0.62 + 0.38 * hash(i * 7 + k + seed));
              const tipx = bx + sw * (0.6 + 0.2 * k) + k * 5 * s;
              const bw = (3.2 + 1.4 * hash(k + i)) * s;
              return (
                <path
                  key={k}
                  d={`M ${r1(bx - bw)} ${r1(py)} Q ${r1(bx + sw * 0.3)} ${r1(py - hh * 0.55)} ${r1(tipx)} ${r1(py - hh)} Q ${r1(bx + bw + sw * 0.4)} ${r1(py - hh * 0.5)} ${r1(bx + bw)} ${r1(py)} Z`}
                  fill={cols[(i + k + 8) % cols.length]}
                  stroke={INK}
                  strokeWidth={0.5}
                  strokeOpacity={0.3}
                  opacity={0.92}
                />
              );
            })}
            {flowers && h > 0.82 && <circle cx={px + sw} cy={py - bh - 3} r={3.4 * s} fill="#f6efe0" opacity={0.95} />}
          </g>
        );
      })}
    </g>
  );
};

/** The painted clay and cane pieces from public/images/ghibli_ep06 stood on the ground (bottom-centre x, y). */
const Prop: React.FC<{ file: string; x: number; y: number; h: number; aspect: number; shadow?: number }> = ({ file, x, y, h, aspect, shadow = 0.9 }) => (
  <g>
    <ellipse cx={x} cy={y + 2} rx={h * aspect * 0.46 * shadow} ry={h * 0.07} fill="#2a1a0c" opacity={0.3} />
    <image href={staticFile(`images/ghibli_ep06/${file}`)} x={x - (h * aspect) / 2} y={y - h} width={h * aspect} height={h} preserveAspectRatio="xMidYMax meet" />
  </g>
);

/** The courtyard's life behind the people: dapple, cloud shadow, flowers, tulsi, pots, a drifting bird flock, butterflies. */
export const YardBack: React.FC<{ f: number }> = ({ f }) => (
  <>
    <GhibliCloudShadows region={{ x: -240, y: 900, w: 2400, h: 320 }} lifeF={f} speed={0.3} count={2} opacity={0.1} />
    <GhibliDappledLight region={{ x: 640, y: 940, w: 1300, h: 270 }} lifeF={f} intensity={0.3} density={0.8} />
    <GrassTufts x0={620} x1={1860} y={968} lf={f * EP06_CALM_RATE} s={0.8} seed={5} step={52} hMin={12} hMax={26} />
    <TulsiMancha x={700} y={1004} s={1.0} lf={f * EP06_CALM_RATE} />
    <Prop file="prop_low_stool.png" x={830} y={966} h={46} aspect={1.39} />
    <Prop file="prop_clay_kolshi.png" x={1795} y={990} h={74} aspect={0.99} />
    <MarigoldClump x={1250} y={968} s={0.9} lf={f * EP06_CALM_RATE} seed={2} />
    <MarigoldClump x={1700} y={958} s={0.8} lf={f * EP06_CALM_RATE} seed={6} />
    <HibiscusBush x={560} y={1040} s={0.9} lf={f * EP06_CALM_RATE} seed={3} />
    <GhibliBirdFlock f={f} start={0} dur={520} from={{ x: 1700, y: 190 }} to={{ x: 520, y: 150 }} count={5} loop lifeF={f} />
    <PondButterflies
      flowers={[
        { x: 1250, y: 940 },
        { x: 1690, y: 930 },
      ]}
      lifeF={f}
      s={0.9}
    />
  </>
);

/** Foreground grass, a hibiscus bush and a marigold clump at the bottom corners: soft occluders at the frame edges. */
export const YardFront: React.FC<{ f: number }> = ({ f }) => (
  <>
    <GrassTufts x0={-240} x1={2160} y={1212} lf={f * EP06_CALM_RATE} s={1.5} seed={9} step={34} hMin={44} hMax={92} />
    <HibiscusBush x={-120} y={1230} s={1.5} lf={f * EP06_CALM_RATE} seed={7} />
    <MarigoldClump x={2090} y={1230} s={1.6} lf={f * EP06_CALM_RATE} seed={4} />
  </>
);

/** The plate redrawn over the figures right of the hut's pole, so anyone standing there is hidden by the pole and wall. */
export const HutOccluder: React.FC<{ href: string }> = ({ href }) => (
  <>
    <defs>
      <clipPath id="hut-occluder-clip">
        <rect x={HUT_X} y={-200} width={400} height={1500} />
      </clipPath>
    </defs>
    <g clipPath="url(#hut-occluder-clip)">
      <image href={staticFile(href)} x={PLATE_RECT.x} y={PLATE_RECT.y} width={PLATE_RECT.w} height={PLATE_RECT.h} preserveAspectRatio="xMidYMid slice" />
    </g>
  </>
);

/** Warm dappled wash and the grade: shared by both scenes. */
export const PLATES_FILES = ["images/ghibli_ep06/ujanchar_veranda_back.png", "images/ghibli_ep06/village_lane_back.png"];
export const YARD_PLATE = PLATES_FILES[0];
export const LANE_PLATE = PLATES_FILES[1];

export interface DrawItem {
  y: number;
  node: React.ReactNode;
}

/** One frame of the stage: plate, the back life, y-sorted items, the hut occluder, the front life, the grade. */
export const Stage: React.FC<{
  f: number;
  shots: readonly Shot[];
  lane?: (f: number) => boolean;
  items: (cam: Cam, view: string) => DrawItem[];
  extraBack?: (view: string) => React.ReactNode;
}> = ({ f, shots, items, extraBack }) => {
  const shot = shotAt(f, shots);
  const raw = camAt(f, shot);
  const cam = plateKeep({ ...raw, focus: 1, dof: 0 }, PLATE_RECT);
  const view = shot.view;
  const plate = view === "lane" ? LANE_PLATE : YARD_PLATE;
  const list = items(cam, view).sort((a, b) => a.y - b.y);
  return (
    <AbsoluteFill style={{ background: "#e6cfa4", overflow: "hidden" }}>
      <GhibliStage cam={cam} background="#e6cfa4">
        <GhibliPreload files={PLATES_FILES} />
        <PaintedPlate href={plate} />
        <GhibliLayer depth={1}>
          <GhibliCharFilterDefs f={f} />
          <Ep05BalakInkDefs zoom={cam.zoom} rim={0.5} />
          {view !== "lane" && <YardBack f={f} />}
          {extraBack?.(view)}
          {list.map((it, i) => (
            <React.Fragment key={i}>{it.node}</React.Fragment>
          ))}
          {view !== "lane" && <HutOccluder href={YARD_PLATE} />}
          <YardFront f={f} />
        </GhibliLayer>
        <GhibliGrade warmth={0.26} vignette={0.34} bloomAt={[75, 22]} paperOpacity={0.22} />
      </GhibliStage>
      <WarmWash amount={0.1} vignette={0.12} />
    </AbsoluteFill>
  );
};

/* ============================================================================================================== */
/* Scene 01 timeline (scene-local frames)                                                                            */
/* ============================================================================================================== */

const A = span(SC, "01a_Narrator_TwoBrothers.wav");
const B = span(SC, "01b_Brother_LateFoodScold.wav");
const SW = span(SC, "AG2_the_swat");
const C = span(SC, "01c_Narrator_SwatAndKhadam.wav");

/** Cut from the lane into the courtyard. */
const LANE_END = 44;
const SWAT_START = SW.from + 1;
export const HIT = SWAT_START + SWAT.hit;
/** The khadam heard off screen (left), three clacks coming nearer. */
const CLACK1 = ph("খড়মের", C.from + 220) + 8;
export const CLACKS = [CLACK1, CLACK1 + 18, CLACK1 + 34];
const DART = ph("দিল চম্পট", CLACK1 + 36) - 6;
const SEEN = ph("কিন্তু বীরু", DART + 40);
const HIDDEN = ph("দাদা কোথায়", SEEN + 46);
/** The elder crouches at the plates; two taps on a plate; a look toward the kitchen. */
const CROUCH = A.from + 8;
/** taps on a plate: spread through the whole of 01a so the elder never sits frozen */
export const TAPS = [A.from + 28, A.from + 37, A.from + 126, A.from + 135, A.from + 214, A.from + 223];
const KITCHEN = A.from + 66;
const SLATE_LAY = CROUCH + 11;
const STOMP_AT = B.from + 6;
const BALAK_SLATE_DROP = A.from + 150;
const CRY = ph("বীরু কাঁদতে", C.from + 160);
export const SNIFFS = [HIT + 36, HIT + 96, CRY + 8, CRY + 52, CRY + 98];
export const HEN_SCATTER = DART + 26;

/* ---- the walks ---- */
/* the lane walk is on the dirt road itself (plate y about 1110, right of the bamboo fence's foot), never on the fence */
const laneK = 0.8;
const LANE_Y = 1112;
const LANE_ELDER: WalkOpts = { start: -14, dur: 70, fromX: 1090, toX: 1510, scale: laneK, height: CAST.elderBrother.height, seed: CAST.elderBrother.seed, child: true, startIn: 1, stopIn: 1 };
const LANE_WALK: ChildWalk = { start: -14, steps: 8, stepF: 11, stepLen: 108, swing: 7, lift: 8 };
const LANE_BALAK_X0 = 960;
const YARD_ELDER: WalkOpts = { start: LANE_END, dur: 40, fromX: 700, toX: 1122, scale: EP6_K(990), height: CAST.elderBrother.height, seed: CAST.elderBrother.seed, child: true, startIn: 8, stopIn: 8 };
const YARD_WALK: ChildWalk = { start: LANE_END - 2, steps: 9, stepF: 11, stepLen: 128, swing: 7, lift: 8 };
const YARD_BALAK_X0 = 900;
const STOMP: WalkOpts = { start: STOMP_AT, dur: 26, fromX: 1122, toX: 1322, scale: EP6_K(990), height: CAST.elderBrother.height, seed: CAST.elderBrother.seed, child: true, kind: "stomp", startIn: 6, stopIn: 6 };
const RUN: WalkOpts = { start: DART, dur: 56, fromX: 1322, toX: HIDE.x, scale: EP6_K(985), height: CAST.elderBrother.height, seed: CAST.elderBrother.seed, child: true, kind: "run", startIn: 8, stopIn: 5 };

/** Ground height along the run to the hiding corner: grass, then a step up onto the hut's mud plinth (no diagonal "through" it). */
export const plinthY = (x: number): number => (x < 1900 ? 1005 : lerp(1005, HIDE.y, sstep((x - 1900) / 70)));

const elderPlace = (f: number): { x: number; y: number } => {
  if (f < LANE_END) return { x: walkTravel(f, LANE_ELDER).bodyX, y: LANE_Y - 4 };
  if (f < STOMP.start) return { x: f < YARD_ELDER.start ? YARD_ELDER.fromX : walkTravel(f, YARD_ELDER).bodyX, y: 992 - 6 * (1 - clamp((f - 60) / 30)) * 0 };
  if (f < DART) return { x: walkTravel(f, STOMP).bodyX, y: 990 };
  const u = clamp((walkTravel(f, RUN).bodyX - RUN.fromX) / (RUN.toX - RUN.fromX));
  // behind the wall he leans out for a moment on "দাদা কোথায় লুকিয়েছে" (his face edges round the pole), then ducks back
  const peek = track(f, [[HIDDEN - 8, 0], [HIDDEN + 2, 1], [HIDDEN + 22, 1], [HIDDEN + 32, 0]]);
  void u;
  const rx = walkTravel(f, RUN).bodyX - peek * 38;
  return { x: rx, y: plinthY(rx) };
};

/* ---- Balak ---- */
const balakPlace = (f: number): { x: number; y: number; s: number; walking: boolean; yaw: number } => {
  if (f < LANE_END) {
    const s = BAL_S(LANE_Y) * (laneK / EP6_K(LANE_Y));
    return { x: LANE_BALAK_X0 + s * walkD(LANE_WALK, f), y: LANE_Y, s, walking: true, yaw: 1 };
  }
  const s = BAL_S(BAL.y);
  if (f < walkEnd(YARD_WALK) + 4) return { x: YARD_BALAK_X0 + s * walkD(YARD_WALK, f), y: BAL.y, s, walking: true, yaw: 1 };
  return { x: BAL.x, y: BAL.y, s, walking: false, yaw: lerp(1, 0.5, sstep((f - walkEnd(YARD_WALK)) / 22)) };
};

const POSES: Array<[number, StandingPose, number]> = [
  [-999, "holdOut", 18],
  [BALAK_SLATE_DROP, "standQuiet", 14],
  [B.from + 16, "standScolded", 16],
  [HIT, "hurtBack", 8],
  [HIT + 56, "wipeEye", 8],
  [HIT + 100, "hurtBack", 12],
  [CRY - 4, "wipeEye", 8],
  [CRY + 56, "hurtBack", 12],
];
const idxAt = (starts: number[], f: number) => {
  let i = 0;
  for (let k = 0; k < starts.length; k++) if (f >= starts[k]) i = k;
  return i;
};

/** Balak's props for frame f: the one source for the figure, the swat target, the slate and the gaze. */
export const balakS01 = (f: number): { p: StandingChildProps; slate: React.ReactNode | null } => {
  const pl = balakPlace(f);
  const i = idxAt(POSES.map((q) => q[0]), f);
  const [start, pose, blend] = POSES[i];
  const prev = i > 0 ? POSES[i - 1] : null;
  const elder = elderPlace(f);
  const elderHead = { x: elder.x, y: elder.y - 0.86 * 325 * EP6_K(elder.y) };
  const corner = { x: HUT_X - 24, y: HIDE.y - 0.8 * 325 * EP6_K(HIDE.y) };
  const gz = (P: { x: number; y: number }) => gazeAt(P, pl.x, pl.y, pl.s);
  const gaze: GazeKey[] = [
    // the slate walk: eyes ahead and a little down
    { at: gz({ x: pl.x + 300, y: pl.y - 120 }), start: -100 },
    // toward the kitchen door while the elder taps and waits (Balak just stands)
    { at: gz({ x: 900, y: 820 }), start: A.from + 30 },
    { at: undefined, start: A.from + 110 },
    { at: gz({ x: pl.x + 120, y: pl.y + 10 }), start: A.from + 160 },
    { at: gz({ x: 1100, y: 900 }), start: A.from + 230 },
    { at: undefined, start: A.from + 290 },
    // after the swat: eyes to the ground, then up at the brother, then down again
    { at: gz({ x: pl.x + 40, y: pl.y + 20 }), start: HIT + 24 },
    { at: gz({ x: elder.x, y: elder.y - 250 }), start: HIT + 90 },
    { at: gz({ x: pl.x + 60, y: pl.y + 20 }), start: CRY + 6 },
    // the khadam off screen left, then the elder bolting past him, then the hiding corner
    { at: gz({ x: pl.x - 520, y: pl.y - 160 }), start: CLACK1 - 2 },
    { at: gz(elderHead), start: DART + 3 },
    { at: gz(corner), start: SEEN - 4 },
  ];
  const moving = pl.walking ? (f < LANE_END ? walkDrive(LANE_WALK, f) : walkDrive(YARD_WALK, f)) : undefined;
  const p: StandingChildProps = {
    x: pl.x,
    y: pl.y,
    s: pl.s,
    headScale: BAL_HS,
    f,
    lifeF: f,
    yaw: pl.yaw,
    pose,
    poseStart: Math.max(-999, start),
    prevPose: prev ? prev[1] : undefined,
    prevPoseStart: prev ? Math.max(-999, prev[0]) : undefined,
    blendFrames: blend,
    flinch: start === HIT ? 1 : 0,
    hurtBend: 0.95,
    hurtBreath: f < HIT ? 0 : track(f, [[HIT, 1], [HIT + 60, 0.85], [CRY + 60, 0.6], [SEEN, 0.35]]),
    expression: f < HIT ? "serene" : "hurt",
    expressionStart: HIT,
    teary: track(f, [[HIT + 2, 0], [HIT + 28, 0.9], [CLACK1, 0.8], [HIDDEN + 20, 0.5]]),
    sniffAt: SNIFFS,
    gaze,
    mouth: 0,
    talk: 0,
    legDrive: moving,
    noteAt: { x: 46, y: -300 },
    noteW: 64,
    noteAngle: 0,
  };
  let slate: React.ReactNode | null = null;
  const j = standingChildJoints({ ...p, ...EP05_BALAK_LOOK, age: EP05_BALAK_AGE, build: "healthy", sturdy: true });
  const ps = (pl.s / PROP_REF.childS) * 1.15;
  const ground = { x: pl.x + 52 * pl.s * 1.6, y: pl.y - 2 };
  if (f < BALAK_SLATE_DROP && j.note) {
    slate = <Slate x={j.note.anchor.x} y={j.note.anchor.y + 6 * pl.s} s={ps} rot={j.note.angle} seed={2} />;
  } else if (f < BALAK_SLATE_DROP + 12 && j.note) {
    const u = clamp((f - BALAK_SLATE_DROP) / 12);
    const a = j.note.anchor;
    slate = <Slate x={lerp(a.x, ground.x, u * u)} y={lerp(a.y, ground.y, u * u)} s={ps} rot={lerp(j.note.angle, 6, u)} tilt={lerp(1, 0.38, u)} seed={2} />;
  } else if (f >= BALAK_SLATE_DROP + 12) {
    slate = <Slate x={ground.x} y={ground.y} s={ps * 0.8} tilt={0.38} yaw={8} seed={2} />;
  }
  return { p, slate };
};

/* ---- the elder ---- */
const RESET_ARMS = { rS: 6, rE: -8, lS: 6, lE: -8, rHand: "relaxed", lHand: "relaxed" } as Partial<Pose>;
const elderKeys = makeActing<Pose>(BASE_POSE, [
  // the walk home: the slate swings in the near hand, hungry and bored
  { f: -20, bodyTurn: 0.5, lProp: "slate", lHand: "hold", smile: 0.12, brow: 0.1, browTilt: -0.3, eyeY: 0.1 },
  // by the plates: the slate lies down, he crouches and reaches for a plate, impatient
  { f: CROUCH, in: 10, ease: io, crouch: 1, lean: 8, bodyTurn: 0.55, brow: 0.2, browTilt: -0.3, smile: 0.05, eyeY: 0.45 },
  { f: SLATE_LAY + 2, in: 1, lProp: "", lHand: "relaxed" },
  { f: TAPS[0] - 3, in: 8, ease: io, reach: -1, reachUp: 0 },
  { f: KITCHEN, in: 7, ease: io, headTurn: -0.5, eyeX: -0.7, brow: 0.1, browTilt: -0.65, eyeY: 0.05, smile: 0 },
  { f: KITCHEN + 36, in: 10, ease: io, headTurn: 0, eyeX: 0, eyeY: 0.4, smile: 0.05, lean: 11 },
  // "আদুরে বলে দাপটও বেশি": a proud, spoiled look round, chin up
  { f: A.from + 84, in: 12, ease: io, headTurn: 0.35, eyeX: 0.7, brow: -0.1, browTilt: -0.4, lean: 5, smile: 0.2 },
  { f: A.from + 108, in: 12, ease: io, headTurn: 0, eyeX: 0, smile: 0.05, lean: 10, eyeY: 0.45 },
  // waiting, drumming; a glance at the quiet Balak on "আর তারই পাশে"
  { f: A.from + 150, in: 10, ease: io, headTurn: -0.2, eyeX: -0.5, brow: 0.2, browTilt: -0.5, lean: 6 },
  { f: A.from + 178, in: 10, ease: io, headTurn: 0.1, eyeX: 0.2, lean: 12, smile: 0 },
  { f: A.from + 200, in: 10, ease: io, headTurn: 0.4, eyeX: 0.8, browTilt: -0.7, lean: 7 },
  { f: A.from + 236, in: 12, ease: io, headTurn: 0, eyeX: 0, eyeY: 0.4, lean: 13, brow: 0.3 },
  { f: A.from + 262, in: 12, ease: io, headTurn: -0.3, eyeX: -0.6, lean: 8, browTilt: -0.8 },
  { f: A.from + 292, in: 12, ease: io, headTurn: 0.2, eyeX: 0.5, lean: 12, smile: 0.1 },
  { f: A.from + 330, in: 12, ease: io, headTurn: 0, eyeX: 0, lean: 9, browTilt: -0.6, smile: 0 },
  // on the line "পাঠশালা থেকে": up, and the stomp over behind Balak
  { f: STOMP_AT + 2, in: 8, ease: io, crouch: 0, reach: 0, lean: 0, headTurn: 0, eyeX: 0, bodyTurn: 0.8 },
  // scolding Balak's back: knitted brows, chin up, leaning in (the jab is added below)
  { f: STOMP_AT + STOMP.dur + 6, in: 8, ease: io, bodyTurn: 0.75, ...GESTURES6.scold },
  { f: SWAT_START - 2, in: 8, ease: io, lean: 6, brow: -0.25, browTilt: -0.9 },
  // a beat of satisfaction after the swat
  { f: HIT + 8, in: 6, ease: io, lean: 2, smile: 0.15, browTilt: -0.5 },
  // the cry: he shifts, uneasy, looks away
  { f: HIT + 40, in: 14, ease: io, ...RESET_ARMS, lean: 0, brow: 0.3, browTilt: 0.2, smile: 0, headTurn: -0.3, eyeX: -0.5, eyeY: 0.2 },
  { f: HIT + 100, in: 14, ease: io, headTurn: 0.15, eyeX: 0.4, eyeY: 0.35, brow: 0.45, browTilt: 0.3, lean: -2 },
  { f: CRY + 10, in: 14, ease: io, headTurn: -0.4, eyeX: -0.8, brow: 0.3, browTilt: 0.1, lean: 1 },
  { f: CRY + 60, in: 14, ease: io, headTurn: 0.1, eyeX: 0.3, eyeY: 0.3, lean: -1 },
  { f: CLACK1 - 40, in: 14, ease: io, headTurn: -0.15, eyeX: -0.4, eyeY: 0.1, lean: 0 },
  // the clack: he freezes, eyes wide
  { f: CLACK1 + 6, in: 6, ease: io, ...GESTURES6.frightFreeze, headTurn: -0.35, eyeX: -0.8 },
  // the dart: arms free for the run
  { f: DART + 4, in: 5, ease: io, ...RESET_ARMS, hunch: 0.35, gasp: 0.12, brow: 0.8, browTilt: 0.5, lean: 0, headTurn: 0, eyeX: 0, bodyTurn: 0.85 },
  // behind the wall: pressed in, catching his breath, then one glance out at Balak
  { f: SEEN, in: 8, ease: io, bodyTurn: -0.5, hunch: 0.4, lean: -9, headTurn: 0.2, eyeX: -0.5, brow: 0.7, browTilt: 0.55 },
  { f: HIDDEN + 18, in: 8, ease: io, bodyTurn: 0.3, lean: 0, hunch: 0.5, eyeX: 0 },
]);
const elderActing = (f: number): Pose => {
  const p: Pose = { ...elderKeys(f) };
  // the scold: fists on his hips (a pampered boy's bluster), the head pumping forward on each phrase; no finger at his face
  const hipsK = track(f, [[STOMP_AT + STOMP.dur, 0], [STOMP_AT + STOMP.dur + 8, 1], [SWAT_START - 12, 1], [SWAT_START - 4, 0]]);
  if (hipsK > 0) p.hips = hipsK;
  const pump = scoldPulse(f, STOMP_AT + STOMP.dur, SWAT_START - 10 - (STOMP_AT + STOMP.dur), 12);
  p.headNod += 3.2 * pump;
  p.lean += 1.6 * pump;
  // impatient fidgeting between the keys (never a frozen pose)
  if (f >= CROUCH && f < STOMP_AT) {
    p.lean += 1.3 * Math.sin(f / 15);
    p.headTurn += 0.05 * Math.sin(f / 21 + 1);
  } else if (f > HIT + 10 && f < CLACK1) {
    p.lean += 0.8 * Math.sin(f / 19);
    p.headTurn += 0.04 * Math.sin(f / 27);
  }
  const sw = swatPulse(f, SWAT_START);
  if (sw.swat > 0) {
    p.swat = -sw.swat;
    p.swatHit = sw.swatHit;
    p.lean += sw.dLean;
  }
  // the taps: the hand dips onto the plate at each tap
  let dip = 0;
  for (const t of TAPS) dip = Math.max(dip, track(f, [[t - 3, 0], [t, 1], [t + 3, 0]]));
  if (f > TAPS[0] - 4 && f < KITCHEN) p.reach = -(0.55 + 0.45 * dip);
  if (f >= KITCHEN && f < STOMP_AT) p.reach = -0.2 * (1 - clamp((f - KITCHEN) / 12));
  if (f < LANE_END) Object.assign(p, walkPose(f, LANE_ELDER), { lProp: "slate", lHand: "hold", lS: (walkPose(f, LANE_ELDER).lS ?? 6) * 1.6 });
  else if (f >= YARD_ELDER.start && f <= YARD_ELDER.start + YARD_ELDER.dur + 2 && f < CROUCH + 4)
    Object.assign(p, walkPose(f, YARD_ELDER), { lProp: f < SLATE_LAY ? "slate" : "", lHand: f < SLATE_LAY ? "hold" : "relaxed", lS: (walkPose(f, YARD_ELDER).lS ?? 6) * 1.5 });
  if (f >= STOMP.start && f <= STOMP.start + STOMP.dur + 2) Object.assign(p, walkPose(f, { ...STOMP, bodyTurn: 0.8 }));
  if (f >= DART && f <= DART + RUN.dur + 2) Object.assign(p, walkPose(f, RUN));
  return p;
};
const elderMouthAt = (f: number): { m: MouthState; talk: number } => {
  const v = mouthOf(SC, "elderBrother", f);
  if (v.talk > 0) return v;
  if (f > STOMP_AT && f < SWAT_START && f < B.from) return { m: MOUTH_REST, talk: 0 };
  // a gasp at the clack
  if (f > CLACK1 + 2 && f < CLACK1 + 14) return { m: shoutMouth(f, CLACK1 + 2, 12, 3), talk: 0 };
  return { m: MOUTH_REST, talk: 0 };
};
const elderBreath = (f: number) => track(f, [[0, 1.2], [B.from, 1.3], [CLACK1, 1.3], [CLACK1 + 4, 2.2], [DART + 60, 2.0], [HIDDEN + 40, 1.6]]);
const balakBack = (f: number) => {
  const j = standingChildJoints({ ...balakS01(f).p, ...EP05_BALAK_LOOK, age: EP05_BALAK_AGE, build: "healthy", sturdy: true });
  const sh = { x: (j.shoulderNear.x + j.shoulderFar.x) / 2, y: (j.shoulderNear.y + j.shoulderFar.y) / 2 };
  const s = balakPlace(f).s;
  return { x: lerp(sh.x, j.pelvis.x, 0.3) - 9 * s, y: lerp(sh.y, j.pelvis.y, 0.3) };
};
const balakHead = (f: number) => {
  const j = standingChildJoints({ ...balakS01(f).p, ...EP05_BALAK_LOOK, age: EP05_BALAK_AGE, build: "healthy", sturdy: true });
  // the scolding finger jabs at him from behind: aimed over his head and a little ahead, never onto his face
  return { x: j.head.x + 40, y: j.head.y - 120 };
};

/** The elder's drawn state at frame f (shared with scene 02's first frames? no: scene 02 has its own Dada keys). */
const ElderFig: React.FC<{ f: number }> = ({ f }) => {
  const pl = elderPlace(f);
  const mo = elderMouthAt(f);
  const k = EP6_K(pl.y);
  return (
    <Kid
      cast={CAST.elderBrother}
      f={f}
      x={pl.x}
      y={pl.y}
      scale={k}
      acting={elderActing}
      mouth={mo.m}
      talk={mo.talk}
      breathRate={elderBreath(f)}
      props={ELDER_PROPS}
      swatAt={balakBack}
      pointAt={balakHead}
    />
  );
};

/* ---- cameras ---- */
const WIDE_YARD = frameOn(1080, 790, 1.15);
const SHOTS: Shot[] = [
  { name: "AG1 lane", from: 0, view: "lane", cam: frameOn(1100, 790, 1.25), push: { to: frameOn(1330, 790, 1.25), a: 0, b: LANE_END } },
  { name: "AG1 courtyard", from: LANE_END, view: "yard", cam: WIDE_YARD },
  { name: "01a elder", from: A.from - 4, view: "yard", cam: frameOn(1220, 850, 1.5), push: { to: frameOn(1250, 850, 1.62), a: A.from, b: ph("আর তারই", A.from + 160) - 14 }, note: "the elder crouched, impatient, on the first two lines" },
  { name: "01a", from: ph("আর তারই", A.from + 160) - 14, view: "yard", cam: frameOn(1250, 810, 1.25), push: { to: frameOn(1330, 810, 1.55), a: ph("আর তারই", A.from + 90) - 4, b: ph("আর তারই", A.from + 90) + 96 }, note: "push toward Balak on 'আর তারই পাশে'" },
  { name: "01b", from: B.from - 6, view: "yard", cam: frameOn(1270, 835, 1.6), note: "medium: the scold" },
  { name: "AG2", from: SW.from, view: "yard", cam: frameOn(1270, 810, 1.45), push: { to: frameOn(1340, 810, 1.7), a: HIT + 14, b: CRY - 10 }, note: "the swat in wide shot, then a slow push to Biru" },
  { name: "01c cry", from: CRY - 3, view: "yard", cam: frameOn(1400, 800, 2.2), note: "Balak cries" },
  { name: "01c wide", from: CLACK1 - 10, view: "yard", cam: frameOn(1300, 810, 1.45), push: { to: frameOn(1400, 810, 1.65), a: DART - 2, b: DART + 50 }, note: "the khadam; Dada bolts" },
  { name: "01c corner", from: HIDDEN - 2, view: "yard", cam: frameOn(1740, 830, 2.2), note: "the hiding place: a face edges out" },
  { name: "01c Biru sees", from: HIDDEN + 26, view: "yard", cam: frameOn(1400, 800, 1.9), note: "Biru's eyes on the corner" },
];

export const Scene01TwoBrothers: React.FC = () => {
  const f = useCurrentFrame();
  const items = (cam: Cam, view: string): DrawItem[] => {
    const bs = balakS01(f);
    const pl = balakPlace(f);
    const out: DrawItem[] = [];
    const el = elderPlace(f);
    out.push({ y: el.y, node: <ElderFig key="elder" f={f} /> });
    out.push({ y: pl.y, node: <BalakStand key="balak" props={bs.p} zoom={cam.zoom} slate={bs.slate} /> });
    if (view === "lane") return out;
    // props on the courtyard grass: the two empty brass plates and the elder's slate (laid down at SLATE_LAY)
    PLATES.forEach((q, i) => out.push({ y: q.y, node: <BrassThali key={`t${i}`} x={q.x} y={q.y} s={PROP_S(q.y)} seed={i} /> }));
    if (f >= SLATE_LAY) out.push({ y: 1020, node: <Slate key="eslate" x={1048} y={1022} s={PROP_S(1022)} tilt={0.38} yaw={-14} seed={1} /> });
    // the sparrow by the plates scatters at the first clack; hens near the hut scatter as the elder bolts past
    out.push({
      y: 1030,
      node: <Sparrow key="sp" x={1215} y={1030} s={0.8} flip lifeF={f} seed={4} auto flutterAt={[CLACK1 + 1]} flutterLen={60} />,
    });
    out.push({
      y: 1004,
      node: <HenFamily key="hens" x={1620} y={1004} s={0.8} flip lifeF={f} seed={5} chicks={4} scatterAt={HEN_SCATTER} scatterDir={1} scatterDist={70} />,
    });
    if (f > DART + 4 && f < DART + 40) out.push({ y: 1000, node: <GhibliDustPuff key="dust" x={RUN.fromX + 30} y={998} f={f} start={DART + 3} s={1.4} /> });
    if (f >= SWAT_START + SWAT.hit - 1 && f < SWAT_START + SWAT.hit + 14) {
      const b = balakBack(f);
      out.push({ y: 1100, node: <GhibliDustPuff key="swatdust" x={b.x - 6} y={b.y + 8} f={f} start={SWAT_START + SWAT.hit} s={0.45} /> });
    }
    return out;
  };
  return <Stage f={f} shots={SHOTS} items={items} />;
};
