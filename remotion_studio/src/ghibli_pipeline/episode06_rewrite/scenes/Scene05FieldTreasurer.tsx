import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { clamp, EASE, hash, lerp, makeActing, noise1, type PoseKey } from "../../../cinematic/core/anim";
import type { Cam } from "../../../cinematic/core/Stage";
import { BASE_POSE, GESTURES6, headShake, type Lighting, type Pose, Puppet, type PuppetProps, walkPose, type WalkOpts, walkTravel } from "../../../cinematic/rig/Puppet";
import { Sparrow } from "../../../cinematic/life/VillageLife";
import { seatedEp6Anchors, treasurerAt, TREASURER_T, type SeatedChildProps } from "../../../episode03/rig/SeatedChild";
import { type StandingChildProps, standingChildJoints } from "../../../episode05/rig/StandingChild";
import { CopperCoins, Gamchha, Marble, MarbleHeap, TenRupeeNote, Top } from "../../../episode06/props/Ep06Props";
import { GhibliSunShafts } from "../../core/GhibliAtmosphere";
import { GhibliDappledLight } from "../../core/GhibliLifeKit";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { PondButterflies } from "../../episode04/Ep04PondLife";
import { CalmGroundCover as PondBankGroundCover } from "./Ep06Calm";
import { ContactShadow, GhibliCharFilterDefs, GhibliGrade, GhibliLayer, GhibliPreload, GhibliStage } from "../../GhibliStage";
import { ep05GlowBeat } from "../../episode05_rewrite/Ep05BalakDivine";
import { EP05R_LIGHT, Ep05Person, Ep05SeatedBalak, Ep05StandingBalak, ep05SeatedProps, ep05StandingProps } from "../../episode05_rewrite/Ep05RewriteCast";
import { camAt, FigureDefs, frameOn, PaintedPlate, PLATE_RECT, plateKeep, type Shot, shotAt, WarmWash } from "../../episode05_rewrite/scenes/RewriteKit";
import { ep06rPhraseLocal } from "../subtitles";
import { ep06rSpan } from "../timing";
import { ROLE_CAST6, roleMouth6 } from "./Ep06Skel";

/**
 * Scene 05 `05_field_treasurer_and_ten_rupees` (Chapter 12, part 2a; blueprint section 4). Acting pass 2026-11-29.
 *
 * STORY: the village boys laugh at "foolish" Biru yet trust him most: they drop their top, coins, marbles on his spread
 * gamchha and he sorts them (the rig's treasurer pose; 05a). P6: macro close-ups of the treasury as every boy takes his
 * own back, nothing missing. AG9: the culprit, alone, steals the ten-rupee note from his Dada's hanging shirt (a dog
 * barks; he jumps; the note slides out of the chest pocket). 05b: he presses it into Biru's hands (takeNote); 05c Biru
 * asks, 05d the confession, 05e Biru's closed-mouth inner thought (the note folded in his hands, the culprit gone), AG10
 * he walks quietly past the haystack toward the friend's house (foot-locked walk). 05f/05g Biru and Boudi at her step,
 * 05h he tells her everything and gives the note back (holdOut; her hand takes it).
 *
 * STAND-INS: field = ghibli_ep06/village_field_edge_back + haystack cut-outs; house = village_lane_back +
 * friend_house_front. The house now stands on its own ground: a feathered earth yard, a contact shadow, grass tufts and
 * flowering shrubs over its plinth edge (it no longer floats over the fence).
 *
 * Everything keyed to the generated spans and caption phrases, never raw frames except small offsets inside a span.
 */

const SC = "05_field_treasurer_and_ten_rupees";
const span = (k: string) => ep06rSpan(SC, k);
const ph = (snip: string, fb: number) => ep06rPhraseLocal(SC, snip, fb);
const INK = "#3A2618";
const n1 = (v: number) => Math.round(v * 10) / 10;
const ease = (t: number) => EASE.inOut(clamp(t));
const io = "inOut" as const;
type XY = { x: number; y: number };
const lerpP = (a: XY, b: XY, t: number): XY => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
const LIGHT: Lighting = { ...EP05R_LIGHT.lateMorning, rimStrength: 0.4 };
const LIGHT_AFT: Lighting = { ...EP05R_LIGHT.afternoon, rimStrength: 0.45 };

const FIELD_PLATE = "images/ghibli_ep06/village_field_edge_back.png";
const HOUSE_PLATE = "images/ghibli_ep06/village_lane_back.png";
const HOUSE_CUT = { href: "images/ghibli_ep06/friend_house_front.png", x: 1050, y: 905, h: 560, aspect: 3978 / 2400 };
const HAY = { href: "images/ghibli_ep06/haystack_a.png", aspect: 1305 / 1000 };
const HAY_B = { href: "images/ghibli_ep06/haystack_b.png", aspect: 1065 / 1000 };
const PRELOAD = [FIELD_PLATE, HOUSE_PLATE, HOUSE_CUT.href, HAY.href, HAY_B.href];

/* ------------------------------------------------------------------ */
/* Spans and phrase cues                                               */
/* ------------------------------------------------------------------ */

const a5 = span("05a_Narrator_TrustedTreasurer.wav");
const p6 = span("P6");
const ag9 = span("AG9_pocket_theft");
const l5b = span("05b_Narrator_TenRupeeGiven.wav");
const l5c = span("05c_Balak_WhereFrom.wav");
const l5d = span("05d_Culprit_StolenFromDada.wav");
const l5e = span("05e_Balak_InnerDilemma.wav");
const ag10 = span("AG10_haystack_walk");
const l5f = span("05f_Balak_AskBoudiPromise.wav");
const l5g = span("05g_Boudi_WhatWillYouSay.wav");
const l5h = span("05h_Narrator_ReturnedToBoudi.wav");

const K = {
  bodha: ph("সবাই যাকে বোকা", a5.from + 2),
  bishwas: ph("বিশ্বাসও সবাই", a5.from + 52),
  bhandari: ph("খেলার মাঠে", a5.from + 138),
  thikthak: ph("সবার সব কিছু", a5.from + 262),
  sedin: ph("সেদিন এক", l5b.from + 2),
  note: ph("তাকে একটা দশ", l5b.from + 44),
  dadar: ph("দাদার পকেট", l5d.from + 66),
  eksathe: ph("ওর দাদাকে", l5e.from + 2),
  eidike: ph("এদিকে বলতে", l5e.from + 60),
  fyasad: ph("কী মহা", l5e.to - 50),
  tar: ph("তার আগে", l5f.from + 56),
  khule: ph("তখন বীরু", l5h.from + 2),
  phirot: ph("দশ টাকার নোটটা", l5h.from + 52),
};

/* ------------------------------------------------------------------ */
/* Camera                                                              */
/* ------------------------------------------------------------------ */

const WIDE = frameOn(1000, 690, 1.0);
const SHOTS: Shot[] = [
  { name: "05a", from: 0, view: "field", cam: WIDE, push: { to: frameOn(1070, 790, 1.3), a: K.bishwas - 6, b: K.bhandari + 40 }, note: "they laugh, then trust him" },
  { name: "05a · heaps", from: K.bhandari - 6, view: "field", cam: frameOn(1085, 965, 3.0), note: "macro: each boy's thing lands on the gamchha, Biru sorts them" },
  { name: "05a · returns", from: K.thikthak - 6, view: "field", cam: frameOn(1100, 880, 1.9), note: "everyone gets his own back" },
  { name: "P6 · T1", from: p6.from - 6, view: "field", cam: frameOn(1062, 985, 3.3), push: { to: frameOn(1070, 980, 3.7), a: p6.from, b: p6.from + 28 }, note: "macro: the heaps" },
  { name: "P6 · T2", from: p6.from + 28, view: "field", cam: frameOn(1085, 960, 3.0), note: "macro: each boy takes his own" },
  { name: "AG9 · D1", from: ag9.from, view: "shirt", cam: frameOn(610, 700, 1.7), note: "the culprit at the shirt" },
  { name: "AG9 · pocket", from: ag9.from + 44, view: "shirt", cam: frameOn(650, 676, 2.9), note: "the note slides out" },
  { name: "05b", from: l5b.from - 2, view: "field", cam: frameOn(1090, 820, 1.6), note: "the note is pressed into his hands" },
  { name: "05c", from: l5c.from - 6, view: "field", cam: frameOn(1040, 810, 2.0), note: "Biru asks" },
  { name: "05d", from: l5d.from - 6, view: "field", cam: frameOn(1160, 810, 2.0), push: { to: frameOn(1130, 810, 2.4), a: K.dadar - 6, b: K.dadar + 40 }, note: "the culprit confesses" },
  { name: "05e", from: l5e.from - 6, view: "field", cam: frameOn(1040, 890, 2.2), push: { to: frameOn(1035, 902, 2.8), a: l5e.from + 20, b: l5e.to - 14 }, note: "inner thought, mouth closed" },
  { name: "AG10 · L1", from: ag10.from - 2, view: "walk", cam: frameOn(900, 680, 1.0), note: "the quiet walk past the haystack" },
  { name: "05f", from: l5f.from - 6, view: "house", cam: frameOn(1110, 760, 1.35), note: "at the friend's house" },
  { name: "05g", from: l5g.from - 6, view: "house", cam: frameOn(1060, 800, 1.9), note: "Boudi: what will I not say" },
  { name: "05h", from: l5h.from - 2, view: "house", cam: frameOn(1100, 820, 1.55), note: "the note goes back to Boudi" },
];

/* ------------------------------------------------------------------ */
/* Actors (copy of the walk-and-keys helper used by the delivered Ep 6)  */
/* ------------------------------------------------------------------ */

interface Move {
  start: number;
  dur: number;
  toX: number;
  toY: number;
  kind?: "hurry" | "run" | "stomp";
  startIn?: number;
  stopIn?: number;
}
const BASE = BASE_POSE as Pose;
const mixPose = (a: Pose, b: Pose, t: number): Pose => {
  const o: Record<string, unknown> = { ...b };
  const ra = a as unknown as Record<string, unknown>;
  const rb = b as unknown as Record<string, unknown>;
  for (const k of Object.keys(rb)) {
    const va = ra[k];
    const vb = rb[k];
    o[k] = typeof va === "number" && typeof vb === "number" ? lerp(va, vb, t) : t < 0.5 ? va ?? vb : vb;
  }
  return o as unknown as Pose;
};
interface Actor {
  cast: (typeof ROLE_CAST6)[string];
  flip: boolean;
  s: number;
  place: (f: number) => { x: number; y: number };
  acting: (f: number) => Pose;
}
const makeActor = (o: { cast: Actor["cast"]; x0: number; y0: number; s: number; flip?: boolean; keys: PoseKey<Pose>[]; moves?: Move[]; add?: (f: number, p: Pose) => Pose }): Actor => {
  let x = o.x0;
  let y = o.y0;
  const segs = (o.moves ?? []).map((m) => {
    const s = { ...m, fromX: x, fromY: y };
    x = m.toX;
    y = m.toY;
    return s;
  });
  const child = o.cast.age === "child";
  const opts: WalkOpts[] = segs.map((s) => ({
    start: s.start,
    dur: s.dur,
    fromX: s.fromX,
    toX: s.toX,
    scale: o.s,
    height: o.cast.height,
    seed: o.cast.seed,
    flip: o.flip,
    kind: s.kind ?? "hurry",
    child,
    startIn: s.startIn ?? 6,
    stopIn: s.stopIn ?? 6,
  }));
  const ACT = makeActing<Pose>(BASE, o.keys);
  const place = (f: number) => {
    let px = o.x0;
    let py = o.y0;
    for (const s of segs) {
      if (f < s.start) break;
      const tr = walkTravel(f, { start: s.start, dur: s.dur, fromX: s.fromX, toX: s.toX, startIn: s.startIn ?? 6, stopIn: s.stopIn ?? 6 });
      const u = s.toX !== s.fromX ? (tr.bodyX - s.fromX) / (s.toX - s.fromX) : clamp((f - s.start) / s.dur);
      px = tr.bodyX;
      py = lerp(s.fromY, s.toY, clamp(u));
    }
    return { x: px, y: py };
  };
  const acting = (f: number): Pose => {
    let p = ACT(f);
    for (const w of opts) {
      const end = w.start + w.dur;
      if (f >= w.start && f <= end) p = mixPose(p, { ...p, ...walkPose(f, w) } as Pose, ease((f - w.start) / 6));
      else if (f > end && f < end + 8) p = mixPose({ ...p, ...walkPose(end, w) } as Pose, p, ease((f - end) / 8));
    }
    return o.add ? o.add(f, p) : p;
  };
  return { cast: o.cast, flip: !!o.flip, s: o.s, place, acting };
};

/* ------------------------------------------------------------------ */
/* The treasury (field)                                                */
/* ------------------------------------------------------------------ */

const SEAT = { x: 1000, y: 1014, s: 0.58 };
const WS = (p: XY): XY => ({ x: SEAT.x + p.x * SEAT.s, y: SEAT.y + p.y * SEAT.s });
const PROP_SEAT = SEAT.s / 0.95;
const ITEM_S = 3.8 * PROP_SEAT;
const CLOTH_FIG: XY = { x: 86, y: 1 };
const CLOTH_S = 0.5 * (SEAT.s / 0.56);
const ITEMS = {
  top: { drop: { x: 126, y: 2 }, heap: { x: 50, y: -3 } },
  coins: { drop: { x: 131, y: -4 }, heap: { x: 70, y: 3 } },
  stray: { drop: { x: 133, y: 5 }, heap: { x: 96, y: -3 } },
  marbles: { drop: { x: 112, y: -6 } },
};
const STEPS = [
  { from: ITEMS.top.drop, to: ITEMS.top.heap },
  { from: ITEMS.coins.drop, to: ITEMS.coins.heap },
  { from: ITEMS.stray.drop, to: ITEMS.stray.heap },
];
const STEP_KIND = ["top", "coins", "stray"] as const;
const FALL = 5;
const DROP = { top: K.bhandari + 6, coins: K.bhandari + 36, marbles: K.bhandari + 66 };
const TS = DROP.top - 4;
/** the boys' returns (P6): each reaches for his own thing, lifts it and goes */
const TAKE = { top: K.thikthak + 24, coins: K.thikthak + 62, marbles: p6.from + 4 };
const dropHand = (fig: XY): XY => {
  const w = WS(fig);
  return { x: w.x + 6, y: w.y - 74 };
};
const takeHand = (fig: XY): XY => {
  const w = WS(fig);
  return { x: w.x + 2, y: w.y - 20 };
};

const ItemArt: React.FC<{ kind: "top" | "coins" | "stray" | "marbles"; at: XY; s?: number }> = ({ kind, at, s = ITEM_S }) => {
  if (kind === "top") return <Top x={at.x} y={at.y} s={s} lying string="coiled" />;
  if (kind === "coins") return <CopperCoins x={at.x} y={at.y} s={s} count={3} seed={4} />;
  if (kind === "stray") return <Marble x={at.x} y={at.y} s={s} color={2} seed={9} />;
  return <MarbleHeap x={at.x} y={at.y} s={s} count={6} seed={3} />;
};

/** a thing in the boy's fist until `drop`, then falling onto the cloth */
const droppedAt = (f: number, drop: number, hand: XY, fig: XY): { at: XY; inHand: boolean } => {
  const land = WS(fig);
  if (f < drop) return { at: { x: hand.x, y: hand.y + 6 }, inHand: true };
  const u = clamp((f - drop) / FALL);
  return { at: { x: lerp(hand.x + 2, land.x, u), y: lerp(hand.y + 6, land.y, u * u) }, inHand: false };
};

/** where a returned thing is (cloth, or carried up and away in the boy's hand) */
const takenAt = (f: number, takeF: number, rest: XY, away: XY): { at: XY; gone: boolean; carried: boolean } => {
  if (f < takeF) return { at: rest, gone: false, carried: false };
  const u = clamp((f - takeF) / 12);
  if (u < 1) return { at: lerpP({ x: rest.x, y: rest.y - 4 }, { x: rest.x + 8, y: rest.y - 56 }, ease(u)), gone: false, carried: true };
  const w = clamp((f - takeF - 12) / 22);
  return { at: lerpP({ x: rest.x + 8, y: rest.y - 56 }, away, ease(w)), gone: w >= 1, carried: true };
};

const Treasury: React.FC<{ f: number; lifeF: number }> = ({ f, lifeF }) => {
  const st = f < TS ? { picked: 0, placed: 0, carrying: false, step: 0 } : treasurerAt(f - TS, STEPS);
  const cloth = WS(CLOTH_FIG);
  const items: React.ReactNode[] = [];
  const dropF = [DROP.top, DROP.coins, DROP.marbles];
  const takeF = [TAKE.top, TAKE.coins, TAKE.marbles];
  STEP_KIND.forEach((k, i) => {
    if (f < dropF[i] + FALL) return;
    const rest = i < st.placed ? WS(STEPS[i].to) : i >= st.picked ? WS(STEPS[i].from) : null;
    if (!rest) return;
    if (f >= takeF[Math.min(i, 2)] && i < 2) {
      const t = takenAt(f, takeF[i], rest, { x: rest.x + 200, y: rest.y - 40 });
      if (!t.gone) items.push(<ItemArt key={k} kind={k} at={t.at} />);
    } else if (i === 2 && f >= TAKE.marbles) {
      const t = takenAt(f, TAKE.marbles, rest, { x: rest.x + 200, y: rest.y - 40 });
      if (!t.gone) items.push(<ItemArt key={k} kind={k} at={t.at} />);
    } else items.push(<ItemArt key={k} kind={k} at={rest} />);
  });
  if (f >= DROP.marbles + FALL) {
    const rest = WS(ITEMS.marbles.drop);
    const t = takenAt(f, TAKE.marbles, rest, { x: rest.x + 200, y: rest.y - 40 });
    if (!t.gone) items.unshift(<ItemArt key="mh" kind="marbles" at={t.at} />);
  }
  return (
    <>
      <Gamchha x={cloth.x} y={cloth.y} s={CLOTH_S} lifeF={lifeF} check="red" seed={2} />
      {items}
    </>
  );
};

/* the boys (A, B, C) ---------------------------------------------------- */

const BOY_S = 0.72;
const BOY_Y = 990;
const dropper = (role: "playmate2" | "playmateB" | "playmateC", x0: number, y0: number, drop: number, fig: XY, takeF: number, exitX: number, stand: number): Actor & { hand: XY; take: XY } => {
  const hand = dropHand(fig);
  const take = takeHand(fig);
  const A = makeActor({
    cast: ROLE_CAST6[role],
    x0,
    y0,
    s: BOY_S,
    flip: true,
    moves: [
      { start: drop - 40, dur: 26, toX: stand, toY: BOY_Y + (role === "playmateB" ? 8 : 0), kind: "hurry" },
      { start: drop + 22, dur: 12, toX: x0 - 60, toY: y0, kind: "hurry" },
      { start: takeF - 22, dur: 16, toX: stand - 2, toY: BOY_Y + 4, kind: "hurry" },
      { start: takeF + 34, dur: 40, toX: exitX, toY: y0 - 10, kind: "hurry" },
    ],
    keys: [
      { f: -999, bodyTurn: 0.5, smile: 0.5, lean: 2 },
      // 05a "laughed at the fool": shoulders shake, a hand pointing
      { f: a5.from + 24, in: 8, ease: io, smile: 0.95, headNod: 2, jab: 1, lean: 5, brow: 0.35 },
      { f: K.bishwas - 6, in: 14, ease: io, jab: 0, smile: 0.5, lean: 0, headNod: 0 },
      { f: drop - 2, in: 12, ease: io, reach: -1, reachUp: 0, lHand: "hold", crouch: 0.45, lean: 12, headNod: 3, eyeY: 0.5 },
      { f: drop, in: 2, ease: io, lHand: "open" },
      { f: drop + 12, in: 10, ease: io, reach: 0, crouch: 0, lean: 0, headNod: 0, eyeY: 0, lHand: "relaxed", smile: 0.5 },
      { f: takeF - 3, in: 10, ease: io, reach: -1, reachUp: 0.3, lHand: "open", crouch: 0.4, lean: 11, eyeY: 0.5, smile: 0.4 },
      { f: takeF + 8, in: 6, ease: io, lHand: "hold", reach: -1 },
      { f: takeF + 20, in: 10, ease: io, reach: 0, crouch: 0, lean: 0, eyeY: 0, lHand: "relaxed", smile: 0.6, headNod: 2 },
    ],
  });
  return { ...A, hand, take };
};
const BOYS = {
  A: dropper("playmate2", 1330, BOY_Y, DROP.top, ITEMS.top.drop, TAKE.top, 1760, 1112),
  B: dropper("playmateB", 1420, BOY_Y + 8, DROP.coins, ITEMS.coins.drop, TAKE.coins, 1800, 1160),
  C: dropper("playmateC", 1510, BOY_Y - 6, DROP.marbles, ITEMS.marbles.drop, TAKE.marbles, 1840, 1136),
};
/** hand targets (world) of the returning boys: to the heap, then up with it */
const takeReach = (kind: "top" | "coins" | "marbles", boy: Actor & { take: XY }) => (f: number): XY => {
  const rest = kind === "top" ? WS(ITEMS.top.heap) : kind === "coins" ? WS(ITEMS.coins.heap) : WS(ITEMS.marbles.drop);
  const tk = kind === "top" ? TAKE.top : kind === "coins" ? TAKE.coins : TAKE.marbles;
  const t = takenAt(f, tk, { x: rest.x + 2, y: rest.y - 14 }, { x: rest.x + 70, y: rest.y - 70 });
  return t.at;
};
const dropReach = (b: { hand: XY }) => () => b.hand;

/* ------------------------------------------------------------------ */
/* Biru seated: sit, treasurer, takeNote                               */
/* ------------------------------------------------------------------ */

const TN = l5b.from + 4;
const GIVE_FIG: XY = { x: 92, y: -104 };
const GIVE_W = WS(GIVE_FIG);
const NOTE_FOLD = l5b.to + 8;
const biruSeated = (f: number, lifeF: number): SeatedChildProps => {
  const base: SeatedChildProps = { x: SEAT.x, y: SEAT.y, s: SEAT.s, f, lifeF, design: "plate", age: 6, build: "healthy", mouth: 0, talk: 0 };
  if (f < TS) {
    const lookRow = f < K.bishwas ? 0.55 : 0.4;
    return { ...base, pose: "sitCross", face: { lookX: lookRow, smile: f < K.bishwas ? 0.18 : 0.3, eyesDown: 0 } };
  }
  if (f < TN) {
    if (f >= TAKE.top - 20) return { ...base, pose: "sitCross", prevPose: "treasurer", prevPoseStart: TS, poseStart: TAKE.top - 20, face: { lookX: 0.5, smile: 0.35 } };
    return { ...base, pose: "treasurer", prevPose: "sitCross", poseStart: TS, prevPoseStart: 0, pickPlace: STEPS };
  }
  // takeNote: palms up, the friend lets go, he looks at the note, then folds his hands round it
  const look = f >= l5e.from + 80 ? ease((f - (l5e.from + 80)) / 14) : 0;
  return {
    ...base,
    pose: "takeNote",
    prevPose: "sitCross",
    poseStart: TN,
    prevPoseStart: 0,
    giveAt: GIVE_FIG,
    foldAt: NOTE_FOLD,
    watchHeld: f >= l5e.from + 80 ? 1 - look : 1,
    face: { lookX: 0.45 * look, eyesDown: 0, smile: f < TN + 20 ? 0.2 : 0 },
  };
};

/* the culprit (Puck) --------------------------------------------------- */

const CUL_S = 0.74;
const CUL = { x: 1210, y: 996 };
const culpritField = makeActor({
  cast: ROLE_CAST6.culprit,
  x0: 1560,
  y0: 1000,
  s: CUL_S,
  flip: true,
  moves: [
    { start: l5b.from - 30, dur: 28, toX: CUL.x, toY: CUL.y, kind: "hurry", startIn: 6, stopIn: 8 },
    { start: l5e.from + 6, dur: 40, toX: 1620, toY: 1004, kind: "hurry", startIn: 8, stopIn: 8 },
  ],
  keys: [
    { f: -999, bodyTurn: 0.5, ...GESTURES6.sly },
    { f: l5b.from + 2, in: 10, ease: io, ...GESTURES6.crouchGive, crouch: 0.7, hold: 1, eyeY: 0.3 },
    { f: TN + 18, ease: io, hold: 1 },
    { f: TN + 26, in: 8, ease: io, hold: 0 },
    { f: l5c.from + 6, in: 10, ease: io, crouch: 0.2, lean: 4, ...GESTURES6.sly, hold: 0, eyeX: -0.2 },
    { f: l5d.from + 2, in: 8, ease: io, lean: 6, smile: 0.55 },
    { f: K.dadar - 14, in: 10, ease: io, ...GESTURES6.whisper, crouch: 0.35 },
    { f: l5d.to + 2, in: 10, ease: io, mouthHand: 0, crouch: 0, lean: 0, smile: 0.5, headTilt: 0, ...GESTURES6.grin },
  ],
  add: (f, p) => ({ ...p, headNod: p.headNod + (f > l5d.from && f < l5d.to ? 0.8 * Math.sin(f * 0.6) : 0) }),
});

/* ------------------------------------------------------------------ */
/* The hanging shirt (AG9)                                             */
/* ------------------------------------------------------------------ */

const SHIRT = { x: 640, line: 604, s: 1 };
const POCKET = { x: SHIRT.x + 26, y: SHIRT.line + 58 };
const CULP9 = { x: 716, y: 792, s: 0.62 };
const T9 = { in: ag9.from + 2, glance: ag9.from + 28, bark: ag9.from + 40, jump: ag9.from + 40, reach: ag9.from + 54, slide: ag9.from + 60, pulled: ag9.from + 68, tuck: ag9.from + 72 };
const culprit9 = makeActor({
  cast: ROLE_CAST6.culprit,
  x0: 880,
  y0: CULP9.y,
  s: CULP9.s,
  flip: true,
  moves: [{ start: T9.in, dur: 26, toX: CULP9.x, toY: CULP9.y, kind: "hurry", startIn: 5, stopIn: 6 }],
  keys: [
    { f: -999, bodyTurn: 0.5, ...GESTURES6.sly, eyeX: -0.2 },
    { f: T9.glance, in: 8, ease: io, eyeX: 0.7, headTurn: 0.3, brow: 0.5, smile: 0.1 },
    { f: T9.glance + 12, in: 6, ease: io, eyeX: -0.7, headTurn: -0.3 },
    { f: T9.bark - 2, in: 4, ease: io, eyeX: 0.5, headTurn: 0.2, brow: 0.8, gasp: 0.3 },
    // the jump at the bark
    { f: T9.bark + 3, in: 3, ease: "out", hunch: 1, lean: -6, bodyY: -12, rS: -4, rE: -90, lS: -4, lE: -90, brow: 0.95, gasp: 0.35 },
    { f: T9.bark + 12, in: 8, ease: io, hunch: 0, lean: 0, bodyY: 0, rS: 6, rE: -8, lS: 6, lE: -8, gasp: 0.1, eyeX: -0.7, headTurn: 0.1 },
    // the hand to the pocket, the note out, a glance, tucked
    { f: T9.reach, in: 12, ease: io, reach: -1, reachUp: 1, lHand: "open", lean: 7, headTurn: -0.1, eyeX: -0.5, eyeY: 0.1, brow: 0.5, smile: 0.1 },
    { f: T9.pulled, in: 8, ease: io, lHand: "hold", lean: 3, eyeX: 0.6, eyeY: 0 },
    { f: ag9.to - 2, in: 6, ease: io, reach: 0, lHand: "relaxed", smile: 0.5, lean: 0 },
  ],
});
const culprit9Reach = (f: number): XY => {
  const slide = clamp((f - T9.slide) / (T9.pulled - T9.slide));
  return { x: POCKET.x - 2, y: POCKET.y - 14 - 22 * ease(slide) };
};
const noteAt9 = (f: number): { c: XY; rot: number } => {
  const slide = clamp((f - T9.slide) / (T9.pulled - T9.slide));
  const tuck = clamp((f - T9.tuck) / 4);
  const h = culprit9Reach(f);
  const c = lerpP({ x: POCKET.x + 1, y: POCKET.y - 6 }, { x: h.x - 2, y: h.y + 6 }, ease(slide));
  return { c: { x: c.x, y: c.y + 4 * tuck }, rot: 84 - 80 * ease(slide) };
};

/** Dada's printed cotton shirt on a hanger on the line: a chest pocket, the note standing up in it */
const HangingShirt: React.FC<{ f: number; lf: number }> = ({ f, lf }) => {
  const sway = Math.sin(lf * 0.045) * 1.6 + noise1(lf * 0.02, 3) * 1.2;
  const jolt = f > T9.slide ? Math.exp(-(f - T9.slide) / 6) * Math.sin((f - T9.slide) * 1.3) * 3 : 0;
  const { x, line } = SHIRT;
  const top = line + 6;
  const rot = sway + jolt;
  const noteOut = f >= T9.slide;
  return (
    <g transform={`rotate(${n1(rot)} ${x} ${line})`}>
      {/* the hanger */}
      <path d={`M ${x} ${line} L ${x} ${line + 8} M ${x - 26} ${top + 16} Q ${x} ${top + 4} ${x + 26} ${top + 16}`} stroke="#4a3a24" strokeWidth={2.2} fill="none" />
      {/* body and sleeves */}
      <path d={`M ${x - 26} ${top + 14} L ${x - 56} ${top + 52} L ${x - 44} ${top + 62} L ${x - 30} ${top + 40} L ${x - 34} ${top + 140} Q ${x} ${top + 148} ${x + 34} ${top + 140} L ${x + 30} ${top + 40} L ${x + 44} ${top + 62} L ${x + 56} ${top + 52} L ${x + 26} ${top + 14} Q ${x} ${top + 24} ${x - 26} ${top + 14} Z`} fill="#e7e2d3" stroke={INK} strokeWidth={1.3} strokeOpacity={0.65} strokeLinejoin="round" />
      <path d={`M ${x + 8} ${top + 26} L ${x + 30} ${top + 40} L ${x + 34} ${top + 140} Q ${x + 18} ${top + 144} ${x + 6} ${top + 144} Z`} fill="#c4baa2" opacity={0.35} />
      {[0.2, 0.38, 0.56, 0.74, 0.9].map((k, i) => (
        <path key={i} d={`M ${x - 33 + i * 2} ${top + 40} L ${x - 33 + i * 2} ${top + 140}`} stroke="#8fa6bf" strokeWidth={1.4} opacity={0.5} transform={`translate(${n1(i * 14)} 0)`} />
      ))}
      {/* collar and placket */}
      <path d={`M ${x - 12} ${top + 16} L ${x} ${top + 34} L ${x + 12} ${top + 16}`} stroke={INK} strokeWidth={1.2} fill="#f2eee2" strokeOpacity={0.6} />
      <path d={`M ${x} ${top + 34} L ${x} ${top + 140}`} stroke={INK} strokeWidth={0.9} opacity={0.4} />
      {[54, 80, 106].map((yy) => (
        <circle key={yy} cx={x + 3} cy={top + yy} r={1.7} fill="#7a6a50" />
      ))}
      {/* the chest pocket (wearer's left = screen right) */}
      <path d={`M ${x + 14} ${top + 46} L ${x + 38} ${top + 46} L ${x + 38} ${top + 74} Q ${x + 26} ${top + 80} ${x + 14} ${top + 74} Z`} fill="#dcd5c0" stroke={INK} strokeWidth={1} strokeOpacity={0.6} />
      <path d={`M ${x + 14} ${top + 49} L ${x + 38} ${top + 49}`} stroke={INK} strokeWidth={0.8} opacity={0.35} />
      {!noteOut && (
        <g transform={`translate(${x + 26} ${top + 36})`}>
          <TenRupeeNote x={0} y={0} s={0.55} state="folded" rot={84} />
        </g>
      )}
    </g>
  );
};

/** bamboo clothes-poles and the line between them */
const ClothesLine: React.FC<{ lf: number }> = ({ lf }) => {
  const a = { x: 430, y: 800 };
  const b = { x: 840, y: 800 };
  const sag = 8 + Math.sin(lf * 0.03) * 1.5;
  return (
    <g>
      {[a, b].map((p, i) => (
        <g key={i}>
          <ellipse cx={p.x} cy={p.y + 3} rx={14} ry={4} fill="#1f2b12" opacity={0.3} />
          <path d={`M ${p.x - 4} ${p.y} L ${p.x - 3} ${SHIRT.line - 26} L ${p.x + 3} ${SHIRT.line - 26} L ${p.x + 4} ${p.y} Z`} fill="#a58a4a" stroke={INK} strokeWidth={1} strokeOpacity={0.6} />
          {[0.3, 0.6].map((k) => (
            <path key={k} d={`M ${p.x - 4} ${lerp(p.y, SHIRT.line - 26, k)} L ${p.x + 4} ${lerp(p.y, SHIRT.line - 26, k)}`} stroke="#6e5a2a" strokeWidth={1.4} opacity={0.6} />
          ))}
        </g>
      ))}
      <path d={`M ${a.x} ${SHIRT.line - 22} Q ${(a.x + b.x) / 2} ${SHIRT.line - 22 + sag} ${b.x} ${SHIRT.line - 22}`} stroke="#4a3624" strokeWidth={1.6} fill="none" />
      <path d={`M ${a.x} ${SHIRT.line - 22} Q ${(a.x + b.x) / 2} ${SHIRT.line - 22 + sag} ${b.x} ${SHIRT.line - 22}`} stroke="#4a3624" strokeWidth={0} fill="none" />
      {/* a towel and a dhoti beside the shirt */}
      <g opacity={0.95}>
        <path d={`M ${a.x + 40} ${SHIRT.line - 22} L ${a.x + 40} ${SHIRT.line + 70} Q ${a.x + 64} ${SHIRT.line + 76} ${a.x + 86} ${SHIRT.line + 70} L ${a.x + 86} ${SHIRT.line - 22} Z`} fill="#f2ead6" stroke={INK} strokeWidth={1} strokeOpacity={0.55} />
        <path d={`M ${b.x - 90} ${SHIRT.line - 22} L ${b.x - 90} ${SHIRT.line + 50} L ${b.x - 40} ${SHIRT.line + 54} L ${b.x - 40} ${SHIRT.line - 22} Z`} fill="#c2412f" opacity={0.85} stroke={INK} strokeWidth={1} strokeOpacity={0.5} />
        {[8, 22, 36].map((yy) => (
          <path key={yy} d={`M ${b.x - 90} ${SHIRT.line + yy} L ${b.x - 40} ${SHIRT.line + yy + 2}`} stroke="#f6e6cc" strokeWidth={4} opacity={0.6} />
        ))}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Nature and life                                                     */
/* ------------------------------------------------------------------ */

const Leaf: React.FC<{ x: number; y: number; r: number; c: string; rot?: number }> = ({ x, y, r, c, rot }) => (
  <path d={`M 0 0 Q ${n1(r * 0.35)} ${n1(-r * 0.32)} ${n1(r)} 0 Q ${n1(r * 0.35)} ${n1(r * 0.3)} 0 0 Z`} transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(rot ?? (hash(x * 0.37 + y * 0.11) - 0.5) * 360)})`} fill={c} stroke={INK} strokeWidth={0.7} strokeOpacity={0.5} />
);

/** a flowering shrub (marigold or hibiscus) grounded with a contact shadow */
const Shrub: React.FC<{ x: number; y: number; s: number; f: number; seed: number; bloom?: "marigold" | "hibiscus" }> = ({ x, y, s, f, seed, bloom = "hibiscus" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={3} rx={64} ry={9} fill="#1f2b12" opacity={0.3} />
    {Array.from({ length: 24 }, (_, i) => {
      const u = hash(seed + i * 2.1);
      const v = hash(seed + i * 4.7);
      const sw = 0; /* director 2026-11-29: plants stand still, no dancing leaves (was Math.sin(f * 0.04 + ...) * 2) */
      return <Leaf key={i} x={(u - 0.5) * 110 + sw} y={-6 - v * 80} r={24 + hash(i * 6.1) * 16} c={["#4f7a36", "#628e3c", "#3f6a2c"][i % 3]} />;
    })}
    {Array.from({ length: 6 }, (_, i) => {
      const bx = (hash(seed + i * 8.1) - 0.5) * 92;
      const by = -26 - hash(seed + i * 3.3) * 62;
      return bloom === "marigold" ? (
        <g key={i} transform={`translate(${n1(bx)} ${n1(by)})`}>
          <circle r={8} fill="#f0a21c" stroke="#9a5a08" strokeWidth={0.7} strokeOpacity={0.5} />
          <circle r={4.4} fill="#f8c94a" />
        </g>
      ) : (
        <g key={i} transform={`translate(${n1(bx)} ${n1(by)})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={0} cy={-8} rx={5.2} ry={8.6} fill="#d8353a" stroke="#7a1a1e" strokeWidth={0.6} strokeOpacity={0.5} transform={`rotate(${a})`} />
          ))}
          <circle r={2.4} fill="#f0c04a" />
        </g>
      );
    })}
  </g>
);

const DustPuff: React.FC<{ x: number; y: number; f: number; start: number; s?: number }> = ({ x, y, f, start, s = 1 }) => {
  const t = f - start;
  if (t < 0 || t > 20) return null;
  const k = t / 20;
  return (
    <g opacity={0.45 * (1 - k)}>
      {[-1, 1, 0].map((d, i) => (
        <ellipse key={i} cx={x + d * (10 + 26 * k) * s} cy={y - (3 + 12 * k) * s * (i === 2 ? 1.5 : 1)} rx={(9 + 12 * k) * s} ry={(4 + 7 * k) * s} fill="#d8c49a" />
      ))}
    </g>
  );
};

/** a haystack cut-out stood on the ground: contact shadow, straw litter and grass over the base */
const Hay: React.FC<{ asset: { href: string; aspect: number }; x: number; y: number; h: number; lf: number; seed: number }> = ({ asset, x, y, h, lf, seed }) => {
  const w = h * asset.aspect;
  const id = `hayfade${seed}`;
  return (
    <g>
      <defs>
        {/* fades the pale straw-litter disc baked into the cut-out; the stack body stays */}
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.66" stopColor="#fff" />
          <stop offset="0.8" stopColor="#000" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={id} maskUnits="userSpaceOnUse" x={x - w / 2} y={y - h} width={w} height={h}>
          <rect x={x - w / 2} y={y - h} width={w} height={h} fill={`url(#${id}g)`} />
        </mask>
        <radialGradient id={`${id}e`}>
          <stop offset="0" stopColor="#4a5a1c" stopOpacity="0.85" />
          <stop offset="0.6" stopColor="#566a22" stopOpacity="0.5" />
          <stop offset="1" stopColor="#566a22" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y - h * 0.1} rx={w * 0.5} ry={h * 0.11} fill={`url(#${id}e)`} />
      <ellipse cx={x + 6} cy={y - h * 0.1} rx={w * 0.34} ry={h * 0.03} fill="#1f2208" opacity={0.4} />
      <image href={staticFile(asset.href)} x={x - w / 2} y={y - h} width={w} height={h} preserveAspectRatio="xMidYMax meet" mask={`url(#${id})`} />
      <PondBankGroundCover
        patches={[
          { x: x - w * 0.18, y: y - h * 0.07, w: w * 0.5, s: h / 220, ferns: 1, flowers: 0, seed },
          { x: x + w * 0.2, y: y - h * 0.05, w: w * 0.5, s: h / 240, ferns: 1, flowers: 1, seed: seed + 50 },
        ]}
        lifeF={lf}
        shadows={false}
      />
    </g>
  );
};

/** distant life in the field: a few egrets? no, sparrows and butterflies only (calm background) */
const FieldLife: React.FC<{ lf: number; f: number }> = ({ lf, f }) => (
  <g>
    <Sparrow x={760} y={1060} s={0.95} lifeF={lf} seed={4} flutterAt={[ag10.from + 4]} />
    <Sparrow x={820} y={1070} s={0.95} lifeF={lf + 44} seed={9} flip flutterAt={[ag10.from + 6]} />
    <PondButterflies flowers={[{ x: 620, y: 930 }, { x: 1660, y: 960 }]} lifeF={lf} s={0.8} />
    <Shrub x={560} y={1000} s={0.8} f={lf} seed={5} bloom="marigold" />
    <Shrub x={1730} y={1030} s={0.9} f={lf} seed={9} bloom="hibiscus" />
  </g>
);

/* ------------------------------------------------------------------ */
/* Foot-locked child walk (StandingChild legDrive)                     */
/* ------------------------------------------------------------------ */

interface ChildWalk {
  start: number;
  steps: number;
  stepF: number;
  stepLen: number;
  swing: number;
  lift: number;
}
const YAW_CA = Math.cos((55 * Math.PI) / 180);
const YAW_SA = Math.sin((55 * Math.PI) / 180);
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

/** the walk: right to left along the field path, past the haystack, receding a little (scale falls with the ground) */
const WALK: ChildWalk = { start: ag10.from + 2, steps: 7, stepF: 11, stepLen: 62, swing: 8, lift: 6 };
const WALK_FROM = { x: 1250, y: 1008, s: 0.46 };
const WALK_TO = { x: 590, y: 842, s: 0.36 };
const walkPos = (f: number) => {
  const u = clamp(walkD(WALK, f) / (WALK.steps * WALK.stepLen));
  const e = u;
  return { x: lerp(WALK_FROM.x, WALK_TO.x, e), y: lerp(WALK_FROM.y, WALK_TO.y, e), s: lerp(WALK_FROM.s, WALK_TO.s, e) };
};

/* ------------------------------------------------------------------ */
/* The house: Biru and Boudi                                           */
/* ------------------------------------------------------------------ */

const HOUSE_BIRU = { x: 1190, y: 952, s: 0.46 };
const BOUDI = { x: 1010, y: 868, s: 0.68 };
const NOTE_FIG_LOW: XY = { x: 64, y: -300 };
const NOTE_FIG_UP: XY = { x: 96, y: -352 };
const HT = { offer: l5h.from + 58, take: l5h.from + 96, up: l5h.from + 104 };
const biruHouseProps = (f: number, lf: number, mouth: number): StandingChildProps => {
  const offer = ease((f - HT.offer) / 22);
  const noteAt = lerpP(NOTE_FIG_LOW, NOTE_FIG_UP, offer);
  const holding = f >= HT.offer - 24 && f < HT.take;
  const gaze = [
    { start: l5f.from - 20, at: { x: 150, y: -520 } },
    { start: K.tar - 10, at: { x: 150, y: -560 } },
    { start: l5h.from + 4, at: { x: 150, y: -540 } },
    { start: HT.take + 10, at: { x: 150, y: -540 } },
  ];
  const pose = holding || (f >= HT.offer - 24 && f < HT.take + 12) ? "holdOut" : "standQuiet";
  return {
    x: HOUSE_BIRU.x,
    y: HOUSE_BIRU.y,
    s: HOUSE_BIRU.s,
    f,
    lifeF: lf,
    flip: true,
    pose,
    prevPose: "standQuiet",
    poseStart: HT.offer - 24,
    prevPoseStart: -200,
    blendFrames: 14,
    noteAt,
    noteW: 40,
    noteAngle: -8,
    gaze,
    expression: "thoughtful",
    mouth,
    talk: mouth > 0.06 ? 1 : 0,
    yaw: 0.8,
  };
};
const boudiActing = makeActing<Pose>(BASE, [
  { f: 0, bodyTurn: 0.55, lean: 0, smile: 0.1, lS: 6, lE: -6, ease: io },
  { f: l5f.from - 4, in: 14, ease: io, lean: 6, headTilt: 4, brow: 0.3, eyeY: 0.4 },
  { f: l5f.from + 34, in: 14, ease: io, lean: 7, headTilt: -3, brow: 0.2, smile: 0.15, eyeY: 0.3 },
  { f: K.tar, in: 12, ease: io, lean: 9, headTilt: 7, brow: 0.45, browTilt: 0.2, smile: 0.1 },
  { f: l5g.from + 2, in: 8, ease: io, lean: 10, headTilt: 9, brow: 0.55, browTilt: 0.3, smile: 0.25, eyeY: 0.45 },
  { f: l5g.to + 6, in: 12, ease: io, lean: 7, headTilt: 6, smile: 0.2, brow: 0.25 },
  { f: l5h.from + 30, in: 14, ease: io, lean: 8, headTilt: 8, brow: 0.45, browTilt: 0.35, smile: 0, eyeY: 0.45 },
  { f: HT.offer, in: 10, ease: io, lean: 11, reach: -1, reachUp: 1, lHand: "open", headTilt: 5, eyeY: 0.55, brow: 0.4, smile: 0.15 },
  { f: HT.take, in: 8, ease: io, lHand: "hold", lean: 8 },
  { f: HT.up + 8, in: 14, ease: io, reach: 0, lHand: "relaxed", lean: 4, smile: 0.5, brow: 0.2, headTilt: 5 },
  { f: HT.up + 36, in: 16, ease: io, lean: 2, smile: 0.6, browTilt: 0 },
]);

/** a small stand-in "late" so a child element draws after its siblings this frame */
const Late: React.FC<{ draw: () => React.ReactNode }> = ({ draw }) => <>{draw()}</>;

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

export const Scene05FieldTreasurer: React.FC = () => {
  const f = useCurrentFrame();
  const lf = f;
  const shot = shotAt(f, SHOTS);
  const raw = camAt(f, shot);
  const cam: Cam = plateKeep({ ...raw, focus: 1, dof: 0 }, PLATE_RECT);
  const view = shot.view;
  const innerOn = f >= l5e.from - 6 && f < l5e.to + 4;
  const glow = ep05GlowBeat(f, 1e9, 48, 72, 60);

  /* ---- the field ---- */
  const FieldView = () => {
    const seatedProps = biruSeated(f, lf);
    const anc = seatedEp6Anchors({ ...ep05SeatedProps({ ...seatedProps }) });
    const st = f >= TS && f < TN ? treasurerAt(f - TS, STEPS) : null;
    const inWide = f < TN;
    const noteGiveHand = GIVE_W;
    const handed = f >= TN + TAKE_NOTE_LET;
    const noteState = anc.note;
    const culpritPlace = culpritField.place(f);
    const culpritActing = (fr: number) => culpritField.acting(fr);
    const culpritMouth = roleMouth6(SC, "culprit", f);
    const murmur = f >= K.dadar - 14 && f < K.dadar + 8 ? 0.2 + 0.12 * Math.abs(Math.sin(f * 0.7)) : 0;
    const cm = Math.max(culpritMouth, murmur);
    const biruMouth = roleMouth6(SC, "balak", f);
    const ordered = [BOYS.A, BOYS.B, BOYS.C].map((b, i) => ({ b, i })).sort((p, q) => p.b.place(f).y - q.b.place(f).y);
    const boyVisible = f < p6.to + 10;
    const dropKinds: Array<["top" | "coins" | "marbles", number, Actor & { hand: XY; take: XY }]> = [
      ["top", DROP.top, BOYS.A],
      ["coins", DROP.coins, BOYS.B],
      ["marbles", DROP.marbles, BOYS.C],
    ];
    const returnReach: Record<string, (fr: number) => XY> = {
      "0": takeReach("top", BOYS.A),
      "1": takeReach("coins", BOYS.B),
      "2": takeReach("marbles", BOYS.C),
    };
    const reachFor = (i: number) => (fr: number): XY => (fr < TAKE_REACH_FROM[i] ? dropReach(ordered.find((o) => o.i === i)!.b)() : returnReach[String(i)](fr));
    return (
      <>
        {/* the treasury and Biru */}
        <Treasury f={f} lifeF={lf} />
        <Ep05SeatedBalak
          {...seatedProps}
          mouth={f < TN ? 0 : biruMouth}
          talk={biruMouth > 0.06 ? 1 : 0}
          zoom={cam.zoom}
          glowK={glow}
          lapDetails={false}
        />
        {st?.carrying && <ItemArt kind={STEP_KIND[st.step]} at={anc.nearPinch} />}
        {noteState && f >= TN && (
          <TenRupeeNote x={noteState.x} y={noteState.y} s={(noteState.w / 40) * 1.0} state="folded" rot={noteState.rot} />
        )}
        {f >= TN - 2 && f < TN + TAKE_NOTE_LET && !noteState && <TenRupeeNote x={noteGiveHand.x} y={noteGiveHand.y} s={0.9} state="folded" rot={-6} />}
        {/* the boys */}
        {boyVisible &&
          ordered.map(({ b, i }) => {
            const pl = b.place(f);
            const dk = dropKinds[i];
            const it = droppedAt(f, dk[1], b.hand, dk[0] === "marbles" ? ITEMS.marbles.drop : dk[0] === "top" ? ITEMS.top.drop : ITEMS.coins.drop);
            const falling = f >= dk[1] - 6 && f < dk[1] + FALL;
            const tk = takenAt(f, dk[0] === "top" ? TAKE.top : dk[0] === "coins" ? TAKE.coins : TAKE.marbles, dk[0] === "top" ? WS(ITEMS.top.heap) : dk[0] === "coins" ? WS(ITEMS.coins.heap) : WS(ITEMS.marbles.drop), { x: pl.x + 40, y: pl.y - 160 });
            return (
              <g key={i}>
                <Ep05Person
                  cast={b.cast}
                  f={f}
                  lifeF={lf}
                  x={pl.x}
                  y={pl.y}
                  scale={b.s}
                  flip
                  light={LIGHT}
                  acting={b.acting}
                  reachAt={reachFor(i)}
                  pointAt={() => ({ x: SEAT.x + 20, y: SEAT.y - 230 })}
                  breathRate={1.1}
                />
                {falling && it && <ItemArt kind={dk[0] === "marbles" ? "marbles" : dk[0]} at={it.at} />}
                {tk.carried && !tk.gone && f >= TAKE_REACH_FROM[i] + 4 && false}
              </g>
            );
          })}
        {/* the culprit */}
        {f >= l5b.from - 32 && (
          <Ep05Person
            cast={ROLE_CAST6.culprit}
            f={f}
            lifeF={lf}
            x={culpritPlace.x}
            y={culpritPlace.y}
            scale={CUL_S}
            flip
            light={LIGHT}
            acting={culpritActing}
            holdAt={() => noteGiveHand}
            mouth={() => mouthFromRms(cm, f)}
            talk={() => cm}
            breathRate={1.1}
          />
        )}
        {/* dust where the boys walk away / the culprit leaves */}
        <DustPuff x={culpritPlace.x + 30} y={culpritPlace.y} f={f} start={l5e.from + 10} s={0.9} />
        {/* the boys' feet-dust as they leave after P6 */}
        {inWide && <g />}
      </>
    );
  };

  /* ---- the shirt (AG9) ---- */
  const ShirtView = () => {
    const pl = culprit9.place(f);
    const nt = noteAt9(f);
    const barkY = f >= T9.bark - 4 && f < T9.bark + 12;
    return (
      <>
        <ClothesLine lf={lf} />
        <HangingShirt f={f} lf={lf} />
        <PondBankGroundCover
          patches={[
            { x: 440, y: 806, w: 60, s: 0.8, ferns: 1, flowers: 0, seed: 91 },
            { x: 840, y: 806, w: 60, s: 0.8, ferns: 1, flowers: 1, seed: 92 },
            { x: 640, y: 812, w: 360, s: 0.8, ferns: 1, flowers: 2, seed: 93 },
          ]}
          lifeF={lf}
          shadows={false}
        />
        <ContactShadow x={pl.x} y={pl.y + 2} rx={34 * CULP9.s} ry={8 * CULP9.s} opacity={0.3} castStretch={1.15} />
        <Ep05Person
          cast={ROLE_CAST6.culprit}
          f={f}
          lifeF={lf}
          x={pl.x}
          y={pl.y}
          scale={CULP9.s}
          flip
          light={LIGHT_AFT}
          acting={culprit9.acting}
          reachAt={culprit9Reach}
          shadow={false}
          breathRate={barkY ? 2.2 : 1.3}
        />
        {f >= T9.slide && <TenRupeeNote x={nt.c.x} y={nt.c.y} s={0.55} state="folded" rot={nt.rot} />}
        <DustPuff x={pl.x + 14} y={pl.y} f={f} start={T9.bark + 6} s={0.6} />
      </>
    );
  };

  /* ---- the walk (AG10) ---- */
  const WalkView = () => {
    const p = walkPos(f);
    return (
      <>
        <Ep05StandingBalak
          x={p.x}
          y={p.y}
          s={p.s}
          f={f}
          lifeF={lf}
          flip
          pose="standQuiet"
          expression="thoughtful"
          face={{ eyesDown: 0.4, smile: 0.04 }}
          legDrive={walkDrive(WALK, f)}
          yaw={1}
          zoom={cam.zoom}
        />
      </>
    );
  };

  /* ---- the house (05f-05h) ---- */
  const HouseView = () => {
    const bm = roleMouth6(SC, "balak", f);
    const talk5h = f >= K.khule && f < HT.offer - 8 ? 0.2 + 0.2 * Math.abs(Math.sin(f * 0.5)) * (0.5 + 0.5 * Math.sin(f * 0.11)) : 0;
    const bmouth = Math.max(bm, talk5h);
    const bp = ep05StandingProps(biruHouseProps(f, lf, bmouth));
    const j = standingChildJoints(bp);
    const boudiMouth = roleMouth6(SC, "boudi", f);
    const cap: { a: import("../../../cinematic/rig/Puppet").PuppetAnchors | null } = { a: null };
    const noteReach = (): XY => (j.note ? { x: j.note.far.x + 6, y: j.note.far.y - 3 } : { x: HOUSE_BIRU.x - 60, y: HOUSE_BIRU.y - 150 });
    const given = f >= HT.take;
    return (
      <>
        <Ep05Person
          cast={ROLE_CAST6.boudi}
          f={f}
          lifeF={lf}
          x={BOUDI.x}
          y={BOUDI.y}
          scale={BOUDI.s}
          light={LIGHT_AFT}
          acting={boudiActing}
          reachAt={noteReach}
          anchors={(a) => (cap.a = a)}
          mouth={() => mouthFromRms(boudiMouth, f)}
          talk={() => boudiMouth}
          softSleeves
          breathRate={1.05}
        />
        <Ep05StandingBalak {...biruHouseProps(f, lf, bmouth)} zoom={cam.zoom} glowK={glow} />
        {j.note && f >= HT.offer - 24 && !given && <TenRupeeNote x={j.note.anchor.x} y={j.note.anchor.y} s={(40 * HOUSE_BIRU.s) / 15} state="folded" rot={j.note.angle} />}
        {given && (
          <Late
            draw={() => {
              const w = cap.a?.lWrist;
              const u = clamp((f - HT.take) / 16);
              const c = w ?? noteReach();
              const tuck = ease((f - (HT.up + 16)) / 14);
              return <TenRupeeNote x={c.x - 2 + 4 * tuck} y={c.y + 4 + 14 * tuck} s={((40 * HOUSE_BIRU.s) / 15) * (1 - 0.15 * u)} state="folded" rot={lerp(-8, -70, 1 - u * 0 )} />;
            }}
          />
        )}
      </>
    );
  };

  const isField = view === "field";
  const bgPlate = view === "house" ? HOUSE_PLATE : FIELD_PLATE;

  return (
    <AbsoluteFill style={{ background: "#c9d49a", overflow: "hidden" }}>
      <GhibliStage cam={cam} background="#c9d49a">
        <GhibliPreload files={PRELOAD} />
        <PaintedPlate href={bgPlate} />

        {/* ---- set dressing (field / shirt / walk views) ---- */}
        {view !== "house" && (
          <GhibliLayer depth={1}>
            <Hay asset={HAY} x={view === "walk" ? 660 : 300} y={view === "walk" ? 898 : 905} h={view === "walk" ? 260 : 300} lf={lf} seed={21} />
            <Hay asset={HAY_B} x={1790} y={915} h={270} lf={lf} seed={22} />
            {view === "walk" && <Hay asset={HAY_B} x={380} y={870} h={200} lf={lf} seed={24} />}
            <GhibliDappledLight region={{ x: 400, y: 880, w: 1500, h: 170 }} lifeF={lf} mode="both" intensity={0.35} squash={0.4} seed={77} />
          </GhibliLayer>
        )}

        {/* ---- the house stand-in, grounded ---- */}
        {view === "house" && (
          <GhibliLayer depth={1}>
            <HouseSet lf={lf} />
          </GhibliLayer>
        )}

        {/* ---- people and props ---- */}
        <GhibliLayer depth={1}>
          <FigureDefs f={lf} zoom={cam.zoom} />
          <GhibliCharFilterDefs f={lf} dapple shadeFactor={0.18} bounceColor="#7c9c78" sunColor="#ffe7aa" />
          {isField && <FieldView />}
          {view === "shirt" && <ShirtView />}
          {view === "walk" && <WalkView />}
          {view === "house" && <HouseView />}
          {(isField || view === "walk") && <FieldLife lf={lf} f={f} />}
          {isField && (
            <PondBankGroundCover
              patches={[
                { x: 840, y: 1052, w: 260, s: 1.2, ferns: 2, flowers: 1, seed: 11 },
                { x: 1560, y: 1066, w: 300, s: 1.25, ferns: 2, flowers: 2, seed: 12 },
                { x: 960, y: 1030, w: 150, s: 0.9, ferns: 1, flowers: 0, seed: 13 },
              ]}
              lifeF={lf}
              shadows={false}
            />
          )}
        </GhibliLayer>
        <GhibliLayer depth={1.08}>
          <GhibliSunShafts f={lf} intensity={view === "shirt" ? 0.14 : 0.22} color="#ffebc0" count={4} />
        </GhibliLayer>
        <GhibliGrade warmth={0.24} vignette={innerOn ? 0.42 : 0.32} bloomAt={[75, 22]} paperOpacity={0.2} />
      </GhibliStage>
      <WarmWash amount={0.05 + (innerOn ? 0.03 : 0)} vignette={innerOn ? 0.34 : 0.14} color="#ffe2b0" />
    </AbsoluteFill>
  );
};

/** the friend's house on its own ground */
const HouseSet: React.FC<{ lf: number }> = ({ lf }) => {
  const c = HOUSE_CUT;
  const w = c.h * c.aspect;
  const left = c.x - w / 2;
  return (
    <g>
      <defs>
        <radialGradient id="e6s5-yard" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#c8a56a" stopOpacity="0.95" />
          <stop offset="0.6" stopColor="#b08a52" stopOpacity="0.55" />
          <stop offset="1" stopColor="#8f7a45" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* the yard in front of the plinth, feathered into the lane */}
      <ellipse cx={c.x} cy={c.y + 26} rx={w * 0.62} ry={70} fill="url(#e6s5-yard)" />
      <ellipse cx={c.x} cy={c.y - 2} rx={w * 0.5} ry={13} fill="#2a1c0c" opacity={0.3} />
      <image href={staticFile(c.href)} x={left} y={c.y - c.h} width={w} height={c.h} preserveAspectRatio="xMidYMax meet" />
      {/* grass and flowers over the plinth's edge */}
      <PondBankGroundCover
        patches={[
          { x: c.x - w * 0.4, y: c.y + 8, w: w * 0.22, s: 1.15, ferns: 2, flowers: 2, seed: 41 },
          { x: c.x - w * 0.12, y: c.y + 12, w: w * 0.2, s: 1.05, ferns: 1, flowers: 1, seed: 42 },
          { x: c.x + w * 0.16, y: c.y + 12, w: w * 0.2, s: 1.05, ferns: 1, flowers: 2, seed: 43 },
          { x: c.x + w * 0.42, y: c.y + 8, w: w * 0.2, s: 1.15, ferns: 2, flowers: 1, seed: 44 },
        ]}
        lifeF={lf}
        shadows={false}
      />
      <Shrub x={c.x - w * 0.46} y={c.y + 6} s={1.0} f={lf} seed={61} bloom="marigold" />
      <Shrub x={c.x + w * 0.47} y={c.y + 8} s={1.1} f={lf} seed={62} bloom="hibiscus" />
      <Sparrow x={c.x + 330} y={c.y + 40} s={0.9} lifeF={lf} seed={5} />
      <PondButterflies flowers={[{ x: c.x - w * 0.46, y: c.y - 70 }, { x: c.x + w * 0.47, y: c.y - 60 }]} lifeF={lf} s={0.8} />
    </g>
  );
};

/** frames after the takeNote start when the culprit lets go of the note (TAKE_NOTE_T.take) */
const TAKE_NOTE_LET = 18;
/** from these frames each returning boy's hand follows the heap path instead of the drop hand */
const TAKE_REACH_FROM = [TAKE.top - 4, TAKE.coins - 4, TAKE.marbles - 4];
