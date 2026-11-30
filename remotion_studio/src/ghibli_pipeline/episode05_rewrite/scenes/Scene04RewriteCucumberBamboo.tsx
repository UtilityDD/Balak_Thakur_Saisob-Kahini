import React from "react";
import { staticFile, useCurrentFrame } from "remotion";
import { clamp, EASE, hash, lerp, makeActing, noise1, type PoseKey, track } from "../../../cinematic/core/anim";
import type { Cam } from "../../../cinematic/core/Stage";
import { cowTug, GentleCow, type GentleCowProps, solveGentleCow } from "../../../cinematic/animals/GentleCow";
import { Sparrow } from "../../../cinematic/life/VillageLife";
import { CucumberTrellis } from "../../../cinematic/sets/KrishnanagarKachari";
import { UjancharKolshi } from "../../../cinematic/sets/UjancharHouse";
import { GhibliSunShafts } from "../../core/GhibliAtmosphere";
import { GHIBLI_INK, GhibliBirdFlock, GhibliDappledLight } from "../../core/GhibliLifeKit";
import { GHIBLI_ANCHORS as A03 } from "../../episode03/plateAnchors";
import { GHIBLI_ANCHORS as A04 } from "../../episode04/plateAnchors";
import { PondBankGroundCover, PondButterflies, type PondCoverPatch } from "../../episode04/Ep04PondLife";
import { GHIBLI_ANCHORS as A05 } from "../../episode05/plateAnchors";
import { EP05_GHIBLI_PRELOAD, GhibliKachariJungleLayer, GhibliKachariSkyLayer, GhibliKachariWallLayer } from "../../episode05/GhibliKachariSet";
import {
  BASE_POSE,
  bambooThump,
  GESTURES5,
  headShake as puppetHeadShake,
  jabPulse,
  type Lighting,
  type Pose,
  type PuppetAnchors,
  Puppet,
  throwUpPulse,
  turnBody,
  walkPose,
  type WalkOpts,
  walkTravel,
} from "../../../cinematic/rig/Puppet";
import { ujancharBgBlur } from "../../../cinematic/sets/UjancharHouse";
import { PEBBLE_PILE, pebbleSlot, type SeatedChildProps, type SeatedExpression, seatedChildHands } from "../../../episode03/rig/SeatedChild";
import {
  ContactShadow,
  GhibliAtmosphericHaze,
  GhibliCharFilterDefs,
  GhibliCutout,
  GhibliForegroundBokeh,
  GhibliGrade,
  GhibliLayer,
  GhibliPreload,
  GhibliStage,
} from "../../GhibliStage";
import { GhibliFootstepDust } from "../../core/GhibliAtmosphere";
import { balakLivingBodyTransform } from "../../core/ghibliBalak";
import { GhibliDustPuff } from "../../core/GhibliLifeKit";
import { zoomProportionalDof } from "../../core/ghibliMotion";
import { KACHARI, KACHARI_BG, kachariKeepInSet, trellisPoint } from "../../episode05/GhibliKachariSet";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { ep05GlowBeat } from "../Ep05BalakDivine";
import { EP05R_CAST, EP05R_GESTURES, EP05R_LIGHT, Ep05Haricharan, Ep05SeatedBalak, ep05SeatedProps } from "../Ep05RewriteCast";
import { PebblesArt } from "../Ep05RewriteProps";
import { ep05rPhraseLocal } from "../subtitles";
import { ep05rRoleRms } from "../timing";
import { camAt, frameOn, ramp, roleMouth, type Shot, shotAt, SkeletonTag, span, WarmWash } from "./RewriteKit";

/**
 * Scene 04 `04_cucumber_and_bamboo` (blueprint section 5, shots 22-33, AG9-AG12, P7-P9): the banana grove behind the
 * kachari, warm early afternoon. Acting pass 2026-11-28.
 *
 * STORY (book chapter নয়): Balak plays alone with his pebbles (AG9, 04a). The cow comes out of the grove behind him, eats
 * the cucumbers and tugs the vine until the root tears out (AG10, three tugs), then trots back past him and hides behind
 * the big banana clump (only her ear and tail show) while he watches. The back door bangs; Haricharan runs out with the
 * bamboo across his body in both hands and stops over the seated child, panting (AG11). 04b/04c/04d (jab at the vine,
 * the big-vine arm, the dangling cucumbers, the forehead slap; insert of the torn root on "গোড়াসুদ্ধ"). Balak's two
 * inner thoughts (04e + P7: a single pebble set down; 04g + P8: the slow push into his eyes) keep his MOUTH CLOSED
 * (ep05rRoleRms skips inner lines) with an inner-voice treatment: the background slowed to a third, a soft vignette and a
 * deeper depth of field. His answer (04h, 04j, 04k) is seated and respectful: an open palm toward the bamboo, then
 * toward the torn vine (away from the hidden cow), a slow head shake. Haricharan sputters (04i), explodes (04l: the
 * free hand flung up), thumps the bamboo once, turns and stomps back toward the door (AG12). P9 (GLOW BEAT 2): the cow
 * comes out from behind the clump, lowers her muzzle to his raised palm and he strokes her.
 *
 * HEIGHT AND THE BAMBOO: Haricharan stands (adult scale 1.1), Balak sits; the pole is held upright and planted, its top
 * leaning AWAY from the child (poleTilt -4), never swung or pointed at him or the cow. Both hands on the pole whenever his
 * free hand is not gesturing (Ep05Haricharan twoHand).
 *
 * Everything is keyed to the generated spans and caption phrases (span(), ep05rPhraseLocal), never to raw frames, except
 * small offsets inside a span. Scene-local frame f = the story clock (this episode has no held clock; pauses are
 * beats where only life moves).
 */

const SCENE_ID = "04_cucumber_and_bamboo";
const G = KACHARI.grove;
const B = { x: G.balak.x, y: G.balak.y };
const BS = 0.74 * (G.balak.s ?? 1.1);
const HS = G.haricharanStop.s ?? 1.1;
const HIDE = G.cowHide;
const DOOR = G.backDoor;
const DOOR_S = DOOR.s ?? 0.75;
const LIGHT: Lighting = EP05R_LIGHT.afternoon;
const LIGHT_DOOR: Lighting = { ...EP05R_LIGHT.afternoon, rimStrength: 0.15, brightness: 0.86 };
const HC_CAST = EP05R_CAST.haricharan;

/* ------------------------------------------------------------------ */
/* Spans and phrase cues                                               */
/* ------------------------------------------------------------------ */

const ag9 = span(SCENE_ID, "AG9_world_open");
const l4a = span(SCENE_ID, "04a_Narrator_ThatDay.wav");
const ag10 = span(SCENE_ID, "AG10_the_cow");
const ag11 = span(SCENE_ID, "AG11_haricharan");
const l4b = span(SCENE_ID, "04b_Haricharan_Q1.wav");
const l4c = span(SCENE_ID, "04c_Balak_WhatHappened.wav");
const l4d = span(SCENE_ID, "04d_Haricharan_Cucumber.wav");
const l4e = span(SCENE_ID, "04e_Balak_Inner1.wav");
const p7 = span(SCENE_ID, "P7");
const l4f = span(SCENE_ID, "04f_Haricharan_Q2.wav");
const l4g = span(SCENE_ID, "04g_Balak_Inner2.wav");
const p8 = span(SCENE_ID, "P8");
const l4h = span(SCENE_ID, "04h_Balak_Truth1.wav");
const l4i = span(SCENE_ID, "04i_Haricharan_Sputter.wav");
const l4j = span(SCENE_ID, "04j_Balak_Truth2.wav");
const l4k = span(SCENE_ID, "04k_Balak_Truth3.wav");
const l4l = span(SCENE_ID, "04l_Haricharan_Storm.wav");
const ag12 = span(SCENE_ID, "AG12_storms_off");
const p9 = span(SCENE_ID, "P9");
const ph = (snip: string, fb: number) => ep05rPhraseLocal(SCENE_ID, snip, fb);

const K = {
  // 04b
  konDike: ph("গরুটা কোন দিকে", l4b.from + 28),
  // 04d
  amar: ph("আমার অত বড়", l4d.from + 25),
  gota: ph("গোটা ঝাঁকা", l4d.from + 86),
  doga: ph("ডগায় ডগায়", l4d.from + 148),
  hoto: ph("হতচ্ছাড়া", l4d.from + 207),
  shudhu: ph("শুধু খায়নি", l4d.from + 268),
  gorasuddho: ph("গোড়াসুদ্ধ", l4d.to - 54),
  // 04f
  taratari: ph("তাড়াতাড়ি বল", l4f.from + 50),
  // 04g
  satya: ph("সত্যটা", l4g.from + 126),
  na: ph("না—গরুও", l4g.from + 160),
  // 04h
  ami4h: ph("আমি কিছুতেই", l4h.from + 144),
  // 04j
  oJe: ph("ও যে শশা", l4j.from + 78),
  taApnar: ph("তা আপনার গাছ", l4j.from + 131),
  // 04k
  oKiAr: ph("ও কি আর বুঝেছিল", l4k.from + 69),
  amiKhobor: ph("আমি ওর খবর", l4k.from + 170),
  // 04l
  okalati: ph("গরুর হয়ে", l4l.from + 36),
  jottosob: ph("যত্তসব", l4l.from + 80),
};

/* ------------------------------------------------------------------ */
/* Camera                                                              */
/* ------------------------------------------------------------------ */

const keep = (c: Cam): Cam => kachariKeepInSet("grove", c);
/**
 * Where Haricharan stops (left of Balak, facing him). Fine-tune 2026-11-28: moved from 1120 to 960 so Balak's close
 * singles can leave him wholly out of frame (no headless torso at the frame edge, director's note on f_7400) while the
 * two-shots keep both heads in.
 */
const HX = 960;
/** Rightmost reach of Haricharan's figure at his stop (pole, hands, a forward lean): Balak's clean singles frame right of it. */
const H_RIGHT = HX + 90;

/** Balak's head centre (world) in his resting cross-legged seat: the close-ups are framed on it. */
const HEAD = seatedChildHands(ep05SeatedProps({ x: B.x, y: B.y, s: BS, f: 0, lifeF: 0, pose: "sitCross", flip: true })).head;
/** A clean single on Balak at zoom z: as close to his head as it can be with Haricharan wholly out of frame left. */
const balakSingle = (z: number, wy: number, dx = 6) => keep(frameOn(Math.max(HEAD.x + dx, H_RIGHT + 960 / z + 4), wy, z));

const CAMS = {
  // the wide: closer than the set default so Balak reads (house, trellis, grove and the child all in)
  wide: keep({ x: -170, y: 110, zoom: 1.3, focus: 1 }),
  trellis: keep(frameOn(590, 770, 1.6)),
  balakMed: keep(frameOn(1460, 800, 1.8)),
  wideDoor: keep({ x: -60, y: 60, zoom: 1.08, focus: 1 }),
  // medium two-shot over Haricharan: both heads in, Balak's face clear of the captions band
  mcuH: keep(frameOn((HX + 10 + HEAD.x) / 2, 742, 2.1)),
  cuB: balakSingle(3.1, HEAD.y + 42),
  two: keep(frameOn((HX + B.x) / 2 + 20, 765, 1.7)),
  twoPush: keep(frameOn(HX + 70, 742, 2.2)),
  insert: keep(frameOn(G.trellisRoot.x + 40, 860, 2.8)),
  inner1: balakSingle(2.5, 880),
  inner1Push: balakSingle(2.6, 876),
  eyesFrom: balakSingle(2.9, HEAD.y + 18),
  eyesTo: keep(frameOn(HEAD.x, HEAD.y - 4, 4.48)),
  balakMcu: balakSingle(2.75, HEAD.y + 24),
  wide33: keep(frameOn(1150, 760, 1.25)),
  p9: keep(frameOn(1500, 800, 1.6)),
};

const SHOTS: Shot[] = [
  { name: "AG9", from: ag9.from, view: "grove", cam: CAMS.wide, note: "held wide; Balak with his pebbles" },
  { name: "Shot 22", from: l4a.from, view: "grove", cam: CAMS.wide, note: "hold; pebbles; the cow comes out of the grove" },
  { name: "AG10", from: ag10.from, view: "grove", cam: CAMS.trellis, note: "medium on the trellis: tugs, the root tears" },
  { name: "AG10 · cut", from: ag10.from + 44, view: "grove", cam: CAMS.balakMed, note: "medium on Balak: she trots past to the clump" },
  { name: "AG11", from: ag11.from, view: "grove", cam: CAMS.wideDoor, note: "the door bangs, Haricharan runs out" },
  { name: "Shot 23", from: l4b.from - 6, view: "grove", cam: CAMS.mcuH, note: "MCU Haricharan" },
  { name: "Shot 24", from: l4c.from - 6, view: "grove", cam: CAMS.cuB, note: "CU Balak looking up" },
  { name: "Shot 25", from: l4d.from - 7, view: "grove", cam: CAMS.two, push: { to: CAMS.twoPush, a: l4d.from - 7, b: l4d.from + 36 }, note: "two-shot, then closer on Haricharan as he accuses" },
  { name: "Shot 25 · insert", from: K.gorasuddho, view: "grove", cam: CAMS.insert, note: "the torn root, bitten cucumbers" },
  { name: "Shot 26 · P7", from: l4e.from - 6, view: "grove", cam: CAMS.inner1, push: { to: CAMS.inner1Push, a: l4e.from, b: l4e.to }, note: "inner voice 1, mouth closed; P7 one pebble" },
  { name: "Shot 27", from: l4f.from - 6, view: "grove", cam: CAMS.mcuH, note: "he bends lower; the bamboo taps once" },
  { name: "Shot 28 · P8", from: l4g.from - 6, view: "grove", cam: CAMS.eyesFrom, push: { to: CAMS.eyesTo, a: l4g.from, b: l4g.to - 10 }, note: "inner voice 2: slow push into his eyes" },
  { name: "Shot 29", from: l4h.from - 6, view: "grove", cam: CAMS.cuB, note: "CU Balak: the open palm" },
  { name: "Shot 30", from: l4i.from - 4, view: "grove", cam: CAMS.mcuH, note: "eyes pop" },
  { name: "Shot 31", from: l4j.from - 7, view: "grove", cam: CAMS.balakMcu, note: "close on Biru as he answers" },
  { name: "Shot 32", from: l4k.from - 7, view: "grove", cam: CAMS.balakMcu, note: "close on Biru" },
  { name: "Shot 33 · AG12", from: l4l.from - 7, view: "grove", cam: CAMS.mcuH, note: "close on Haricharan as he storms" },
  { name: "Shot 33 · he goes", from: l4l.from + 48, view: "grove", cam: CAMS.wide33, note: "he thumps and stomps off" },
  { name: "P9 (GLOW 2)", from: p9.from, view: "grove", cam: CAMS.p9, note: "the cow comes out; he strokes her" },
];

/** Inner-voice windows (04e+P7, 04g+P8): background slowed, vignette, deeper focus. */
const INNER: Array<[number, number]> = [
  [l4e.from - 6, p7.to - 6],
  [l4g.from - 6, p8.to - 6],
];
const innerK = (f: number) => Math.max(...INNER.map(([a, b]) => ramp(f, a, a + 14) * (1 - ramp(f, b - 10, b))));
/** Background life clock: runs at a third of the speed inside the inner-voice windows (continuous). */
const bgClock = (f: number) => f - 0.68 * INNER.reduce((acc, [a, b]) => acc + clamp(f - a, 0, b - a), 0);

/* ------------------------------------------------------------------ */
/* Plane helpers (for the cow behind the clump and the door threshold) */
/* ------------------------------------------------------------------ */

type XY = { x: number; y: number };
const toScreen = (p: XY, d: number, c: Cam) => {
  const s = Math.pow(c.zoom, d);
  return { x: 960 + s * (p.x - 960 - c.x * d), y: 540 + s * (p.y - 540 - c.y * d) };
};
const fromScreen = (p: XY, d: number, c: Cam) => {
  const s = Math.pow(c.zoom, d);
  return { x: 960 + (p.x - 960) / s + c.x * d, y: 540 + (p.y - 540) / s + c.y * d };
};
const planeTo = (p: XY & { s?: number }, d1: number, d2: number, c: Cam) => {
  const q = fromScreen(toScreen(p, d1, c), d2, c);
  return { x: q.x, y: q.y, s: (p.s ?? 1) * Math.pow(c.zoom, d1 - d2) };
};

/* ------------------------------------------------------------------ */
/* The cow                                                             */
/* ------------------------------------------------------------------ */

const COW_SEED = 5;
const COW_T = { x: G.cowAtTrellis.x, y: G.cowAtTrellis.y, s: G.cowAtTrellis.s ?? 1.25 };
/** She comes out of the grove behind him during 04a and walks left to the vine. */
const COW_IN = { start: l4a.from + 50, end: ag10.from - 2 };
const TUGS = [ag10.from + 4, ag10.from + 18, ag10.from + 32];
const CUKE_AT = TUGS[1] + 8;
const TROT = ag10.from + 44; // = the cut to Balak
const HIDE_AT = ag11.from - 2;
const HIDE_ON_FLOOR = planeTo({ x: HIDE.x, y: HIDE.y, s: HIDE.s ?? 1.05 }, 0.85, 1, CAMS.balakMed);
const ENTRY_FROM = planeTo({ x: HIDE.x + 120, y: HIDE.y, s: HIDE.s ?? 1.05 }, 0.85, 1, CAMS.wide);
const P9_FROM = planeTo({ x: HIDE.x + 90, y: HIDE.y, s: HIDE.s ?? 1.05 }, 0.85, 1, CAMS.p9);
const P9_COW_S = 1.05;
const P9_TO = { x: B.x + 112 * BS + 245 * P9_COW_S, y: 934, s: P9_COW_S };
const STROKE_PALM = { x: 112, y: -120 };
const P9_NUZZLE = 10;

const trellisTornAt = (f: number) => {
  if (f < ag10.from - 4) return 0;
  if (f >= TROT) return 1;
  const base = track(f, [
    [ag10.from - 4, 0],
    [TUGS[0] + 9, 0.3, "out"],
    [TUGS[1] + 9, 0.58, "out"],
    [TUGS[2] + 9, 0.88, "out"],
    [TROT, 0.96],
  ]);
  return clamp(base + 0.05 * cowTug(f, TUGS));
};

type CowRender = { where: "none" | "floor" | "slot"; props: GentleCowProps; mask: number };

const balakFig = (p: XY, flip: boolean) => ({ x: B.x + (flip ? -p.x : p.x) * BS, y: B.y + p.y * BS });
const toBalakFig = (p: XY, flip: boolean) => ({ x: ((p.x - B.x) / BS) * (flip ? -1 : 1), y: (p.y - B.y) / BS });

const cowAt = (f: number): CowRender => {
  if (f >= p9.from - 4) {
    const palm = balakFig(STROKE_PALM, false);
    const pc = f - p9.from;
    return {
      where: "floor",
      mask: 1 - EASE.inOut(clamp((pc - 2) / 10)),
      props: {
        f,
        lifeF: f,
        s: P9_COW_S,
        flip: true,
        action: pc < P9_NUZZLE ? "walk" : "nuzzle",
        actionStart: pc < P9_NUZZLE ? p9.from - 10 : p9.from + P9_NUZZLE,
        prevAction: pc < P9_NUZZLE ? "hidden" : "walk",
        prevActionStart: p9.from - 10,
        path: [
          { f: p9.from - 4, x: P9_FROM.x, y: P9_FROM.y, s: P9_FROM.s },
          { f: p9.from + 16, x: P9_TO.x, y: P9_TO.y, s: P9_TO.s, ease: "out" },
        ],
        turn: track(pc, [
          [0, -0.12],
          [18, -0.04],
        ]),
        target: palm,
        seed: COW_SEED,
      },
    };
  }
  if (f < COW_IN.start) return { where: "none", props: { f, lifeF: f }, mask: 1 };
  if (f < ag10.from - 2) {
    // out of the grove behind him, a quiet walk to the vine (she faces left)
    return {
      where: "floor",
      mask: 1,
      props: {
        f,
        lifeF: f,
        flip: true,
        action: "walk",
        actionStart: COW_IN.start,
        path: [
          { f: COW_IN.start, x: ENTRY_FROM.x, y: ENTRY_FROM.y, s: ENTRY_FROM.s },
          { f: COW_IN.end, x: COW_T.x, y: COW_T.y, s: COW_T.s, ease: "out" },
        ],
        turn: track(f, [
          [COW_IN.start, 0.1],
          [COW_IN.start + 40, 0],
        ]),
        seed: COW_SEED,
      },
    };
  }
  if (f < TROT) {
    const torn = trellisTornAt(f);
    return {
      where: "floor",
      mask: 1,
      props: {
        f,
        lifeF: f,
        x: COW_T.x,
        y: COW_T.y,
        s: COW_T.s,
        flip: true,
        action: "graze",
        actionStart: ag10.from - 2,
        prevAction: "walk",
        prevActionStart: COW_IN.start,
        target: trellisPoint(torn, 0.9),
        tugs: TUGS,
        cucumber: clamp((f - CUKE_AT) / 4),
        seed: COW_SEED,
      },
    };
  }
  if (f < HIDE_AT + 2) {
    // the cut hides her turn: she trots back past him (behind him) and slows behind the clump
    return {
      where: "floor",
      mask: 1,
      props: {
        f,
        lifeF: f,
        action: f < HIDE_AT - 14 ? "trot" : "walk",
        actionStart: f < HIDE_AT - 14 ? TROT : HIDE_AT - 14,
        prevAction: f < HIDE_AT - 14 ? "graze" : "trot",
        prevActionStart: f < HIDE_AT - 14 ? ag10.from : TROT,
        path: [
          { f: TROT, x: COW_T.x + 30, y: COW_T.y - 2, s: 1.22 },
          { f: HIDE_AT, x: HIDE_ON_FLOOR.x, y: HIDE_ON_FLOOR.y, s: HIDE_ON_FLOOR.s, ease: "out" },
        ],
        turn: track(f, [
          [HIDE_AT - 20, 0],
          [HIDE_AT, 0.22],
        ]),
        cucumber: f < TROT + 24 ? 1 : 0,
        chew: true,
        seed: COW_SEED,
      },
    };
  }
  return {
    where: "slot",
    mask: 1,
    props: {
      f,
      lifeF: f,
      x: HIDE.x,
      y: HIDE.y,
      s: HIDE.s ?? 1.05,
      action: "hidden",
      actionStart: HIDE_AT,
      prevAction: "walk",
      prevActionStart: HIDE_AT - 14,
      turn: track(f, [
        [HIDE_AT, 0.22],
        [HIDE_AT + 24, 0],
      ]),
      seed: COW_SEED,
    },
  };
};

/** The screening clump (0.85 plane) as a mask shape, so a floor-plane cow reads as behind it. */
const ClumpMaskShapes: React.FC = () => {
  const { x, y } = HIDE;
  const trunk = (cx: number, base: number, s: number, key: string) => (
    <path key={key} d={`M ${cx - 32 * s} ${base} L ${cx - 15 * s} ${base - 470 * s} L ${cx + 15 * s} ${base - 470 * s} L ${cx + 33 * s} ${base} Z`} />
  );
  return (
    <g fill="#000">
      <path d={`M ${x - 122} ${y - 186} Q ${x - 40} ${y - 204} ${x + 60} ${y - 196} Q ${x + 180} ${y - 206} ${x + 310} ${y - 190} L ${x + 310} ${y + 60} L ${x - 122} ${y + 60} Z`} />
      {trunk(x - 70, y + 4, 1.12, "a")}
      {trunk(x + 52, y + 8, 1.18, "b")}
      {trunk(x + 200, y + 6, 1.12, "d")}
      {trunk(x + 262, y + 4, 1.0, "c")}
    </g>
  );
};

const FloorCow: React.FC<{ r: CowRender; cam: Cam; f: number }> = ({ r, cam, f }) => {
  const a = Math.pow(cam.zoom, 0.85 - 1);
  const o = planeTo({ x: 0, y: 0 }, 0.85, 1, cam);
  const groundL = planeTo({ x: HIDE.x - 40, y: 0 }, 0.85, 1, cam).x;
  const sol = solveGentleCow(r.props);
  return (
    <GhibliLayer depth={1}>
      <GhibliCharFilterDefs f={f} dapple shadeFactor={0.18} bounceColor="#7c9c78" sunColor="#ffe7aa" />
      <defs>
        <filter id="e5r04-clumpsoft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation={3} />
        </filter>
        <mask id="e5r04-clump" maskUnits="userSpaceOnUse" x={-2000} y={-1000} width={7000} height={4000}>
          <rect x={-2000} y={-1000} width={7000} height={4000} fill="#fff" />
          <g opacity={r.mask}>
            <g transform={`translate(${o.x.toFixed(2)} ${o.y.toFixed(2)}) scale(${a.toFixed(5)})`} filter="url(#e5r04-clumpsoft)">
              <ClumpMaskShapes />
            </g>
            <rect x={groundL} y={870} width={4000} height={1200} fill="#000" filter="url(#e5r04-clumpsoft)" />
          </g>
        </mask>
      </defs>
      <g mask="url(#e5r04-clump)">
        <ContactShadow x={sol.x} y={sol.y + 2} rx={175 * sol.s} ry={16 * sol.s} opacity={0.28} />
        <g filter="url(#ghibli-char-ink)">
          <GentleCow {...r.props} />
        </g>
      </g>
    </GhibliLayer>
  );
};

/* ------------------------------------------------------------------ */
/* Haricharan                                                          */
/* ------------------------------------------------------------------ */

const PATH_X = [640, 860, 1060, 1180];
const PATH_Y = [900, 922, 940, 952];
const pathY = (x: number) => {
  if (x <= PATH_X[0]) return PATH_Y[0];
  for (let i = 0; i < PATH_X.length - 1; i++) if (x <= PATH_X[i + 1]) return lerp(PATH_Y[i], PATH_Y[i + 1], (x - PATH_X[i]) / (PATH_X[i + 1] - PATH_X[i]));
  return PATH_Y[PATH_Y.length - 1];
};
const HY = pathY(HX);

const DOOR_BANG = ag11.from; // the door creak SFX sits on AG11 + 0
const HC_IN_DOOR = DOOR_BANG + 1;
const HC_OUT = DOOR_BANG + 6;
const HC_ARRIVE = HC_OUT + 30;
const THRESH_IN = planeTo({ x: DOOR.x + 12, y: DOOR.y, s: DOOR_S }, 0.8, 1, CAMS.wideDoor);
const THRESH_OUT = planeTo({ x: DOOR.x + 12, y: DOOR.y, s: DOOR_S }, 0.8, 1, CAMS.wide33);
const THUMP1 = K.taratari - 13 + 4; // the tap lands about 4 f into "তাড়াতাড়ি বল" (hit = start + 13)
const THUMP2 = ag12.from + 6 - 13; // the AG12 thump lands on AG12 + 6
const TURN = ag12.from + 9;
const STOMP = ag12.from + 18;

const walkBase = { scale: HS, height: HC_CAST.height, seed: HC_CAST.seed, carrySide: 1 as const };
const W_DOOR_OUT: WalkOpts = { ...walkBase, scale: DOOR_S, start: HC_IN_DOOR - 4, dur: HC_OUT - HC_IN_DOOR + 4, fromX: DOOR.x - 14, toX: DOOR.x + 12, startIn: 2, stopIn: 1, kind: "run", bodyTurn: 0.85, rS: 22, rE: 55 };
const W_RUN: WalkOpts = { ...walkBase, start: HC_OUT, dur: HC_ARRIVE - HC_OUT, fromX: THRESH_IN.x, toX: HX, startIn: 4, stopIn: 6, kind: "run", bodyTurn: 0.85, rS: 22, rE: 55 };
const W_STOMP: WalkOpts = { ...walkBase, start: STOMP, dur: 62, fromX: HX, toX: THRESH_OUT.x, startIn: 8, stopIn: 4, kind: "stomp", bodyTurn: -0.85, rS: 8, rE: -24 };

const hcPlace = (f: number): { where: "none" | "door" | "floor"; x: number; y: number; s: number } => {
  if (f < HC_IN_DOOR || f >= p9.from) return { where: "none", x: 0, y: 0, s: HS };
  if (f < HC_OUT) return { where: "door", x: walkTravel(f, W_DOOR_OUT).bodyX, y: DOOR.y, s: DOOR_S };
  const stomping = f >= STOMP;
  const x = stomping ? walkTravel(f, W_STOMP).bodyX : walkTravel(f, W_RUN).bodyX;
  const th = stomping ? THRESH_OUT : THRESH_IN;
  if (x < PATH_X[0]) {
    const k = clamp((x - th.x) / (PATH_X[0] - th.x));
    return { where: "floor", x, y: lerp(th.y, PATH_Y[0], k), s: lerp(th.s, HS, k) };
  }
  return { where: "floor", x, y: pathY(x), s: HS };
};

const io = "inOut" as const;
const HC_KEYS: PoseKey<Pose>[] = [
  { f: -999, ...GESTURES5.angryBrows, ...EP05R_GESTURES.haricharanPoleAcross, bodyTurn: 0.85 },
  // stops short, plants the pole, a quick look into the grove
  { f: HC_ARRIVE + 4, in: 10, ease: io, poleDrop: 1, poleTilt: -4, rS: 10, rE: 18, bodyTurn: 0.3, headTurn: 0.32, eyeX: 0.6, eyeY: 0.1, headNod: 1, lean: 4 },
  // down at the child: "এই বীরু!"
  { f: l4b.from + 10, in: 9, ease: io, headTurn: 0.08, eyeX: 0.25, eyeY: 0.75, headNod: 9, lean: 6, brow: -0.25 },
  // "গরুটা কোন দিকে গেছে": a glance at the grove, back to him
  { f: K.konDike + 8, in: 10, ease: io, headTurn: 0.3, eyeX: 0.6, eyeY: 0.3, headNod: 4 },
  { f: K.konDike + 40, in: 10, ease: io, headTurn: 0.08, eyeX: 0.25, eyeY: 0.75, headNod: 9 },
  // 04c: listening, puzzled-impatient
  { f: l4c.from + 10, in: 12, ease: io, headTilt: 6, browTilt: -0.5, brow: -0.1, lean: 3 },
  // 04d "কী হয়েছে?": head back, incredulous
  { f: l4d.from + 6, in: 8, ease: io, headTilt: 2, headNod: 2, brow: 0.15, browTilt: -0.9, lean: 0 },
  // the jab at the vine: he turns toward it
  { f: K.amar - 4, in: 10, ease: io, bodyTurn: 0.12, headTurn: -0.28, eyeX: -0.6, eyeY: 0.1, headNod: 0 },
  { f: K.gota - 4, in: 12, ease: io, bodyTurn: 0.3, headTurn: 0.1, eyeX: 0.2, eyeY: 0.5, headNod: 5 },
  // "ডগায় ডগায় কচি কচি শশা!" (aggrieved, softer brows)
  { f: K.doga + 4, in: 10, ease: io, brow: 0.35, browTilt: 0.2, headTilt: 7 },
  // the forehead slap: head back a little
  { f: K.hoto + 10, in: 8, ease: io, headNod: -4, headTilt: -3, brow: 0.2, browTilt: -0.4, lid: 0.25 },
  // "শুধু খায়নি...": both hands back on the pole, leaning in
  { f: K.shudhu + 6, in: 12, ease: io, headNod: 7, headTilt: 4, brow: -0.25, browTilt: -0.9, lid: 0.12, lean: 6 },
  // 04e / P7: waits, glaring down
  { f: l4e.from + 10, in: 16, ease: io, lean: 3, headNod: 8, eyeY: 0.75, headTilt: 3 },
  // 04f: bends lower, impatient
  { f: l4f.from + 6, in: 14, ease: io, lean: 11, crouch: 0.14, headNod: 10, eyeY: 0.85, brow: -0.3 },
  // 04g: straightens a little, waiting
  { f: l4g.from + 30, in: 24, ease: io, lean: 5, crouch: 0.04, headNod: 7 },
  // 04h: listening; the brows climb in disbelief
  { f: l4h.from + 60, in: 30, ease: io, brow: 0.12, browTilt: -0.45, lean: 2, headTilt: 5 },
  // 04i: eyes pop, mouth hangs open, rocks back
  { f: l4i.from + 2, in: 6, ease: "backOut", gasp: 0.55, brow: 0.8, browTilt: 0.1, lid: -0.1, lean: -5, headNod: -5, headTilt: 0 },
  { f: l4j.from + 10, in: 14, ease: io, gasp: 0, brow: -0.1, browTilt: -0.8, lid: 0.1, lean: 1, headNod: 6, headTilt: 7 },
  // he follows Balak's palm to the torn vine
  { f: K.oJe + 6, in: 10, ease: io, headTurn: -0.3, eyeX: -0.6, eyeY: 0.2, headNod: 2 },
  { f: K.taApnar + 4, in: 12, ease: io, headTurn: 0.08, eyeX: 0.25, eyeY: 0.75, headNod: 7 },
  // 04k: the anger builds
  { f: K.amiKhobor, in: 20, ease: io, brow: -0.3, browTilt: -0.95, lean: 3, headTilt: 3 },
  // 04l: the explosion
  { f: l4l.from + 4, in: 6, ease: "backOut", lean: -3, headNod: -2, brow: 0.25, browTilt: -0.7, headTilt: -4 },
  { f: K.jottosob, in: 10, ease: io, lean: 1, headNod: 4, brow: -0.3, browTilt: -0.95 },
];
const HC_ACT = makeActing<Pose>(BASE_POSE, HC_KEYS);

/** Weight of the second hand on the pole (Ep05Haricharan twoHand): off while the free hand gestures. */
const twoHandAt = (f: number) => {
  const off1 = ramp(f, K.amar - 12, K.amar - 4) * (1 - ramp(f, K.shudhu + 2, K.shudhu + 12));
  const off2 = ramp(f, l4l.from - 6, l4l.from + 2);
  return clamp(1 - off1 - off2);
};

/** The big-vine arm: the free hand rises wide and holds, then falls (a partial throwUp). */
const vineArm = (f: number) => ramp(f, K.gota + 2, K.gota + 14) * (1 - ramp(f, K.doga - 18, K.doga - 2));
/** The dangling-cucumbers palm (reach, palm up) and the forehead slap (reach to the brow). */
const dogaW = (f: number) => ramp(f, K.doga, K.doga + 10) * (1 - ramp(f, K.hoto - 8, K.hoto + 2));
const slapW = (f: number) => ramp(f, K.hoto + 4, K.hoto + 10) * (1 - ramp(f, K.hoto + 34, K.hoto + 46));
const SLAP_WIN: [number, number] = [K.hoto - 2, K.hoto + 48];

const walkAt = (f: number): Partial<Pose> => {
  if (f >= W_DOOR_OUT.start && f < HC_OUT) return walkPose(f, W_DOOR_OUT);
  if (f >= HC_OUT && f <= HC_ARRIVE + 2) return walkPose(f, W_RUN);
  if (f >= STOMP) return walkPose(f, W_STOMP);
  return {};
};

const hcAct = (f: number): Partial<Pose> => {
  let k: Pose = HC_ACT(f);
  k = { ...k, ...walkAt(f) };
  k.jab = -jabPulse(f, K.amar, 20, 1);
  k.throwUp = -Math.max(0.72 * vineArm(f), throwUpPulse(f, l4l.from + 4, 12), 0.7 * throwUpPulse(f, K.okalati + 2, 8));
  const rw = dogaW(f) + slapW(f);
  k.reach = -clamp(rw);
  k.reachUp = dogaW(f) > slapW(f) ? 1 : 0;
  if (rw > 0.01) k.lHand = dogaW(f) > slapW(f) ? "cup" : "open";
  k.headTurn += puppetHeadShake(f, K.shudhu + 34, 30, 0.14) + puppetHeadShake(f, K.oKiAr + 30, 34, 0.1) + puppetHeadShake(f, K.okalati + 18, 28, 0.18) + puppetHeadShake(f, K.jottosob + 4, 40, 0.2);
  for (const t of [THUMP1, THUMP2]) {
    const th = bambooThump(f, t);
    k.poleLift += th.poleLift;
    k.lean += th.dLean;
    k.bodyY += th.dY;
    k.rS += th.dS;
  }
  if (f >= TURN) {
    const u = clamp((f - TURN) / 12);
    k.bodyTurn = turnBody(f, TURN, 12, 0.3, -0.85);
    k.headTurn = lerp(k.headTurn, 0, u);
    k.headTilt = lerp(k.headTilt, 2, u);
    k.poleDrop = clamp(1 - (f - TURN) / 10);
    k.poleTilt = lerp(-4, -14, u);
    k.eyeY = lerp(k.eyeY, 0.1, u);
    k.lean = lerp(k.lean, 0, u);
    k.crouch = 0;
  }
  if (f >= STOMP) k = { ...k, ...walkAt(f) };
  return k;
};

const hcRms = (f: number) => ep05rRoleRms(SCENE_ID, "haricharan", f);
const hcBreath = (f: number) =>
  f < HC_ARRIVE + 50 ? 2.5 : f < l4d.from ? lerp(2.5, 2.1, ramp(f, HC_ARRIVE + 50, l4d.from)) : f < l4i.from ? 1.9 : f < l4l.from ? 2.1 : 2.4;

/** Draws its child function at its own render time (after siblings that fill capture objects). */
const Late: React.FC<{ draw: () => React.ReactNode }> = ({ draw }) => <>{draw()}</>;

const Haricharan: React.FC<{ f: number; x: number; y: number; s: number; light: Lighting; cap: { a: PuppetAnchors | null } }> = ({ f, x, y, s, light, cap }) => {
  const slap = f >= SLAP_WIN[0] && f < SLAP_WIN[1];
  const head: { a: PuppetAnchors | null } = { a: null };
  const chest = (fr: number) => ({ x: x + 78 * s, y: y - 228 * s + 5 * s * Math.sin((fr - K.doga) * 0.33) });
  const reachAt = (fr: number) => {
    if (fr < K.hoto) return chest(fr);
    const h = head.a?.head;
    return h ? { x: h.x + 14 * s, y: h.y - 12 * s } : { x: x + 20 * s, y: y - 340 * s };
  };
  const common = {
    f,
    lifeF: f,
    x,
    y,
    scale: s,
    light,
    mouth: (fr: number) => mouthFromRms(hcRms(fr), fr),
    talk: (fr: number) => hcRms(fr),
    breathRate: hcBreath(f),
    pointAt: () => ({ x: 330, y: 770 }),
    pointReach: 0.88,
  };
  return (
    <>
      {slap && (
        <g style={{ display: "none" }} aria-hidden>
          <Puppet cast={HC_CAST} {...common} acting={(fr) => ({ ...hcAct(fr), reach: 0 })} anchors={(a) => (head.a = a)} />
        </g>
      )}
      <Ep05Haricharan {...common} acting={hcAct} twoHand={twoHandAt} reachAt={reachAt} reachExact anchors={(a) => (cap.a = a)} />
    </>
  );
};

/* ------------------------------------------------------------------ */
/* Balak                                                               */
/* ------------------------------------------------------------------ */

const PEB0 = -30; // first pebble placed at PEB0 + 38
const PEB_END = PEB0 + 4 * 60; // four pebbles, the hand over the pile
const LOOKUP_AT = HC_ARRIVE - 4;
const P7_START = p7.from - 14; // the hand travels to the pile (handsTo, 14 f)
const P7_PICK = P7_START + 18;
const P7_PLACE = P7_PICK + 18;
const P7_BACK = p7.to + 2;
const PALM_4H = p8.to + 2;
const AMI_4H = K.ami4h - 4;
const PALM_4J = l4j.from + 2;
const TRELLIS_4J = K.oJe - 4;
const LAP_4J = K.taApnar + 4;
const WATCH = ag12.from + 12;

const palmOn = (p: XY) => ({ x: p.x - 4, y: p.y - 12 });
const P7_PILE = palmOn(PEBBLE_PILE);
const P7_SLOT = palmOn(pebbleSlot(4));
/** The open palm toward the bamboo (figure coords, flipped): aimed at the pole at his new stop. */
const TOWARD_POLE = toBalakFig({ x: HX + 60, y: 800 }, true);
const TOWARD_HIM = { x: 170, y: -150 };
const TOWARD_VINE = { x: 215, y: -95 };

const arc = (a: XY, b: XY, t: number, lift: number) => {
  const u = EASE.inOut(clamp(t));
  return { x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) - lift * Math.sin(u * Math.PI) };
};

const EXPR: Array<[number, SeatedExpression]> = [
  [0, "serene"],
  [l4e.from - 10, "thoughtful"],
  [K.na, "serene"],
  [l4j.from, "compassionate"],
];
const exprAt = (f: number) => {
  let i = 0;
  for (let k = 0; k < EXPR.length; k++) if (f >= EXPR[k][0]) i = k;
  return { expression: EXPR[i][1], prevExpression: EXPR[Math.max(0, i - 1)][1], expressionStart: EXPR[i][0] };
};

/** +1 = toward the side he faces (screen-left while flipped, toward Haricharan); -1 = behind him (screen-right). */
const lookAt = (f: number) =>
  track(f, [
    [COW_IN.start + 50, 0],
    [COW_IN.start + 64, 0.5],
    [ag10.from - 6, 0.55],
    [TROT + 4, -0.7, "out"],
    [HIDE_AT - 12, -0.65],
    [HIDE_AT - 2, 0.05],
    [DOOR_BANG + 2, 0.05],
    [DOOR_BANG + 8, 0.6, "out"],
    [LOOKUP_AT, 0.35],
    [l4e.from - 6, 0.35],
    [l4e.from + 8, 0.15],
    [WATCH, 0.3],
    [WATCH + 14, 0.6],
  ]);
const eyesDownAt = (f: number) =>
  track(f, [
    [HIDE_AT - 4, 0],
    [HIDE_AT + 4, 0.5],
    [DOOR_BANG, 0.5],
    [DOOR_BANG + 5, 0],
    [l4e.from - 6, 0],
    [l4e.from + 10, 0.35],
    [l4f.from, 0.35],
    [l4f.from + 12, 0],
    [l4g.from - 14, 0],
    [l4g.from + 4, 0.6],
    [K.satya - 6, 0.6],
    [K.satya + 10, 0],
    [K.na - 2, 0],
    [K.na + 14, 0.18],
    [p8.to, 0.18],
    [p8.to + 8, 0],
  ]);
const smileAt = (f: number) =>
  track(f, [
    [0, 0.22],
    [COW_IN.start + 60, 0.22],
    [COW_IN.start + 76, 0.38],
    [DOOR_BANG, 0.38],
    [DOOR_BANG + 6, 0.12],
    [K.na, 0.12],
    [K.na + 16, 0.26],
    [K.amiKhobor, 0.26],
    [K.amiKhobor + 18, 0.42],
    [WATCH, 0.3],
  ]);

const balakState = (f: number): Partial<SeatedChildProps> & { flip: boolean } => {
  if (f >= p9.from) return { flip: false, pose: "strokeCow", prevPose: "sitCross", poseStart: p9.from, prevPoseStart: WATCH };
  const flip = true;
  if (f < PEB_END) return { flip, pose: "playPebbles", poseStart: PEB0 };
  if (f < LOOKUP_AT) return { flip, pose: "sitCross", prevPose: "playPebbles", prevPoseStart: PEB0, poseStart: PEB_END };
  if (f < l4e.from - 6) return { flip, pose: "lookUp", prevPose: "sitCross", prevPoseStart: PEB_END, poseStart: LOOKUP_AT };
  const hands = {
    handTargets: { near: f < P7_PICK ? P7_PILE : arc(P7_PILE, P7_SLOT, (f - P7_PICK) / (P7_PLACE - P7_PICK), 9) },
    handShapes: { near: (f >= P7_PICK - 4 && f < P7_PLACE + 2 ? "grip" : "open") as "grip" | "open" },
  };
  if (f < P7_START) return { flip, pose: "sitCross", prevPose: "lookUp", prevPoseStart: LOOKUP_AT, poseStart: l4e.from - 6 };
  if (f < P7_BACK) return { flip, pose: "handsTo", prevPose: "sitCross", prevPoseStart: l4e.from - 6, poseStart: P7_START, ...hands };
  if (f < l4g.from - 16) return { flip, pose: "lookUp", prevPose: "handsTo", prevPoseStart: P7_START, poseStart: P7_BACK, ...hands };
  if (f < PALM_4H) return { flip, pose: "sitCross", prevPose: "lookUp", prevPoseStart: P7_BACK, poseStart: l4g.from - 16 };
  if (f < AMI_4H) return { flip, pose: "pointIn", prevPose: "sitCross", prevPoseStart: l4g.from - 16, poseStart: PALM_4H, pointAt: TOWARD_POLE };
  if (f < PALM_4J) return { flip, pose: "lookUp", prevPose: "pointIn", prevPoseStart: PALM_4H, poseStart: AMI_4H, pointAt: TOWARD_POLE };
  if (f < LAP_4J) {
    const pa = f < TRELLIS_4J ? TOWARD_HIM : arc(TOWARD_HIM, TOWARD_VINE, (f - TRELLIS_4J) / 16, 10);
    return { flip, pose: "pointIn", prevPose: "lookUp", prevPoseStart: AMI_4H, poseStart: PALM_4J, pointAt: pa };
  }
  if (f < WATCH) return { flip, pose: "lookUp", prevPose: "pointIn", prevPoseStart: PALM_4J, poseStart: LAP_4J, pointAt: TOWARD_VINE, headShake: K.oKiAr + 4 };
  return { flip, pose: "sitCross", prevPose: "lookUp", prevPoseStart: LAP_4J, poseStart: WATCH };
};

/** Pebbles on the ground: four laid by the first session, the fifth set down in P7. */
const pebblesT = (f: number) => (f < P7_PICK ? clamp(f - PEB0, -1, 239) : f < P7_PLACE + 2 ? 256 : 278);

/* ------------------------------------------------------------------ */
/* The grove set (fine-tune 2026-11-28)                                */
/* ------------------------------------------------------------------ */
/*
 * The director: "the banana garden and the front grass field look badly placed". The shared GhibliKachariSet grove
 * draws evenly spaced banana rows on one base line and a floor plate with a hard top edge that, in the close shots,
 * runs straight behind the people. This scene now builds its own grove from the same painted parts, back to front:
 *   0.15 sky, 0.3 a few birds, 0.35 far tree line (shared layers);
 *   0.5  far banana row: small, hazy and paler; 0.65 middle row; both staggered, overlapping, with gaps;
 *   0.72 haze; 0.8 the kachari back wall and door (shared), then the house garden: jaba, marigolds, a kolshi, a doel;
 *   0.85 near row behind the cow's hiding place, the cow, the two screening clumps (unchanged, the mask matches),
 *        a red-whiskered bulbul on a leaf stalk;
 *   1    the floor: one receding plane (a squashed, hazier back band feathering into a full-size near band, no hard
 *        edge), a worn earth patch and path where people walk and stand, tufts and wildflowers, the trellis, a bhant
 *        shrub in flower beside Balak, sparrows; then the people; then tufts over their feet and two butterflies that
 *        drift in and settle on the flowers beside him (never orbiting him, no glow);
 *   1.3  blurred grass at the bottom corners of the frame.
 * Every ground band has a feathered top and a haze tint that grows with distance, so each plane melts into the one
 * behind it. Everything alive runs on the background clock (slowed in the inner-voice windows).
 */

const PLATE_BANANA = "images/ghibli_ep05/banana_clump_sketch.png";
const PLATE_BANANA_YOUNG = "images/ghibli_ep04/banana_clump_pond_sketch.png";
const PLATE_JABA = "images/ghibli_ep03/tree_jaba_sketch.png";
const PLATE_FLOOR = "images/ghibli_ep05/yard_earth_floor_sketch.png"; // grass and a trodden strip; the grove plate has giant leaves
const PRELOAD = [...EP05_GHIBLI_PRELOAD, PLATE_BANANA_YOUNG, PLATE_JABA] as const;

const n1 = (v: number) => v.toFixed(1);

/** A slow gust that rolls across the grove from left to right (0..1): the leaves lean together, then settle. */
const gustAt = (f: number, x: number) => {
  const w = Math.sin(f * 0.011 - x * 0.0011);
  return w > 0 ? w * w * w : 0;
};

interface ClumpSpec {
  x: number;
  y: number;
  h: number;
  young?: boolean;
  flip?: boolean;
  seed: number;
}

/** One banana clump, swaying from its base (the base stays planted), with its contact shadow. */
const Clump: React.FC<ClumpSpec & { f: number; gust?: boolean; shadow?: number; pivot?: number }> = ({ x, y, h, young, flip, seed, f, gust = true, shadow = 0.24, pivot = 0 }) => {
  const sway = 0.9 * Math.sin(f * 0.026 + seed) + 0.45 * noise1(f * 0.02, 100 + seed) + (gust ? 1.3 * gustAt(f, x) : 0);
  const file = young ? PLATE_BANANA_YOUNG : PLATE_BANANA;
  const anchor = young ? A04.banana_clump_pond_sketch : A05.banana_clump_sketch;
  return (
    <g>
      <ContactShadow x={x} y={y} rx={h * (young ? 0.28 : 0.16)} ry={h * 0.022} opacity={shadow} />
      <g transform={`translate(${n1(x)} ${n1(y)}) scale(${flip ? -1 : 1} 1) rotate(${sway.toFixed(2)} 0 ${n1(-h * pivot)}) translate(${n1(-x)} ${n1(-y)})`}>
        <GhibliCutout file={file} anchor={anchor} x={x} y={y} targetHeight={h} />
      </g>
    </g>
  );
};

/** Desaturate and veil toward the warm haze colour by `a` (aerial perspective for a whole row). */
const HazeFilter: React.FC<{ id: string; a: number; sat: number }> = ({ id, a, sat }) => (
  <filter id={id} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
    <feColorMatrix type="saturate" values={String(sat)} />
    <feColorMatrix type="matrix" values={`${1 - a} 0 0 0 ${(a * 0.93).toFixed(3)} 0 ${1 - a} 0 0 ${(a * 0.88).toFixed(3)} 0 0 ${1 - a} 0 ${(a * 0.72).toFixed(3)} 0 0 0 1 0`} />
  </filter>
);

/**
 * A strip of painted ground: the grove floor plate in mirrored tiles (no visible seams), squashed vertically by the
 * band height (far bands squash more, so the texture recedes), a feathered top edge (and optionally a feathered left
 * edge) so the band melts into the plane behind, and a haze tint.
 */
const GroundBand: React.FC<{
  id: string;
  x0: number;
  x1: number;
  top: number;
  feather: number;
  bottom: number;
  tileW: number;
  shift?: number;
  tint?: string;
  tintA?: number;
  leftFeather?: number;
}> = ({ id, x0, x1, top, feather, bottom, tileW, shift = 0, tint = "#d9cf9c", tintA = 0, leftFeather = 0 }) => {
  const n = Math.ceil((x1 - x0 + shift) / tileW) + 1;
  const h = bottom - top;
  const W = x1 - x0;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-gy`} gradientUnits="userSpaceOnUse" x1={0} y1={top} x2={0} y2={top + feather}>
          <stop offset="0" stopColor="#fff" stopOpacity={0} />
          <stop offset="0.55" stopColor="#fff" stopOpacity={0.7} />
          <stop offset="1" stopColor="#fff" stopOpacity={1} />
        </linearGradient>
        <mask id={`${id}-my`} maskUnits="userSpaceOnUse" x={x0} y={top} width={W} height={h}>
          <rect x={x0} y={top} width={W} height={h} fill={`url(#${id}-gy)`} />
        </mask>
        {leftFeather > 0 && (
          <>
            <linearGradient id={`${id}-gx`} gradientUnits="userSpaceOnUse" x1={x0} y1={0} x2={x0 + leftFeather} y2={0}>
              <stop offset="0" stopColor="#fff" stopOpacity={0} />
              <stop offset="1" stopColor="#fff" stopOpacity={1} />
            </linearGradient>
            <mask id={`${id}-mx`} maskUnits="userSpaceOnUse" x={x0} y={top} width={W} height={h}>
              <rect x={x0} y={top} width={W} height={h} fill={`url(#${id}-gx)`} />
            </mask>
          </>
        )}
      </defs>
      <g mask={`url(#${id}-my)`}>
        <g mask={leftFeather > 0 ? `url(#${id}-mx)` : undefined}>
          {Array.from({ length: n }, (_, i) => {
            const tx = x0 - shift + i * tileW;
            const flip = i % 2 === 1;
            return (
              <image
                key={i}
                href={staticFile(PLATE_FLOOR)}
                x={flip ? -(tx + tileW) : tx}
                y={top}
                width={tileW + 1}
                height={h}
                preserveAspectRatio="none"
                transform={flip ? "scale(-1 1)" : undefined}
              />
            );
          })}
          {tintA > 0 && <rect x={x0} y={top} width={W} height={h} fill={tint} opacity={tintA} />}
        </g>
      </g>
    </g>
  );
};

/** A deterministic, staggered banana row: irregular spacing, heights, base lines, plants young and old. */
const bananaRow = (o: { x0: number; x1: number; step: number; h: [number, number]; y: [number, number]; oldEvery: number; seed: number }): ClumpSpec[] => {
  const out: ClumpSpec[] = [];
  let x = o.x0;
  let i = 0;
  while (x < o.x1) {
    const r1 = hash(o.seed + i * 3.17);
    const r2 = hash(o.seed * 1.7 + i * 5.31);
    const r3 = hash(o.seed * 2.3 + i * 7.77);
    out.push({
      x,
      y: lerp(o.y[0], o.y[1], r2),
      h: lerp(o.h[0], o.h[1], r1),
      young: i % o.oldEvery !== 1,
      flip: r3 > 0.5,
      seed: o.seed + i,
    });
    x += o.step * (0.65 + 0.7 * r3);
    i++;
  }
  // far ones first (smaller base y = further away) so nearer plants overlap them
  return out.sort((a, b) => a.y - b.y);
};

const FAR_ROW = bananaRow({ x0: -1750, x1: 3800, step: 250, h: [290, 400], y: [808, 836], oldEvery: 5, seed: 610 });
const MID_ROW = bananaRow({ x0: -1550, x1: 3650, step: 330, h: [430, 590], y: [846, 876], oldEvery: 3, seed: 720 });
/** Near row behind the cow's hiding place (0.85): staggered, flowering plants at 1390 and 2240. */
const NEAR_ROW: ClumpSpec[] = [
  { x: 1150, y: 880, h: 600, young: true, seed: 301 },
  { x: 2650, y: 880, h: 690, young: true, flip: true, seed: 305 },
  { x: 1900, y: 884, h: 700, young: true, seed: 303 },
  { x: 1390, y: 892, h: 760, flip: true, seed: 302 },
  { x: 3080, y: 890, h: 760, seed: 306 },
  { x: 2240, y: 896, h: 800, flip: true, seed: 304 },
];
/** The cow-screening clumps (unchanged from the shared set, so ClumpMaskShapes still matches them). */
const SCREEN_ROW: ClumpSpec[] = [
  { x: HIDE.x - 42, y: HIDE.y + 12, h: 810, seed: 410 },
  { x: HIDE.x + 215, y: HIDE.y + 10, h: 760, flip: true, seed: 412 },
];

/* ---- small painted life (watercolour fills, thin warm ink) ---- */

/** A marigold (গাঁদা) bush: a ferny dark-green mound with orange and yellow pompoms. */
const Marigolds: React.FC<{ x: number; y: number; s?: number; f: number; seed: number }> = ({ x, y, s = 1, f, seed }) => {
  const sway = Math.sin(f * 0.04 + seed) * 1.2;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s}) rotate(${sway.toFixed(2)} 0 0)`}>
      <ellipse cx={0} cy={1} rx={38} ry={6} fill="#2e3a1c" opacity={0.25} />
      {Array.from({ length: 22 }, (_, i) => {
        const h1 = hash(seed + i * 2.3);
        const h2 = hash(seed * 1.3 + i * 4.1);
        const lx = (h1 - 0.5) * 64;
        const ly = -6 - h2 * 34 + Math.abs(lx) * 0.25;
        return <ellipse key={i} cx={n1(lx)} cy={n1(ly)} rx={7} ry={3.2} fill={["#3f6a2e", "#4f7d36", "#5c8b3e"][i % 3]} transform={`rotate(${n1((h1 - 0.5) * 120)} ${n1(lx)} ${n1(ly)})`} />;
      })}
      {Array.from({ length: 8 }, (_, i) => {
        const h1 = hash(seed * 2.1 + i * 3.9);
        const h2 = hash(seed * 0.7 + i * 6.3);
        const px = (h1 - 0.5) * 56;
        const py = -22 - h2 * 22 + Math.abs(px) * 0.3;
        const col = h2 > 0.45 ? "#f08a1c" : "#f6c22e";
        return (
          <g key={`m${i}`}>
            <circle cx={n1(px)} cy={n1(py)} r={6.2} fill={col} stroke={GHIBLI_INK} strokeWidth={0.6} strokeOpacity={0.45} />
            <circle cx={n1(px - 1.5)} cy={n1(py - 1.8)} r={3} fill="#fff0b0" opacity={0.45} />
            <path d={`M ${n1(px - 4)} ${n1(py + 1)} q 4 2.5 8 0`} stroke="#9a4a10" strokeWidth={0.7} fill="none" opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

/** Bhant (ভাঁট, Clerodendrum): a wild shrub of big heart leaves and a dome of white, pink-eyed florets. */
const BHANT_H = 104;
const Bhant: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 3 }) => {
  const sway = Math.sin(f * 0.035 + seed) * 1.3 + 0.8 * noise1(f * 0.02, seed);
  const leaf = (lx: number, ly: number, r: number, rot: number, col: string, key: string) => (
    <g key={key} transform={`translate(${n1(lx)} ${n1(ly)}) rotate(${n1(rot)})`}>
      <path d={`M 0 0 C ${n1(-r)} ${n1(-r * 0.2)} ${n1(-r * 0.8)} ${n1(-r * 1.3)} 0 ${n1(-r * 1.7)} C ${n1(r * 0.8)} ${n1(-r * 1.3)} ${n1(r)} ${n1(-r * 0.2)} 0 0 Z`} fill={col} stroke={GHIBLI_INK} strokeWidth={0.6} strokeOpacity={0.5} />
      <path d={`M 0 0 L 0 ${n1(-r * 1.55)}`} stroke="#2f4a22" strokeWidth={0.6} opacity={0.5} />
    </g>
  );
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s})`}>
      <ellipse cx={0} cy={1} rx={46} ry={6} fill="#26301a" opacity={0.22} />
      <g transform={`rotate(${sway.toFixed(2)} 0 0)`}>
        <path d={`M -6 0 Q -10 -50 2 -${BHANT_H - 10}`} stroke="#5b6b34" strokeWidth={2.4} fill="none" />
        <path d="M 4 0 Q 16 -40 26 -66" stroke="#5b6b34" strokeWidth={1.8} fill="none" />
        <path d="M -2 0 Q -24 -30 -34 -54" stroke="#5b6b34" strokeWidth={1.8} fill="none" />
        {leaf(-30, -40, 15, -55, "#4e7a36", "a")}
        {leaf(26, -52, 16, 50, "#5a8a3c", "b")}
        {leaf(-12, -62, 17, -25, "#628f40", "c")}
        {leaf(14, -74, 15, 30, "#4a7334", "d")}
        {leaf(-4, -20, 18, -80, "#557f39", "e")}
        {leaf(6, -24, 18, 78, "#4b7636", "f")}
        {/* the flower dome */}
        {Array.from({ length: 19 }, (_, i) => {
          const a = (i / 19) * Math.PI * 2 * 2.6;
          const r = 4 + (i % 7) * 2.6;
          const fx = 2 + Math.cos(a) * r;
          const fy = -BHANT_H + Math.sin(a) * r * 0.55 - (i % 3) * 1.2;
          return (
            <g key={i}>
              {[0, 1, 2, 3, 4].map((q) => (
                <ellipse key={q} cx={n1(fx + Math.cos(q * 1.257) * 2.6)} cy={n1(fy + Math.sin(q * 1.257) * 2.2)} rx={2.1} ry={1.4} fill="#fbf6ee" stroke="#8a6a70" strokeWidth={0.25} />
              ))}
              <circle cx={n1(fx)} cy={n1(fy)} r={1} fill="#c9708a" />
            </g>
          );
        })}
      </g>
    </g>
  );
};
/** Top of the bhant's flower dome (where a butterfly lands), at the shrub's sway rest. */
const bhantTop = (x: number, y: number, s: number) => ({ x: x + 2 * s, y: y - (BHANT_H + 3) * s });

/** A few small yellow wildflowers (a landing place). */
const Weeds: React.FC<{ x: number; y: number; s?: number; f: number; seed: number }> = ({ x, y, s = 1, f, seed }) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${s})`}>
    {Array.from({ length: 6 }, (_, i) => {
      const h1 = hash(seed + i * 3.3);
      const sx = (i - 2.5) * 6 + (h1 - 0.5) * 4;
      const top = -18 - h1 * 16;
      const sw = Math.sin(f * 0.05 + i + seed) * 1.2;
      return (
        <g key={i}>
          <path d={`M ${n1(sx)} 0 Q ${n1(sx + sw)} ${n1(top * 0.5)} ${n1(sx + sw * 1.5)} ${n1(top)}`} stroke="#5f7b3a" strokeWidth={1} fill="none" />
          <ellipse cx={n1(sx - 3)} cy={n1(top * 0.45)} rx={4} ry={1.6} fill="#5f8a42" transform={`rotate(-30 ${n1(sx - 3)} ${n1(top * 0.45)})`} />
          {[0, 1, 2, 3, 4].map((q) => (
            <ellipse key={q} cx={n1(sx + sw * 1.5 + Math.cos(q * 1.257) * 2.4)} cy={n1(top + Math.sin(q * 1.257) * 1.6)} rx={2} ry={1.3} fill={i % 3 === 0 ? "#f8f4e8" : "#f2c83e"} />
          ))}
          <circle cx={n1(sx + sw * 1.5)} cy={n1(top)} r={1} fill="#b0702a" />
        </g>
      );
    })}
  </g>
);

/**
 * Doel (দোয়েল, oriental magpie-robin): glossy black hood and back, white belly and wing bar, tail cocked. Real size
 * at s = 1 (about 20 cm; 2.3 px per cm, the VillageLife scale). `sing` 0..1 opens the beak and raises the tail.
 * `fly` 0..1 takes it off along (x, y) -> `to`, flapping.
 */
const Doel: React.FC<{ x: number; y: number; s?: number; lifeF: number; flip?: boolean; sing?: number; fly?: number; to?: XY; seed?: number }> = ({ x, y, s = 1, lifeF, flip, sing = 0, fly = 0, to, seed = 1 }) => {
  const k = s * 1.0;
  const flying = fly > 0.001 && to;
  const u = EASE.in(clamp(fly));
  const px = flying ? lerp(x, to!.x, u) : x;
  const py = flying ? lerp(y, to!.y, u) - Math.sin(u * Math.PI) * 30 * s : y;
  if (flying && u >= 0.999) return null;
  // perched life: tail flicks, head turns, a little bob
  const flick = Math.max(0, Math.sin(lifeF * 0.09 + seed)) ** 6;
  const tail = -38 - 22 * flick - 18 * sing;
  const look = Math.round(noise1(lifeF * 0.03, seed) * 2) * 0.1;
  const bob = Math.sin(lifeF * 0.2 + seed) * 0.4;
  const flap = Math.sin(lifeF * 1.3);
  const face = (flip ? -1 : 1) * (flying && to ? Math.sign(to.x - x) || 1 : 1);
  return (
    <g transform={`translate(${n1(px)} ${n1(py + bob)}) scale(${(face * k).toFixed(3)} ${k.toFixed(3)})`} opacity={flying ? 1 - clamp((u - 0.8) / 0.2) : 1}>
      {!flying && (
        <g stroke="#4a3a30" strokeWidth={0.9} strokeLinecap="round">
          <path d="M -1.5 -8 L -2.5 0" />
          <path d="M 2 -8 L 2 0" />
        </g>
      )}
      <g transform={`rotate(${flying ? -4 : tail} -10 -13)`}>
        <path d="M -10 -15 L -34 -18 L -35 -12 L -10 -11 Z" fill="#1d1a19" stroke={GHIBLI_INK} strokeWidth={0.5} />
        <path d="M -24 -16.5 L -34 -17.5 L -34.5 -14.5 L -24 -14 Z" fill="#f2efe6" opacity={0.85} />
      </g>
      <ellipse cx={0} cy={-15} rx={13} ry={8} transform="rotate(-18 0 -15)" fill="#1f1c1b" stroke={GHIBLI_INK} strokeWidth={0.6} />
      <ellipse cx={3} cy={-11.5} rx={9} ry={4.6} transform="rotate(-12 3 -11.5)" fill="#f3f0e8" />
      {flying ? (
        <>
          <path d={`M -2 -18 Q -8 ${n1(-30 - flap * 14)} -18 ${n1(-24 - flap * 22)} L -6 -16 Z`} fill="#1f1c1b" />
          <path d={`M -9 ${n1(-25 - flap * 18)} L -14 ${n1(-24 - flap * 20)}`} stroke="#f2efe6" strokeWidth={2.2} />
        </>
      ) : (
        <path d="M -9 -16 Q -2 -20 6 -17" stroke="#f2efe6" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      )}
      <g transform={`rotate(${n1(look * 60)} 10 -22)`}>
        <circle cx={11} cy={-23} r={6} fill="#1f1c1b" stroke={GHIBLI_INK} strokeWidth={0.6} />
        <circle cx={13.2} cy={-24.2} r={0.9} fill="#e8e2d6" />
        <path d={`M 16 ${n1(-24 - 1.4 * sing)} L 21.5 -23 L 16 ${n1(-22 + 1.4 * sing)} Z`} fill="#2a2421" />
      </g>
    </g>
  );
};

/** Red-whiskered bulbul (বুলবুলি) perched on a banana leaf stalk: black crest, white cheek, red whisker and vent. */
const Bulbul: React.FC<{ x: number; y: number; s?: number; lifeF: number; flip?: boolean; seed?: number }> = ({ x, y, s = 1, lifeF, flip, seed = 2 }) => {
  const bob = Math.sin(lifeF * 0.16 + seed) * 0.5;
  const turn = noise1(lifeF * 0.025, seed) > 0.15 ? 1 : -1; // looks this way, then that
  const tail = Math.max(0, Math.sin(lifeF * 0.07 + seed)) ** 8 * 10;
  return (
    <g transform={`translate(${n1(x)} ${n1(y + bob)}) scale(${n1((flip ? -1 : 1) * s * turn)} ${n1(s)})`}>
      <g stroke="#4a3a30" strokeWidth={0.9} strokeLinecap="round">
        <path d="M -1 -7 L -2 0" />
        <path d="M 2 -7 L 2 0" />
      </g>
      <g transform={`rotate(${n1(58 - tail)} -9 -12)`}>
        <path d="M -9 -14 L -30 -15 L -30 -9 L -9 -10 Z" fill="#6a4e36" stroke={GHIBLI_INK} strokeWidth={0.5} />
      </g>
      <ellipse cx={0} cy={-13} rx={11} ry={7} transform="rotate(-24 0 -13)" fill="#7b5c3e" stroke={GHIBLI_INK} strokeWidth={0.6} />
      <ellipse cx={3} cy={-10} rx={7} ry={4} fill="#efe8da" />
      <ellipse cx={-6} cy={-7.5} rx={3} ry={1.8} fill="#c8322a" />
      <circle cx={9} cy={-21} r={5.2} fill="#231d19" stroke={GHIBLI_INK} strokeWidth={0.5} />
      <path d="M 6 -25 L 8 -33 L 12 -25 Z" fill="#231d19" />
      <ellipse cx={10} cy={-18.5} rx={2.8} ry={2} fill="#f4efe4" />
      <circle cx={12.4} cy={-21.5} r={1.1} fill="#c8322a" />
      <circle cx={11} cy={-22.6} r={0.7} fill="#e8e2d6" />
      <path d="M 14 -22 L 18 -21 L 14 -20 Z" fill="#2a2421" />
    </g>
  );
};

/**
 * A butterfly that drifts in, settles on a flower, basks with slow wing beats, then drifts away the way it came
 * (one cycle every `period` frames of the background clock). It never circles anything and has no glow.
 */
const BUTTERFLY_KINDS = [
  { wing: "#f2d23e", hind: "#efc634", edge: "#3a2a12" }, // grass yellow
  { wing: "#e98f38", hind: "#e4842e", edge: "#2a1a10" }, // plain tiger
  { wing: "#f7f3e6", hind: "#efe9d8", edge: "#5a4a3a" }, // cabbage white
];
const DriftButterfly: React.FC<{ lifeF: number; land: XY; from: XY; away: XY; period: number; offset: number; s?: number; kind: number; leaveAt?: number }> = ({
  lifeF,
  land,
  from,
  away,
  period,
  offset,
  s = 1,
  kind,
  leaveAt,
}) => {
  const IN = 120;
  const OUT = 80;
  const restEnd = period - OUT - 30;
  const phase = (lf: number) => (((lf + offset) % period) + period) % period;
  let t = phase(lifeF);
  if (leaveAt !== undefined && lifeF >= leaveAt) {
    // disturbed (the cow comes): if it was resting it takes off now; if it was on the wing it is simply gone
    const t0 = phase(leaveAt);
    if (t0 < IN || t0 >= restEnd) return null;
    t = restEnd + (lifeF - leaveAt);
  }
  if (t > restEnd + OUT) return null; // away, out of sight
  let x: number;
  let y: number;
  let open: number;
  let face = 1;
  if (t < IN) {
    const u = t / IN;
    const e = EASE.inOut(u);
    const wander = (1 - e) * 26 * s;
    x = lerp(from.x, land.x, e) + Math.sin(t * 0.11 + kind) * wander;
    y = lerp(from.y, land.y - 3 * s, e) + Math.cos(t * 0.07 + kind) * wander * 0.6 - Math.abs(Math.sin(t * 0.34)) * 5 * s * (1 - e);
    open = u > 0.93 ? 0.6 : Math.abs(Math.sin(t * 0.8 + kind));
    face = from.x > land.x ? -1 : 1;
  } else if (t < restEnd) {
    x = land.x;
    y = land.y - 3 * s;
    const r = t - IN;
    // slow basking beats with a few still, half-open holds
    open = 0.5 + 0.42 * Math.sin(r * 0.07 + kind) * (noise1(r * 0.02, kind + 9) > -0.2 ? 1 : 0.2);
    face = from.x > land.x ? -1 : 1;
  } else {
    const u = (t - restEnd) / OUT;
    const e = EASE.in(u);
    x = lerp(land.x, away.x, e) + Math.sin(t * 0.12 + kind) * 18 * s * e;
    y = lerp(land.y - 3 * s, away.y, e) - Math.abs(Math.sin(t * 0.36)) * 5 * s;
    open = Math.abs(Math.sin(t * 0.85 + kind));
    face = away.x > land.x ? 1 : -1;
  }
  const K = BUTTERFLY_KINDS[kind % BUTTERFLY_KINDS.length];
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(s * face)} ${n1(s)})`} pointerEvents="none">
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`scale(${(sd * (0.2 + 0.8 * open)).toFixed(3)} 1)`}>
          <path d="M 0 0 C 3 -9 11 -10 11 -4 C 11 -1 6 1 0 0 Z" fill={K.wing} stroke={K.edge} strokeWidth={0.55} />
          <path d="M 0 0 C 5 1 9 4 7 8 C 4 9 1 5 0 0 Z" fill={K.hind} stroke={K.edge} strokeWidth={0.55} />
          <circle cx={8} cy={-5} r={1} fill={K.edge} opacity={0.6} />
        </g>
      ))}
      <path d="M 0 -3 L 0 5" stroke="#2a1d12" strokeWidth={1.2} strokeLinecap="round" />
      <path d="M 0 -3 L -2 -7 M 0 -3 L 2 -7" stroke="#2a1d12" strokeWidth={0.4} />
    </g>
  );
};

/* ---- ground layout ---- */

/** The trodden path from the back door to where the two stand, and the worn patch round them (floor plane). */
const WORN_PATH: XY[] = [
  { x: 600, y: 898 },
  { x: 780, y: 914 },
  { x: HX, y: pathY(HX) },
  { x: 1150, y: 950 },
  { x: B.x + 20, y: B.y + 2 },
];
const wornHalfW = (y: number) => 26 + (y - 890) * 1.4;
const distToPath = (x: number, y: number) => {
  let best = Infinity;
  for (let i = 0; i < WORN_PATH.length - 1; i++) {
    const a = WORN_PATH[i];
    const b = WORN_PATH[i + 1];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const t = clamp(((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy));
    best = Math.min(best, Math.hypot(x - (a.x + t * dx), (y - (a.y + t * dy)) * 2.4));
  }
  return best;
};
const inWorn = (x: number, y: number) => distToPath(x, y) < wornHalfW(y) * 1.25;

/** Tufts and flowering weeds on the floor, in rows that shrink with distance; none on the worn path. */
const FLOOR_TUFTS: PondCoverPatch[] = (() => {
  const rows = [
    { y: 884, s: 0.5, step: 120 },
    { y: 900, s: 0.58, step: 140 },
    { y: 922, s: 0.7, step: 160 },
    { y: 950, s: 0.82, step: 185 },
    { y: 990, s: 0.98, step: 215 },
    { y: 1050, s: 1.18, step: 250 },
    { y: 1130, s: 1.42, step: 300 },
    { y: 1230, s: 1.7, step: 340 },
  ];
  const out: PondCoverPatch[] = [];
  rows.forEach((r, ri) => {
    for (let x = -400 + hash(ri * 9.1) * r.step, i = 0; x < 2700; x += r.step * (0.7 + 0.6 * hash(ri * 13 + i * 2.7)), i++) {
      const h = hash(ri * 31.7 + i * 4.3);
      const y = r.y + (h - 0.5) * 10 * r.s;
      if (inWorn(x, y)) continue;
      if (Math.abs(x - B.x) < 230 && Math.abs(y - B.y) < 40) continue; // keep Balak's seat and pebbles clear
      if (x > 20 && x < 680 && y < 935) continue; // under the trellis (its own tufts at the legs)
      out.push({ x, y, w: r.step * (0.35 + 0.3 * h), s: r.s, ferns: h > 0.72 ? 1 : 0, flowers: h > 0.45 ? 2 : 0, seed: ri * 100 + i });
    }
  });
  return out;
})();

const TRELLIS_TUFTS: PondCoverPatch[] = [-270, -90, 90, 270].map((lx, i) => ({ x: G.trellis.x + lx, y: G.trellis.y + 4, w: 46, s: 0.62, ferns: i % 2, flowers: 1, seed: 900 + i }));

/** Bhant beside Balak (right, the side behind him) and the little yellow weeds: the butterflies' landing places. */
const BHANT = { x: B.x + 225, y: B.y - 4, s: 0.95 };
const WEEDS = { x: B.x + 132, y: B.y + 22, s: 0.9 };
const BHANT_TOP = bhantTop(BHANT.x, BHANT.y, BHANT.s);
const WEEDS_TOP = { x: WEEDS.x + 2, y: WEEDS.y - 30 * WEEDS.s };

/** Low tufts over the feet and bases (drawn after the people). */
const FRONT_TUFTS: PondCoverPatch[] = [
  // Balak: beside his seat, low, clear of the pebbles (they lie just left of his knees)
  { x: B.x + 92, y: B.y + 8, w: 64, s: 0.72, ferns: 0, flowers: 1, seed: 801 },
  { x: B.x - 178, y: B.y + 8, w: 56, s: 0.75, ferns: 1, flowers: 1, seed: 802 },
  { x: B.x + 8, y: B.y + 14, w: 90, s: 0.5, ferns: 0, flowers: 0, seed: 803 },
  // Haricharan's stop
  { x: HX - 46, y: pathY(HX) + 6, w: 40, s: 0.66, ferns: 0, flowers: 1, seed: 804 },
  { x: HX + 92, y: pathY(HX) + 8, w: 36, s: 0.62, ferns: 0, flowers: 0, seed: 805 },
  // the cow at the vine, and where she comes to him in P9
  { x: COW_T.x - 150, y: COW_T.y + 6, w: 52, s: 0.7, ferns: 1, flowers: 1, seed: 806 },
  { x: COW_T.x + 110, y: COW_T.y + 8, w: 48, s: 0.7, ferns: 0, flowers: 1, seed: 807 },
  { x: P9_TO.x - 120, y: P9_TO.y + 8, w: 52, s: 0.74, ferns: 0, flowers: 1, seed: 808 },
  { x: P9_TO.x + 150, y: P9_TO.y + 6, w: 56, s: 0.74, ferns: 1, flowers: 1, seed: 809 },
];

/* ---- planes ---- */

const SkyBirds: React.FC<{ f: number }> = ({ f }) => (
  <GhibliLayer depth={0.3}>
    <GhibliBirdFlock f={f} start={ag9.from + 6} dur={260} from={{ x: 2100, y: 170 }} to={{ x: -400, y: 90 }} count={6} s={0.85} />
    <GhibliBirdFlock f={f} start={ag12.from - 40} dur={240} from={{ x: -300, y: 120 }} to={{ x: 2200, y: 200 }} count={4} s={0.75} formation="v" />
  </GhibliLayer>
);

const FarGrove: React.FC<{ f: number; cam: Cam }> = ({ f, cam }) => (
  <GhibliLayer depth={0.5} extraBlur={ujancharBgBlur(0.5, 1, cam) * 0.7}>
    <defs>
      <HazeFilter id="e5r04-haze50" a={0.34} sat={0.72} />
    </defs>
    <GroundBand id="e5r04-g50" x0={-1800} x1={3800} top={790} feather={44} bottom={1160} tileW={900} tintA={0.34} tint="#dcd3a4" />
    <g filter="url(#e5r04-haze50)">
      {FAR_ROW.map((c) => (
        <Clump key={`far${c.seed}`} {...c} f={f} shadow={0.14} />
      ))}
    </g>
  </GhibliLayer>
);

const MidGrove: React.FC<{ f: number; cam: Cam }> = ({ f, cam }) => (
  <GhibliLayer depth={0.65} extraBlur={ujancharBgBlur(0.65, 1, cam) * 0.65}>
    <defs>
      <HazeFilter id="e5r04-haze65" a={0.18} sat={0.86} />
    </defs>
    <GroundBand id="e5r04-g65" x0={-1600} x1={3600} top={826} feather={44} bottom={1150} tileW={1150} shift={300} tintA={0.22} tint="#d9cf9c" />
    <g filter="url(#e5r04-haze65)">
      {MID_ROW.map((c) => (
        <Clump key={`mid${c.seed}`} {...c} f={f} shadow={0.18} />
      ))}
      <PondBankGroundCover patches={MID_ROW.map((c, i) => ({ x: c.x, y: c.y + 2, w: c.h * 0.32, s: 0.55, ferns: i % 2, flowers: 1, seed: 500 + i }))} lifeF={f} shadows={false} />
    </g>
    {/* soft leaf shade pooling between the rows */}
    <GhibliDappledLight region={{ x: -600, y: 820, w: 3600, h: 90 }} lifeF={f} mode="shadow" intensity={0.35} squash={0.35} seed={65} />
  </GhibliLayer>
);

/** The house garden on the wall plane (0.8): ground right of the house, the jaba, marigolds, a kolshi, a doel. */
const HouseGarden: React.FC<{ f: number; cam: Cam }> = ({ f, cam }) => {
  // the doel: on the jaba from AG12 (sings as the grove settles after Haricharan has gone)
  const singAt = ag12.from + 30;
  const sing = f < singAt ? 0 : Math.max(0, Math.sin((f - singAt) * 0.35)) * (Math.floor((f - singAt) / 18) % 3 === 2 ? 0 : 1);
  return (
    <GhibliLayer depth={0.8} extraBlur={ujancharBgBlur(0.8, 1, cam) * 0.55}>
      <GhibliCharFilterDefs />
      <GroundBand id="e5r04-g80" x0={790} x1={3400} top={818} feather={36} bottom={1110} tileW={1300} shift={520} tintA={0.16} leftFeather={90} />
      <ContactShadow x={800} y={892} rx={70} ry={9} opacity={0.3} />
      <g transform={`rotate(${(0.5 * Math.sin(f * 0.02) + 0.6 * gustAt(f, 800)).toFixed(2)} 800 892)`}>
        <GhibliCutout file={PLATE_JABA} anchor={A03.tree_jaba_sketch} x={800} y={894} targetHeight={300} />
      </g>
      <PondBankGroundCover patches={[{ x: 800, y: 894, w: 110, s: 0.55, ferns: 1, flowers: 1, seed: 71 }]} lifeF={f} shadows={false} />
      <Marigolds x={395} y={890} s={0.62} f={f} seed={11} />
      <Marigolds x={462} y={894} s={0.55} f={f} seed={17} />
      <Marigolds x={905} y={896} s={0.6} f={f} seed={23} />
      <g filter="url(#ghibli-prop-watercolor)">
        <UjancharKolshi x={688} y={891} s={0.5} />
      </g>
      {f >= ag12.from && <Doel x={862} y={720} s={0.62} lifeF={f} flip sing={sing} seed={4} />}
      <PondButterflies flowers={[{ x: 430, y: 862 }]} lifeF={f} s={0.5} />
    </GhibliLayer>
  );
};

/** Near grove (0.85): ground, the row behind the cow, the hidden cow, the screening clumps, a bulbul. */
const NearGrove: React.FC<{ f: number; cam: Cam; cow: React.ReactNode }> = ({ f, cam, cow }) => (
  <>
    <GhibliLayer depth={0.85} extraBlur={ujancharBgBlur(0.85, 1, cam) * 0.45}>
      <GroundBand id="e5r04-g85" x0={-1500} x1={3400} top={858} feather={40} bottom={1170} tileW={1400} shift={140} tintA={0.12} />
      {NEAR_ROW.map((c) => (
        <Clump key={`near${c.seed}`} {...c} f={f} shadow={0.26} />
      ))}
      <PondBankGroundCover patches={NEAR_ROW.map((c, i) => ({ x: c.x, y: c.y + 2, w: c.h * 0.28, s: 0.72, ferns: 1, flowers: i % 2 ? 2 : 1, seed: 600 + i }))} lifeF={f} />
      <GhibliDappledLight region={{ x: 700, y: 860, w: 2400, h: 70 }} lifeF={f} mode="both" intensity={0.4} squash={0.35} seed={85} />
      {/* the bulbul on a leaf stalk of the flowering plant at 1390 (upper right of the wide and the two-shots) */}
      <path d="M 1404 530 Q 1450 520 1506 538" stroke="#6f8a3a" strokeWidth={3} fill="none" />
      <Bulbul x={1446} y={523} s={0.85} lifeF={f} flip seed={5} />
    </GhibliLayer>
    {cow}
    <GhibliLayer depth={0.85} extraBlur={ujancharBgBlur(0.85, 1, cam) * 0.4}>
      {SCREEN_ROW.map((c) => (
        <Clump key={`scr${c.seed}`} {...c} f={f} gust={false} pivot={0.3} shadow={0.22} />
      ))}
      <PondBankGroundCover patches={SCREEN_ROW.map((c, i) => ({ x: c.x, y: c.y + 2, w: 160, s: 0.8, ferns: 1, flowers: 2, seed: 650 + i }))} lifeF={f} />
    </GhibliLayer>
  </>
);

/** The doel on the trellis's right post flies off as the cow comes to the vine. */
const DOEL_TRELLIS = { x: G.trellis.x + 270 + 24, y: G.trellis.y - 170 - 46 - 3 };
const DOEL_OFF = ag10.from - 34;

/** The floor plane (1): one receding plane, the worn path and patch, tufts, the trellis, near plants, sparrows. */
const FloorPlane: React.FC<{ f: number; torn: number }> = ({ f, torn }) => {
  const sparrowsGo = p9.from - 12;
  const sparrowFade = 1 - clamp((f - sparrowsGo) / 16);
  return (
    <GhibliLayer depth={1}>
      <GhibliCharFilterDefs f={f} dapple />
      <defs>
        <filter id="e5r04-soft" x="-20%" y="-60%" width="140%" height="220%">
          <feGaussianBlur stdDeviation={14} />
        </filter>
        <linearGradient id="e5r04-near-dark" gradientUnits="userSpaceOnUse" x1={0} y1={1040} x2={0} y2={1520}>
          <stop offset="0" stopColor="#24301a" stopOpacity={0} />
          <stop offset="1" stopColor="#24301a" stopOpacity={0.3} />
        </linearGradient>
      </defs>
      {/* back band: squashed and hazier; near band: full-size and richer; each feathers into the one behind */}
      <GroundBand id="e5r04-g100a" x0={-1500} x1={3400} top={866} feather={58} bottom={1090} tileW={1600} shift={420} tintA={0.14} tint="#d4cb96" />
      <GroundBand id="e5r04-g100b" x0={-1500} x1={3400} top={968} feather={120} bottom={1530} tileW={2700} shift={900} />
      <rect x={-1500} y={1040} width={4900} height={490} fill="url(#e5r04-near-dark)" style={{ mixBlendMode: "multiply" }} />
      {/* worn earth: the trodden path from the door and the bare patch where they stand */}
      <g filter="url(#e5r04-soft)" opacity={0.4}>
        {Array.from({ length: 26 }, (_, i) => {
          const u = i / 25;
          const seg = Math.min(WORN_PATH.length - 2, Math.floor(u * (WORN_PATH.length - 1)));
          const t = u * (WORN_PATH.length - 1) - seg;
          const a = WORN_PATH[seg];
          const b = WORN_PATH[seg + 1];
          const x = lerp(a.x, b.x, t);
          const y = lerp(a.y, b.y, t);
          const w = wornHalfW(y);
          return <ellipse key={i} cx={n1(x)} cy={n1(y + 2)} rx={n1(w * 1.5)} ry={n1(w * 0.3 + 3)} fill={i % 3 === 0 ? "#b49870" : "#a68a5e"} opacity={0.6} />;
        })}
        <ellipse cx={(HX + B.x) / 2 + 10} cy={950} rx={300} ry={30} fill="#ab8f64" opacity={0.3} />
        <ellipse cx={B.x - 10} cy={B.y + 4} rx={150} ry={20} fill="#b39770" opacity={0.6} />
      </g>
      {/* earth specks and small pebbles on the worn ground */}
      {Array.from({ length: 40 }, (_, i) => {
        const u = hash(i * 3.7);
        const seg = Math.min(WORN_PATH.length - 2, Math.floor(u * (WORN_PATH.length - 1)));
        const t = u * (WORN_PATH.length - 1) - seg;
        const a = WORN_PATH[seg];
        const b = WORN_PATH[seg + 1];
        const y0 = lerp(a.y, b.y, t);
        const x = lerp(a.x, b.x, t) + (hash(i * 5.1) - 0.5) * wornHalfW(y0) * 2.4;
        const y = y0 + (hash(i * 7.3) - 0.5) * wornHalfW(y0) * 0.5;
        const r = 1 + hash(i * 2.9) * 2;
        return <ellipse key={i} cx={n1(x)} cy={n1(y)} rx={n1(r)} ry={n1(r * 0.55)} fill={i % 4 === 0 ? "#8a7458" : "#c2aa86"} opacity={0.7} />;
      })}
      {/* leaf dapple on the ground */}
      <GhibliDappledLight region={{ x: 500, y: 880, w: 1500, h: 170 }} lifeF={f} mode="both" intensity={0.5} squash={0.4} seed={101} />
      <PondBankGroundCover patches={FLOOR_TUFTS} lifeF={f} shadows={false} />
      {/* the cucumber vine on its bamboo trellis (the story prop) */}
      <g filter="url(#ghibli-prop-watercolor)">
        <CucumberTrellis x={G.trellis.x} y={G.trellis.y} s={G.trellis.s ?? 1} f={f} torn={torn} />
      </g>
      <PondBankGroundCover patches={TRELLIS_TUFTS} lifeF={f} shadows={false} />
      {f < DOEL_OFF + 40 && (
        <Doel x={DOEL_TRELLIS.x} y={DOEL_TRELLIS.y} s={1.0} lifeF={f} flip fly={clamp((f - DOEL_OFF) / 40)} to={{ x: DOEL_TRELLIS.x - 520, y: DOEL_TRELLIS.y - 420 }} seed={2} />
      )}
      {/* sparrows pecking behind Balak; they flutter off as the cow comes to him (P9) */}
      {sparrowFade > 0.01 && (
        <g opacity={sparrowFade} transform={f > sparrowsGo ? `translate(${n1((f - sparrowsGo) * 4)} ${n1(-(f - sparrowsGo) * 5)})` : undefined}>
          <Sparrow x={1610} y={930} s={1.0} lifeF={f} seed={31} flutterAt={[sparrowsGo]} />
          <Sparrow x={1690} y={936} s={1.05} lifeF={f + 40} flip seed={37} flutterAt={[sparrowsGo + 3]} />
        </g>
      )}
      {/* near banana plants at the edges of the grove */}
      {[
        { x: -1100, y: 945, h: 890, seed: 522 },
        { x: 2140, y: 942, h: 920, seed: 520 },
        { x: 2620, y: 968, h: 960, flip: true, seed: 521 },
      ].map((c) => (
        <Clump key={`fl${c.seed}`} {...c} f={f} shadow={0.3} />
      ))}
      <PondBankGroundCover
        patches={[
          { x: -1100, y: 948, w: 260, s: 1, ferns: 2, flowers: 2, seed: 41 },
          { x: 2140, y: 946, w: 260, s: 1, ferns: 2, flowers: 2, seed: 42 },
          { x: 2620, y: 972, w: 280, s: 1.05, ferns: 2, flowers: 2, seed: 43 },
        ]}
        lifeF={f}
      />
      {/* the flowers beside Balak */}
      <Bhant x={BHANT.x} y={BHANT.y} s={BHANT.s} f={f} />
      <PondBankGroundCover patches={[{ x: BHANT.x, y: BHANT.y + 2, w: 70, s: 0.75, ferns: 1, flowers: 0, seed: 44 }]} lifeF={f} shadows={false} />
      <Weeds x={WEEDS.x} y={WEEDS.y} s={WEEDS.s} f={f} seed={45} />
    </GhibliLayer>
  );
};

/** Over the people (1): tufts over feet and bases, and two butterflies that settle on the flowers beside Balak. */
const FrontLife: React.FC<{ f: number; cowComesAt: number }> = ({ f, cowComesAt }) => (
  <GhibliLayer depth={1}>
    <PondBankGroundCover patches={FRONT_TUFTS} lifeF={f} shadows={false} />
    <DriftButterfly
      lifeF={f}
      land={BHANT_TOP}
      from={{ x: BHANT_TOP.x + 300, y: BHANT_TOP.y - 160 }}
      away={{ x: BHANT_TOP.x + 360, y: BHANT_TOP.y - 260 }}
      period={560}
      offset={60}
      s={1.05}
      kind={0}
      leaveAt={cowComesAt}
    />
    <DriftButterfly
      lifeF={f}
      land={WEEDS_TOP}
      from={{ x: WEEDS_TOP.x + 420, y: WEEDS_TOP.y + 40 }}
      away={{ x: WEEDS_TOP.x + 480, y: WEEDS_TOP.y - 120 }}
      period={700}
      offset={300}
      s={0.9}
      kind={2}
      leaveAt={cowComesAt}
    />
  </GhibliLayer>
);

/** Blurred grass and a fern at the bottom corners of the frame (placed from the shot's base camera). */
const ForegroundGrass: React.FC<{ f: number; shotCam: Cam; zoom: number }> = ({ f, shotCam, zoom }) => {
  const D = 1.3;
  const fade = 1 - clamp((zoom - 3.0) / 0.6);
  if (fade <= 0.01) return null;
  const L = fromScreen({ x: 70, y: 1105 }, D, shotCam);
  const R = fromScreen({ x: 1850, y: 1105 }, D, shotCam);
  const k = 1 / Math.pow(shotCam.zoom, D);
  return (
    <GhibliLayer depth={D} extraBlur={3.2} opacity={0.92 * fade}>
      <PondBankGroundCover
        patches={[
          { x: L.x, y: L.y, w: 260 * k, s: 4.2 * k, ferns: 2, flowers: 1, seed: 71 },
          { x: R.x, y: R.y, w: 300 * k, s: 4.6 * k, ferns: 2, flowers: 2, seed: 73 },
        ]}
        lifeF={f}
        shadows={false}
      />
    </GhibliLayer>
  );
};

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

export const Scene04RewriteCucumberBamboo: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotAt(f, SHOTS);
  const raw = camAt(f, shot);
  const ik = innerK(f);
  const cam: Cam = { ...raw, focus: 1, dof: zoomProportionalDof(raw.zoom) + 0.9 * ik };
  const bgF = bgClock(f);

  // the cow
  const cowR = cowAt(f);
  const torn = trellisTornAt(f);
  const slotCow =
    cowR.where === "slot" ? (
      <GhibliLayer depth={0.85} extraBlur={ujancharBgBlur(0.85, 1, cam) * 0.45}>
        <GhibliCharFilterDefs f={f} dapple />
        <g filter="url(#ghibli-char-ink)">
          <GentleCow {...cowR.props} />
        </g>
      </GhibliLayer>
    ) : null;

  // Haricharan
  const hp = hcPlace(f);
  const doorOpen = f < DOOR_BANG ? 0 : track(f, [[DOOR_BANG, 0], [DOOR_BANG + 5, 1, "backOut"]]);
  const cap: { a: PuppetAnchors | null } = { a: null };
  const hcEl = (where: "door" | "floor") => <Haricharan f={f} x={hp.x} y={hp.y} s={hp.s} light={where === "door" ? LIGHT_DOOR : LIGHT} cap={cap} />;
  const dustOn = (f >= HC_OUT && f <= HC_ARRIVE + 2) || f >= STOMP;

  // Balak
  const st = balakState(f);
  const mouth = st.flip ? roleMouth(SCENE_ID, "balak", f) : 0;
  const glow = ep05GlowBeat(f, p9.from + 18, 30, 400, 60);
  let strokeProps: Partial<SeatedChildProps> = {};
  if (f >= p9.from) {
    const cow = solveGentleCow(cowR.props);
    const m = toBalakFig(cow.muzzle, false);
    const fh = toBalakFig(cow.forehead, false);
    strokeProps = { strokeAt: m, strokeDir: { x: fh.x - m.x, y: fh.y - m.y } };
  }
  const bProps = {
    x: B.x,
    y: B.y,
    s: BS,
    f,
    lifeF: f,
    mouth,
    talk: mouth > 0.06 ? 1 : 0,
    ...exprAt(f),
    ...st,
    ...strokeProps,
    face: { lookX: f >= p9.from ? 0.2 : lookAt(f), smile: f >= p9.from ? 0.6 : smileAt(f), eyesDown: f >= p9.from ? 0.15 : eyesDownAt(f) },
  };
  const carrying = f >= P7_PICK && f < P7_PLACE + 2;
  const hands = carrying ? seatedChildHands(ep05SeatedProps(bProps)) : null;

  return (
    <div style={{ position: "absolute", inset: 0, background: KACHARI_BG.grove, overflow: "hidden" }}>
      <GhibliStage cam={cam} background={KACHARI_BG.grove}>
        <GhibliPreload files={PRELOAD} />
        <GhibliKachariSkyLayer view="grove" f={bgF} cam={cam} />
        <SkyBirds f={bgF} />
        <GhibliKachariJungleLayer view="grove" f={bgF} cam={cam} />
        <FarGrove f={bgF} cam={cam} />
        <MidGrove f={bgF} cam={cam} />
        <GhibliLayer depth={0.72}>
          <GhibliAtmosphericHaze f={bgF} intensity={0.92} seed={67} />
        </GhibliLayer>
        <GhibliKachariWallLayer f={bgF} cam={cam} doorOpen={doorOpen} doorway={hp.where === "door" ? hcEl("door") : undefined} />
        <HouseGarden f={bgF} cam={cam} />
        <NearGrove f={bgF} cam={cam} cow={slotCow} />
        <FloorPlane f={bgF} torn={torn} />
        {cowR.where === "floor" && <FloorCow r={cowR} cam={cam} f={f} />}
        <GhibliLayer depth={1}>
          <GhibliCharFilterDefs f={f} dapple shadeFactor={0.18} bounceColor="#7c9c78" sunColor="#ffe7aa" />
          {hp.where === "floor" && (
            <>
              <GhibliFootstepDust x={hp.x} y={hp.y} activity={dustOn ? 0.9 : 0} dir={f >= STOMP ? -1 : 1} s={hp.s} f={f} seed={21} />
              {hcEl("floor")}
              <Late
                draw={() => {
                  const base = cap.a?.poleBase;
                  if (!base) return null;
                  return (
                    <>
                      <GhibliDustPuff x={base.x} y={base.y} f={f} start={THUMP1 + 13} s={hp.s} />
                      <GhibliDustPuff x={base.x} y={base.y} f={f} start={THUMP2 + 13} s={hp.s} />
                    </>
                  );
                }}
              />
            </>
          )}
          <g filter="url(#ghibli-prop-watercolor)">
            <PebblesArt x={B.x} y={B.y} s={BS} flip t={pebblesT(f)} />
          </g>
          <g transform={balakLivingBodyTransform({ x: B.x, y: B.y, f, facing: st.flip ? -1 : 1, speechRms: mouth, tenderness: f >= p9.from ? 0.75 : 0, seed: 29 })}>
            <Ep05SeatedBalak {...bProps} glowK={glow} zoom={cam.zoom} />
            {hands && (
              <g>
                <ellipse cx={hands.nearPalm.x + hands.nearDir.x * 6 * BS} cy={hands.nearPalm.y + hands.nearDir.y * 6 * BS + 1} rx={3.4 * BS} ry={2.5 * BS} fill="#a69c8f" stroke="#3A2618" strokeWidth={0.6} />
              </g>
            )}
          </g>
        </GhibliLayer>
        <FrontLife f={bgF} cowComesAt={bgClock(p9.from - 6)} />
        <ForegroundGrass f={bgF} shotCam={shot.cam} zoom={cam.zoom} />
        <GhibliLayer depth={1.08}>
          <GhibliSunShafts f={bgF} intensity={0.28} color="#ffebc0" count={4} />
        </GhibliLayer>
        <GhibliLayer depth={1.22} extraBlur={3.2}>
          <GhibliForegroundBokeh f={bgF} zoom={cam.zoom} />
        </GhibliLayer>
        <GhibliGrade warmth={0.2} vignette={0.28} bloomAt={[76, 22]} paperOpacity={0.1} />
      </GhibliStage>
      <WarmWash amount={0.07 * ik} vignette={0.42 * ik} color="#ffe2b0" />
      <SkeletonTag sceneId={SCENE_ID} shot={shot} f={f} />
    </div>
  );
};
