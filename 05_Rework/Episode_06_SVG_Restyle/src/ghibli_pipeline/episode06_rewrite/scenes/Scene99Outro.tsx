import React from "react";
import { Landscape, Mango, MangoShade, PathshalaGlimpse } from "./RestyleSets";
import { PlayingFieldArch } from "../../../library_samples/batch2/FieldArch";
import { SvgFarCanopy, SvgSky } from "../../../library_samples/SvgNature";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clamp, EASE, lerp } from "../../../cinematic/core/anim";
import type { Cam } from "../../../cinematic/core/Stage";
import { BN_FONT, ensureBanglaFont } from "../../../cinematic/fonts";
import { CAST } from "../../../cinematic/rig/cast";
import { GESTURES6, headShake, type Pose, type PuppetAnchors, walkPose, walkTravel } from "../../../cinematic/rig/Puppet";
import { CARD_PALETTE } from "../../../episode/SeriesCards";
import { seatedEp6Anchors } from "../../../episode03/rig/SeatedChild";
import { Lozenge, LozengeJar, lozengeJarAnchors, PROP_CM, TenRupeeNote, TwoAnnas } from "../../../episode06/props/Ep06Props";
import { GhibliBirdFlock, GhibliDappledLight } from "../../core/GhibliLifeKit";
import { PondButterflies } from "../../episode04/Ep04PondLife";
import { CalmGroundCover } from "./Ep06Calm";
import { ContactShadow, GhibliGrade, GhibliLayer, GhibliStage } from "../../GhibliStage";
import { ep05GlowBeat } from "../../episode05_rewrite/Ep05BalakDivine";
import { Ep05SeatedBalak, ep05SeatedProps } from "../../episode05_rewrite/Ep05RewriteCast";
import { Ep05MangoLeaf } from "../../episode05_rewrite/Ep05RewriteProps";
import { camAt, FigureDefs, frameOn, PLATE_RECT, plateKeep, ramp, type Shot, shotAt, WarmWash } from "../../episode05_rewrite/scenes/RewriteKit";
import { ep06rCueLocal, ep06rPhraseLocal } from "../subtitles";
import { ep06rScene } from "../timing";
import { Glint, PollenMotes, Sparrow } from "./Ep06OutroLife";
import { Actor6, LIGHT6, LIGHT6_SUNSET, mixPose, smirkBehindHand } from "./Scene06FittingLesson";

/**
 * Scene 99 `99_closing_sequential_outro` (blueprint Block 99; TTL-09, TTL-10a). One narrator clip; Boudi, the punishment
 * and the lozenge sharing are SILENT visual beats acted over it.
 * PLACE (director fix 2026-11-29): the outro stays in the GREEN FIELD under the MANGO TREE where Scene 06 ends (same plate,
 * same tree, same camera and the same people in the same spots), so the cut from Scene 06 is one continuous moment. The
 * orange sunset banyan card is no longer used. The field warms into golden hour over the scene (a slow wash, longer dappled
 * light, a warmer rim, a few pollen motes); the plate is never swapped.
 *   reveal   "বৌদি এসে সব বলতেই": Boudi hurries in from the friend's house (right) and holds the note up; the smirks fade.
 *   punish   "অপরাধী পেল উপযুক্ত শাস্তি": Dada takes his little brother by the ear (stern, comic, never cruel).
 *   coins    "আর বীরু পেল দু'আনা": Boudi crosses to Biru, bends, sets two annas in his palm (palm insert), a warm beat.
 *   stunned  "সাথীরা... 'থ'": the playmates, jaws dropped.
 *   call     "শেষে বীরু সবাইকে ডেকে": Biru turns and beckons them in.
 *   jar      "মিষ্টি মার্বেল-লজেন্স": the jar macro, lid lifting, coloured lozenges glinting (match cut).
 *   feed     the gang sits in a loose circle on the grass round Biru; each boy gets a lozenge (one shot each: the hand-over,
 *            then a push-in on his first taste: eyes widen, close in delight, cheeks roll as he chews); the culprit last,
 *            shy then grinning; GLOW BEAT 2 (soft halo) on Biru; then a slow wide pull-back of everyone together,
 *            sparrows at the crumbs, butterflies, a mango leaf drifting.
 *   title    the narration's "ছোটদের বালক ঠাকুরের গল্প" raises the title; "আসছে পরের পর্ব" the soft boxless Episode 7 glimpse.
 * Every time comes from the generated caption cues, so it follows the measured clip.
 */

const SC = "99_closing_sequential_outro";
const EP7_LABEL = "পর্ব সাত";
const EP7_NAME = "লববাবুর পাঠশালা";
const W = 1920;
const H = 1080;
const VIG_W = 1270;
const VIG_H = 620;
const VIG_TOP = 120;
const VIG_MASK =
  "radial-gradient(ellipse closest-side at 50% 48%, #000 0%, #000 42%, rgba(0,0,0,0.82) 58%, rgba(0,0,0,0.45) 74%, rgba(0,0,0,0.14) 88%, rgba(0,0,0,0) 100%)";
const labelShadow =
  "0 1px 2px rgba(70,22,10,0.85), 0 0 10px rgba(70,22,10,0.55), 0 0 26px rgba(255,190,110,0.55), 0 0 48px rgba(255,170,90,0.35)";


/* ---------------- layout: the EXACT end-of-Scene-06 blocking, then the circle ---------------- */
const TREE = { x: 1580, y: 940, h: 940, aspect: 1291 / 1240 };
const END6 = {
  balak: { x: 1100, y: 986, s: 0.6 },
  culprit: { x: 1225, y: 992, s: 0.78 },
  boyB: { x: 930, y: 1004, s: 0.72 },
  boyA: { x: 840, y: 980, s: 0.72 * 0.98 },
  boyC: { x: 1262, y: 962, s: 0.72 * 0.94 },
  dada: { x: 1345, y: 992, s: 0.84 },
};
const BOUDI = { from: 1990, stop: 1510, near: 1222, y: 974, s: 0.84 };
/* the loose circle on the grass in the mango shade, Biru in the middle (a shallow arc, near boys in front, far boys behind) */
const SEAT = {
  balak: { x: 1440, y: 994, s: 0.62 },
  boyB: { x: 1296, y: 1024, s: 0.72 },
  boyA: { x: 1158, y: 992, s: 0.72 * 0.98 },
  culprit: { x: 1584, y: 1026, s: 0.76 },
  boyC: { x: 1724, y: 994, s: 0.72 * 0.94 },
  dada: { x: 1912, y: 964, s: 0.8 },
  boudi: { x: 1816, y: 960, s: 0.8 },
};
const castBoudi = CAST.boudi;
const castD = CAST.friendDada;
const castC = CAST.culpritFriend;

type Anch = Record<string, PuppetAnchors | null>;

/** Draw after the boy's Puppet so the lozenge uses the current frame's receiving wrist. */
const ReceivedLozenge: React.FC<{ anchors: React.RefObject<Anch>; fallback: { x: number; y: number }; color: "red" | "yellow" | "green" | "white" }> = ({
  anchors, fallback, color,
}) => {
  const wrist = anchors.current?.boyB?.rWrist ?? fallback;
  return <Lozenge x={wrist.x} y={wrist.y - 4} s={3.0} color={color} />;
};

/** the held note drawn at a wrist the Puppet reports (rendered after the Puppet, so the anchors are this frame's) */
const NoteAtWrist: React.FC<{ anch: { current: PuppetAnchors | null }; which: "rWrist" | "lWrist"; s: number; rot: number; bend: number }> = ({ anch, which, s, rot, bend }) => {
  const a = anch.current;
  if (!a) return null;
  const w = a[which];
  return <TenRupeeNote x={w.x} y={w.y} s={s} state="held" hold="one" bend={bend} rot={rot} />;
};

const absSin = (v: number) => Math.abs(Math.sin(v));

export const Scene99Outro: React.FC = () => {
  ensureBanglaFont();
  const f = useCurrentFrame();
  const frames = ep06rScene(SC).durationFrames;
  const cue = (snip: string, fb: number) => ep06rCueLocal(SC, snip) ?? { from: fb, to: fb + 40 };
  const cBoudi = cue("বৌদি এসে", 14);
  const cPun = cue("অপরাধী", 125);
  const cTwo = cue("দু'আনা", 184);
  const cTha = cue("'থ'", 341);
  const cCall = cue("শেষে বীরু", 362);
  const cLoz = cue("মিষ্টি মার্বেল", 380);
  const seriesAt = ep06rPhraseLocal(SC, "ছোটদের বালক ঠাকুরের গল্প", Math.round(frames * 0.84));
  const previewCue = ep06rPhraseLocal(SC, "আসছে পরের পর্ব", Math.round(frames * 0.87));
  const previewEnd = frames - 52;
  const dark = 1 - EASE.inOut(clamp((frames - f) / 40));
  const anch = React.useRef<Anch>({});
  const grab = (k: string) => (a: PuppetAnchors) => {
    anch.current[k] = a;
  };

  /* ---------------- the clock of the scene ---------------- */
  const insFrom = cLoz.from - 2; // jar macro (match cut)
  const insTo = insFrom + 30;
  const seatFrom = insFrom + 6; // everybody is re-seated while the macro fills the frame
  const seated = f >= seatFrom;
  const SHOT = 32;
  const feedFrom = insTo;
  const shotAtN = (n: number) => feedFrom + SHOT * n;
  const giveAt = (n: number) => shotAtN(n) + (n === 0 ? 10 : 3);
  const wideFrom = shotAtN(4) + 2;
  const previewAt = Math.max(previewCue, wideFrom + 4);
  const glow = ep05GlowBeat(f, giveAt(3) + 4, 48, 100, 70);
  const gold = ramp(f, 60, 560); // golden hour creeps in

  /* order: boyB (left, hand to hand), boyA (left, a soft toss), boyC (right, a toss), the culprit last (right, hand to hand) */
  const order = ["boyB", "boyA", "boyC", "culprit"] as const;
  type Key = (typeof order)[number];
  const nOf = (k: Key) => order.indexOf(k);
  const seatOf = (k: Key) => SEAT[k];
  const toss = (k: Key) => k === "boyA" || k === "boyC";
  const lobLen = (k: Key) => (k === "boyB" ? 0 : toss(k) ? 13 : 7);
  const faceLeftNow = (fr: number) => fr < shotAtN(2); // Biru gives to his left first, then turns to his right at the cut

  /* ---------------- Balak ---------------- */
  const BX = END6.balak.x;
  const BY = END6.balak.y;
  const BS = END6.balak.s;
  const FBX = SEAT.balak.x;
  const FBY = SEAT.balak.y;
  const FBS = SEAT.balak.s;
  const palmOut = ramp(f, cTwo.from + 4, cTwo.from + 24) * (1 - ramp(f, cTha.from + 8, cTha.from + 30));
  // reveal: faces right toward Dada and Boudi; the near hand takes the coins
  const revBalakProps = (fr: number) =>
    ep05SeatedProps({
      x: BX,
      y: BY,
      s: BS,
      f: fr,
      lifeF: fr,
      flip: false,
      pose: "handsTo",
      prevPose: "sitCross",
      poseStart: cTwo.from + 4,
      handTargets: { near: { x: 66, y: -92 } },
      handShapes: { near: "open" },
      handTurns: { near: 0.2 },
    });
  const revPalm = seatedEp6Anchors(revBalakProps(f)).nearPalm;

  /* the feed: jar in the lap, the near hand lifts a lozenge out and offers it */
  const dirNow = faceLeftNow(f) ? -1 : 1;
  const jarAt = (dir: number, lid: number) => ({ x: FBX + dir * FBS * 34, y: FBY - FBS * 22, s: 1.4, lid });
  const lidK = ramp(f, insFrom + 2, insFrom + 22);
  const jar = jarAt(dirNow, lidK);
  const jarG = lozengeJarAnchors({ x: jar.x, y: jar.y, s: jar.s, lidOpen: lidK });
  const toFig = (p: { x: number; y: number }, dir: number) => ({ x: (dir * (p.x - FBX)) / FBS, y: (p.y - FBY) / FBS });
  const offerSpot = (k: Key) => {
    const b = seatOf(k);
    const d = b.x < FBX ? -1 : 1;
    return { x: FBX + d * 78, y: FBY - FBS * 100 };
  };
  const palmOfBoy = (k: Key) => {
    if (k === "boyB") return offerSpot(k);
    const b = seatOf(k);
    const d = b.x < FBX ? 1 : -1; // toward Biru
    return { x: b.x + d * 54 * b.s, y: b.y - 56 * b.s };
  };
  /* which give is active, and how far the near hand has travelled to it */
  const reachFor = (fr: number, n: number) => ramp(fr, giveAt(n) - 11, giveAt(n) - 1) * (1 - ramp(fr, giveAt(n) + 3, giveAt(n) + 13));
  const reachN = Math.max(...order.map((_, n) => reachFor(f, n)));
  const activeN = order.reduce((best, _, n) => (reachFor(f, n) > reachFor(f, best) ? n : best), 0);
  const spot = offerSpot(order[activeN]);
  const gripR = jarG.mouth;
  const handWorld = {
    x: lerp(gripR.x, spot.x, reachN),
    y: lerp(gripR.y, spot.y, reachN) - 11 * Math.sin(Math.PI * reachN),
  };
  const callWave = ramp(f, cCall.from, cCall.from + 6) * (1 - ramp(f, cCall.from + 16, cCall.from + 22));
  const feedBalakProps = (fr: number) =>
    ep05SeatedProps({
      x: FBX,
      y: FBY,
      s: FBS,
      f: fr,
      lifeF: fr,
      flip: faceLeftNow(fr),
      pose: "handsTo",
      prevPose: "sitCross",
      poseStart: insFrom,
      handTargets: { near: toFig(handWorld, faceLeftNow(fr) ? -1 : 1), far: toFig(jarG.gripL, faceLeftNow(fr) ? -1 : 1) },
      handShapes: { near: fr < giveAt(activeN) ? "grip" : reachN > 0.3 ? "open" : "grip", far: "grip" },
    });
  const callBalakProps = (fr: number) =>
    ep05SeatedProps({
      x: BX,
      y: BY,
      s: BS,
      f: fr,
      lifeF: fr,
      flip: true,
      pose: "handsTo",
      prevPose: "sitCross",
      poseStart: cCall.from,
      handTargets: { near: { x: 78 + 8 * Math.sin((fr - cCall.from) * 0.55), y: -86 + 10 * Math.cos((fr - cCall.from) * 0.55) } },
      handShapes: { near: "open" },
      handTurns: { near: 0.5 },
    });

  /* ---------------- camera ---------------- */
  const gFirst = giveAt(0);
  const fx = (k: Key) => seatOf(k).x;
  const faceY = (k: Key) => seatOf(k).y - 120 * seatOf(k).s;
  const feedShots: Shot[] = order.map((k, n) => {
    const mid = (FBX + fx(k)) / 2;
    return {
      name: `feed_${k}`,
      from: shotAtN(n) - 0,
      view: "field",
      cam: frameOn(mid, faceY(k) + 20, k === "boyA" || k === "boyC" ? 2.0 : 2.3),
      push: { to: frameOn(fx(k) + (k === "culprit" ? 6 : 0), faceY(k) + 10, 3.4), a: giveAt(n) + 3, b: giveAt(n) + 26 },
    };
  });
  const palmCam = seatedEp6Anchors(revBalakProps(cTwo.from + 60)).nearPalm;
  const shots: Shot[] = [
    { name: "hold", from: 0, view: "field", cam: frameOn(1330, 810, 1.7), push: { to: frameOn(1290, 830, 1.5), a: 20, b: 96 } },
    { name: "punish", from: cPun.from - 6, view: "field", cam: frameOn(1330, 850, 1.95) },
    { name: "coins", from: cTwo.from - 6, view: "field", cam: frameOn(1250, 880, 1.95), push: { to: frameOn(1190, 890, 2.3), a: cTwo.from + 8, b: cTwo.from + 36 } },
    { name: "palm", from: cTwo.from + 42, view: "field", cam: frameOn(palmCam.x + 6, palmCam.y - 6, 4.2) },
    { name: "thanks", from: cTwo.from + 82, view: "field", cam: frameOn(1170, 880, 2.1) },
    { name: "stunned", from: cTha.from - 6, view: "field", cam: frameOn(1060, 880, 1.7) },
    { name: "call", from: cCall.from - 4, view: "field", cam: frameOn(1040, 890, 2.3) },
    { name: "seated", from: seatFrom, view: "field", cam: frameOn(1060, 900, 2.0) },
    ...feedShots,
    { name: "wide", from: wideFrom, view: "field", cam: frameOn(1500, 880, 1.5), push: { to: frameOn(1530, 870, 1.36), a: wideFrom + 4, b: previewAt + 6 } },
  ];
  const shot = shotAt(f, shots);
  const cam: Cam = plateKeep({ ...camAt(f, shot), focus: 1, dof: 0 }, PLATE_RECT);

  /* ---------------- Boudi ---------------- */
  const wB1 = { start: cBoudi.from + 2, dur: 66, fromX: BOUDI.from, toX: BOUDI.stop, scale: BOUDI.s, height: castBoudi.height, seed: castBoudi.seed, kind: "hurry" as const, flip: true };
  const wB2 = { start: cTwo.from, dur: 40, fromX: BOUDI.stop, toX: BOUDI.near, scale: BOUDI.s, height: castBoudi.height, seed: castBoudi.seed, kind: "hurry" as const, flip: true };
  const boudiX = f >= wB2.start ? walkTravel(f, wB2).bodyX : walkTravel(f, wB1).bodyX;
  const boudiWalk = (fr: number): Partial<Pose> => (fr >= wB2.start ? walkPose(fr, wB2) : walkPose(fr, wB1));
  const boudiWalking = (fr: number) => (fr >= wB2.start ? fr < wB2.start + wB2.dur - 4 : fr < wB1.start + wB1.dur - 6);
  const noteAnch = React.useRef<PuppetAnchors | null>(null);
  const bAnch = (a: PuppetAnchors) => {
    noteAnch.current = a;
    anch.current.boudi = a;
  };
  const noteUp = (fr: number) => ramp(fr, wB1.start + wB1.dur - 12, wB1.start + wB1.dur + 9) * (1 - ramp(fr, cTwo.from - 6, cTwo.from + 12));
  const boudiTalk = (fr: number) => {
    const w = ramp(fr, wB1.start + wB1.dur - 4, wB1.start + wB1.dur + 6) * (1 - ramp(fr, cPun.from - 4, cPun.from + 4));
    return w * (0.3 + 0.22 * absSin(fr * 0.62) * (0.7 + 0.3 * Math.sin(fr * 0.17)));
  };
  const boudiActing = (fr: number): Partial<Pose> => {
    const walking = boudiWalking(fr);
    const base = boudiWalk(fr);
    const up = noteUp(fr);
    const coin = ramp(fr, cTwo.from + 14, cTwo.from + 36) * (1 - ramp(fr, cTwo.from + 66, cTwo.from + 90));
    const place = mixPose({}, GESTURES6.placeInPalm, coin);
    const laugh = ramp(fr, cTwo.from + 70, cTwo.from + 100) * (1 - ramp(fr, cCall.from, cCall.from + 20));
    return {
      ...(walking ? base : {}),
      ...place,
      bodyTurn: walking ? (base.bodyTurn ?? 0.7) : 0.62,
      smile: 0.1 + 0.4 * ramp(fr, cBoudi.from + 70, cBoudi.from + 100) + 0.35 * coin + 0.25 * laugh,
      browTilt: -0.15 * up,
      brow: 0.2 * up,
      lHand: coin > 0.1 ? "relaxed" : "open",
      rHand: "hold",
      reach: up * 1 - coin * 1,
      reachUp: 0,
      lean: (walking ? base.lean ?? 0 : 0) + (place.lean ?? 0) + 6 * coin,
      crouch: 0.5 * coin,
      headNod: 3 * coin,
      headTilt: 4 * laugh,
      eyeX: lerp(0.15, 0.43, up),
      eyeY: 0.3 * coin + 0.11 * up,
    };
  };
  const boudiReach = (fr: number) => (fr < cTwo.from + 8 ? { x: boudiX - 74, y: END6.dada.y - 206 - 8 * noteUp(fr) } : { x: revPalm.x, y: revPalm.y - 6 });

  /* ---------------- the people: reveal ---------------- */
  const smirkEnd = cBoudi.from + 30;
  const worry = ramp(f, cBoudi.from + 40, cBoudi.from + 70);
  const jawK = (fr: number) => ramp(fr, cTha.from - 3, cTha.from + 8) * (1 - ramp(fr, cCall.from + 2, cCall.from + 12));
  const jaw = (seed: number) => (fr: number) => 0.55 * jawK(fr) + 0.03 * jawK(fr) * Math.sin(fr * 0.4 + seed);
  const stunned = (fr: number, seed: number): Partial<Pose> => {
    const s0 = ramp(fr, cBoudi.from + 40, cBoudi.from + 70);
    const k = jawK(fr);
    return {
      brow: 0.3 * s0 + 0.5 * k,
      browTilt: 0.35 * s0,
      gasp: 0.15 * s0 + 0.4 * k,
      eyeX: 0.4 * Math.sin(fr * 0.05 + seed) * (1 - s0) + 0.45 * s0 * (1 - k),
      eyeY: -0.1 * k,
      headTilt: 5 * k * Math.sin(seed),
      smile: 0.04,
      bodyTurn: 0.55,
    };
  };
  const boyReveal = (seed: number, smirkOff: number) => (fr: number): Partial<Pose> => ({
    ...stunned(fr, seed),
    ...(fr < cBoudi.from + 80 ? smirkBehindHand(fr, -40, smirkEnd + smirkOff, seed) : {}),
  });

  const pun = (fr: number) => ramp(fr, cPun.from - 1, cPun.from + 14) * (1 - ramp(fr, cTwo.from - 8, cTwo.from + 6));
  const culpX = lerp(END6.culprit.x, END6.culprit.x + 52, ramp(f, cPun.from - 4, cPun.from + 16));
  const dadaX = END6.dada.x;
  const culpritReveal = (fr: number): Partial<Pose> => {
    const p = pun(fr);
    const sink = ramp(fr, cPun.from, cPun.from + 24);
    const wince = p * (0.5 + 0.5 * absSin(fr * 0.33));
    return {
      ...stunned(fr, 3),
      ...GESTURES6.sheepish,
      behind: 0,
      headNod: 8 * sink,
      headTilt: -9 * p,
      eyeY: 0.5 * sink,
      lid: 0.55 * wince,
      flush: 0.9 * sink,
      hunch: 0.35 * sink + 0.2 * p,
      brow: 0.5 * (1 - sink) + 0.4 * sink * (1 - p),
      browTilt: 0.5 * p,
      smile: 0.03,
      bodyTurn: 0.5,
      bodyY: -2.4 * p * absSin(fr * 0.33),
      gasp: 0.25 * p,
    };
  };
  const culpritOw = (fr: number) => pun(fr) * (0.3 + 0.28 * absSin(fr * 0.33));
  const dadaReveal = (fr: number): Partial<Pose> => {
    const p = pun(fr);
    const soft = ramp(fr, cTwo.from + 40, cTwo.from + 80);
    return {
      ...stunned(fr, 9),
      ...GESTURES6.handOnShoulder,
      reach: -p,
      reachUp: 0.3,
      brow: 0.3 * ramp(fr, cBoudi.from + 40, cBoudi.from + 70) * (1 - p),
      browTilt: -0.7 * p,
      lid: 0.12 * p,
      smile: 0.04 + 0.3 * soft,
      gasp: 0.2 * ramp(fr, cBoudi.from + 40, cBoudi.from + 70) * (1 - p) * (1 - soft),
      bodyTurn: 0.55,
      lean: 5 * p,
      eyeX: lerp(-0.47, 0.48, ramp(fr, cPun.from - 10, cPun.from + 4)) * (1 - soft),
      eyeY: 0.16 * (1 - soft) + 0.28 * p,
      headTurn: lerp(-0.22, 0.16, ramp(fr, cPun.from - 7, cPun.from + 11)) * (1 - soft) + headShake(fr, cPun.from + 11, 46, 0.08) * p,
      headNod: 3 * p,
    };
  };
  const dadaTalk = (fr: number) => pun(fr) * (0.28 + 0.2 * absSin(fr * 0.55));

  /* ---------------- the people: circle ---------------- */
  const BOY: Record<Key, { cast: typeof CAST.villageBoyA; seed: number; role: string }> = {
    boyB: { cast: CAST.villageBoyB, seed: 1, role: "b" },
    boyA: { cast: CAST.villageBoyA, seed: 2, role: "a" },
    boyC: { cast: CAST.villageBoyC, seed: 4, role: "c" },
    culprit: { cast: castC, seed: 3, role: "culprit" },
  };
  const landAt = (k: Key) => giveAt(nOf(k)) + lobLen(k);
  const mouthK = (k: Key, fr: number) => ramp(fr, landAt(k) + 3, landAt(k) + 11) * (1 - ramp(fr, landAt(k) + 15, landAt(k) + 22)); // the hand lifts it to his mouth
  const chewK = (k: Key, fr: number) => ramp(fr, landAt(k) + 14, landAt(k) + 22);
  const boyActing = (k: Key) => (fr: number): Partial<Pose> => {
    const { seed } = BOY[k];
    const isC = k === "culprit";
    const n = nOf(k);
    const b = seatOf(k);
    const toward = b.x < FBX ? 1 : -1;
    const wait = ramp(fr, seatFrom + 2, seatFrom + 16);
    const cup = ramp(fr, giveAt(n) - 12, giveAt(n) - 3) * (1 - ramp(fr, landAt(k) + 3, landAt(k) + 9)) * (1 - 0);
    const mk = mouthK(k, fr);
    const ck = chewK(k, fr);
    const surprise = ramp(fr, landAt(k) + 8, landAt(k) + 15) * (1 - ramp(fr, landAt(k) + 20, landAt(k) + 28));
    const bliss = ramp(fr, landAt(k) + 18, landAt(k) + 28) * (1 - ramp(fr, landAt(k) + 60, landAt(k) + 80));
    const after = ramp(fr, landAt(k) + 22, landAt(k) + 40);
    const sway = Math.sin((fr - landAt(k)) * 0.19 + seed) * ck;
    const shy = isC ? ramp(fr, seatFrom, seatFrom + 10) * (1 - ramp(fr, landAt(k) + 10, landAt(k) + 40)) : 0;
    const grin = isC ? ramp(fr, landAt(k) + 20, landAt(k) + 44) : 0;
    const eager = (1 - after) * (isC ? 0.2 : k === "boyA" ? 0.9 : k === "boyB" ? 0.68 : 0.38) * wait;
    const receive = k === "boyB"
      ? ramp(fr, giveAt(n) - 12, giveAt(n) - 2) * (1 - ramp(fr, giveAt(n) + 4, giveAt(n) + 12))
      : 0;
    const lickLid = 0.9 * bliss * (isC ? 0.8 : 1);
    const anticip = (1 - ck) * wait;
    return {
      bodyTurn: 0.4 * toward * 0 + 0.4,
      ...(cup > 0.05 ? mixPose({}, GESTURES6.cuppedPalms, cup) : {}),
      cupHands: cup * (1 - mk) * (1 - receive),
      reach: k === "boyB" ? receive : 0,
      rHand: k === "boyB" && fr >= giveAt(n) && fr < landAt(k) + 14 ? "hold" : receive > 0.25 ? "open" : "relaxed",
      mouthHand: k === "boyB" ? mk : -mk,
      // faces
      smile: 0.3 + 0.2 * anticip * (isC ? 0 : 1) + 0.5 * after + 0.35 * grin,
      cheeks: clamp(0.8 * ck * (0.55 + 0.45 * Math.sin((fr - landAt(k)) * 0.5 + seed))) + 0.15 * after,
      brow: 0.25 * eager * wait + 0.6 * surprise - (isC ? 0.15 * shy : 0),
      browTilt: isC ? 0.35 * shy : 0,
      lid: lickLid,
      gasp: 0.25 * surprise,
      eyeX: (isC ? -0.5 * shy + 0.4 * grin * Math.sin(fr * 0.07) : 0.3 * Math.sin(fr * 0.07 + seed) * anticip) + (after > 0.5 ? 0.3 * Math.sin(fr * 0.045 + seed) : 0),
      eyeY: isC ? 0.45 * shy : 0.1 * anticip,
      flush: isC ? 0.5 * shy + 0.4 * grin : 0.1 * after,
      // body: eager lean in, then rock side to side while chewing, small happy bounces, the culprit sheepish
      lean: 2.6 * eager * toward + 3.5 * sway + (isC ? -2 * shy : 0),
      headTilt: 4 * sway + (isC ? 6 * shy : 0) + 2 * (1 - ck) * Math.sin(fr * 0.05 + seed) * 0.5,
      headNod: (isC ? 7 * shy : 0) + 2.5 * ck * absSin((fr - landAt(k)) * 0.5),
      bodyY: -(0.9 + (k === "boyC" ? 0.8 : 0)) * absSin(fr * 0.5 + seed) * ck - 1.2 * eager * absSin(fr * 0.35 + seed) * (1 - ck) * wait * 0.5,
      hunch: 0.2 * shy,
    };
  };
  const chewMouth = (k: Key) => (fr: number) => {
    const ck = chewK(k, fr);
    const open = 0.05 + 0.16 * absSin((fr - landAt(k)) * 0.55 + BOY[k].seed);
    const giggle = k === "boyC" ? 0.1 * ramp(fr, landAt(k) + 34, landAt(k) + 50) * absSin(fr * 0.8) : 0;
    const bite = ramp(fr, landAt(k) + 8, landAt(k) + 14) * (1 - ramp(fr, landAt(k) + 14, landAt(k) + 20)) * 0.3; // the little "oh" as it goes in
    return ck * open + giggle + bite * (1 - ck);
  };

  /* Dada and Boudi in the circle: standing behind, softening */
  const laughBehind = (fr: number): Partial<Pose> => {
    const k = ramp(fr, giveAt(1) + 10, giveAt(1) + 30);
    const shake = absSin(fr * 0.8) * k;
    return { mouthHand: -k, smile: 0.5 + 0.4 * k, cheeks: 0.4 * k, lid: 0.3 * k, bodyY: -1.4 * shake, headTilt: 5 * k, bodyTurn: 0.55, lean: 1.2 * Math.sin(fr * 0.8) * k, eyeX: -0.3 };
  };
  const dadaCircle = (fr: number): Partial<Pose> => {
    const k = ramp(fr, giveAt(0), giveAt(0) + 30);
    return { smile: 0.12 + 0.36 * k, brow: 0.12 * (1 - k), cheeks: 0.15 * k, bodyTurn: 0.55, headTilt: 3 * k, eyeX: -0.3, lid: 0.12 * k };
  };

  /* ---------------- life ---------------- */
  const leafA = clamp((f - 150) / 110);
  const leafB = clamp((f - (giveAt(3) + 6)) / 120);

  /* ---------------- title and glimpse ---------------- */
  const titleIn = EASE.out(clamp((f - seriesAt + 6) / 40));
  const inT = clamp((f - previewAt) / 30);
  const gOpacity = f < previewAt || f >= previewEnd ? 0 : Math.min(EASE.inOut(inT), 1 - EASE.inOut(clamp((f - (previewEnd - 30)) / 30)));
  const life = EASE.inOut(clamp((f - previewAt) / Math.max(1, previewEnd - previewAt)));
  const labelIn = EASE.inOut(clamp((f - previewAt - 14) / 26)) * (gOpacity > 0 ? 1 : 0);
  const jarK = f >= insFrom - 3 && f < insTo + 3 ? Math.min(ramp(f, insFrom - 3, insFrom + 3), 1 - ramp(f, insTo - 3, insTo + 3)) : 0;
  const lightNow = seated ? LIGHT6_SUNSET : LIGHT6;

  /* ---------------- a lozenge in the air or in a hand ---------------- */
  const lozengeNodes = order.map((k, n) => {
    const col = (["red", "yellow", "green", "white"] as const)[n % 4];
    const g = giveAt(n);
    const land = landAt(k);
    const pm = palmOfBoy(k);
    const sp = offerSpot(k);
    const out: React.ReactNode[] = [];
    if (f >= g - 10 && f < g) {
      // lifted from the jar mouth, carried by the near hand to the offer spot
      const hand = seatedEp6Anchors(feedBalakProps(f)).nearPalm;
      const u = ramp(f, g - 11, g - 1);
      const jm = jarG.mouth;
      const p = hand ?? { x: lerp(jm.x, sp.x, u), y: lerp(jm.y, sp.y, u) };
      out.push(<Lozenge key={`c${k}`} x={p.x} y={p.y - 4} s={3.2} color={col} spin={toss(k) ? f * 4 : 0} />);
    } else if (f >= g && f < land) {
      const u = clamp((f - g) / (land - g));
      const e = EASE.inOut(u);
      out.push(<Lozenge key={`f${k}`} x={lerp(sp.x, pm.x, e)} y={lerp(sp.y - 4, pm.y, e) - Math.sin(u * Math.PI) * (toss(k) ? 34 : 8)} s={3.2} color={col} spin={f * 11} />);
    } else if (k === "boyB" && f >= land && f < land + 14) {
      out.push(<ReceivedLozenge key={`m${k}`} anchors={anch} fallback={pm} color={col} />);
    } else if (k !== "boyB" && f >= land && f < land + 15) {
      const a = anch.current[k];
      const mouth = a?.mouth;
      const wr = [a?.lWrist, a?.rWrist].filter(Boolean) as { x: number; y: number }[];
      const tgt = mouth ?? { x: pm.x, y: pm.y - 60 };
      const wrist = wr.length ? wr.reduce((b, w) => (Math.hypot(w.x - tgt.x, w.y - tgt.y) < Math.hypot(b.x - tgt.x, b.y - tgt.y) ? w : b)) : null;
      const u = ramp(f, land + 3, land + 11);
      const hand = wrist ? { x: lerp(wrist.x, tgt.x, 0.25), y: lerp(wrist.y, tgt.y, 0.25) } : tgt;
      const p = u < 0.05 || !wrist ? pm : { x: lerp(pm.x, hand.x, u), y: lerp(pm.y, hand.y, u) };
      out.push(<Lozenge key={`m${k}`} x={p.x} y={p.y} s={3.0} color={col} />);
    }
    return out;
  });

  return (
    <AbsoluteFill style={{ background: CARD_PALETTE.night, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, opacity: gOpacity <= 0 ? 1 : Math.max(0, 1 - gOpacity * 8) }}>
        <GhibliStage cam={cam} background="#d8c79a">
          <Landscape f={f} place="field" />
          <GhibliLayer depth={1}>
            <MangoShade x={TREE.x} y={TREE.y} />
            <Mango x={TREE.x} y={TREE.y} height={TREE.h} f={f} />
            <CalmGroundCover patches={[{ x: TREE.x - 40, y: TREE.y + 4, w: 260, s: 0.8, ferns: 1, flowers: 3, seed: 11 }]} lifeF={f} />
            <GhibliDappledLight region={{ x: 1000, y: 880, w: 1000, h: 230 }} lifeF={f} intensity={lerp(0.42, 0.62, gold)} squash={0.4} lightColor={gold > 0.4 ? "#ffd9a0" : undefined} />
            {leafA > 0 && leafA < 1 && <Ep05MangoLeaf x={1290 + 22 * Math.sin(leafA * 7)} y={lerp(520, 960, leafA)} s={1.1} rot={-30 + 44 * Math.sin(leafA * 6)} twirl={leafA * 6} />}
            {leafB > 0 && leafB < 1 && <Ep05MangoLeaf x={1210 + 20 * Math.sin(leafB * 6 + 1)} y={lerp(540, 940, leafB)} s={1.0} rot={20 - 40 * Math.sin(leafB * 5)} twirl={leafB * 5} />}
          </GhibliLayer>
          <GhibliLayer depth={1}>
            <GhibliBirdFlock f={f} start={cLoz.from + 40} dur={240} from={{ x: -80, y: 300 }} to={{ x: 2000, y: 210 }} count={5} s={1.2} lifeF={f} />
          </GhibliLayer>
          <GhibliLayer depth={1}>
            <FigureDefs f={f} zoom={cam.zoom} rim={lerp(0.5, 0.9, gold)} />
            {(() => {
              const items: { y: number; el: React.ReactNode }[] = [];
              if (!seated) {
                items.push({
                  y: END6.boyB.y,
                  el: <Actor6 key="boyB" cast={CAST.villageBoyB} role="b" sceneId={SC} voice="" x={END6.boyB.x} y={END6.boyB.y} s={END6.boyB.s} f={f} light={lightNow} agape={jaw(1)} acting={boyReveal(1, 0)} />,
                });
                items.push({
                  y: END6.boyA.y,
                  el: <Actor6 key="boyA" cast={CAST.villageBoyA} role="a" sceneId={SC} voice="" x={END6.boyA.x} y={END6.boyA.y} s={END6.boyA.s} f={f} light={lightNow} agape={jaw(2)} acting={boyReveal(2, 8)} />,
                });
                items.push({
                  y: END6.boyC.y,
                  el: <Actor6 key="boyC" cast={CAST.villageBoyC} role="c" sceneId={SC} voice="" x={END6.boyC.x} y={END6.boyC.y} s={END6.boyC.s} f={f} flip light={lightNow} agape={jaw(4)} acting={boyReveal(4, 4)} />,
                });
                items.push({
                  y: END6.culprit.y,
                  el: (
                    <Actor6
                      key="culprit"
                      cast={castC}
                      role="culprit"
                      sceneId={SC}
                      voice=""
                      x={culpX}
                      y={END6.culprit.y}
                      s={END6.culprit.s}
                      f={f}
                      light={lightNow}
                      acting={culpritReveal}
                      agape={culpritOw}
                      breathRate={1.2}
                    />
                  ),
                });
                items.push({
                  y: END6.dada.y,
                  el: (
                    <Actor6
                      key="dada"
                      cast={castD}
                      role="d"
                      sceneId={SC}
                      voice=""
                      x={dadaX}
                      y={END6.dada.y}
                      s={END6.dada.s}
                      f={f}
                      flip
                      light={lightNow}
                      acting={dadaReveal}
                      agape={(fr) => dadaTalk(fr) + 0.55 * jaw(5)(fr)}
                      reachAt={() => ({ x: culpX + 12 * END6.culprit.s, y: END6.culprit.y - 196 * END6.culprit.s })}
                    />
                  ),
                });
                items.push({
                  y: BOUDI.y,
                  el: (
                    <React.Fragment key="boudi">
                      <Actor6
                        cast={castBoudi}
                        role="boudi"
                        sceneId={SC}
                        voice=""
                        x={boudiX}
                        y={BOUDI.y}
                        s={BOUDI.s}
                        f={f}
                        flip
                        light={lightNow}
                        acting={boudiActing}
                        agape={boudiTalk}
                        reachAt={boudiReach}
                        anchors={bAnch}
                      />
                      {f > wB1.start + 20 && <NoteAtWrist anch={noteAnch} which={f >= cTwo.from + 2 ? "lWrist" : "rWrist"} s={1.5} rot={lerp(-8, 60, 1 - noteUp(f))} bend={lerp(0.5, 0.15, noteUp(f))} />}
                    </React.Fragment>
                  ),
                });
              } else {
                (order as readonly Key[]).forEach((k) => {
                  const b = seatOf(k);
                  items.push({
                    y: b.y,
                    el: (
                      <Actor6
                        key={k}
                        cast={BOY[k].cast}
                        role={BOY[k].role}
                        sceneId={SC}
                        voice=""
                        seated
                        sitStyle="crossLegged"
                        x={b.x}
                        y={b.y}
                        s={b.s}
                        f={f}
                        flip={b.x > FBX}
                        light={lightNow}
                        acting={boyActing(k)}
                        agape={chewMouth(k)}
                        reachAt={() => palmOfBoy(k)}
                        anchors={grab(k)}
                      />
                    ),
                  });
                });
                items.push({
                  y: SEAT.dada.y,
                  el: <Actor6 key="dada" cast={castD} role="d" sceneId={SC} voice="" x={SEAT.dada.x} y={SEAT.dada.y} s={SEAT.dada.s} f={f} flip light={lightNow} acting={dadaCircle} />,
                });
                items.push({
                  y: SEAT.boudi.y,
                  el: <Actor6 key="boudi" cast={castBoudi} role="boudi" sceneId={SC} voice="" x={SEAT.boudi.x} y={SEAT.boudi.y} s={SEAT.boudi.s} f={f} flip light={lightNow} acting={laughBehind} />,
                });
              }
              // Biru
              const balakEl = !seated ? (
                f < cCall.from ? (
                  <Ep05SeatedBalak
                    key="balak"
                    {...revBalakProps(f)}
                    expression="serene"
                    face={{ lookX: 0.3, smile: 0.3 + 0.3 * palmOut, eyesDown: 0.55 * palmOut }}
                    mouth={0}
                    talk={0}
                    glowK={0}
                    zoom={cam.zoom}
                    inkDefs={false}
                  />
                ) : (
                  <Ep05SeatedBalak key="balak" {...callBalakProps(f)} expression="serene" face={{ lookX: 0.2, smile: 0.55 }} mouth={0} talk={0} glowK={0} zoom={cam.zoom} inkDefs={false} />
                )
              ) : (
                <Ep05SeatedBalak
                  key="balak"
                  {...feedBalakProps(f)}
                  expression="serene"
                  face={{ lookX: 0.15, smile: 0.5, eyesDown: 0.2 * (1 - reachN) }}
                  mouth={0}
                  talk={0}
                  glowK={glow}
                  zoom={cam.zoom}
                  inkDefs={false}
                />
              );
              items.push({ y: seated ? FBY : BY, el: balakEl });
              return items.sort((p, q) => p.y - q.y).map((o) => o.el);
            })()}
            {seated && (
              <>
                <ContactShadow x={jar.x} y={jar.y + 7} rx={25} ry={6} opacity={0.22} castStretch={1.05} />
                <JarNoLid x={jar.x} y={jar.y} s={jar.s} fill={0.85 - 0.04 * Math.min(4, order.filter((_, n) => f > giveAt(n)).length)} />
                <LidArt x={FBX - dirNow * 62} y={FBY + 14} s={jar.s * 0.9} />
              </>
            )}
            {seated && lozengeNodes}
            {/* the coins: dropped into the palm, held while he looks up */}
            {!seated && f >= cTwo.from + 36 && f < cTha.from + 30 && <TwoAnnas x={revPalm.x} y={revPalm.y - 1} s={2.6} arrangement="palm" />}
            {!seated && f >= cTwo.from + 20 && f < cTwo.from + 36 && (
              <TwoAnnas x={lerp(revPalm.x - 6, revPalm.x, ramp(f, cTwo.from + 20, cTwo.from + 36))} y={lerp(revPalm.y - 36, revPalm.y - 1, ramp(f, cTwo.from + 20, cTwo.from + 36))} s={2.6} arrangement="pair" />
            )}
            {/* two or three soft glints as each lozenge leaves the jar, never a burst */}
            {seated &&
              order.map((k, n) => (
                <React.Fragment key={`g${k}`}>
                  <Glint x={jarG.mouth.x - 6} y={jarG.mouth.y - 4} f={f} start={giveAt(n) - 11} dur={16} s={0.9} />
                  <Glint x={offerSpot(k).x + 6} y={offerSpot(k).y - 10} f={f} start={giveAt(n) - 3} dur={14} s={0.7} />
                </React.Fragment>
              ))}
            {/* life: sparrows come down to the crumbs, a leaf drifts, pollen in the late light */}
            {seated && <Sparrow x={1370} y={1064} s={1.15} f={f} land={giveAt(2) + 24} from={{ dx: 330, dy: -330 }} face={-1} seed={2} />}
            {seated && <Sparrow x={1640} y={1068} s={1.0} f={f} land={giveAt(3) + 16} from={{ dx: 360, dy: -260 }} face={-1} seed={5} />}
            <PollenMotes f={f} k={gold} region={{ x: 1000, y: 520, w: 1000, h: 460 }} />
          </GhibliLayer>
          <GhibliLayer depth={1}>
            <CalmGroundCover
              patches={[{ x: 120, y: 1060, w: 520, s: 1.15, ferns: 2, flowers: 5, seed: 3 }, { x: 1790, y: 1070, w: 560, s: 1.2, ferns: 2, flowers: 6, seed: 9 }]}
              lifeF={f}
              shadows={false}
            />
            <PondButterflies flowers={[{ x: 170, y: 1050 }, { x: 1820, y: 1058 }, { x: 1500, y: 1070 }]} lifeF={f} s={1.1} />
          </GhibliLayer>
          <GhibliGrade warmth={lerp(0.26, 0.4, gold)} vignette={0.36} bloomAt={[75, 22]} paperOpacity={0.22} />
        </GhibliStage>
        <WarmWash amount={lerp(0.1, 0.3, gold)} vignette={0.1 + 0.06 * gold} color={gold > 0.3 ? "#ffb868" : "#ffcf8a"} />
        {/* the low sun: a soft golden bloom from the left, growing over the outro */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background: "radial-gradient(ellipse 70% 80% at 18% 22%, rgba(255,196,110,0.5) 0%, rgba(255,170,80,0.18) 45%, rgba(255,150,60,0) 75%)",
            mixBlendMode: "soft-light",
            opacity: 0.8 * gold,
          }}
        />
      </div>

      {/* the sunlit jar: the match cut, macro */}
      {jarK > 0 && <JarInsert k={jarK} f={f - insFrom} />}

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 150,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: titleIn * (1 - gOpacity),
          transform: `translateY(${(1 - titleIn) * 14}px)`,
        }}
      >
        <div style={{ fontFamily: BN_FONT, fontSize: 64, fontWeight: 700, color: "#FFF1D6", textShadow: labelShadow }}>ছোটদের বালক ঠাকুরের গল্প</div>
        <div style={{ marginTop: 20, width: 440, height: 3, borderRadius: 2, background: `linear-gradient(90deg, transparent, ${CARD_PALETTE.gold}, transparent)` }} />
      </div>

      {gOpacity > 0 && (
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "radial-gradient(ellipse 60% 62% at 50% 44%, rgba(30,14,28,0.62) 0%, rgba(30,14,28,0.5) 55%, rgba(30,14,28,0.22) 100%)",
              opacity: gOpacity,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: (W - VIG_W) / 2,
              top: VIG_TOP,
              width: VIG_W,
              height: VIG_H,
              overflow: "hidden",
              opacity: gOpacity,
              WebkitMaskImage: VIG_MASK,
              maskImage: VIG_MASK,
              transform: `translate(${(7 - 14 * life).toFixed(2)}px, ${(3 - 6 * life).toFixed(2)}px) scale(${(1 + 0.035 * life).toFixed(4)})`,
              pointerEvents: "none",
            }}
          >
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
              <PathshalaGlimpse f={f} />
            </svg>
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: VIG_TOP + VIG_H - 46,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              fontFamily: BN_FONT,
              opacity: Math.min(labelIn, gOpacity),
              pointerEvents: "none",
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 2.5, color: "#FFD98E", textShadow: labelShadow, marginBottom: 4 }}>— আসছে পরের পর্ব —</div>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 2, color: "#FFE8B0", textShadow: labelShadow }}>{EP7_LABEL}</div>
            <div style={{ marginTop: 2, fontSize: 30, fontWeight: 600, color: "#FFF3DC", textShadow: labelShadow, whiteSpace: "nowrap" }}>{EP7_NAME}</div>
          </div>
        </>
      )}

      <div style={{ position: "absolute", inset: 0, background: CARD_PALETTE.night, opacity: dark, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};

/**
 * The full-frame jar macro in the warm low sun, over the SAME field (the blurred field plate and mango shade, no other
 * place): the lid lifts, the coloured lozenges glint, two or three soft sparkles. `f` counts from the cut.
 */
const JarInsert: React.FC<{ k: number; f: number }> = ({ k, f }) => {
  const lid = ramp(f, 4, 22);
  const ga = lozengeJarAnchors({ x: 960, y: 900, s: 15, lidOpen: lid });
  const glint = 0.5 + 0.5 * Math.sin(f * 0.22);
  return (
    <AbsoluteFill style={{ opacity: k, overflow: "hidden", background: "#3a3010" }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <radialGradient id="jr-sun" cx="30%" cy="22%" r="80%">
            <stop offset="0%" stopColor="#ffe9b0" stopOpacity={0.9} />
            <stop offset="45%" stopColor="#f3c070" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#3a3a14" stopOpacity={0.55} />
          </radialGradient>
          <radialGradient id="jr-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff0c0" stopOpacity={0.75} />
            <stop offset="100%" stopColor="#fff0c0" stopOpacity={0} />
          </radialGradient>
          <filter id="jr-blur">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </defs>
        <g filter="url(#jr-blur)">
          <SvgSky kind="afternoon" f={f} />
          <SvgFarCanopy y={650} f={f} seed={143} dense buryTrunks />
          <PlayingFieldArch f={f} />
        </g>
        <rect width={W} height={H} fill="url(#jr-sun)" opacity={0.7} />
        {/* the grass the jar stands in, a few crumbs of colour */}
        <ellipse cx={960} cy={902} rx={520} ry={44} fill="#1f2a08" opacity={0.35} />
        <g opacity={0.95}>
          {Array.from({ length: 34 }, (_, i) => {
            const x = 520 + i * 26 + ((i * 37) % 17);
            const h = 54 + ((i * 53) % 46);
            return <path key={i} d={`M ${x} 940 Q ${x + 6 + (i % 3) * 3} ${940 - h * 0.6} ${x + 3 + (i % 5)} ${940 - h}`} stroke={i % 3 === 0 ? "#7a9a2c" : "#5f8422"} strokeWidth={4} fill="none" strokeLinecap="round" />;
          })}
        </g>
        <ellipse cx={ga.mouth.x} cy={ga.mouth.y} rx={340} ry={280} fill="url(#jr-glow)" opacity={0.35 + 0.2 * glint} />
        <JarNoLid x={960} y={900} s={15} fill={0.9} />
        {(() => {
          const e = ramp(f, 4, 24);
          const lx = lerp(960 + 60, 1340, e);
          const ly = lerp(900 - 40 * 15 * 1.0, 930, e) - Math.sin(e * Math.PI) * 140;
          return <LidArt x={lx} y={ly} s={14} rot={lerp(20, 0, e)} />;
        })()}
        {/* three loose lozenges at its foot */}
        <Lozenge x={640} y={930} s={13} color="red" spin={20} />
        <Lozenge x={1180} y={930} s={13} color="green" spin={70} />
        <Lozenge x={1500} y={915} s={12} color="yellow" spin={140} />
        {/* soft glints on the glass and on the lozenges (never a burst) */}
        <path d={`M ${ga.top.x + 70} ${ga.top.y + 180} l 10 -30 l 10 30 l 30 10 l -30 10 l -10 30 l -10 -30 l -30 -10 z`} fill="#fffbe6" opacity={0.7 * glint} />
        <path d={`M 1180 905 l 6 -18 l 6 18 l 18 6 l -18 6 l -6 18 l -6 -18 l -18 -6 z`} fill="#fffbe6" opacity={0.6 * (1 - glint)} />
        <path d={`M 640 905 l 5 -15 l 5 15 l 15 5 l -15 5 l -5 15 l -5 -15 l -15 -5 z`} fill="#fffbe6" opacity={0.55 * Math.max(0, Math.sin(f * 0.22 + 2))} />
      </svg>
    </AbsoluteFill>
  );
};


/** the jar with its lid taken off: everything above the rim is clipped away (the lid is drawn on the grass by LidArt) */
const JarNoLid: React.FC<{ x: number; y: number; s: number; fill: number }> = ({ x, y, s, fill }) => {
  const id = `jnl${Math.round(x)}_${Math.round(s * 10)}`;
  return (
    <g>
      <defs>
        <clipPath id={id}>
          <rect x={x - 40 * s} y={y - 41 * s} width={80 * s} height={80 * s} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <LozengeJar x={x} y={y} s={s} lidOpen={1} fill={fill} />
      </g>
    </g>
  );
};

/** the turned wooden lid lying on its rim on the grass, knob up (same art as the jar's lid) */
const LidArt: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(s * PROP_CM).toFixed(3)})`}>
    <ellipse cx={0.6} cy={0.3} rx={6.4} ry={1.5} fill="#000" opacity={0.28} />
    <path d="M -5.7 -2.4 L -5.7 0 A 5.7 1.4 0 0 0 5.7 0 L 5.7 -2.4 Z" fill="#8e5e30" />
    <path d="M -5.7 -1.2 A 5.7 1.4 0 0 0 5.7 -1.2" stroke="#5a3a1a" strokeWidth={0.12} fill="none" opacity={0.5} />
    <ellipse cx={0} cy={-2.4} rx={5.7} ry={1.4} fill="#a8743e" />
    <ellipse cx={0} cy={-2.4} rx={4.2} ry={1.0} fill="none" stroke="#7a4e28" strokeWidth={0.12} opacity={0.5} />
    <rect x={-0.5} y={-3.5} width={1.0} height={1.1} fill="#7a4e28" />
    <ellipse cx={0} cy={-4.0} rx={1.2} ry={0.85} fill="#94623a" />
    <ellipse cx={-0.35} cy={-4.25} rx={0.45} ry={0.28} fill="#e2b47a" opacity={0.6} />
  </g>
);
