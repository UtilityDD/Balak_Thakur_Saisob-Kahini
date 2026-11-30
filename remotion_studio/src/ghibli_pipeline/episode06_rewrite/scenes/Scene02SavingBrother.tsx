import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp, hash, lerp, makeActing, track } from "../../../cinematic/core/anim";
import type { Cam } from "../../../cinematic/core/Stage";
import { CAST } from "../../../cinematic/rig/cast";
import { Sparrow } from "../../../cinematic/life/VillageLife";
import { MOUTH_REST, type MouthState } from "../../../cinematic/rig/lipsync";
import {
  BASE_POSE,
  GESTURES6,
  headShake,
  lookAround,
  pleadBob,
  type Pose,
  scoldPulse,
  shoutMouth,
  throwUpPulse,
  walkPlantFrames,
  walkPose,
  walkTravel,
  type WalkOpts,
} from "../../../cinematic/rig/Puppet";
import { SeatedChild, seatedChildHands, type SeatedChildProps } from "../../../episode03/rig/SeatedChild";
import { standingChildJoints, type GazeKey, type StandingChildProps, type StandingPose } from "../../../episode05/rig/StandingChild";
import { Slate, BrassThali, PROP_REF } from "../../../episode06/props/Ep06Props";
import { ContactShadow } from "../../GhibliStage";
import { balakLivingBodyTransform } from "../../core/ghibliBalak";
import { EP05_BALAK_AGE, EP05_BALAK_LOOK } from "../../episode05_rewrite/ep05BalakLook";
import { EP05_BALAK_INK, EP05_GLOW, Ep05BalakDivine, Ep05BalakGroundGlow, ep05GlowBeat, ep05GlowLevel } from "../../episode05_rewrite/Ep05BalakDivine";
import { frameOn, type Shot } from "../../episode05_rewrite/scenes/RewriteKit";
import { ep06rPhraseLocal } from "../subtitles";
import { ep06rSpan } from "../timing";
import {
  BAL,
  BAL_HS,
  BAL_S,
  BalakStand,
  type DrawItem,
  EP6_K,
  gazeAt,
  HIDE,
  plinthY,
  HUT_X,
  Kid,
  mouthOf,
  PLATES,
  Stage,
  SUN,
} from "./Scene01TwoBrothers";
import { Ep05BalakInkDefs } from "../../episode05_rewrite/Ep05BalakDivine";

/**
 * Ghibli Episode 6 rewrite, Scene 02 `02_saving_brother_and_forgiveness` (frames 1629-3120; blueprint section 4, chapter 10
 * part 2). Same courtyard and cast as Scene 01 (its Stage, props, nature and hut occluder are imported).
 *
 * BEATS: 02a (Father, bent to Biru, palm out: "where is he?") . 02b (Biru about to tell: lips part, a breath; his eyes go to
 * the hut corner, where Dada peeks round the pole with a finger to his lips, then hands joined; Biru's back is still bent:
 * STO-20a smooth curve, hurtBack) . P1 (close-up of Dada's pleading hands; life goes on) . 02c (Father presses) . P2 / C1
 * (Biru's choice as point-of-view cuts: the corner, Dada's palms, Father's stern face, back on Biru; the khadam pulse) . 02d
 * (Father roars; the two classmates by the kolshi bolt along the bushes' path; Dada ducks back) . 02e/02f (Biru: "গেল তো—",
 * then firm: "যাও, আমি বলব না...", a small head shake) . 02g (Father throws up a hand, shakes his head) . AG3 (he turns and
 * clacks off left toward the kachari, no drum on the khadam) . AG4 (Dada steps out, softened) . 02h (Biru turns to him,
 * tearful, a hand at his sore back) . 02i (Dada's "shmashan-boiragyo" lasts a moment, then he runs off laughing behind the hut)
 * . P3 (cut: Biru sits and watches a sparrow peck; GLOW BEAT 1, soft halo; then CB1).
 *
 * SOUND NEEDS (scene-local frames, add 1629): see SND at the bottom (khadam steps with their frames, the swat-free scene's
 * heartbeat_soft x2 inside P2, the -12 dB near-silence in P2, classmates' run footsteps, Dada's footsteps, sparrow chirps, glow).
 */
const SC = "02_saving_brother_and_forgiveness";
const span = ep06rSpan;
const ph = (snippet: string, fallback: number) => ep06rPhraseLocal(SC, snippet, fallback);
const io = "inOut" as const;
const sstep = (t: number) => {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
};

const A02a = span(SC, "02a_Surendra_WhereIsHe1.wav");
const A02b = span(SC, "02b_Narrator_BrotherSignal.wav");
const P1 = span(SC, "P1");
const A02c = span(SC, "02c_Surendra_WhereIsHe2.wav");
const P2 = span(SC, "P2");
const A02d = span(SC, "02d_Surendra_ScoldAsk.wav");
const A02e = span(SC, "02e_Balak_Geloto.wav");
const A02f = span(SC, "02f_Balak_ForgiveProtect.wav");
const A02g = span(SC, "02g_Surendra_Exasperated.wav");
const AG3 = span(SC, "AG3_father_leaves");
const AG4 = span(SC, "AG4_dada_steps_out");
const A02h = span(SC, "02h_Balak_ToBrother.wav");
const A02i = span(SC, "02i_Narrator_RemorseVanished.wav");
const P3 = span(SC, "P3");

/* ---- key frames ---- */
const PEEK_IN = ph("ঠিক তখনই", A02b.from + 50);
const SIGNAL = ph("বড় ভাই ইশারায়", PEEK_IN + 40);
const PLEAD_AT = SIGNAL + 26;
const BALAK_BACK_TO_FATHER = ph("ব্যথায় বীরুর", A02b.to - 50);
const ABOUT_TO_TELL = [A02b.from + 10, A02b.from + 32];
const C1 = { balak: P2.from, dada: P2.from + 18, father: P2.from + 36, back: P2.from + 50 };
const DUCK = A02d.from + 2;
const BOLT = A02d.from + 4;
const FLOAT_TURN = AG3.from;
const WALK_OFF: WalkOpts = { start: AG3.from + 14, dur: 100, fromX: 1262, toX: 380, scale: EP6_K(965), height: CAST.surendra.height, seed: CAST.surendra.seed, startIn: 12, stopIn: 8 };
const PEEK2 = AG3.from + 36;
const WALK_OUT: WalkOpts = { start: AG4.from + 8, dur: 64, fromX: HUT_X + 4, toX: 1640, scale: EP6_K(975), height: CAST.elderBrother.height, seed: CAST.elderBrother.seed, child: true, startIn: 8, stopIn: 10 };
const TURN_B = AG4.from + 2;
const SOFT = ph("এক মুহূর্ত", A02i.from + 58);
const GRIN = ph("কিন্তু পরক্ষণেই", A02i.from + 98);
const RUN2: WalkOpts = { start: ph("সে হাসতে হাসতে", A02i.from + 170) - 6, dur: 46, fromX: 1640, toX: 2090, scale: EP6_K(985), height: CAST.elderBrother.height, seed: CAST.elderBrother.seed, child: true, kind: "run", startIn: 8, stopIn: 4 };
const LAUGH = { a: RUN2.start - 4, dur: 60 };
const SIT = P3.from;
const GLOW_AT = P3.from + 10;
const SNIFFS = [A02b.from + 96, A02b.from + 196, A02b.to - 30, A02c.to + 20, A02d.to + 8, A02g.from + 50, A02g.from + 140, AG3.from + 40, A02h.from + 70, A02h.from + 160];

/* ---- places ---- */
const FATHER0 = { x: 1262, y: 990 };
const fatherPlace = (f: number) => {
  if (f < WALK_OFF.start) return FATHER0;
  const x = walkTravel(f, WALK_OFF).bodyX;
  const u = clamp((WALK_OFF.fromX - x) / (WALK_OFF.fromX - WALK_OFF.toX));
  return { x, y: lerp(FATHER0.y, 985, u) };
};
const dadaPlace = (f: number) => {
  const HID = HUT_X + 58;
  const PEEK = HUT_X + 4;
  if (f < PEEK_IN - 6) return { x: HID, y: HIDE.y };
  if (f < DUCK) return { x: lerp(HID, PEEK, sstep((f - (PEEK_IN - 6)) / 14)), y: HIDE.y };
  if (f < PEEK2 - 4) return { x: lerp(PEEK, HID, sstep((f - DUCK) / 10)), y: HIDE.y };
  if (f < WALK_OUT.start) return { x: lerp(HID, PEEK, sstep((f - (PEEK2 - 4)) / 12)), y: HIDE.y };
  if (f < RUN2.start) {
    const x = f < WALK_OUT.start ? PEEK : walkTravel(f, WALK_OUT).bodyX;
    const u = clamp((WALK_OUT.fromX - x) / (WALK_OUT.fromX - WALK_OUT.toX));
    void u;
    return { x, y: plinthY(x) };
  }
  const x = walkTravel(f, RUN2).bodyX;
  const u = clamp((x - RUN2.fromX) / (RUN2.toX - RUN2.fromX));
  void u;
  return { x, y: plinthY(x) };
};

/* ---- Balak ---- */
const BFLIP = (f: number) => sstep((f - TURN_B) / 26) < 0.5;
const balakYaw = (f: number) => {
  const u = sstep((f - TURN_B) / 26);
  return u < 0.5 ? lerp(0.35, 0, u * 2) : lerp(0, 0.5, (u - 0.5) * 2);
};
const POSES: Array<[number, StandingPose, number]> = [
  [-999, "hurtBack", 12],
  [A02h.from + 76, "wipeEye", 8],
  [A02h.from + 126, "hurtBack", 12],
  [A02i.from + 40, "wipeEye", 8],
  [A02i.from + 92, "hurtBack", 12],
];
const idxAt = (starts: number[], f: number) => {
  let i = 0;
  for (let k = 0; k < starts.length; k++) if (f >= starts[k]) i = k;
  return i;
};
const CORNER = { x: HUT_X - 18, y: HIDE.y - 0.8 * 325 * EP6_K(HIDE.y) };
const fatherHead = (f: number) => {
  const p = fatherPlace(f);
  return { x: p.x + 8, y: p.y - 0.9 * 377 * EP6_K(p.y) };
};
const dadaHead = (f: number) => {
  const p = dadaPlace(f);
  return { x: p.x - 10, y: p.y - 0.86 * 325 * EP6_K(p.y) };
};
const GONE_AT = { x: 1890, y: 760 };

/** The mouth for Biru's "about to tell" (02b): lips part twice, a held breath, no voice. */
const aboutToTell = (f: number): number => {
  let m = 0;
  for (const t of ABOUT_TO_TELL) m = Math.max(m, track(f, [[t - 2, 0], [t + 3, 0.34], [t + 12, 0.34], [t + 17, 0]]));
  return m;
};

export const balakS02 = (f: number): StandingChildProps => {
  const flip = BFLIP(f);
  const s = BAL_S();
  const gz = (P: { x: number; y: number }) => gazeAt(P, BAL.x, BAL.y, s, flip);
  const i = idxAt(POSES.map((q) => q[0]), f);
  const [start, pose, blend] = POSES[i];
  const prev = i > 0 ? POSES[i - 1] : null;
  const gaze: GazeKey[] = [
    { at: gz(fatherHead(A02a.from)), start: -100 },
    // 02b: about to tell, then the eyes dart to the corner, back to Father as the narrator reaches his back
    { at: gz({ x: HUT_X - 10, y: HIDE.y - 230 }), start: PEEK_IN + 2 },
    { at: gz({ x: BAL.x + 60, y: BAL.y + 10 }), start: ph("বলিস না", SIGNAL + 110) + 6 },
    { at: gz(fatherHead(BALAK_BACK_TO_FATHER)), start: BALAK_BACK_TO_FATHER },
    { at: gz({ x: BAL.x + 40, y: BAL.y - 40 }), start: A02b.to - 22 },
    // P2 (C1): the corner, then Father
    { at: gz({ x: HUT_X - 10, y: HIDE.y - 230 }), start: C1.balak },
    { at: gz(fatherHead(C1.father)), start: C1.father - 4 },
    // 02e: toward the path the classmates ran, then back to Father, resolved
    { at: gz(GONE_AT), start: A02e.from - 4 },
    { at: gz(fatherHead(A02f.from)), start: A02f.from - 2 },
    // Father's scold: eyes lower
    { at: gz({ x: FATHER0.x + 10, y: BAL.y - 70 }), start: A02g.from + 70 },
    // Father walks away; then Dada steps out
    { at: gz(fatherHead(AG3.from + 20)), start: AG3.from + 6 },
    { at: gz({ x: HUT_X - 10, y: HIDE.y - 230 }), start: PEEK2 + 6 },
    { at: gz(dadaHead(A02h.from)), start: WALK_OUT.start + 24 },
    { at: undefined, start: A02h.from + 70 },
    { at: gz(dadaHead(RUN2.start)), start: A02i.from + 70 },
    { at: gz(dadaHead(RUN2.start + 24)), start: RUN2.start + 6 },
  ];
  const v = mouthOf(SC, "balak", f);
  const mouth = v.talk > 0 ? v.talk : aboutToTell(f);
  return {
    x: BAL.x,
    y: BAL.y,
    s,
    headScale: BAL_HS,
    f,
    lifeF: f,
    flip,
    yaw: balakYaw(f),
    pose,
    poseStart: Math.max(-999, start),
    prevPose: prev ? prev[1] : undefined,
    prevPoseStart: prev ? Math.max(-999, prev[0]) : undefined,
    blendFrames: blend,
    flinch: 0,
    hurtBend: 0.95,
    hurtBreath: track(f, [[0, 0.5], [A02b.to, 0.45], [A02d.from, 0.7], [A02d.from + 30, 0.4], [A02f.from, 0.25], [AG3.from, 0.3], [A02h.from + 60, 0.5], [A02i.from + 20, 0.3]]),
    expression: f >= A02i.to - 40 ? "forgiving" : "hurt",
    prevExpression: "hurt",
    expressionStart: A02i.to - 40,
    teary: track(f, [[0, 0.5], [A02d.from, 0.7], [A02f.from, 0.85], [A02g.from + 60, 0.75], [A02h.from, 0.9], [A02i.from + 60, 0.5], [A02i.to, 0.25]]),
    sniffAt: SNIFFS,
    gaze,
    mouth: mouth > 0.04 ? mouth : 0,
    talk: v.talk > 0.06 ? 1 : 0,
    headShake: track(f, [[ph("বলব না", A02f.from + 30) - 4, 0], [ph("বলব না", A02f.from + 30) + 2, 1], [ph("বলব না", A02f.from + 30) + 24, 1], [ph("বলব না", A02f.from + 30) + 32, 0]]),
  };
};
const balakJ = (f: number) => standingChildJoints({ ...balakS02(f), ...EP05_BALAK_LOOK, age: EP05_BALAK_AGE, build: "healthy", sturdy: true });
const balakChest = (f: number) => {
  const c = balakJ(f).chest;
  return { x: c.x - 36 * BAL_S(), y: c.y - 8 * BAL_S() };
};
const balakHead = (f: number) => {
  const h = balakJ(f).head;
  return { x: h.x, y: h.y - 30 };
};

/* ---- the father ---- */
const fatherKeys = makeActing<Pose>(BASE_POSE, [
  { f: 0, bodyTurn: 0.62, ...GESTURES6.searchLook, headTurn: 0.1 },
  // 02a: bends to the boy, near hand held out palm up, asking
  { f: A02a.from - 2, in: 8, ease: io, ...GESTURES6.askBend, lean: 13, eyeX: 0.5 },
  // waiting for the answer: eases a little
  { f: A02a.to + 8, in: 18, ease: io, lean: 8, reach: -0.65, crouch: 0.05, eyeY: 0.4 },
  // 02c presses
  { f: A02b.from + 70, in: 16, ease: io, lean: 11, reach: -0.35, crouch: 0.06, eyeY: 0.35 },
  { f: A02b.from + 150, in: 14, ease: io, lean: 6, reach: -0.8, crouch: 0.03, brow: 0.15, browTilt: -0.3 },
  { f: A02b.from + 215, in: 14, ease: io, lean: 12, reach: -0.5, crouch: 0.07, eyeY: 0.4, browTilt: -0.45 },
  { f: A02c.from - 4, in: 8, ease: io, lean: 14, reach: -0.95, crouch: 0.09, brow: 0.2, browTilt: -0.55 },
  { f: A02c.to + 4, in: 12, ease: io, lean: 9, reach: -0.55 },
  // P2: the stern face, still
  { f: P2.from + 20, in: 12, ease: io, lean: 6, reach: 0, reachUp: 0, lHand: "relaxed", crouch: 0, brow: 0.05, browTilt: -0.7, smile: 0 },
  // 02d: the roar
  { f: A02d.from - 3, in: 4, ease: io, lean: 8, brow: -0.2, browTilt: -0.95 },
  { f: A02d.to + 6, in: 8, ease: io, lean: 4, browTilt: -0.7 },
  // 02g: exasperated
  { f: A02g.from - 2, in: 8, ease: io, ...GESTURES6.exasperated, lean: 2, headTilt: -4, eyeX: 0.4, eyeY: 0.4 },
  // the turn away and the walk off
  { f: AG3.from + 14, in: 10, ease: io, bodyTurn: -0.85, lean: 0, brow: 0.25, browTilt: 0.1, smile: 0.05, headTilt: 0, eyeX: 0 },
]);
const fatherActing = (f: number): Pose => {
  const p: Pose = { ...fatherKeys(f) };
  // the search while Biru hesitates: left and right, eyes first
  const la = lookAround(f, A02b.from + 24, 130, 0.38, 1);
  p.headTurn += la.headTurn;
  p.eyeX += la.eyeX;
  const lb = lookAround(f, A02b.from + 170, 120, 0.3, -1);
  p.headTurn += lb.headTurn;
  p.eyeX += lb.eyeX;
  // 02d: a scolding finger at Biru
  const jab = scoldPulse(f, A02d.from, A02d.frames + 4, 10);
  if (jab > 0) {
    p.jab = -jab * 0.8;
    p.reach = 0;
  }
  // 02g: the free hand flung up twice, a head shake
  for (const t of [A02g.from + 14, A02g.from + 100]) {
    const tu = throwUpPulse(f, t, 10);
    if (tu > 0) p.throwUp = 1 * tu;
  }
  p.headTurn += headShake(f, A02g.from + 70, 70, 0.22, 3);
  if (f >= WALK_OFF.start && f <= WALK_OFF.start + WALK_OFF.dur + 2) Object.assign(p, walkPose(f, WALK_OFF));
  return p;
};
const fatherMouth = (f: number) => {
  const v = mouthOf(SC, "surendra", f);
  return v;
};

/* ---- Dada ---- */
const RESET_ARMS = { rS: 6, rE: -8, lS: 6, lE: -8, rHand: "relaxed", lHand: "relaxed" } as Partial<Pose>;
const dadaKeys = makeActing<Pose>(BASE_POSE, [
  { f: 0, bodyTurn: -0.5, hunch: 0.5, gasp: 0.1, brow: 0.7, browTilt: 0.5, smile: 0, eyeX: 0.4 },
  // peeks out round the pole: a finger to his lips, then hands joined, pleading (bodyTurn: faces left)
  { f: PEEK_IN + 4, in: 10, ease: io, hunch: 0, bodyTurn: -0.5, lean: -9, headTilt: -8, shush: 1, brow: 0.6, browTilt: 0.6, eyeX: 0.7 },
  { f: PLEAD_AT, in: 8, ease: io, shush: 0, ...GESTURES6.plead, lean: -8, headTilt: -6, bodyTurn: -0.5, eyeX: 0.7 },
  // "বলিস না আমি কোথায়": the finger to the lips again, then the pleading hands as Biru's bent back is mentioned
  { f: ph("বলিস না", SIGNAL + 110) - 4, in: 8, ease: io, join: 0, ...RESET_ARMS, shush: 1, lean: -10, brow: 0.7, eyeX: 0.7 },
  { f: BALAK_BACK_TO_FATHER + 4, in: 9, ease: io, shush: 0, ...GESTURES6.plead, lean: -8, headTilt: -6, bodyTurn: -0.5, eyeX: 0.5 },
  // P2 insert: finger to the lips again, then palms joined
  { f: C1.dada - 6, in: 8, ease: io, join: 0, ...RESET_ARMS, rHand: "relaxed", shush: 1, lean: -10, brow: 0.6 },
  { f: C1.dada + 8, in: 7, ease: io, shush: 0, ...GESTURES6.plead, lean: -8, headTilt: -6, bodyTurn: -0.5 },
  // the roar: he ducks back, frightened
  { f: DUCK, in: 5, ease: io, join: 0, ...RESET_ARMS, ...GESTURES6.frightFreeze, bodyTurn: -0.4, eyeX: 0.4 },
  { f: PEEK2 - 6, in: 10, ease: io, hunch: 0.3, lean: -4, ...RESET_ARMS, rHand: "relaxed", lHand: "relaxed", gasp: 0.05, brow: 0.5, browTilt: 0.4 },
  // watching Father go: leans out, then steps out with a sneaky first stride
  { f: PEEK2 + 6, in: 8, ease: io, lean: -9, headTurn: 0.3, eyeX: 0.7, hunch: 0.15 },
  { f: WALK_OUT.start + 4, in: 8, ease: io, lean: 0, hunch: 0.1, headTurn: 0, eyeX: 0.2, bodyTurn: -0.55 },
  // before Biru: sheepish, then softened
  { f: WALK_OUT.start + WALK_OUT.dur + 4, in: 8, ease: io, ...GESTURES6.sheepish, bodyTurn: -0.55, hunch: 0 },
  // 02h: he listens to Biru, ashamed: eyes down, a glance at the sore back, a shift of weight, the head lower
  { f: A02h.from + 40, in: 14, ease: io, headNod: 3, eyeY: 0.45, eyeX: 0.1, brow: 0.3, browTilt: 0.3, lean: 1 },
  { f: ph("উঃ", A02h.from + 100) - 4, in: 10, ease: io, headNod: 1, eyeY: 0.2, eyeX: 0.5, brow: 0.7, browTilt: 0.6, hunch: 0.15, lean: -2 },
  { f: ph("উঃ", A02h.from + 100) + 46, in: 14, ease: io, headNod: 5, eyeY: 0.5, eyeX: -0.3, brow: 0.5, browTilt: 0.5, hunch: 0.2, lean: 1 },
  { f: A02h.to - 20, in: 14, ease: io, headNod: 2, eyeY: 0.1, eyeX: 0.3, hunch: 0.05, lean: -1 },
  { f: A02i.from + 20, in: 12, ease: io, headNod: 0, eyeY: 0, eyeX: 0.4, brow: 0.55, browTilt: 0.55, smile: 0.05 },
  { f: SOFT, in: 12, ease: io, headNod: 2, eyeY: 0.1, smile: 0.2, brow: 0.5, browTilt: 0.6, headTilt: -4 },
  // the grin, and he turns to run
  { f: GRIN + 3, in: 6, ease: io, behind: 0, ...RESET_ARMS, ...GESTURES6.grin, headNod: 0, eyeY: 0, bodyTurn: -0.2 },
  { f: GRIN + 34, in: 12, ease: io, lean: -4, headTilt: 4, smile: 1, bodyTurn: -0.1 },
  { f: GRIN + 62, in: 12, ease: io, lean: 3, headTilt: -3, smile: 0.9, bodyTurn: 0.2 },
  { f: RUN2.start + 4, in: 6, ease: io, bodyTurn: 0.85 },
]);
const dadaActing = (f: number): Pose => {
  const p: Pose = { ...dadaKeys(f) };
  if (f >= PLEAD_AT && f < DUCK - 2 && !(f >= C1.dada - 6 && f < C1.dada + 8)) {
    const b = pleadBob(f, PLEAD_AT, DUCK - PLEAD_AT);
    p.headNod += b.headNod;
    p.lean += b.lean;
  }
  if (f >= C1.dada + 8 && f < DUCK - 2) {
    const b = pleadBob(f, C1.dada + 8, DUCK - C1.dada - 8);
    p.headNod += b.headNod;
    p.lean += b.lean;
  }
  if (f >= WALK_OUT.start && f <= WALK_OUT.start + WALK_OUT.dur + 2) Object.assign(p, walkPose(f, { ...WALK_OUT, bodyTurn: -0.55 }));
  if (f >= RUN2.start && f <= RUN2.start + RUN2.dur + 2) Object.assign(p, walkPose(f, RUN2));
  return p;
};
const dadaMouth = (f: number): MouthState => {
  // a chuckle that builds from "কিন্তু পরক্ষণেই" to the run
  if (f > GRIN + 8 && f <= LAUGH.a) {
    const e = Math.min(1, (f - GRIN - 8) / 16);
    return { ...MOUTH_REST, open: e * (0.22 + 0.2 * Math.abs(Math.sin(f * 0.37))), width: 1.1 };
  }
  if (f > LAUGH.a && f < LAUGH.a + LAUGH.dur) {
    const m = shoutMouth(f, LAUGH.a, LAUGH.dur, 5);
    return { ...m, open: m.open * (0.55 + 0.25 * Math.abs(Math.sin(f * 0.9))), width: m.width + 0.15 };
  }
  return MOUTH_REST;
};
const dadaBreath = (f: number) => track(f, [[0, 1.8], [DUCK, 2.2], [PEEK2, 1.4], [A02h.from, 1.2], [SOFT, 1.0]]);

/* ---- the classmates ---- */
const BOYS = [
  { cast: CAST.villageBoyA, x0: 1650, y0: 992, turn: -0.45, delay: 0, seed: 11 },
  { cast: CAST.villageBoyB, x0: 1722, y0: 978, turn: -0.35, delay: 5, seed: 12 },
];
const boyRun = (b: (typeof BOYS)[number]): WalkOpts => ({
  start: BOLT + b.delay,
  dur: 46,
  fromX: b.x0,
  toX: GONE_AT.x + 10,
  scale: EP6_K(930),
  height: b.cast.height,
  seed: b.cast.seed,
  child: true,
  kind: "run",
  startIn: 6,
  stopIn: 3,
});
const boyPlace = (b: (typeof BOYS)[number], f: number) => {
  const run = boyRun(b);
  if (f < run.start) return { x: b.x0, y: b.y0 };
  const x = walkTravel(f, run).bodyX;
  const u = clamp((x - run.fromX) / (run.toX - run.fromX));
  return { x, y: lerp(b.y0, 862, Math.pow(u, 0.9)) };
};
const boyKeys = (b: (typeof BOYS)[number]) =>
  makeActing<Pose>(BASE_POSE, [
    { f: 0, bodyTurn: b.turn, headTilt: 6, brow: 0.35, eyeY: 0.15, smile: 0.2 },
    // glancing at Father, then at each other (the whisper), all the while uneasy
    { f: 70 + b.delay * 3, in: 10, ease: io, headTurn: 0.35, eyeX: 0.4, brow: 0.5, smile: 0.1 },
    { f: 150 + b.delay * 4, in: 10, ease: io, headTurn: -0.3, eyeX: -0.4, brow: 0.6, smile: 0 },
    { f: 300 + b.delay * 3, in: 10, ease: io, headTurn: 0.2, eyeX: 0.3, gasp: 0.08 },
    // the roar: a jolt, then they bolt
    { f: BOLT - 2 + b.delay, in: 3, ease: io, hunch: 0.6, gasp: 0.3, brow: 0.95, browTilt: 0.5, smile: 0, headTurn: 0, eyeX: 0 },
    { f: BOLT + 8 + b.delay, in: 6, ease: io, hunch: 0.2, bodyTurn: 0.85 },
  ]);
const BOY_KEYS = BOYS.map(boyKeys);

/* ---- seated Balak in P3 ---- */
const SEAT = { x: 1390, y: 992 };
const seatedProps = (f: number): SeatedChildProps => ({
  x: SEAT.x,
  y: SEAT.y,
  s: 0.74 * EP6_K(SEAT.y) * 0.9,
  f,
  lifeF: f,
  flip: true,
  design: "plate",
  age: EP05_BALAK_AGE,
  build: "healthy",
  pose: "sitCross",
  poseStart: P3.from,
  expression: "compassionate",
  face: { lookX: track(f, [[P3.from, 0.3], [P3.from + 14, 0.9]]), smile: track(f, [[P3.from, 0.15], [P3.from + 34, 0.5]]), eyesDown: 0.45 },
  mouth: 0,
  talk: 0,
  sigh: (fr: number) => track(fr, [[P3.from + 8, 0], [P3.from + 22, 1], [P3.from + 46, 0]]),
  ...EP05_BALAK_LOOK,
});
const SeatedBalakFig: React.FC<{ f: number; zoom: number; glowBeat: number }> = ({ f, zoom, glowBeat }) => {
  const p = seatedProps(f);
  const g = seatedChildHands(p).glowAnchor;
  return (
    <g transform={balakLivingBodyTransform({ x: p.x, y: p.y, f, facing: -1, speechRms: 0 })}>
      <Ep05BalakDivine cx={g.cx} cy={g.cy} r={g.r * 0.7} glow={ep05GlowLevel("halo", glowBeat)} f={f} />
      <ContactShadow x={p.x} y={p.y + 2} rx={62 * (p.s ?? 1)} ry={12 * (p.s ?? 1)} opacity={0.3} castStretch={1.15} />
      <Ep05BalakGroundGlow x={p.x} y={p.y + 4} rx={150 * (p.s ?? 1)} ry={26 * (p.s ?? 1)} level={ep05GlowLevel("ground", glowBeat)} />
      <g filter={`url(#${EP05_BALAK_INK})`}>
        <SeatedChild {...p} inkZoom={zoom} />
      </g>
    </g>
  );
};

/* ---- cameras ---- */
const WIDE = frameOn(1320, 800, 1.15);
const BALAK_CU = frameOn(1400, 790, 2.4);
const DADA_CU = frameOn(1740, 830, 2.2);
const SHOTS: Shot[] = [
  { name: "02a", from: 0, view: "yard", cam: WIDE, note: "wide: Father asks, Biru hesitates" },
  { name: "02b Biru", from: A02b.from - 2, view: "yard", cam: frameOn(1330, 850, 1.6), note: "Biru about to tell" },
  { name: "02b corner", from: PEEK_IN - 4, view: "yard", cam: frameOn(1880, 840, 1.9), note: "a face edges round the hut pole" },
  { name: "02b wide", from: SIGNAL - 6, view: "yard", cam: WIDE, push: { to: frameOn(1480, 800, 1.5), a: SIGNAL - 4, b: SIGNAL + 86 }, note: "wide; push on 'বড় ভাই ইশারায়'" },
  { name: "02b back", from: BALAK_BACK_TO_FATHER - 6, view: "yard", cam: frameOn(1380, 860, 1.7), note: "Biru's bent back" },
  { name: "P1 Dada", from: P1.from, view: "yard", cam: DADA_CU, note: "Dada's joined hands" },
  { name: "02c", from: A02c.from - 6, view: "yard", cam: frameOn(1330, 820, 1.6), note: "Father presses" },
  { name: "C1 Balak", from: C1.balak, view: "yard", cam: BALAK_CU },
  { name: "C1 Dada", from: C1.dada, view: "yard", cam: DADA_CU },
  { name: "C1 Father", from: C1.father, view: "yard", cam: frameOn(1262, 770, 2.5) },
  { name: "C1 Balak 2", from: C1.back, view: "yard", cam: BALAK_CU },
  { name: "02d", from: A02d.from - 2, view: "yard", cam: frameOn(1480, 810, 1.4), note: "classmates bolt" },
  { name: "02e", from: A02e.from - 6, view: "yard", cam: frameOn(1400, 800, 2.0), push: { to: frameOn(1400, 800, 2.3), a: A02f.from + 8, b: A02f.to - 6 }, note: "Biru: I won't tell" },
  { name: "02g", from: A02g.from - 8, view: "yard", cam: frameOn(1330, 820, 1.5), note: "two-shot" },
  { name: "AG3", from: AG3.from - 6, view: "yard", cam: frameOn(1230, 810, 1.4), note: "Father clacks off" },
  { name: "02h", from: A02h.from - 8, view: "yard", cam: frameOn(1520, 820, 1.5), note: "two-shot with Dada" },
  { name: "P3", from: P3.from, view: "yard", cam: frameOn(1330, 880, 1.9), push: { to: frameOn(1330, 890, 2.1), a: P3.from, b: P3.to }, note: "Glow Beat 1" },
];

/* ---- sparrow in P3 (keyed hops and a peck) ---- */
const SPARROW = { x: 1262, y: 1006 };
const SP_HOPS = [P3.from + 6, P3.from + 13, P3.from + 20];
const SP_PECK = P3.from + 34;

const FATHER_CLACKS = (() => {
  const out: number[] = [];
  for (const q of walkPlantFrames(WALK_OFF)) out.push(q.f);
  return out;
})();

export const Scene02SavingBrother: React.FC = () => {
  const f = useCurrentFrame();
  const inP3 = f >= P3.from;
  const glow = ep05GlowBeat(f, GLOW_AT, 36, 36, 50);
  const items = (cam: Cam): DrawItem[] => {
    const out: DrawItem[] = [];
    // plates and the slates left lying (as in Scene 01)
    const ps = BAL_S() / PROP_REF.childS;
    PLATES.forEach((q, i) => out.push({ y: q.y, node: <BrassThali key={`t${i}`} x={q.x} y={q.y} s={ps} seed={i} /> }));
    out.push({ y: 1022, node: <Slate key="es" x={1048} y={1022} s={ps} tilt={0.38} yaw={-14} seed={1} /> });
    out.push({ y: BAL.y - 2, node: <Slate key="bs" x={BAL.x + 52 * BAL_S() * 1.6} y={BAL.y - 2} s={ps * 0.92} tilt={0.38} yaw={8} seed={2} /> });
    if (!inP3) {
      // ambient sparrow on the grass by the plates
      out.push({ y: 1030, node: <Sparrow key="spa" x={1128} y={1034} s={0.8} lifeF={f} seed={4} /> });
      // Father
      const fp = fatherPlace(f);
      const fm = fatherMouth(f);
      out.push({
        y: fp.y,
        node: (
          <Kid
            key="father"
            cast={CAST.surendra}
            f={f}
            x={fp.x}
            y={fp.y}
            scale={EP6_K(fp.y)}
            acting={fatherActing}
            mouth={fm.m}
            talk={fm.talk}
            footwear="khadam"
            reachAt={balakChest}
            pointAt={balakHead}
            breathRate={f < A02d.from ? 1.25 : 1.4}
          />
        ),
      });
      // Balak
      out.push({ y: BAL.y, node: <BalakStand key="balak" props={balakS02(f)} zoom={cam.zoom} /> });
      // the classmates
      BOYS.forEach((b, i) => {
        const pl = boyPlace(b, f);
        if (f > boyRun(b).start + boyRun(b).dur - 2) return;
        const fade = 1 - sstep((f - (boyRun(b).start + 26)) / 18);
        out.push({
          y: pl.y,
          node: (
            <Kid
              key={`boy${i}`}
              cast={b.cast}
              f={f}
              x={pl.x}
              y={pl.y}
              scale={EP6_K(pl.y)}
              acting={(fr) => {
                const run = boyRun(b);
                const k = BOY_KEYS[i](fr);
                return fr >= run.start && fr <= run.start + run.dur + 2 ? { ...k, ...walkPose(fr, run) } : k;
              }}
              breathRate={f > BOLT ? 2.0 : 1.4}
              opacity={fade}
            />
          ),
        });
      });
      // Dada
      const dp = dadaPlace(f);
      out.push({
        y: dp.y,
        node: <Kid key="dada" cast={CAST.elderBrother} f={f} x={dp.x} y={dp.y} scale={EP6_K(dp.y)} acting={dadaActing} mouth={dadaMouth(f)} breathRate={dadaBreath(f)} />,
      });
    } else {
      out.push({ y: SEAT.y, node: <SeatedBalakFig key="seat" f={f} zoom={cam.zoom} glowBeat={glow} /> });
      out.push({
        y: SPARROW.y,
        node: (
          <Sparrow
            key="sp"
            x={SPARROW.x}
            y={SPARROW.y}
            s={0.95}
            lifeF={f}
            seed={7}
            hopAt={SP_HOPS}
            hopLen={7}
            tiltAt={[P3.from + 28]}
            peckAt={[SP_PECK, SP_PECK + 14]}
            grain={{ x: SPARROW.x + 7 * 3 * 1.5 }}
            eatAt={SP_PECK}
            auto={false}
          />
        ),
      });
    }
    return out;
  };
  return <Stage f={f} shots={SHOTS} items={items} />;
};

void hash;
void Ep05BalakInkDefs;
void EP05_GLOW;
void SUN;

/** Sound the picture needs (scene-local frames; add 1629 for absolute). */
export const S02_SOUND = {
  khadamClacks: FATHER_CLACKS,
  pulse: P2.from,
  heartbeats: [P2.from + 14, P2.from + 36],
  nearSilence: [P2.from + 4, P2.to - 4],
  classmatesRun: BOLT,
  dadaWalkOut: WALK_OUT.start,
  dadaRun: RUN2.start,
  sparrowHops: SP_HOPS,
  sparrowPeck: SP_PECK,
  glowBeat: GLOW_AT,
  sniffs: SNIFFS,
};
