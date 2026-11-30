import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { clamp, lerp } from "../../../cinematic/core/anim";
import type { Cam } from "../../../cinematic/core/Stage";
import { CAST } from "../../../cinematic/rig/cast";
import type { CastMember, Lighting, Pose } from "../../../cinematic/rig/Puppet";
import { GESTURES6, gestureEnv, headNods, headShake, headShakeTilt, jabPulse, scoldPulse, stampPulse, walkPose, walkTravel } from "../../../cinematic/rig/Puppet";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { PondButterflies } from "../../episode04/Ep04PondLife";
import { CalmGroundCover as PondBankGroundCover } from "./Ep06Calm";
import { GhibliDappledLight } from "../../core/GhibliLifeKit";
import { GhibliGrade, GhibliLayer, GhibliPreload, GhibliStage } from "../../GhibliStage";
import { Ep05Person, Ep05SeatedBalak, EP05R_LIGHT } from "../../episode05_rewrite/Ep05RewriteCast";
import { Ep05MangoLeaf } from "../../episode05_rewrite/Ep05RewriteProps";
import { ep05GlowBeat } from "../../episode05_rewrite/Ep05BalakDivine";
import { camAt, FigureDefs, frameOn, PaintedPlate, PLATE_RECT, plateKeep, ramp, type Shot, shotAt, WarmWash } from "../../episode05_rewrite/scenes/RewriteKit";
import { roleMouth6, span } from "./Ep06Skel";
import { ep06rPhraseLocal } from "../subtitles";

/**
 * Scene 06 `06_fitting_lesson_and_marble_lozenges` (Chapter 12, part 2b; blueprint section 4). Beats: 06a to 06m, P7.
 * SET: ghibli_ep06/village_field_edge_back + the painted mango tree (stand-in for the mango-tree playground), dappled
 * light under the tree, grass and flower occluders at the edges, butterflies far from Balak, a falling mango leaf in P7.
 * BLOCKING: Balak (SeatedChild, sukhasan) under the tree facing the gang (left), later turned to Dada; the culprit and
 * two playmates come up from the left, a third playmate sits back behind Biru; after "দেখ দাদা" the culprit crosses to
 * Dada (who walks in from the right) and the gang gathers round Biru; the boys smirk behind their hands from 06k.
 * ACTING: 06b hand clapped to the head (SeatedChild handOnHead), the culprit's palm-out demand, stamp and threat, trapped
 * eyes; Dada's pocket check and beckon, scolding jabs, flung-up hand that stays frozen in P7 (comic stillness: only
 * breathing, blinks, the smirking shoulders and a falling leaf move: everything runs on the life clock).
 * CAMERA: a cut on each line (6 frames early), one eased push in the wide opening, none inside a line.
 * The outro (Scene99Outro.tsx) imports the shared helpers exported here.
 */

export const SC6 = "06_fitting_lesson_and_marble_lozenges";
const SC = SC6;

export const LIGHT6: Lighting = EP05R_LIGHT.lateMorning;
export const LIGHT6_SUNSET: Lighting = EP05R_LIGHT.sunset;

/* ------------------------------------------------------------------ */
/* Shared actor helpers (also used by the outro)                       */
/* ------------------------------------------------------------------ */

type PoseFn = (fr: number) => Partial<Pose>;

export interface ActorProps {
  cast: CastMember;
  role: string;
  sceneId: string;
  x: number;
  y: number;
  s: number;
  f: number;
  flip?: boolean;
  seated?: boolean;
  light?: Lighting;
  acting: PoseFn;
  breathRate?: number;
  reachAt?: (fr: number) => { x: number; y: number };
  pointAt?: (fr: number) => { x: number; y: number };
  anchors?: (a: import("../../../cinematic/rig/Puppet").PuppetAnchors) => void;
  /** a speaking role reads its voice envelope in `sceneId`; "" = silent */
  voice?: string;
  opacity?: number;
  /** a silent open mouth (0..1: jaw-dropped, chewing) in place of the voice */
  agape?: (fr: number) => number;
  sitStyle?: "crossLegged" | "kneel";
  pointReach?: number;
}

export const Actor6: React.FC<ActorProps> = ({ cast, role, sceneId, x, y, s, f, flip, seated, light = LIGHT6, acting, breathRate, reachAt, pointAt, anchors, voice, opacity, agape, sitStyle, pointReach = 0.8 }) => {
  const talkOf = (fr: number) => (agape ? agape(fr) : voice === "" ? 0 : roleMouth6(sceneId, voice ?? role, fr));
  return (
    <Ep05Person
      cast={cast}
      f={f}
      lifeF={f}
      x={x}
      y={y}
      scale={s}
      flip={flip}
      seated={seated}
      sitStyle={sitStyle}
      light={light}
      acting={acting}
      mouth={(fr) => mouthFromRms(talkOf(fr), fr)}
      talk={talkOf}
      breathRate={breathRate}
      reachAt={reachAt}
      pointAt={pointAt}
      anchors={anchors}
      reachExact
      pointReach={pointReach}
      opacity={opacity}
    />
  );
};

/** Lerp the numeric fields of two partial poses by k (non-numbers follow b once k > 0.5). */
export const mixPose = (a: Partial<Pose>, b: Partial<Pose>, k: number): Partial<Pose> => {
  const out: Record<string, unknown> = {};
  new Set([...Object.keys(a), ...Object.keys(b)]).forEach((key) => {
    const va = (a as Record<string, unknown>)[key];
    const vb = (b as Record<string, unknown>)[key];
    if (typeof va === "number" || typeof vb === "number") out[key] = lerp((va as number) ?? 0, (vb as number) ?? 0, k);
    else out[key] = k > 0.5 ? (vb ?? va) : (va ?? vb);
  });
  return out as Partial<Pose>;
};

/** A boy's smirk behind his hand (near hand to the mouth), shoulders shaking softly on the life clock. */
export const smirkBehindHand = (fr: number, a: number, b: number, seed = 0): Partial<Pose> => {
  const k = ramp(fr, a, a + 14) * (1 - ramp(fr, b, b + 14));
  const shake = Math.abs(Math.sin(fr * 0.85 + seed * 2)) * k;
  return {
    mouthHand: -k,
    smile: lerp(0.3, 0.95, k),
    cheeks: 0.5 * k,
    brow: 0.15 * k,
    lid: 0.25 * k,
    eyeX: 0.35 * k * Math.sin(fr * 0.07 + seed),
    bodyY: -1.4 * shake,
    lean: 1.5 * k * Math.sin(fr * 0.85 + seed * 2),
  };
};

/* ------------------------------------------------------------------ */
/* Scene 06                                                            */
/* ------------------------------------------------------------------ */

const TREE = { x: 1580, y: 940, h: 940, aspect: 1291 / 1240 };
const BAL = { x: 1100, y: 986, s: 0.6 };
const CULP_S = 0.78;
const DADA_S = 0.84;
const BOY_S = 0.72;
const DADA_AT = { x: 1345, y: 992 };

const castC = CAST.culpritFriend;
const castD = CAST.friendDada;

export const Scene06FittingLesson: React.FC = () => {
  const f = useCurrentFrame();
  const a = span(SC, "06a_Culprit_GiveMoney.wav");
  const b = span(SC, "06b_Balak_StillHere.wav");
  const c = span(SC, "06c_Culprit_NoTimeForJokes.wav");
  const d = span(SC, "06d_Balak_NotInMyHand.wav");
  const e = span(SC, "06e_Culprit_ThreatDada.wav");
  const g6 = span(SC, "06f_Balak_GoTell.wav");
  const g = span(SC, "06g_Culprit_AccuseBiru.wav");
  const h = span(SC, "06h_Narrator_PocketCheckSummon.wav");
  const i = span(SC, "06i_FriendsDada_DidYouTakeIt.wav");
  const j = span(SC, "06j_Balak_YesITookIt.wav");
  const k = span(SC, "06k_FriendsDada_Furious.wav");
  const l = span(SC, "06l_Balak_GaveToBoudi.wav");
  const p7 = span(SC, "P7");
  const m = span(SC, "06m_FriendsDada_CallBoudi.wav");

  // narration anchors (scene-local)
  const threatAt = ep06rPhraseLocal(SC, "আমি কিন্তু", e.from + 40);
  const summonAt = ep06rPhraseLocal(SC, "তৎক্ষণাৎ", h.from + 90);
  const monkeyAt = ep06rPhraseLocal(SC, "বানর", k.from + 10);
  const ifNotAt = ep06rPhraseLocal(SC, "নইলে তোকে", k.to - 34);
  const nowhereAt = ep06rPhraseLocal(SC, "সে টাকা তো", l.from + 40);
  const callAt = ep06rPhraseLocal(SC, "আচ্ছা, ডাক", m.from + 40);
  const pointAt = ep06rPhraseLocal(SC, "থেকে দশটা", g.from + 30);

  /* ---------------- camera ---------------- */
  const WIDE = frameOn(960, 650, 1.0);
  const shots: Shot[] = [
    { name: "06a", from: 0, view: "tree", cam: WIDE, push: { to: frameOn(960, 660, 1.1), a: a.from, b: a.to + 20 } },
    { name: "06b", from: b.from - 6, view: "tree", cam: frameOn(1090, 850, 2.2) },
    { name: "06c", from: c.from - 6, view: "tree", cam: frameOn(800, 840, 2.2) },
    { name: "06d", from: d.from - 6, view: "tree", cam: frameOn(1090, 850, 2.2) },
    { name: "06e", from: e.from - 6, view: "tree", cam: frameOn(800, 840, 2.25) },
    { name: "06f", from: g6.from - 6, view: "tree", cam: frameOn(1090, 850, 2.1) },
    { name: "06g", from: g.from - 8, view: "tree", cam: frameOn(1230, 830, 1.5) },
    { name: "06h", from: h.from - 6, view: "tree", cam: frameOn(1380, 800, 2.0) },
    { name: "06i", from: i.from - 6, view: "tree", cam: frameOn(1240, 830, 1.9) },
    { name: "06j", from: j.from - 6, view: "tree", cam: frameOn(1110, 860, 2.4) },
    { name: "06k", from: k.from - 6, view: "tree", cam: frameOn(1180, 810, 1.55) },
    { name: "06l", from: l.from - 6, view: "tree", cam: frameOn(1110, 860, 2.35) },
    { name: "P7", from: p7.from - 4, view: "tree", cam: frameOn(1190, 810, 1.45) },
    { name: "06m", from: m.from - 6, view: "tree", cam: frameOn(1330, 810, 1.7) },
  ];
  const shot = shotAt(f, shots);
  const cam: Cam = plateKeep({ ...camAt(f, shot), focus: 1, dof: 0 }, PLATE_RECT);

  /* ---------------- walks ---------------- */
  const wC1 = { start: 0, dur: 58, fromX: 330, toX: 760, scale: CULP_S, height: castC.height, seed: castC.seed, kind: "hurry" as const, child: true };
  const wC2 = { start: g6.to - 6, dur: 44, fromX: 760, toX: 1225, scale: CULP_S, height: castC.height, seed: castC.seed, kind: "hurry" as const, child: true };
  const wD1 = { start: g6.from + 40, dur: 84, fromX: 2080, toX: 1560, scale: DADA_S, height: castD.height, seed: castD.seed, kind: "hurry" as const, flip: true };
  const wD2 = { start: summonAt - 10, dur: 46, fromX: 1560, toX: DADA_AT.x, scale: DADA_S, height: castD.height, seed: castD.seed, kind: "hurry" as const, flip: true };
  const wB = { start: 6, dur: 60, fromX: 100, toX: 560, scale: BOY_S, height: CAST.villageBoyB.height, seed: CAST.villageBoyB.seed, kind: "hurry" as const, child: true };
  const wB2 = { start: g.from + 4, dur: 56, fromX: 560, toX: 930, scale: BOY_S, height: CAST.villageBoyB.height, seed: CAST.villageBoyB.seed, kind: "hurry" as const, child: true };
  const wA = { start: 12, dur: 56, fromX: 190, toX: 670, scale: BOY_S, height: CAST.villageBoyA.height, seed: CAST.villageBoyA.seed, kind: "hurry" as const, child: true };
  const wA2 = { start: g.from + 14, dur: 56, fromX: 670, toX: 840, scale: BOY_S, height: CAST.villageBoyA.height, seed: CAST.villageBoyA.seed, kind: "hurry" as const, child: true };

  const culpX = f >= wC2.start ? walkTravel(f, wC2).bodyX : walkTravel(f, wC1).bodyX;
  const dadaX = f >= wD2.start ? walkTravel(f, wD2).bodyX : walkTravel(f, wD1).bodyX;
  const boyBX = f >= wB2.start ? walkTravel(f, wB2).bodyX : walkTravel(f, wB).bodyX;
  const boyAX = f >= wA2.start ? walkTravel(f, wA2).bodyX : walkTravel(f, wA).bodyX;
  const culpWalkPose = f >= wC2.start ? walkPose(f, wC2) : walkPose(f, wC1);
  const dadaWalkPose = f >= wD2.start ? walkPose(f, wD2) : walkPose(f, wD1);
  const boyBWalkPose = f >= wB2.start ? walkPose(f, wB2) : walkPose(f, wB);
  const boyAWalkPose = f >= wA2.start ? walkPose(f, wA2) : walkPose(f, wA);
  const culpWalking = f < wC1.start + wC1.dur - 6 || (f >= wC2.start && f < wC2.start + wC2.dur - 4);

  /* ---------------- Balak ---------------- */
  const balakFlip = f < h.from - 8; // faces the gang (left) until the cut to Dada, then Dada (right)
  const poseHead = f >= b.from + 2 && f < b.from + 64;
  const balakPose = poseHead ? "handOnHead" : "sitCross";
  const balakPrev = poseHead ? "sitCross" : f < b.from + 2 ? "sitCross" : "handOnHead";
  const balakPoseStart = poseHead ? b.from + 2 : f < b.from + 2 ? 0 : b.from + 64;
  const balakMouth = roleMouth6(SC, "balak", f);
  const glow = 0;
  const balakFace = {
    lookX: balakFlip ? lerp(0.05, 0.3, ramp(f, c.from, c.from + 14)) : 0.2 * ramp(f, h.from, h.from + 20),
    smile: 0.2 + 0.2 * ramp(f, g6.from, g6.from + 20) * (1 - ramp(f, k.from, k.from + 20)) + 0.25 * ramp(f, l.from + 40, l.to),
    eyesDown: 0,
  };

  /* ---------------- the culprit ---------------- */
  const culpActing = (fr: number): Partial<Pose> => {
    const walking = fr < wC1.start + wC1.dur - 6 || (fr >= wC2.start && fr < wC2.start + wC2.dur - 4);
    const base: Partial<Pose> = fr >= wC2.start ? walkPose(fr, wC2) : walkPose(fr, wC1);
    const demandA = gestureEnv(fr, a.from + 4, a.to - a.from + 14, 8);
    const demandC = gestureEnv(fr, c.from + 2, c.to - c.from + 10, 8);
    const demand = Math.max(demandA, demandC);
    const palm = (a.from > 0 ? 1 : 0) * demand;
    const temper = gestureEnv(fr, e.from - 4, e.to - e.from + 8, 8);
    const trap = ramp(fr, g6.from - 4, g6.from + 14) * (1 - ramp(fr, g6.to + 2, g6.to + 18));
    const st = stampPulse(fr, e.from + 26);
    const thumb = jabPulse(fr, threatAt + 4, 22, 1, 10);
    const accuse = jabPulse(fr, pointAt - 18, 34, 1, 10);
    const smug = ramp(fr, h.from + 10, h.from + 40) * (1 - ramp(fr, l.from + 10, l.from + 30));
    const stunned = ramp(fr, l.from + 28, l.from + 54);
    const sheep = ramp(fr, m.from, m.from + 22);
    const anyJab = Math.max(thumb, accuse);
    return {
      ...(walking ? base : {}),
      ...GESTURES6.palmOut,
      reach: -palm * (1 - anyJab) * (1 - 0.9 * sheep),
      reachUp: 1,
      lHand: "open",
      bodyTurn: walking ? (base.bodyTurn ?? 0.6) : lerp(0.55, 0.62, demand) + (fr >= g.from - 6 ? -0.1 * (1 - sheep) : 0),
      lean: (walking ? base.lean ?? 0 : 3 * demand - 3 * temper - 3 * trap + 5 * smug) + st.dY * 0,
      brow: lerp(-0.1, -0.35, temper) + 0.5 * trap + 0.3 * smug + 0.9 * stunned,
      browTilt: lerp(-0.35 * demand, -0.85, temper) + 0.4 * trap * 0,
      smile: 0.02 + 0.55 * smug * (1 - stunned) + 0.1 * (1 - temper) * 0,
      lid: 0.1 + 0.25 * smug,
      flush: 0.2 * temper + 0.4 * trap + 0.6 * stunned + 0.4 * sheep,
      headTilt: -4 * smug + 5 * trap * Math.sin(fr * 0.11) + 4 * sheep,
      headNod: 4 * sheep + 2 * trap + headNods(fr, g.from + 6, 1, 14, 4),
      eyeX: 0.5 * trap * Math.sin(fr * 0.19) - 0.4 * smug + 0.3 * stunned,
      eyeY: 0.4 * sheep,
      gasp: 0.2 * stunned,
      hunch: 0.3 * trap + 0.2 * stunned,
      stamp: st.stamp,
      bodyY: (walking ? base.bodyY ?? 0 : 0) + st.dY,
      jab: -anyJab * (1 - 0.0),
    } as Partial<Pose>;
  };

  /* ---------------- Dada ---------------- */
  const dadaActing = (fr: number): Partial<Pose> => {
    const walking = fr >= wD1.start && fr < wD1.start + wD1.dur - 6 ? true : fr >= wD2.start && fr < wD2.start + wD2.dur - 4;
    const base: Partial<Pose> = fr >= wD2.start ? walkPose(fr, wD2) : walkPose(fr, wD1);
    const pocket = gestureEnv(fr, h.from + 10, 50, 10);
    const shock = ramp(fr, h.from + 56, h.from + 72) * (1 - ramp(fr, i.from - 4, i.from + 10));
    const beckonK = gestureEnv(fr, summonAt - 6, 46, 8);
    const scold = ramp(fr, i.from - 6, i.from + 6) * (1 - ramp(fr, j.to + 22, j.to + 40));
    const sc = scoldPulse(fr, i.from - 2, i.to - i.from + 6, 12);
    const fury = ramp(fr, k.from - 4, k.from + 12) * (1 - ramp(fr, m.from - 6, m.from + 18));
    const flung = ramp(fr, ifNotAt - 6, ifNotAt + 8) * (1 - 0.45 * ramp(fr, l.from + 4, l.from + 34)) * (1 - ramp(fr, m.from - 6, m.from + 6)); // sags in 06l, still through P7
    const stun = ramp(fr, l.from + 24, l.from + 54) * (1 - ramp(fr, m.from, m.from + 14));
    const callK = ramp(fr, m.from + 30, m.from + 50);
    const thrust = gestureEnv(fr, ifNotAt + 6, 12, 5) + gestureEnv(fr, ifNotAt + 24, 12, 5) + gestureEnv(fr, k.to + 4, 12, 5) + gestureEnv(fr, l.from - 8, 12, 5);
    const faceAngry = Math.max(scold, fury) * (1 - stun);
    return {
      ...(walking ? base : {}),
      bodyTurn: walking ? (base.bodyTurn ?? 0.7) : 0.55 + 0.1 * scold,
      lean: (walking ? base.lean ?? 0 : 0) + 6 * scold + 4 * fury - 3 * stun,
      bodyY: walking ? base.bodyY ?? 0 : 0,
      brow: 0.3 * pocket + 0.9 * shock - 0.2 * faceAngry + 0.7 * stun,
      browTilt: -0.8 * faceAngry + 0.4 * shock,
      smile: 0.02,
      lid: 0.12 * faceAngry,
      gasp: 0.35 * shock + 0.3 * stun,
      flush: 0.5 * fury,
      headTilt: 4 * pocket - 5 * stun + 3 * callK,
      headNod: -2 * fury + 4 * pocket + headNods(fr, i.to + 6, 1, 14, 4),
      headTurn: headShake(fr, monkeyAt + 4, 44, 0.12) * fury,
      // pocket check: the near hand taps the shirt front
      reach: -Math.max(pocket, 0) * (1 - scold) * (1 - fury),
      reachUp: 0,
      lHand: pocket > 0.1 ? "relaxed" : "open",
      // the far arm: the beckon (summon) and the flung-up hand
      rS: lerp(6, -70, beckonK) + (flung > 0 ? 0 : 0),
      rE: lerp(-8, -35, beckonK) + 12 * Math.sin(((fr - summonAt) * Math.PI * 2) / 22) * beckonK,
      rHand: beckonK > 0.2 ? "open" : "relaxed",
      // "নইলে তোকে...!": the arm snaps up toward Biru, jabs twice, and stays up, still, through P7
      jab: -Math.min(1, Math.max(0, Math.max(Math.max(sc, 0) * (1 - flung) * scold, flung * (1 - 0.22 * thrust)))),
      throwUp: 0,
    };
  };

  /* ---------------- the playmates ---------------- */
  const gangWatch = (fr: number, seed: number, from: number): Partial<Pose> => {
    const speakerLeft = fr < g.from; // eyes between culprit and Balak
    return {
      eyeX: 0.4 * Math.sin(fr * 0.05 + seed) * (speakerLeft ? 1 : 0.4),
      headTurn: 0.12 * Math.sin(fr * 0.035 + seed) + 0.1 * ramp(fr, from, from + 20),
      brow: 0.2 * gestureEnv(fr, e.from, e.to - e.from, 14),
      smile: 0.15,
    };
  };
  const boyBActing = (fr: number): Partial<Pose> => {
    const walking = fr < wB.start + wB.dur - 6 || (fr >= wB2.start && fr < wB2.start + wB2.dur - 4);
    const base = fr >= wB2.start ? walkPose(fr, wB2) : walkPose(fr, wB);
    return { ...gangWatch(fr, 1, 40), ...(walking ? base : { bodyTurn: 0.5, lean: 0 }), ...smirkBehindHand(fr, k.from + 8, 99999, 1) };
  };
  const boyAActing = (fr: number): Partial<Pose> => {
    const walking = fr < wA.start + wA.dur - 6 || (fr >= wA2.start && fr < wA2.start + wA2.dur - 4);
    const base = fr >= wA2.start ? walkPose(fr, wA2) : walkPose(fr, wA);
    return { ...gangWatch(fr, 3, 60), ...(walking ? base : { bodyTurn: 0.5, lean: 0 }), ...smirkBehindHand(fr, k.from + 22, 99999, 2) };
  };
  const boyCActing = (fr: number): Partial<Pose> => ({ ...gangWatch(fr, 5, 20), bodyTurn: 0.45, ...smirkBehindHand(fr, k.from + 14, 99999, 3) });

  const dadaFlipAnchorHead = { x: 1110, y: 880 };

  return (
    <AbsoluteFill style={{ background: "#d8c79a", overflow: "hidden" }}>
      <GhibliStage cam={cam} background="#d8c79a">
        <GhibliPreload files={["images/ghibli_ep06/village_field_edge_back.png", "images/ghibli_ep05/tree_mango_sketch.png"]} />
        <PaintedPlate href="images/ghibli_ep06/village_field_edge_back.png" />
        <GhibliLayer depth={1}>
          <image
            href={staticFile("images/ghibli_ep05/tree_mango_sketch.png")}
            x={TREE.x - (TREE.h * TREE.aspect) / 2}
            y={TREE.y - TREE.h}
            width={TREE.h * TREE.aspect}
            height={TREE.h}
            preserveAspectRatio="xMidYMax meet"
          />
          <PondBankGroundCover patches={[{ x: TREE.x - 40, y: TREE.y + 4, w: 260, s: 0.8, ferns: 1, flowers: 3, seed: 11 }]} lifeF={f} />
          <GhibliDappledLight region={{ x: 760, y: 820, w: 760, h: 260 }} lifeF={f} intensity={0.42} squash={0.4} />
        </GhibliLayer>
        <GhibliLayer depth={1}>
          <FigureDefs f={f} zoom={cam.zoom} />
          {[
            { y: BAL.y, n: "balak" },
            { y: 992, n: "culprit" },
            { y: 1004, n: "boyB" },
            { y: 980, n: "boyA" },
            { y: 962, n: "boyC" },
            { y: DADA_AT.y, n: "dada" },
          ]
            .sort((p, q) => p.y - q.y)
            .map((o) => {
              switch (o.n) {
                case "balak":
                  return (
                    <Ep05SeatedBalak
                      key="balak"
                      x={BAL.x}
                      y={BAL.y}
                      s={BAL.s}
                      f={f}
                      lifeF={f}
                      flip={balakFlip}
                      pose={balakPose}
                      prevPose={balakPrev}
                      poseStart={balakPoseStart}
                      expression="serene"
                      face={balakFace}
                      mouth={balakMouth}
                      talk={balakMouth > 0.06 ? 1 : 0}
                      headShake={d.from + 14}
                      glowK={0 * glow}
                      zoom={cam.zoom}
                      inkDefs={false}
                    />
                  );
                case "culprit":
                  return (
                    <Actor6
                      key="culprit"
                      cast={castC}
                      role="culprit"
                      sceneId={SC}
                      x={culpX}
                      y={992}
                      s={CULP_S}
                      f={f}
                      acting={culpActing}
                      pointAt={() => dadaFlipAnchorHead}
                      reachAt={(fr) => ({ x: culpX + 70, y: 992 - 160 + 6 * Math.sin(fr * 0.5) * (fr >= c.from ? 1 : 0.4) })}
                      breathRate={fr0(f, e.from, g6.from)}
                    />
                  );
                case "boyB":
                  return <Actor6 key="boyB" cast={CAST.villageBoyB} role="playmateB" sceneId={SC} voice="" x={boyBX} y={1004} s={BOY_S} f={f} acting={boyBActing} />;
                case "boyA":
                  return <Actor6 key="boyA" cast={CAST.villageBoyA} role="playmate2" sceneId={SC} voice="" x={boyAX} y={980} s={BOY_S * 0.98} f={f} acting={boyAActing} />;
                case "boyC":
                  return <Actor6 key="boyC" cast={CAST.villageBoyC} role="playmateC" sceneId={SC} voice="" x={1262} y={962} s={BOY_S * 0.94} f={f} flip acting={boyCActing} />;
                default:
                  return (
                    <Actor6
                      key="dada"
                      cast={castD}
                      role="friendDada"
                      sceneId={SC}
                      x={dadaX}
                      y={DADA_AT.y}
                      s={DADA_S}
                      f={f}
                      flip
                      acting={dadaActing}
                      pointAt={(fr) => ({ x: BAL.x + 10, y: lerp(900, 770, ramp(fr, ifNotAt - 8, ifNotAt + 4)) })}
                      reachAt={() => ({ x: dadaX - 8, y: DADA_AT.y - 196 * DADA_S * 1.05 })}
                      voice="friendDada"
                      pointReach={1.02}
                    />
                  );
              }
            })}
          {/* the falling mango leaf: P7's only motion beside the life of the figures */}
          {f >= p7.from - 6 && f < p7.to + 20 && (
            <Ep05MangoLeaf x={1210 + 14 * Math.sin((f - p7.from) * 0.11)} y={lerp(560, 930, clamp((f - p7.from + 6) / 72))} s={1.1} rot={-30 + 40 * Math.sin((f - p7.from) * 0.09)} twirl={(f - p7.from) * 0.05} />
          )}
        </GhibliLayer>
        {/* foreground occluders: grass, flowers and a flower-visited patch at both edges */}
        <GhibliLayer depth={1}>
          <PondBankGroundCover patches={[{ x: 120, y: 1060, w: 520, s: 1.15, ferns: 2, flowers: 5, seed: 3 }, { x: 1790, y: 1070, w: 560, s: 1.2, ferns: 2, flowers: 6, seed: 9 }]} lifeF={f} shadows={false} />
          <PondButterflies flowers={[{ x: 170, y: 1050 }, { x: 1820, y: 1058 }]} lifeF={f} s={1.1} />
        </GhibliLayer>
        <GhibliGrade warmth={0.26} vignette={0.34} bloomAt={[75, 22]} paperOpacity={0.22} />
      </GhibliStage>
      <WarmWash amount={0.1} />
    </AbsoluteFill>
  );
};

/** breath rate: quick while the culprit is trapped (06e to 06f), calm otherwise */
const fr0 = (f: number, a: number, b: number) => 1 + 0.5 * ramp(f, a, a + 20) * (1 - ramp(f, b + 30, b + 60));


// keep imports used: headShakeTilt, ep05GlowBeat (the glow beats belong to the outro)
void headShakeTilt;
void ep05GlowBeat;
