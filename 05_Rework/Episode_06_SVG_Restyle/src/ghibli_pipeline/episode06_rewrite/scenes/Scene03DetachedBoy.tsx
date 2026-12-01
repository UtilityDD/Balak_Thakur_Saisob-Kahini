import React from "react";
import { Landscape } from "./RestyleSets";
import { SvgBanana } from "../../../library_samples/SvgNature";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clamp, hash, lerp } from "../../../cinematic/core/anim";
import { Sparrow } from "../../../cinematic/life/VillageLife";
import { GESTURES6, Puppet, walkPose, walkTravel, type Pose, type WalkOpts } from "../../../cinematic/rig/Puppet";
import { type GazeKey, standingChildJoints, type StandingChildProps, type StandingExpression, type StandingLegDrive, type StandingPose, standingLocal, type V } from "../../../episode05/rig/StandingChild";
import { ContactShadow, GhibliAtmosphericHaze, GhibliGrade, GhibliLayer, GhibliStage } from "../../GhibliStage";
import { GhibliBirdFlock, GhibliCloudShadows } from "../../core/GhibliLifeKit";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { PondButterflies, type PondCoverPatch } from "../../episode04/Ep04PondLife";
import { CalmGroundCover, EP06_CALM_RATE } from "./Ep06Calm";
import { Ep05StandingBalak, ep05StandingProps } from "../../episode05_rewrite/Ep05RewriteCast";
import { camAt, FigureDefs, PLATE_RECT, plateKeep, type Shot, shotAt, WarmWash } from "../../episode05_rewrite/scenes/RewriteKit";
import { frameOn, roleMouth6, ROLE_CAST6, span, SUN_AFTERNOON } from "./Ep06Skel";

/**
 * Scene 03 `03_detached_boy_and_stitched_ball` (Chapter 11; blueprint section 4). The playing field.
 *
 * BEATS (scene-local frames, all keyed to the generated spans):
 *   AG5   the paper kite tilts down toward the field as the camera tilts down with it; the game is on, Biru holds the ball.
 *   03a   (wide, one slow drift) he lets the ball drop on the grass, glances at it, then walks calmly away through the
 *         grass (foot-locked steps) leaving ball and marbles behind; the boys stop and watch, puzzled.
 *   03b   (cut, medium) the boys hand him a hastily stitched ball (coarse cross stitches); he takes it, pats it down
 *         three times, and on the third palm-strike the seam pops (ball_seam_pop).
 *   AG6   rags fly out, the limp ball in his hand; B and C step in and the gang closes round him.
 *   03c   Playmate 2 holds out a palm: "give the ball". Biru lays the burst ball in it; he tosses it aside.
 *   03d   C presses a glued marble into Biru's hand; it splits in two; coins into A's palm; the boys smirk and whisper
 *         (they think he understands nothing); close-up: his calm face goes from boy to boy, he understands everything.
 *   03e   close-up: his calm line; P4 the boys blink sheepishly.
 * CLOCKS: no pause inside a voice clip (P4 follows 03e), so the story clock and the life clock are the local frame.
 * SET: ghibli_ep06/village_field_edge_back stand-in plus banana cut-outs, areca palms, a worn earth patch, grass verges,
 * wildflowers with butterflies (away from Balak), sparrows, bird flocks and cloud shadows.
 */

const SC = "03_detached_boy_and_stitched_ball";
const LIGHT = SUN_AFTERNOON;

const sm = (t: number) => {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
};
const ramp = (f: number, a0: number, b0: number) => sm((f - a0) / Math.max(1, b0 - a0));
/** window weight: up over [a0,b0], down over [c0,d0] */
const win = (f: number, a0: number, b0: number, c0: number, d0: number) => ramp(f, a0, b0) * (1 - ramp(f, c0, d0));
const L = (p: number, q: number, k: number) => lerp(p, q, k);
const P = (x: number, y: number): V => ({ x, y });
const lerpP = (p: V, q: V, k: number): V => P(lerp(p.x, q.x, k), lerp(p.y, q.y, k));

/** Adult-Puppet scale at ground y on the field (receding plane). */
const Kd = (y: number) => 0.55 + (y - 760) * 0.00082;
const BAL_S = (y: number) => 0.525 * Kd(y);
const BAL_H = (y: number) => 265 * Kd(y);
const BOY_H = (y: number, h: number) => (h === 1.22 ? 277 : h === 1.26 ? 284 : 263) * Kd(y);

/* ------------------------------------------------------------------ spans and events */
const a = span(SC, "03a_Narrator_DetachedBoy.wav");
const b = span(SC, "03b_Narrator_BallAndMarbleTrick.wav");
const ag6 = span(SC, "AG6_ball_bursts");
const c = span(SC, "03c_Playmate2_DemandBall.wav");
const d = span(SC, "03d_Narrator_HeUnderstoodAll.wav");
const e = span(SC, "03e_Balak_SayPlainly.wav");
const p4 = span(SC, "P4");

const CUT2 = b.from - 6; // the cut to the group (phase 2)
const T_DROP = a.from + 38; // he lets the ball fall
const T_WALK = a.from + 52; // first step
const T_OFFER = b.from + 10;
const T_REACH = b.from + 26;
const T_TAKE = b.from + 44;
const T_CARRY = b.from + 84;
const HITS = [b.to - 72, b.to - 42, b.to - 12];
/** gentle test pats while he weighs the stitched ball (new, longer 03b), then the three real strikes */
const PATS = [b.from + 100, b.from + 126, b.from + 152, b.from + 178, b.from + 204, b.from + 230];
const ALLHITS = [...PATS, ...HITS];
const T_POP = HITS[2] + 3; // ball_seam_pop
const T_STEP = ag6.from + 8;
const T_PALM = c.from - 12;
const T_GIVE = c.from + 30;
const T_REL = c.from + 50;
const T_TOSS = c.from + 68;
const T_MARB = d.from - 18;
const T_SPLIT = d.from + 42;
const T_COIN = d.from + 76;
const T_PAY = d.from + 104;
const T_QUIET = d.from + 134;
const T_WHISPER = d.from + 136;
const T_KNOW = d.from + Math.round(0.66 * d.frames);

/* ------------------------------------------------------------------ positions */
const W = { start: T_WALK, steps: 26, stepF: 12, stepLen: 52.3, swing: 7, lift: 8 };
const BIRU1 = { x: 1040, y: 940 };
const BIRU2 = { x: 1070, y: 950 };
const A1 = { x: 700, y: 990 };
const A2 = { x: 950, y: 965 };
const B1 = { x: 1780, y: 1010 };
const B2a = { x: 1340, y: 978 };
const B2b = { x: 1240, y: 978 };
const C1 = { x: 850, y: 1040 };
const C2a = { x: 780, y: 905 };
const C2b = { x: 1000, y: 910 };
const RING = { x: 905, y: 1052 };

const phase2 = (f: number) => f >= CUT2;

/* ------------------------------------------------------------------ child walk (StandingChild legDrive) */
const YAW_CA = Math.cos((55 * Math.PI) / 180);
const YAW_SA = Math.sin((55 * Math.PI) / 180);
const walkD = (fr: number): number => {
  const T = W.steps * W.stepF;
  const D = W.steps * W.stepLen;
  const vmax = D / (T - W.stepF);
  const u = clamp(fr - W.start, 0, T);
  if (u < W.stepF) return (vmax * u * u) / (2 * W.stepF);
  if (u < T - W.stepF) return vmax * (W.stepF / 2 + (u - W.stepF));
  const r = T - u;
  return D - (vmax * r * r) / (2 * W.stepF);
};
const walkLand = (k: number): number => {
  const D = W.steps * W.stepLen;
  return k >= W.steps - 2 ? D : Math.min(D, walkD(W.start + (k + 1.5) * W.stepF));
};
const walkFoot = (fr: number, near: boolean) => {
  let plant = 0;
  for (let k = near ? 0 : 1; k < W.steps; k += 2) {
    const t0 = W.start + k * W.stepF;
    if (fr < t0) break;
    const land = walkLand(k);
    if (fr < t0 + W.swing) {
      const u = (fr - t0) / W.swing;
      const ee = u * u * (3 - 2 * u);
      const pitch = u < 0.5 ? 0.24 * (1 - u / 0.5) : -0.18 * Math.sin(((u - 0.5) / 0.5) * (Math.PI / 2));
      return { d: lerp(plant, land, ee), lift: 3 * (1 - ee) + W.lift * Math.sin(Math.PI * u), pitch };
    }
    plant = land;
  }
  return { d: plant, lift: 0, pitch: 0 };
};
const walkDrive = (fr: number): StandingLegDrive | undefined => {
  if (fr < W.start) return undefined;
  const D = walkD(fr);
  const n = walkFoot(fr, true);
  const fs = walkFoot(fr, false);
  const t = fr - W.start;
  const loc = t % W.stepF;
  const swingU = loc < W.swing ? loc / W.swing : 1;
  const live = 1 - clamp((fr - (W.start + W.steps * W.stepF - 4)) / 6);
  const stanceNear = Math.floor(t / W.stepF) % 2 === 1;
  const weight = loc < W.swing ? Math.sin(Math.PI * swingU) : 0.15;
  return {
    near: { x: (n.d - D) * YAW_CA, z: (n.d - D) * YAW_SA, lift: n.lift, pitch: n.pitch },
    far: { x: (fs.d - D) * YAW_CA, z: (fs.d - D) * YAW_SA, lift: fs.lift, pitch: fs.pitch },
    pelvisDrop: live * (loc < W.swing ? 1.2 + 1.8 * Math.sin(Math.PI * swingU) : 0.8),
    lean: 0.05 * live,
    shiftX: live * (stanceNear ? -2.2 : 2.2) * weight,
    hipTilt: live * (stanceNear ? 1.5 : -1.5) * weight,
  };
};

/* ------------------------------------------------------------------ Biru: state and hand points */
interface BiruState {
  x: number;
  y: number;
  s: number;
  flip: boolean;
}
const biruAt = (f: number): BiruState => {
  if (!phase2(f)) {
    const s = BAL_S(BIRU1.y);
    return { x: BIRU1.x + s * walkD(f), y: BIRU1.y, s, flip: false };
  }
  return { x: BIRU2.x, y: BIRU2.y, s: BAL_S(BIRU2.y), flip: true };
};

const chestHold = (): V => P(BIRU2.x - 0.26 * BAL_H(BIRU2.y), BIRU2.y - 0.5 * BAL_H(BIRU2.y));
const sideHang = (): V => P(BIRU2.x - 0.12 * BAL_H(BIRU2.y), BIRU2.y - 0.36 * BAL_H(BIRU2.y));
const bellyPalm = (): V => P(BIRU2.x - 0.2 * BAL_H(BIRU2.y), BIRU2.y - 0.42 * BAL_H(BIRU2.y));
const beltLow = (): V => P(BIRU2.x - 0.1 * BAL_H(BIRU2.y), BIRU2.y - 0.34 * BAL_H(BIRU2.y));

const HA = BOY_H(A2.y, 1.22);
const aHandRest = (): V => P(A2.x + 0.1 * HA, A2.y - 0.3 * HA);
const aOffer = (): V => P(A2.x + 0.3 * HA, A2.y - 0.52 * HA);
const aPalm = (): V => P(A2.x + 0.3 * HA, A2.y - 0.5 * HA);
const aSide = (): V => P(A2.x + 0.16 * HA, A2.y - 0.3 * HA);
/** the meeting point of A's palm and Biru's palm (marble and coins pass here) */
const palmB = (): V => P(aPalm().x + 18, aPalm().y - 5);

/** Biru's near-hand target (world), phase 2 */
const biruTarget = (f: number): V => {
  const ch = chestHold();
  const hit = (i: number): number => {
    const u = (f - ALLHITS[i]) / 20;
    return u > 0 && u < 0.6 ? 26 * Math.sin(Math.PI * clamp(u / 0.3)) : 0;
  };
  let dip = 0;
  for (let i = 0; i < ALLHITS.length - 1; i++) dip += hit(i) * (i < PATS.length ? 0.45 : 1);
  if (f < T_POP) dip += hit(ALLHITS.length - 1);
  const sway = 1.6 * Math.sin(f * 0.07);
  if (f < T_TAKE) return aOffer();
  if (f < T_CARRY) return lerpP(aOffer(), ch, ramp(f, T_TAKE, T_CARRY));
  if (f < T_POP) return P(ch.x, ch.y + dip + sway);
  const limp = P(ch.x, ch.y + 12 * ramp(f, T_POP, T_POP + 18));
  if (f < ag6.from + 30) return limp;
  if (f < T_GIVE) return lerpP(limp, sideHang(), ramp(f, ag6.from + 30, T_GIVE));
  const pB = palmB();
  if (f < T_GIVE + 14) return lerpP(sideHang(), pB, ramp(f, T_GIVE, T_GIVE + 14));
  if (f < T_REL + 6) return pB;
  if (f < T_MARB + 14) return lerpP(pB, sideHang(), ramp(f, T_REL + 6, T_MARB + 14));
  if (f < T_MARB + 28) return lerpP(sideHang(), pB, ramp(f, T_MARB + 14, T_MARB + 28));
  if (f < T_COIN - 10) return pB;
  if (f < T_COIN) return lerpP(pB, beltLow(), ramp(f, T_COIN - 10, T_COIN));
  if (f < T_COIN + 14) return lerpP(beltLow(), pB, ramp(f, T_COIN, T_COIN + 14));
  if (f < T_PAY + 8) return pB;
  return lerpP(pB, sideHang(), ramp(f, T_PAY + 8, T_QUIET));
};

/* ------------------------------------------------------------------ physics of dropped things */
const drop = (f: number, f0: number, x0: number, h0: number, vx: number, g = 0.9, rest = 0.42) => {
  let h = h0;
  let v = 0;
  let x = x0;
  let vv = vx;
  for (let t = f0; t < f; t++) {
    v -= g;
    h += v;
    if (h <= 0) {
      h = 0;
      v = -v * rest;
      if (Math.abs(v) < 1.3) v = 0;
      vv *= 0.8;
    }
    x += vv;
    if (h === 0 && v === 0) vv *= 0.93;
  }
  return { x, h };
};

/* ------------------------------------------------------------------ ball state */
interface BallState {
  x: number;
  y: number;
  r: number;
  rot: number;
  burst: number;
  pre: boolean;
  shadowY: number;
  squash: number;
  visible: boolean;
}
const ballR = (y: number) => 17 * Kd(y);

/** Phase 1: the ball Biru carries, drops at T_DROP, bounces and rolls. */
const ball1 = (f: number, hand: V, handAtDrop: V): BallState => {
  const r = ballR(BIRU1.y);
  const gy = BIRU1.y + 8;
  if (f < T_DROP) return { x: hand.x, y: hand.y + 3, r, rot: 0, burst: 0, pre: true, shadowY: gy, squash: 1, visible: true };
  const h0 = Math.max(0, gy - r - handAtDrop.y);
  const s = drop(f, T_DROP, handAtDrop.x, h0, 0.9);
  return { x: s.x, y: gy - r - s.h, r, rot: (s.x - handAtDrop.x) / r, burst: 0, pre: true, shadowY: gy, squash: 1, visible: true };
};

/** Phase 2: A's hand -> Biru's hand -> three palm strikes -> burst -> A's palm -> tossed aside. */
const ball2 = (f: number): BallState => {
  const r = ballR(BIRU2.y);
  const gy = BIRU2.y + 6;
  const ch = chestHold();
  const base = { r, rot: 0, burst: 0, pre: true, shadowY: gy, squash: 1, visible: true };
  if (f < T_OFFER - 8) return { ...base, x: 0, y: 0, visible: false };
  if (f < T_REACH + 18) {
    const p = lerpP(aHandRest(), aOffer(), ramp(f, T_OFFER, T_OFFER + 16));
    return { ...base, x: p.x, y: p.y };
  }
  if (f < PATS[0]) {
    const t = biruTarget(f);
    return { ...base, x: t.x, y: t.y + r * 0.2 };
  }
  for (let i = 0; i < ALLHITS.length - 1; i++) {
    const u = (f - ALLHITS[i]) / 20;
    if (u >= 0 && u < 1) {
      const top = ch.y + r * 0.2;
      const bot = i < PATS.length ? L(top, gy - r, 0.5) : gy - r;
      let y: number;
      if (u < 0.5) y = L(top, bot, (u / 0.5) ** 2);
      else y = L(bot, top, 1 - (1 - (u - 0.5) / 0.5) ** 2);
      return { ...base, x: ch.x, y, squash: i >= PATS.length && Math.abs(u - 0.5) < 0.06 ? 0.86 : 1 };
    }
  }
  if (f < T_POP) {
    const t = biruTarget(f);
    return { ...base, x: t.x, y: t.y + r * 0.2 };
  }
  const burst = clamp((f - T_POP) / 14);
  const limpFlag = { ...base, burst, pre: false };
  if (f < T_TOSS) {
    const absorb = win(f, T_REL, T_REL + 5, T_REL + 7, T_REL + 15);
    const palm = { x: aPalm().x - 9 * absorb, y: aPalm().y + 7 * absorb };
    const t = f < T_REL + 4 ? biruTarget(f) : lerpP(palm, aSide(), ramp(f, T_REL + 6, T_TOSS));
    return { ...limpFlag, x: t.x, y: t.y + r * 0.45, squash: f < T_REL ? L(1, 0.62, ramp(f, T_POP, T_POP + 12)) : 0.62 };
  }
  const s = drop(f, T_TOSS, aSide().x, Math.max(0, gy - r * 0.6 - aSide().y), -2.0);
  return { ...limpFlag, x: s.x, y: gy - r * 0.6 - s.h, squash: 0.62, rot: (s.x - aSide().x) / r };
};

/* ------------------------------------------------------------------ props (watercolour / thin warm ink) */
const INK = "#5a3a22";
const THREAD = "#3b2a1c";

const StitchedBall: React.FC<{ s: BallState }> = ({ s }) => {
  if (!s.visible) return null;
  const r = s.r;
  const u = r / 12;
  const sy = s.squash;
  const sx = 1 + (1 - sy) * 0.55;
  const open = s.burst * 5.5 * u;
  const stitches = [-0.7, -0.45, -0.18, 0.1, 0.36, 0.62];
  return (
    <g>
      <ellipse cx={s.x} cy={s.shadowY} rx={r * 1.05 * sx} ry={r * 0.26} fill="#26301a" opacity={clamp(0.28 - (s.shadowY - s.y - r) * 0.0008, 0.08, 0.28)} />
      <g transform={`translate(${s.x} ${s.y}) rotate(${(s.rot * 180) / Math.PI}) scale(${sx} ${sy})`}>
        <circle r={r} fill="#b4533a" stroke={INK} strokeWidth={0.9 * u} />
        <path d={`M ${-r * 0.2} ${-r * 0.98} Q ${r * 1.1} ${-r * 0.2} ${r * 0.25} ${r * 0.96} Q ${r * 0.95} ${r * 0.2} ${-r * 0.2} ${-r * 0.98} Z`} fill="#d4a45a" opacity={0.85} />
        <path d={`M ${-r * 0.8} ${-r * 0.45} Q ${-r * 0.2} ${-r * 1.05} ${r * 0.3} ${-r * 0.8}`} fill="none" stroke="#f3d9b0" strokeWidth={1.4 * u} opacity={0.5} strokeLinecap="round" />
        <path d={`M ${-r * 0.78} ${-r * 0.55} Q ${-r * 0.1} ${r * 0.1} ${r * 0.78} ${r * 0.5}`} fill="none" stroke={THREAD} strokeWidth={0.9 * u} />
        {stitches.map((t, i) => {
          const px = L(-r * 0.78, r * 0.78, (t + 0.8) / 1.5);
          const py = L(-r * 0.55, r * 0.5, (t + 0.8) / 1.5) + Math.sin((t + 0.8) * 2.0) * r * 0.12;
          const ang = 0.9 + (hash(i * 3.7) - 0.5) * 0.9;
          const len = r * (0.3 + hash(i * 1.9) * 0.14);
          return <path key={i} d={`M ${px - Math.cos(ang) * len} ${py - Math.sin(ang) * len} L ${px + Math.cos(ang) * len} ${py + Math.sin(ang) * len}`} stroke={THREAD} strokeWidth={1.5 * u} strokeLinecap="round" />;
        })}
        {s.burst > 0 && (
          <g>
            <path d={`M ${-r * 0.55} ${-r * 0.35} Q ${r * 0.05} ${-r * 0.05 - open} ${r * 0.62} ${r * 0.28} Q ${r * 0.05} ${r * 0.05 + open * 0.4} ${-r * 0.55} ${-r * 0.35} Z`} fill="#2b1d14" />
            <path d={`M ${-r * 0.2} ${-r * 0.15} q ${r * 0.1} ${-r * 0.5 * s.burst} ${r * 0.28} ${-r * 0.2}`} fill="#efe6d2" stroke={INK} strokeWidth={0.5 * u} />
          </g>
        )}
        {!s.pre && <path d={`M ${-r * 0.7} ${r * 0.3} q ${r * 0.4} ${r * 0.2} ${r * 0.9} ${-r * 0.1} M ${-r * 0.3} ${-r * 0.7} q ${r * 0.2} ${r * 0.3} ${r * 0.6} ${r * 0.2}`} fill="none" stroke={INK} strokeWidth={0.7 * u} opacity={0.55} />}
      </g>
    </g>
  );
};

const RAG_COLORS = ["#efe6d2", "#c98f6a", "#e8d9a8", "#a9533a", "#d9c9a2", "#9aa06a"];
/** Rag and cotton stuffing thrown from the seam at the pop; it lands on the grass and stays. */
const Rags: React.FC<{ f: number; x0: number; y0: number; gy: number; k: number }> = ({ f, x0, y0, gy, k }) => {
  const t = f - T_POP;
  if (t < 0) return null;
  const items = Array.from({ length: 14 }, (_, i) => {
    const ang = -Math.PI * (0.15 + 0.7 * hash(i * 2.3 + 1));
    const sp = (2.2 + hash(i * 5.1) * 4) * k;
    let vxx = Math.cos(ang) * sp * (hash(i * 8.7) > 0.5 ? 1 : -1);
    let vyy = Math.sin(ang) * sp * 1.4;
    const ground = gy - 1 + hash(i * 3.3) * 6 * k;
    let x = x0;
    let y = y0;
    for (let q = 0; q < Math.min(t, 80); q++) {
      vyy += 0.34 * k;
      y += vyy;
      x += vxx;
      vxx *= 0.97;
      if (y > ground) {
        y = ground;
        vyy = 0;
        vxx *= 0.6;
      }
    }
    return { x, y, i, rot: t * (hash(i) - 0.5) * 9 * (y < ground - 8 ? 1 : 0.1), w: (3.5 + hash(i * 4.4) * 4.5) * k };
  });
  return (
    <g>
      {items.map((it) => (
        <path
          key={it.i}
          d={`M ${-it.w} 0 Q ${-it.w * 0.2} ${-it.w * 0.9} ${it.w} ${-it.w * 0.2} Q ${it.w * 0.3} ${it.w * 0.7} ${-it.w} 0 Z`}
          transform={`translate(${it.x} ${it.y}) rotate(${it.rot})`}
          fill={RAG_COLORS[it.i % RAG_COLORS.length]}
          stroke={INK}
          strokeWidth={0.4}
          opacity={t < 4 ? t / 4 : 1}
        />
      ))}
    </g>
  );
};

const Marble: React.FC<{ x: number; y: number; r: number; hue?: number; rot?: number }> = ({ x, y, r, hue = 0, rot = 0 }) => {
  const cols = [["#4b94a0", "#e9f4ef"], ["#c25a46", "#f6e3c2"], ["#6a9a45", "#eef3c8"], ["#c79a3a", "#fff1c2"]];
  const [c1, c2] = cols[hue % cols.length];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <circle r={r} fill={c1} stroke={INK} strokeWidth={0.5} />
      <path d={`M ${-r * 0.7} ${r * 0.1} Q 0 ${-r * 0.6} ${r * 0.7} ${r * 0.05}`} fill="none" stroke={c2} strokeWidth={r * 0.35} strokeLinecap="round" opacity={0.85} />
      <circle cx={-r * 0.35} cy={-r * 0.4} r={r * 0.2} fill="#fffaf0" opacity={0.85} />
    </g>
  );
};

/** The glued marble: a visible glue seam, then a crack, then two halves apart (apart 0..1). */
const GluedMarble: React.FC<{ x: number; y: number; r: number; crack: number; apart: number }> = ({ x, y, r, crack, apart }) => {
  const g = apart * r * 0.9;
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`translate(${-g} ${-g * 0.25}) rotate(${-apart * 16})`}>
        <path d={`M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0 Z`} fill="#4b94a0" stroke={INK} strokeWidth={0.5} />
        <path d={`M ${-r * 0.6} ${-r * 0.2} Q 0 ${-r * 0.7} ${r * 0.6} ${-r * 0.15}`} fill="none" stroke="#e9f4ef" strokeWidth={r * 0.3} strokeLinecap="round" opacity={0.85} />
        <circle cx={-r * 0.35} cy={-r * 0.45} r={r * 0.18} fill="#fffaf0" opacity={0.85} />
      </g>
      <g transform={`translate(${g} ${g * 0.25}) rotate(${apart * 16})`}>
        <path d={`M ${-r} 0 A ${r} ${r} 0 0 0 ${r} 0 Z`} fill="#3f8590" stroke={INK} strokeWidth={0.5} />
        <path d={`M ${-r * 0.5} ${r * 0.3} Q 0 ${r * 0.7} ${r * 0.6} ${r * 0.2}`} fill="none" stroke="#d6ebe3" strokeWidth={r * 0.25} strokeLinecap="round" opacity={0.6} />
      </g>
      {apart < 0.05 && (
        <g>
          <path d={`M ${-r * 0.95} 0 L ${r * 0.95} 0`} stroke="#e8d8a0" strokeWidth={r * 0.28} opacity={0.75} />
          {crack > 0 && <path d={`M ${-r * 0.9} ${r * 0.03} L ${-r * 0.3 * (1 - crack) + r * 0.5 * crack} ${-r * 0.1} L ${r * 0.9} ${r * 0.02}`} stroke="#2b1d14" strokeWidth={0.8} fill="none" opacity={crack} />}
        </g>
      )}
    </g>
  );
};

const Coins: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${i * r * 0.9 - r} ${-i * r * 0.2})`}>
        <ellipse rx={r} ry={r * 0.72} fill="#c9ccc2" stroke={INK} strokeWidth={0.5} />
        <ellipse rx={r * 0.62} ry={r * 0.42} fill="none" stroke="#8a8f84" strokeWidth={0.4} />
        <ellipse cx={-r * 0.3} cy={-r * 0.2} rx={r * 0.25} ry={r * 0.14} fill="#f7f7ee" opacity={0.8} />
      </g>
    ))}
  </g>
);

/** The scratched marble ring, left behind with its marbles. */
const MarbleRing: React.FC = () => {
  const k = Kd(RING.y);
  const marbles = [
    [-26, -3, 0],
    [-8, 4, 1],
    [12, -4, 2],
    [30, 3, 3],
    [2, -9, 1],
    [-34, 6, 2],
    [20, 8, 0],
  ];
  return (
    <g>
      <ellipse cx={RING.x} cy={RING.y} rx={74 * k} ry={17 * k} fill="none" stroke="#6b4a2c" strokeWidth={1.6 * k} opacity={0.5} strokeDasharray={`${5 * k} ${2 * k}`} />
      {marbles.map(([mx, my, h], i) => (
        <Marble key={i} x={RING.x + mx * k} y={RING.y + my * k} r={5.2 * k} hue={h} rot={i * 40} />
      ))}
    </g>
  );
};

/** Worn bare earth where the boys play: a soft, feathered patch (no hard edge). */
const WornPatch: React.FC = () => (
  <g pointerEvents="none">
    <defs>
      <filter id="e6s03-patch" x="-30%" y="-60%" width="160%" height="220%">
        <feGaussianBlur stdDeviation={18} />
      </filter>
    </defs>
    <ellipse cx={1040} cy={1000} rx={470} ry={64} fill="#b79660" opacity={0.55} filter="url(#e6s03-patch)" />
    <ellipse cx={1010} cy={1034} rx={330} ry={40} fill="#a98552" opacity={0.4} filter="url(#e6s03-patch)" />
  </g>
);

/* ------------------------------------------------------------------ nature */
const Kite: React.FC<{ f: number }> = ({ f }) => {
  const k = ramp(f, 0, 58);
  const x = 1190 + 22 * Math.sin(f * 0.031) + 14 * k;
  const y = 176 + 34 * k + 6 * Math.sin(f * 0.05);
  const rot = L(-12, 24, k) + 3 * Math.sin(f * 0.07);
  const ks = 0.85;
  return (
    <g>
      <path d={`M ${x} ${y + 96 * ks} Q ${x + 260} ${y + 520} 2020 1180`} fill="none" stroke="#5a4a38" strokeWidth={1} opacity={0.65} />
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${ks})`}>
        <path d="M 0 98 Q -24 150 6 200 Q 38 252 8 300" fill="none" stroke="#6b4a2c" strokeWidth={1.4} opacity={0.8} transform={`rotate(${Math.sin(f * 0.09) * 5} 0 98)`} />
        {[150, 205, 258].map((ty, i) => (
          <path key={i} d={`M ${-9 + i * 5} ${ty} l 9 -6 l 9 6 l -9 6 Z`} fill={i % 2 ? "#e2b84a" : "#c4513a"} stroke={INK} strokeWidth={0.6} transform={`rotate(${Math.sin(f * 0.09 + i) * 8} ${i * 5} ${ty})`} />
        ))}
        <path d="M 0 -78 L 44 -4 L 0 98 L -44 -4 Z" fill="#c4513a" stroke={INK} strokeWidth={1.1} />
        <path d="M 0 -78 L 44 -4 L 0 -4 Z" fill="#e2b84a" opacity={0.9} />
        <path d="M 0 98 L -44 -4 L 0 -4 Z" fill="#e2b84a" opacity={0.9} />
        <path d="M 0 -78 L 0 98 M -44 -4 L 44 -4" stroke="#6b4a2c" strokeWidth={1} opacity={0.75} />
        <path d="M -30 -20 L -4 -62" stroke="#fff3d0" strokeWidth={2} opacity={0.35} />
      </g>
    </g>
  );
};

const Areca: React.FC<{ x: number; y: number; h: number; lf: number; seed: number }> = ({ x, y, h, lf, seed }) => {
  const sway = 0.9 * Math.sin(lf * 0.021 + seed) + 0.4 * Math.sin(lf * 0.047 + seed * 2);
  const topX = 10 + hash(seed) * 18;
  const fronds = [-70, -40, -12, 14, 42, 68, 100, -100];
  return (
    <g transform={`rotate(${sway} ${x} ${y})`}>
      <ellipse cx={x} cy={y + 2} rx={h * 0.1} ry={h * 0.018} fill="#26301a" opacity={0.25} />
      <path d={`M ${x - 7} ${y} Q ${x - 5 + topX * 0.4} ${y - h * 0.5} ${x + topX - 3} ${y - h} L ${x + topX + 3} ${y - h} Q ${x + 6 + topX * 0.4} ${y - h * 0.5} ${x + 7} ${y} Z`} fill="#8d8860" stroke={INK} strokeWidth={0.8} />
      {Array.from({ length: 16 }, (_, i) => {
        const t = (i + 1) / 17;
        const px = x + topX * t * t * 0.9;
        return <path key={i} d={`M ${px - 6 + t * 2} ${y - h * t} l 12 -1.5`} stroke="#6f6a48" strokeWidth={0.9} opacity={0.55} />;
      })}
      <g transform={`translate(${x + topX} ${y - h})`}>
        <path d="M -4 0 Q 0 22 4 0 Z" fill="#8aa04a" stroke={INK} strokeWidth={0.6} />
        {fronds.map((ang, i) => {
          const len = h * (0.34 + 0.06 * hash(seed + i));
          const wob = Math.sin(lf * 0.03 + i + seed) * 3;
          const dir = ang / 57.3;
          const ex = Math.sin(dir) * len;
          const ey = -Math.cos(dir) * len * 0.4 + len * 0.45 * Math.abs(Math.sin(dir));
          const mx = ex * 0.5;
          const my = -len * 0.5;
          return (
            <g key={i} transform={`rotate(${wob} 0 0)`}>
              <path d={`M 0 0 Q ${mx} ${my} ${ex} ${ey}`} fill="none" stroke="#4f7c30" strokeWidth={5} strokeLinecap="round" />
              <path d={`M 0 0 Q ${mx} ${my} ${ex} ${ey}`} fill="none" stroke="#a4c25a" strokeWidth={1.1} strokeLinecap="round" opacity={0.7} />
              {Array.from({ length: 9 }, (_, q) => {
                const t = (q + 1) / 10;
                const px = 2 * (1 - t) * t * mx + t * t * ex;
                const py = 2 * (1 - t) * t * my + t * t * ey;
                const side = ang > 0 ? 1 : -1;
                return <path key={q} d={`M ${px} ${py} l ${side * 11 * (1 - t * 0.5)} ${15 * (1 - t * 0.3)}`} stroke="#5f8f36" strokeWidth={1.8} strokeLinecap="round" />;
              })}
            </g>
          );
        })}
      </g>
    </g>
  );
};

const Verge: React.FC<{ pts: Array<[number, number, number]>; lf: number; seed: number; ferns?: number; flowers?: number }> = ({ pts, lf, seed, ferns = 1, flowers = 2 }) => {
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
  return <CalmGroundCover patches={patches} lifeF={lf} shadows={false} />;
};

const Banana: React.FC<{ x: number; y: number; h: number; lf: number; seed: number; flip?: boolean }> = ({ x, y, h, lf, seed, flip }) => {
  const sw = 0.7 * Math.sin(lf * 0.025 + seed) + 0.3 * Math.sin(lf * 0.06 + seed * 3);
  return (
    <g>
      <ContactShadow x={x} y={y + 2} rx={h * 0.22} ry={h * 0.035} opacity={0.3} castStretch={1.2} />
      <g transform={`rotate(${sw} ${x} ${y})${flip ? ` translate(${2 * x} 0) scale(-1 1)` : ""}`}>
        <SvgBanana x={x} y={y} h={h} f={lf} />
      </g>
      <CalmGroundCover lifeF={lf} shadows={false} patches={[{ x, y: y + 2, w: h * 0.62, s: h / 300, ferns: 1, flowers: 2, seed: seed * 7 + 1 }]} />
    </g>
  );
};

/* ------------------------------------------------------------------ boys */
const blink = (f: number, t0: number) => {
  const u = (f - t0) / 9;
  return u < 0 || u > 1 ? 0 : Math.sin(Math.PI * u) * 0.95;
};

/** Continuous play on top of the beat poses: bounce, sway, delighted face, laughter, blinks on the life clock. */
const blinkLoop = (f: number, seed: number) => {
  const per = 66 + ((seed * 17) % 31);
  return blink(f + seed * 7, Math.floor((f + seed * 7) / per) * per);
};
const play = (f: number, seed: number, amt: number) => {
  const w = 0.3 + 0.05 * hash(seed);
  const ph = seed * 1.7;
  const bounce = 0.5 + 0.5 * Math.sin(f * w + ph);
  const giggle = Math.min(1, Math.max(0, 0.45 + 0.9 * Math.sin(f * 0.23 + ph * 2)) * Math.max(0, 0.6 + 0.7 * Math.sin(f * 0.043 + ph)));
  return {
    crouch: 0.15 * amt * bounce,
    lean: amt * (2.2 * Math.sin(f * 0.11 + ph) + 1.2 * Math.sin(f * 0.27 + ph)),
    headTilt: amt * 4 * Math.sin(f * 0.13 + ph * 1.3),
    headNod: amt * 3 * Math.sin(f * w + ph + 1),
    smile: amt * 0.85,
    cheeks: amt * 0.5,
    laugh: amt * giggle,
    eyeX: amt * 0.25 * Math.sin(f * 0.05 + ph),
    lid: Math.max(blinkLoop(f, seed), 0.35 * amt * giggle),
  };
};
const laughMouth = (l: number) => ({ open: 0.2 + 0.7 * l, width: 1.2, round: 0.05, teeth: l > 0.2 ? 0.85 : 0.3 });
/** a play patrol: short runs back and forth between two spots, a hop-and-laugh rest in between */
const patrol = (f: number, base: number, lo: number, hi: number, off: number, y: number, h: number, seed: number, restFlip: boolean) => {
  const cycle = 96;
  const dur = 46;
  const g = f - off;
  const k = Math.max(0, Math.floor(g / cycle));
  const X = (i: number) => (i < 0 ? base : i % 2 === 0 ? lo : hi);
  const fromX = k === 0 ? base : X(k - 1 + 0);
  const toX = X(k);
  const fx = k === 0 ? base : X(k - 1);
  void fromX;
  const o: WalkOpts = { start: off + k * cycle, dur, fromX: fx, toX: k === 0 && g < 0 ? base : toX, scale: Kd(y), height: h, seed, flip: toX < fx, child: true, startIn: 8, stopIn: 8 };
  const tr = walkTravel(f, o);
  const moving = tr.moving && g >= 0;
  return { x: g < 0 ? base : tr.bodyX, walk: moving ? walkPose(f, o) : {}, flip: moving ? toX < fx : restFlip, moving };
};

const Boy: React.FC<{ id: "A" | "B" | "C"; f: number }> = ({ id, f }) => {
  const role = id === "A" ? "playmate2" : id === "B" ? "playmateB" : "playmateC";
  const cast = ROLE_CAST6[role];
  const p2 = phase2(f);
  const m = id === "A" ? roleMouth6(SC, "playmate2", f) : 0;
  let laugh = 0;
  let armW = 0;
  let jA = 0;
  let toss = false;
  const seedN = id === "A" ? 3 : id === "B" ? 5 : 8;

  let x = 0;
  let y = 0;
  let flip = false;
  let walk: Partial<Pose> = {};
  if (id === "A") {
    ({ x, y } = p2 ? A2 : A1);
    if (!p2) {
      const pa = patrol(f, A1.x, 600, 790, 0, A1.y, cast.height, 3, false);
      x = pa.x;
      flip = pa.flip;
      walk = pa.walk;
    }
  } else if (id === "B") {
    y = p2 ? B2a.y : B1.y;
    flip = true;
    if (!p2) {
      const pb = patrol(f, B1.x, 1640, 1840, 44, B1.y, cast.height, 5, true);
      x = pb.x;
      flip = pb.flip;
      walk = pb.walk;
    } else {
      const o: WalkOpts = { start: T_STEP, dur: 30, fromX: B2a.x, toX: B2b.x, scale: Kd(y), height: cast.height, seed: cast.seed, flip: true, child: true, startIn: 8, stopIn: 8 };
      const tr = walkTravel(f, o);
      x = tr.bodyX;
      if (tr.moving) walk = walkPose(f, o);
    }
  } else if (!p2) {
    x = C1.x;
    y = C1.y;
  } else {
    y = C2a.y + (C2b.y - C2a.y) * ramp(f, T_STEP + 2, T_STEP + 40);
    const o: WalkOpts = { start: T_STEP + 2, dur: 40, fromX: C2a.x, toX: C2b.x, scale: Kd(C2b.y), height: cast.height, seed: cast.seed, flip: false, child: true, startIn: 8, stopIn: 8 };
    const tr = walkTravel(f, o);
    x = tr.bodyX;
    if (tr.moving) walk = walkPose(f, o);
  }
  const s = Kd(y);
  const H = BOY_H(y, cast.height);

  let pose: Partial<Pose> = {};
  let reachAt: V = P(x + 60, y - H * 0.5);

  if (id === "A") {
    if (!p2) {
      const call = win(f, 52, 66, 96, 108);
      const puzzled = win(f, 124, 150, 250, 300);
      reachAt = P(x + 0.34 * H, y - 0.58 * H);
      const pl = play(f, 3, 0.9 * (1 - 0.5 * puzzled));
      laugh = pl.laugh;
      armW = (1 - call) * (walk.stride ? 0.6 : 1);
      jA = walk.stride ? 6 : 20;
      pose = {
        ...walk,
        reach: -call,
        reachUp: call,
        lHand: call > 0.2 ? "open" : "relaxed",
        lean: 3 * call + pl.lean,
        smile: Math.max(L(0.45, 0.1, puzzled * 0.5), pl.smile),
        cheeks: pl.cheeks,
        crouch: walk.stride ? 0 : pl.crouch,
        brow: 0.4 * puzzled,
        browTilt: 0.3 * puzzled,
        headTilt: 6 * puzzled + pl.headTilt,
        headNod: pl.headNod,
        lid: pl.lid,
        eyeX: 0.3 + 0.5 * pl.eyeX,
      };
    } else {
      const offer = win(f, T_OFFER, T_OFFER + 14, T_TAKE + 14, T_TAKE + 30);
      const palm = Math.max(win(f, T_PALM, T_PALM + 14, T_TOSS + 4, T_TOSS + 18), win(f, T_MARB - 4, T_MARB + 10, T_MARB + 36, T_MARB + 52), win(f, T_COIN - 6, T_COIN + 6, T_PAY + 16, T_PAY + 30));
      const takeBall = win(f, T_GIVE - 5, T_REL + 1, T_REL + 6, T_REL + 19);
      const absorb = win(f, T_REL, T_REL + 5, T_REL + 7, T_REL + 15);
      const wA = Math.max(offer, palm, takeBall);
      const smug = win(f, T_TAKE, T_TAKE + 16, T_POP - 8, T_POP + 6);
      const surprised = win(f, T_POP, T_POP + 8, T_POP + 40, T_POP + 70);
      const demand = win(f, T_PALM - 2, T_PALM + 10, T_REL + 20, T_TOSS + 20);
      const smirkNow = win(f, T_WHISPER, T_WHISPER + 14, e.from - 20, e.from + 6);
      const sheep = ramp(f, e.from + 40, p4.from + 16);
      const sorry = ramp(f, e.from + 8, e.from + 44);
      const smirk = Math.max(smug, smirkNow);
      const pl = play(f, 3, 0.95 * (1 - sheep) * (1 - demand) * (1 - 0.7 * wA));
      laugh = pl.laugh;
      armW = (1 - wA) * (1 - demand) * (1 - sheep);
      jA = 15 * (1 - wA) * (1 - demand) * (1 - sheep);
      reachAt = f < T_PALM - 20 ? lerpP(aHandRest(), aOffer(), ramp(f, T_OFFER, T_OFFER + 16)) : f < T_REL + 6 ? { x: aPalm().x - 9 * absorb, y: aPalm().y + 7 * absorb } : f < T_TOSS ? lerpP(aPalm(), aSide(), ramp(f, T_REL + 6, T_TOSS)) : f < T_COIN - 12 ? lerpP(aSide(), aPalm(), ramp(f, T_MARB - 4, T_MARB + 10)) : aPalm();
      pose = {
        ...walk,
        reach: -wA,
        reachUp: 1,
        lHand: wA > 0.3 ? "open" : "relaxed",
        lean: L(0, 3, wA) - 2 * sheep + pl.lean - 6 * absorb,
        crouch: walk.stride ? 0 : pl.crouch,
        smile: Math.max(0.3 + 0.55 * smirk - 0.3 * demand + 0.05 * surprised - 0.05 * sheep, pl.smile),
        cheeks: Math.max(0.4 * smirk, pl.cheeks),
        flush: 0.55 * sheep,
        brow: 0.45 * surprised + 0.15 * smirk + 0.6 * sheep,
        browTilt: -0.45 * demand - 0.25 * smirk + 0.35 * surprised + 0.7 * sheep,
        lid: Math.max(0.32 * smirk, 0.25 * sorry, blink(f, p4.from + 8), blink(f, p4.from + 26), pl.lid),
        headNod: 9 * sheep + pl.headNod,
        headTilt: -5 * smirk - 5 * sheep + pl.headTilt,
        eyeX: 0.35 * (1 - sheep) - 0.2 * sheep,
        eyeY: Math.max(0.75 * sheep, 0.43 * takeBall),
        gasp: 0.3 * surprised,
      };
    }
  } else if (id === "B") {
    if (!p2) {
      const hip = ramp(f, 100, 126);
      const watch = ramp(f, 96, 130);
      const pl = play(f, 5, 0.9);
      laugh = pl.laugh;
      armW = walk.stride ? 0.6 : 1;
      jA = walk.stride ? 6 : 20;
      pose = { ...walk, hips: 0, lean: -2 * hip + pl.lean, crouch: walk.stride ? 0 : pl.crouch, smile: Math.max(0.2 + 0.2 * watch, pl.smile), cheeks: pl.cheeks, brow: 0.1 * watch, headTilt: 3 * watch + pl.headTilt, headNod: pl.headNod, lid: pl.lid, eyeX: 0.35 + 0.5 * pl.eyeX, headTurn: 0.1 * watch };
    } else {
      const lau = win(f, T_POP + 5, T_POP + 15, T_POP + 35, T_POP + 60);
      const sneer = win(f, T_STEP + 14, T_STEP + 30, T_WHISPER + 60, e.from - 4);
      const whisper = win(f, T_WHISPER + 6, T_WHISPER + 22, T_WHISPER + 48, T_WHISPER + 64);
      const sheep = ramp(f, e.from + 44, p4.from + 18);
      const pl = play(f, 5, 0.95 * (1 - sheep) * (1 - whisper));
      laugh = pl.laugh;
      armW = (1 - whisper) * (1 - sheep) * (walk.stride ? 0.5 : 1);
      jA = (f < T_STEP ? 18 : 12) * (1 - whisper) * (1 - sheep) * (walk.stride ? 0.3 : 1);
      pose = {
        ...walk,
        crouch: walk.stride ? 0 : pl.crouch,
        hips: walk.stride ? 0 : sneer * (1 - whisper) * (1 - sheep) * 0.3,
        mouthHand: -whisper,
        lean: 7 * whisper - 2 * sheep + pl.lean,
        smile: Math.max(0.3 + 0.5 * lau + 0.4 * sneer - 0.1 * sheep, pl.smile),
        cheeks: Math.max(0.35 * Math.max(lau, sneer), pl.cheeks),
        flush: 0.5 * sheep,
        browTilt: -0.35 * sneer + 0.7 * sheep,
        brow: 0.2 * lau + 0.6 * sheep,
        lid: Math.max(0.3 * whisper, 0.2 * sneer, blink(f, p4.from + 12), blink(f, p4.from + 30), pl.lid),
        headTilt: 5 * whisper - 6 * sheep + pl.headTilt,
        headNod: 9 * sheep + pl.headNod,
        eyeX: 0.4 * (1 - sheep),
        eyeY: 0.75 * sheep,
      };
    }
  } else if (!p2) {
    const flick = Math.max(0, Math.sin(f * 0.24)) ** 6;
    const upLook = ramp(f, 112, 140);
    reachAt = P(x + 0.22 * H + flick * 12, y - 0.1 * H);
    const pl = play(f, 8, 1);
    laugh = pl.laugh;
    jA = 10;
    toss = true;
    pose = { crouch: pl.crouch, lean: 2 + pl.lean, smile: Math.max(0.3, pl.smile), cheeks: pl.cheeks, lid: pl.lid, eyeX: 0.3 * pl.eyeX, eyeY: -0.3, headNod: pl.headNod, headTilt: pl.headTilt };
  } else {
    const lau = win(f, T_POP + 10, T_POP + 23, T_POP + 43, T_POP + 68);
    const nudge = win(f, T_WHISPER, T_WHISPER + 14, e.from - 20, e.from);
    const watch = win(f, T_SPLIT - 8, T_SPLIT + 4, T_COIN + 10, T_COIN + 30);
    const sheep = ramp(f, e.from + 48, p4.from + 20);
    const pl = play(f, 8, 0.95 * (1 - sheep));
    laugh = pl.laugh;
    toss = f < T_STEP;
    armW = toss ? 0 : (1 - sheep) * (walk.stride ? 0.5 : 0.8);
    jA = (f < T_STEP ? 12 : 10) * (1 - sheep) * (walk.stride ? 0.3 : 1);
    pose = {
      ...walk,
      crouch: walk.stride ? 0 : pl.crouch,
      lean: pl.lean,
      smile: Math.max(0.3 + 0.5 * lau + 0.5 * nudge + 0.2 * watch - 0.1 * sheep, pl.smile),
      cheeks: Math.max(0.35 * Math.max(lau, nudge), pl.cheeks),
      flush: 0.5 * sheep,
      eyeX: 0.3,
      browTilt: 0.7 * sheep - 0.2 * nudge,
      brow: 0.2 * watch + 0.6 * sheep,
      lid: Math.max(0.25 * nudge, blink(f, p4.from + 16), blink(f, p4.from + 34), pl.lid),
      headNod: 9 * sheep + pl.headNod,
      headTilt: -6 * sheep + 4 * nudge + pl.headTilt,
      eyeY: 0.75 * sheep,
    };
  }
  const swg = Math.sin(f * 0.34 + seedN * 1.7);
  if (armW > 0.02) pose = { ...pose, rS: L(6, 6 + 42 * swg, armW), lS: L(6, 6 - 42 * swg, armW), rE: L(-8, 10 + 25 * swg, armW), lE: L(-8, 10 - 25 * swg, armW) };
  const jn = Math.abs(Math.sin(f * (0.21 + 0.015 * seedN) + seedN));
  const jump = jA * 1.5 * jn;
  let tossNode: React.ReactNode = null;
  if (toss) {
    const per = 36;
    const ph = ((f + seedN * 9) % per) / per;
    const hx = x + 0.24 * H;
    const hy = y - 0.5 * H;
    const arm = ph < 0.22 ? 50 * (1 - ph / 0.22) : ph > 0.84 ? 28 * ((ph - 0.84) / 0.16) : 0;
    pose = { ...pose, rS: 6 + arm, rE: 10 + arm * 0.6, rHand: "open" };
    tossNode = <Marble x={hx} y={hy - jump - 0.62 * H * 4 * ph * (1 - ph)} r={13 * s} hue={Math.floor((f + seedN * 9) / per) % 4} rot={f * 9} />;
  }
  return (
    <g>
      <ContactShadow x={x} y={y + 2} rx={34 * s * (1 - 0.012 * jump)} ry={9 * s * (1 - 0.012 * jump)} opacity={0.3 - 0.006 * jump} castStretch={1.15} />
      <g transform={`translate(0 ${-jump})`}>
      <g filter="url(#ghibli-char-ink)">
        <Puppet
          cast={cast}
          f={f}
          lifeF={f}
          x={x}
          y={y}
          scale={s}
          flip={flip}
          light={LIGHT}
          acting={() => pose}
          mouth={() => (m >= 0.06 || laugh < 0.05 ? mouthFromRms(m, f) : laughMouth(laugh))}
          talk={() => m}
          reachAt={() => reachAt}
          reachExact
        />
      </g>
      {tossNode}
      </g>
    </g>
  );
};
void GESTURES6;

/* ------------------------------------------------------------------ Biru */
const biruExpr = (f: number): { expression: StandingExpression; prevExpression?: StandingExpression; expressionStart: number } => {
  const table: Array<[number, StandingExpression]> = [
    [0, "serene"],
    [T_TAKE, "playful"],
    [T_POP, "surprised-calm"],
    [T_POP + 22, "thoughtful"],
    [e.from - 4, "serene"],
  ];
  let k = 0;
  for (let i = 0; i < table.length; i++) if (f >= table[i][0]) k = i;
  return { expression: table[k][1], prevExpression: k > 0 ? table[k - 1][1] : undefined, expressionStart: table[k][0] };
};

const BiruLayer: React.FC<{ f: number; zoom: number }> = ({ f, zoom }) => {
  const st = biruAt(f);
  const m = roleMouth6(SC, "balak", f);
  const p2 = phase2(f);
  const ex = biruExpr(f);
  const reaching = p2 && f >= T_REACH && f < T_QUIET;
  const target = reaching ? biruTarget(f) : undefined;
  const pose: StandingPose = f >= T_QUIET ? "standQuiet" : reaching ? "handInHands" : "standIdle";
  const prevPose: StandingPose | undefined = f >= T_QUIET ? "handInHands" : reaching ? "standIdle" : undefined;
  const poseStart = f >= T_QUIET ? T_QUIET : reaching ? T_REACH : 0;
  const local = (pt: V) => standingLocal(pt, st.x, st.y, st.s, st.flip);
  const gaze: GazeKey[] = [];
  if (!p2) {
    gaze.push({ start: a.from + 6, at: P(110, -320) });
    gaze.push({ start: T_DROP - 4, at: local(P(st.x + 38, st.y + 6)) });
    gaze.push({ start: T_DROP + 14, at: undefined });
    gaze.push({ start: T_WALK + 40, at: P(150, -330) });
    gaze.push({ start: T_WALK + 120, at: undefined });
  } else {
    const aHead = P(A2.x, A2.y - 0.82 * BOY_H(A2.y, 1.22));
    const bHead = P(B2b.x, B2b.y - 0.82 * BOY_H(B2b.y, 1.26));
    const cHead = P(C2b.x, C2b.y - 0.82 * BOY_H(C2b.y, 1.15));
    gaze.push({ start: CUT2, at: local(aHead) });
    gaze.push({ start: T_REACH + 30, at: local(aOffer()) });
    gaze.push({ start: HITS[0] - 6, at: local(P(chestHold().x, chestHold().y + 20)) });
    gaze.push({ start: T_POP + 6, at: local(P(chestHold().x, chestHold().y + 14)) });
    gaze.push({ start: ag6.from + 22, at: local(bHead) });
    gaze.push({ start: c.from - 6, at: local(aHead) });
    gaze.push({ start: T_REL + 8, at: local(aPalm()) });
    gaze.push({ start: T_MARB, at: local(cHead) });
    gaze.push({ start: T_SPLIT - 4, at: local(bellyPalm()) });
    gaze.push({ start: T_COIN + 6, at: local(aHead) });
    gaze.push({ start: T_KNOW - 4, at: local(aHead) });
    gaze.push({ start: T_KNOW + 24, at: local(bHead) });
    gaze.push({ start: T_KNOW + 52, at: local(cHead) });
    gaze.push({ start: T_KNOW + 84, at: undefined });
    gaze.push({ start: e.from + 36, at: local(aHead) });
    gaze.push({ start: e.from + 80, at: local(bHead) });
    gaze.push({ start: e.to - 6, at: undefined });
  }
  const props: StandingChildProps = {
    x: st.x,
    y: st.y,
    s: st.s,
    f,
    lifeF: f,
    flip: st.flip,
    pose,
    poseStart,
    prevPose,
    prevPoseStart: prevPose ? poseStart - 40 : undefined,
    blendFrames: f >= T_QUIET ? 22 : 12,
    expression: ex.expression,
    prevExpression: ex.prevExpression,
    expressionStart: ex.expressionStart,
    mouth: m,
    talk: m > 0.06 ? 1 : 0,
    handTargets: target ? { near: local(target) } : undefined,
    heldAt: target ? local(target) : undefined,
    palmUp: 0.5,
    legDrive: !p2 ? walkDrive(f) : undefined,
    gaze,
    face: { eyesDown: p2 && f >= T_POP && f < T_GIVE ? 0.4 : !p2 && f >= T_DROP - 4 && f < T_DROP + 14 ? 0.5 : 0, smile: 0.05 },
    bodyLean: "auto",
  };
  if (target) {
    // the far hand hangs relaxed in front of the hip (both forearms visible, no cross-body fold)
    const j0 = standingChildJoints(ep05StandingProps(props));
    const fwd = st.flip ? -1 : 1;
    const far = P(j0.shoulderFar.x + fwd * 16 * st.s, j0.shoulderFar.y + 124 * st.s);
    props.handTargets = { near: local(target), far: local(far) };
  }
  const full = ep05StandingProps(props);
  const hand = standingChildJoints(full).handNear;
  const nodes: React.ReactNode[] = [];
  if (!p2) {
    const jd = standingChildJoints(ep05StandingProps({ ...props, f: T_DROP, lifeF: T_DROP, x: biruAt(T_DROP).x, legDrive: walkDrive(T_DROP) })).handNear;
    nodes.push(<StitchedBall key="b1" s={ball1(f, P(hand.x, hand.y), P(jd.x, jd.y))} />);
  }
  return (
    <g>
      <Ep05StandingBalak {...props} inkDefs={false} zoom={zoom} />
      {nodes}
    </g>
  );
};

/* ------------------------------------------------------------------ the scene */
const SHOTS: Shot[] = [
  { name: "AG5", from: 0, view: "field", cam: frameOn(1000, 400, 1.0), push: { to: frameOn(960, 650, 1.0), a: 6, b: 56 }, note: "kite tilts down to the field" },
  { name: "03a", from: a.from, view: "field", cam: frameOn(960, 650, 1.0), push: { to: frameOn(1100, 780, 1.25), a: a.from + 40, b: a.to - 10 }, note: "he walks away" },
  { name: "03b", from: CUT2, view: "field", cam: frameOn(1010, 850, 1.5), push: { to: frameOn(1030, 846, 1.72), a: CUT2 + 10, b: HITS[0] + 4 }, note: "the stitched ball" },
  { name: "03b-burst", from: HITS[2] - 16, view: "field", cam: frameOn(1030, 832, 2.7), note: "close: the third strike, the seam pops" },
  { name: "AG6", from: ag6.from + 4, view: "field", cam: frameOn(1060, 842, 1.3), note: "ball bursts, the gang closes in" },
  { name: "03c", from: c.from - 6, view: "field", cam: frameOn(1000, 840, 1.7), note: "give the ball" },
  { name: "03d-marble", from: T_MARB - 6, view: "field", cam: frameOn(1000, 838, 2.7), note: "close: the glued marble splits" },
  { name: "03d-coins", from: T_COIN - 14, view: "field", cam: frameOn(1005, 850, 3.0), note: "close: coins into his palm" },
  { name: "03d2", from: T_WHISPER - 6, view: "field", cam: frameOn(1060, 846, 1.35), note: "they smirk" },
  { name: "03d3", from: T_KNOW - 8, view: "field", cam: frameOn(1060, 800, 2.8), note: "but he understood everything" },
  { name: "03e", from: e.from - 6, view: "field", cam: frameOn(1060, 800, 2.8), note: "say it plainly" },
  { name: "P4", from: p4.from - 8, view: "field", cam: frameOn(1030, 850, 1.45), note: "they blink sheepishly" },
];


export const Scene03DetachedBoy: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotAt(f, SHOTS);
  const cam = plateKeep({ ...camAt(f, shot), focus: 1, dof: 0 }, PLATE_RECT);
  const p2 = phase2(f);
  const b2 = ball2(f);

  const bp = palmB();
  const aHandNow = lerpP(aSide(), aPalm(), ramp(f, T_MARB - 4, T_MARB + 10));
  const mr = 11 * Kd(BIRU2.y);
  let marbleNode: React.ReactNode = null;
  if (p2 && f >= T_MARB - 4) {
    const pos = f < T_MARB + 26 ? aHandNow : bp;
    if (f < T_SPLIT) marbleNode = <GluedMarble x={pos.x} y={pos.y - 2} r={mr} crack={ramp(f, T_SPLIT - 6, T_SPLIT)} apart={0} />;
    else if (f < T_COIN - 12) marbleNode = <GluedMarble x={bp.x} y={bp.y - 2} r={mr} crack={1} apart={ramp(f, T_SPLIT, T_SPLIT + 14)} />;
    else {
      const g = BIRU2.y + 6;
      const t0 = T_COIN - 12;
      const s1 = drop(f, t0, bp.x - mr * 0.9, Math.max(0, g - mr - bp.y), -0.8);
      const s2 = drop(f, t0, bp.x + mr * 0.9, Math.max(0, g - mr - bp.y), 1.1);
      marbleNode = (
        <g>
          <GluedMarble x={s1.x} y={g - mr * 0.6 - s1.h} r={mr * 0.9} crack={1} apart={0} />
          <GluedMarble x={s2.x} y={g - mr * 0.6 - s2.h} r={mr * 0.9} crack={1} apart={0} />
        </g>
      );
    }
  }
  let coinNode: React.ReactNode = null;
  if (p2 && f >= T_COIN - 2 && f <= T_QUIET + 6) {
    const pos = f < T_PAY ? biruTarget(f) : aPalm();
    coinNode = <Coins x={pos.x} y={pos.y - 1} r={6.5 * Kd(BIRU2.y)} />;
  }

  const figs: Array<{ y: number; n: React.ReactNode }> = [
    { y: p2 ? A2.y : A1.y, n: <Boy key="A" id="A" f={f} /> },
    { y: p2 ? B2a.y : B1.y, n: <Boy key="B" id="B" f={f} /> },
    { y: p2 ? C2a.y + (C2b.y - C2a.y) * ramp(f, T_STEP + 2, T_STEP + 40) : C1.y, n: <Boy key="C" id="C" f={f} /> },
    { y: biruAt(f).y, n: <BiruLayer key="bi" f={f} zoom={cam.zoom} /> },
  ].sort((u, v) => u.y - v.y);

  return (
    <AbsoluteFill style={{ background: "#e6cfa4", overflow: "hidden" }}>
      <GhibliStage cam={cam} background="#e6cfa4">
        <Landscape f={f} place="field" />
        <GhibliLayer depth={1}>
          <FigureDefs f={f} zoom={cam.zoom} />
          <Kite f={f} />
          <GhibliCloudShadows region={{ x: -240, y: 700, w: 2400, h: 500 }} lifeF={f} speed={0.35} opacity={0.12} />
          <GhibliAtmosphericHaze f={f} intensity={0.45} seed={61} />
          <Areca x={70} y={760} h={430} lf={f * EP06_CALM_RATE} seed={3} />
          <Areca x={1880} y={770} h={400} lf={f * EP06_CALM_RATE} seed={9} />
          <Areca x={1790} y={742} h={330} lf={f * EP06_CALM_RATE} seed={14} />
          <Banana x={170} y={790} h={300} lf={f * EP06_CALM_RATE} seed={2} />
          <Banana x={1700} y={780} h={260} lf={f * EP06_CALM_RATE} seed={5} flip />
          <Banana x={2040} y={800} h={320} lf={f * EP06_CALM_RATE} seed={7} />
          <WornPatch />
          <MarbleRing />
          <Verge pts={[[300, 905, 0.8], [520, 915, 0.85]]} lf={f * EP06_CALM_RATE} seed={301} ferns={1} flowers={3} />
          <Verge pts={[[1520, 900, 0.8], [1760, 905, 0.8]]} lf={f * EP06_CALM_RATE} seed={307} ferns={1} flowers={3} />
          <PondButterflies flowers={[{ x: 330, y: 905 }, { x: 470, y: 925 }, { x: 1650, y: 900 }]} lifeF={f} s={0.9} />
          <Sparrow x={400} y={1050} s={0.9} lifeF={f} seed={4} auto />
          <Sparrow x={450} y={1060} s={0.9} lifeF={f} seed={8} flip auto />
          <Sparrow x={1700} y={1075} s={0.9} lifeF={f} seed={11} auto />
          {p2 && f >= T_POP && <Rags f={f} x0={chestHold().x} y0={chestHold().y + 8} gy={BIRU2.y + 6} k={Kd(BIRU2.y)} />}
          {figs.map((q) => q.n)}
          {p2 && <StitchedBall s={b2} />}
          {marbleNode}
          {coinNode}
          <Verge pts={[[150, 1186, 1.7], [520, 1196, 1.8]]} lf={f * EP06_CALM_RATE} seed={401} ferns={2} flowers={3} />
          <Verge pts={[[1500, 1190, 1.7], [1900, 1180, 1.7]]} lf={f * EP06_CALM_RATE} seed={409} ferns={2} flowers={3} />
        </GhibliLayer>
        <GhibliLayer depth={1}>
          <GhibliBirdFlock f={f} start={30} dur={420} from={{ x: 1900, y: 230 }} to={{ x: 300, y: 130 }} count={5} s={0.5} lifeF={f} />
          <GhibliBirdFlock f={f} start={760} dur={380} from={{ x: 100, y: 200 }} to={{ x: 1700, y: 300 }} count={3} s={0.45} lifeF={f} />
        </GhibliLayer>
        <GhibliGrade warmth={0.26} vignette={0.34} bloomAt={[75, 22]} paperOpacity={0.22} />
      </GhibliStage>
      <WarmWash amount={0.08} vignette={0.12} />
    </AbsoluteFill>
  );
};
