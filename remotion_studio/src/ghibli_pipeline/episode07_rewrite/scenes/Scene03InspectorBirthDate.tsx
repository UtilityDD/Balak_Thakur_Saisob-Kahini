import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clamp, lerp } from "../../../cinematic/core/anim";
import type { Cam } from "../../../cinematic/core/Stage";
import { type Pose, type PropRenderer, walkPose, walkTravel, gestureEnv, headNods, jabPulse } from "../../../cinematic/rig/Puppet";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { PondButterflies, PondBankGroundCover } from "../../episode04/Ep04PondLife";
import { GhibliBirdFlock, GhibliDappledLight } from "../../core/GhibliLifeKit";
import { GhibliGrade, GhibliLayer, GhibliPreload, GhibliStage } from "../../GhibliStage";
import { Ep05SeatedBalak, Ep05StandingBalak, ep05StandingProps } from "../../episode05_rewrite/Ep05RewriteCast";
import { ep05GlowBeat } from "../../episode05_rewrite/Ep05BalakDivine";
import { standingChildJoints, standingLocal } from "../../../episode05/rig/StandingChild";
import { camAt, FigureDefs, frameOn, PaintedPlate, PLATE_RECT, plateKeep, ramp, type Shot, shotAt, WarmWash } from "../../episode05_rewrite/scenes/RewriteKit";
import { EP07_CHILD_SCALE, Ep07PupilFillers, makeEp07UmbrellaInHand } from "../Ep07Cast";
import { ep07rPhraseLocal } from "../subtitles";
import { roleMouth7, span } from "./Ep07Skel";
import { makeLetterInHand, makeSlateInHand, S03Diya, S03Garland, S03HungCane, S03LeafStrip, S03Letter, S03Macha, S03MealTray, S03Register } from "./S03_Props";
import { S03_LIGHT, S03_LIGHT_NIGHT, S03StandIn, type S03CastId } from "./S03_StandIns";

/**
 * Scene 03 `03_inspector_visit_and_birth_date` (Chapter 13; blueprint section 4). Acting pass 2026-11-30.
 *
 * STORY SHOWN (STO-22): 03a Labababu smiles and waves Biru back to his mat (relief ripples through the class); a runner brings
 * the notice; Labababu reads it and goes pale; a sleepless night under the oil lamp (night view); the kaviraj fish dwindle from
 * 20 to 4 on the tray and the milk stays full (meal view); the cane hangs unused on its peg; Labababu teaches the Buddha lesson
 * earnestly while the pupils write on slates; 03b Student 3 whispers behind his hand; AG4 the shed decked with debdaru garlands,
 * the Inspector arrives (umbrella, shoes, spectacles), namaskar; 03c the lesson, his sudden turn to Biru; 03d-03k the Q and A
 * (Biru stands, hand to chest "আমি?", name, father, the exact birth date) with GLOW BEAT 2 rising on the date and holding
 * through P8; 03l-03o Student 2 stammers, Student 3 blurts "ভূমিদাস", the class stifles laughter; 03p the praise, Labababu
 * beams, P9 the Inspector opens his umbrella and goes, Biru stands (sits) calm.
 *
 * STAND-INS (the director will paint the real plates): set = ghibli_ep06/glimpse_ep07_pathshala.png (open thatched shed; the real
 * `pathshala_interior_3tiers` is missing, requested). All plate paths live in EP07_VIEWS. The tin chouchala exterior is not
 * available either. The three tiers are suggested by the plate's mats (class 1), set-in posts (class 2) and a bamboo macha (class 3).
 * People: Ep07Cast (Labababu, Inspector, Students 1 to 3, pandits). Messenger = S03_StandIns re-tinted listenerA.
 * Back rows = Ep07PupilFillers (painted, cheap); 6 animated principals plus 2 silent pandits.
 *
 * Everything is keyed to spans and caption phrases (never raw frames except small offsets inside a span).
 * Plants stand still (no sway clocks); creatures (butterflies, birds, the lamp flame) move on the life clock.
 */

export const SC3 = "03_inspector_visit_and_birth_date";
const SC = SC3;

/** Every stand-in plate path of this scene, in ONE place (a real plate drops in here). */
export const EP07_VIEWS = {
  classroom: { plate: "images/ghibli_ep06/glimpse_ep07_pathshala.png", standIn: "pathshala interior stand-in (open thatched shed; real: pathshala_interior_3tiers)" },
} as const;
const PLATE = EP07_VIEWS.classroom.plate;

const L = (k: string) => span(SC, k);
const ph = (s: string, fb: number) => ep07rPhraseLocal(SC, s, fb);

const T = {
  a: L("03a_Narrator_InspectorPanic.wav"),
  b: L("03b_Student3_WishInspector.wav"),
  ag4: L("AG4_inspector_arrives"),
  c: L("03c_Narrator_InspectorArrives.wav"),
  d: L("03d_Inspector_BuddhaQ.wav"),
  e: L("03e_Balak_MeSir.wav"),
  p7: L("P7"),
  f: L("03f_Inspector_AskName.wav"),
  g: L("03g_Balak_MyName.wav"),
  h: L("03h_Inspector_AskFather.wav"),
  i: L("03i_Balak_FatherName.wav"),
  j: L("03j_Inspector_AskBirthDate.wav"),
  k: L("03k_Balak_ExactBirthDate.wav"),
  p8: L("P8"),
  l: L("03l_Inspector_AskGrandfather.wav"),
  m: L("03m_Student2_Stammer.wav"),
  n: L("03n_Inspector_AskMaternal.wav"),
  o: L("03o_Student3_Bhumidash.wav"),
  p: L("03p_Inspector_PraiseBiru.wav"),
  p9: L("P9"),
};
const PH = {
  smile: T.a.from,
  news: ph("খবর এল", T.a.from + 84),
  coming: ph("পাঠশালা দেখতে", T.a.from + 135),
  sleepless: ph("শুনেই", T.a.from + 211),
  fish: ph("এক কুড়ি", T.a.from + 361),
  milk: ph("দুধও", T.a.from + 379),
  cane: ph("বেত ছোঁয়া", T.a.from + 427),
  buddha: ph("আন্তরিক", T.a.from + 470),
  arrived: ph("ইন্সপেক্টর বাবু এলেন", T.c.from + 67),
  teach: ph("সদ্য শেখানো", T.c.from + 104),
  suddenly: ph("হঠাৎ", T.c.from + 217),
  dateStart: ph("বাংলা ১৩২৭", T.k.from + 66),
  tuesday: ph("মঙ্গলবার", T.k.from + 167),
  boyLittle: ph("ঐ ছোট ছেলেটি", T.p.from + 41),
  likedHim: ph("ওকে আমার", T.p.from + 85),
  talent: ph("প্রতিভার", T.p.from + 144),
  future: ph("দেখবেন", T.p.from + 233),
};

/** SOUND anchors (scene-local frames; the sound pass adds the scene start). Everything the picture now shows that makes a noise. */
export const S03_SOUND = {
  /** Labababu's relieved chuckle / cloth as he waves Biru back */
  waveOff: T.a.from + 26,
  /** the messenger's bare footsteps running in (window) */
  runnerSteps: { from: PH.news - 14, to: PH.news + 28 },
  /** the paper changing hands */
  letterPass: PH.news + 34,
  /** Labababu's sharp gasp on "ইন্সপেক্টর আসবেন" */
  labababuGasp: PH.coming + 6,
  /** the night bed (crickets, lamp) window, with the oil-lamp flame */
  nightBed: { from: PH.sleepless - 6, to: PH.fish - 6 },
  /** the sleepless sighs and the restless shift on the mat */
  nightSighs: [PH.sleepless + 30, PH.sleepless + 84, PH.sleepless + 128],
  /** three nibbles at the fish (picks), then the plate pushed away: brass thali scrape */
  fishPicks: [PH.fish + 6, PH.fish + 22, PH.fish + 38],
  thaliPush: PH.milk + 14,
  /** Labababu's tut / dry swallow when he sees the cane on its peg */
  caneGlance: PH.cane + 6,
  /** slates: chalk scratching while the class writes the Buddha lesson */
  slateScratch: { from: PH.buddha, to: T.b.from - 8 },
  /** the stage whisper and the stifled giggles in 03b */
  whisperGiggle: [T.b.from + 20, T.b.from + 78, T.b.from + 104],
  classFreeze: T.b.to - 22,
  /** the Inspector's shoes on the earth (walk windows) */
  inspectorSteps: [
    { from: T.ag4.from - 4, to: T.ag4.from + 146 },
    { from: PH.suddenly + 14, to: PH.suddenly + 70 },
    { from: T.l.from + 6, to: T.l.from + 42 },
    { from: T.p.from - 14, to: T.p.from + 50 },
    { from: T.p9.from + 10, to: T.p9.from + 90 },
  ],
  /** namaskar cloth rustle (Labababu, pupils) */
  namaskar: PH.arrived + 20,
  /** Balak stands: cloth and a settle; Balak sits again */
  balakStands: T.d.to - 8,
  balakSits: T.l.from - 2,
  /** S2 and S3 rise and sit (cloth) */
  s2Up: T.l.from + 22,
  s2Down: T.n.from + 8,
  s3Up: T.n.from + 30,
  s3Down: T.p.from + 14,
  /** the class snickers after "ভূমিদাস" (kid laughter, stifled) */
  classSnicker: T.o.from + 40,
  /** the umbrella snapping open on the parting step */
  umbrellaOpen: T.p9.from + 22,
  /** GLOW BEAT 2: soft shimmer and bansuri rise (begin, peak at the end of 03k, hold through P8, fall in 03l) */
  glowBeat2: { rise: PH.tuesday, peak: T.k.to, holdEnd: T.p8.to },
  /** the P8 hush: near silence under the glow */
  p8Hush: { from: T.p8.from, to: T.p8.to },
  /** Labababu's delighted pat on Biru is in the outro; the scene ends on the Inspector walking out */
  inspectorExit: T.p9.from + 10,
} as const;

/* ------------------------------------------------------------------ */
/* Camera                                                              */
/* ------------------------------------------------------------------ */

type View = "class" | "night" | "meal";
const WIDE = frameOn(1010, 690, 1.22);
const BAL = { x: 1120, y: 940 };
const INS_POST = { x: 1262, y: 985 };

const SHOTS: Shot[] = [
  { name: "open", from: 0, view: "class", cam: WIDE, push: { to: frameOn(1180, 690, 1.32), a: T.a.from + 8, b: T.a.from + 84 }, note: "Labababu smiles, Biru goes back" },
  { name: "runner", from: PH.news - 6, view: "class", cam: frameOn(1600, 700, 1.4) },
  { name: "letter", from: PH.coming - 6, view: "class", cam: frameOn(1570, 690, 2.0) },
  { name: "night", from: PH.sleepless - 6, view: "night", cam: frameOn(1000, 760, 1.3), push: { to: frameOn(940, 770, 1.5), a: PH.sleepless + 20, b: PH.fish - 20 } },
  { name: "meal", from: PH.fish - 6, view: "meal", cam: frameOn(1010, 900, 1.6) },
  { name: "cane", from: PH.cane - 6, view: "class", cam: frameOn(1610, 650, 1.55) },
  { name: "teach", from: PH.buddha - 6, view: "class", cam: frameOn(1100, 650, 1.12), push: { to: frameOn(1000, 700, 1.3), a: PH.buddha + 20, b: T.b.from - 40 } },
  { name: "whisper", from: T.b.from - 6, view: "class", cam: frameOn(860, 790, 1.8) },
  { name: "AG4", from: T.ag4.from - 6, view: "class", cam: frameOn(1300, 650, 1.1) },
  { name: "greet", from: PH.arrived - 6, view: "class", cam: frameOn(1470, 700, 1.5) },
  { name: "lesson", from: PH.teach - 6, view: "class", cam: frameOn(1100, 650, 1.1), push: { to: frameOn(1180, 690, 1.25), a: PH.teach + 30, b: PH.suddenly - 30 } },
  { name: "turn", from: PH.suddenly - 6, view: "class", cam: frameOn(1330, 700, 1.7) },
  { name: "03d two", from: T.d.from - 6, view: "class", cam: frameOn(1230, 740, 1.6) },
  { name: "03e balak", from: T.d.to + 6, view: "class", cam: frameOn(BAL.x + 10, 780, 2.3) },
  { name: "03f two", from: T.f.from - 6, view: "class", cam: frameOn(1210, 750, 1.65) },
  { name: "03g balak", from: T.g.from - 6, view: "class", cam: frameOn(BAL.x + 10, 780, 2.3) },
  { name: "03h insp", from: T.h.from - 6, view: "class", cam: frameOn(INS_POST.x - 10, 700, 2.0) },
  { name: "03i balak", from: T.i.from - 6, view: "class", cam: frameOn(BAL.x + 10, 780, 2.3) },
  { name: "03j insp", from: T.j.from - 6, view: "class", cam: frameOn(INS_POST.x - 10, 700, 2.0) },
  { name: "03k balak", from: T.k.from - 6, view: "class", cam: frameOn(BAL.x + 10, 780, 2.2), push: { to: frameOn(BAL.x + 6, 775, 2.6), a: PH.dateStart, b: T.k.to - 10 } },
  { name: "03l wide", from: T.l.from - 6, view: "class", cam: frameOn(960, 650, 1.06) },
  { name: "03m s2", from: T.m.from - 6, view: "class", cam: frameOn(800, 790, 2.0) },
  { name: "03n wide", from: T.n.from - 6, view: "class", cam: frameOn(930, 700, 1.3) },
  { name: "03o s3", from: T.o.from - 6, view: "class", cam: frameOn(960, 790, 2.1) },
  { name: "03p insp", from: T.p.from - 6, view: "class", cam: frameOn(1400, 710, 1.55) },
  { name: "03p balak", from: PH.boyLittle - 6, view: "class", cam: frameOn(BAL.x, 800, 2.0) },
  { name: "03p two", from: PH.likedHim - 6, view: "class", cam: frameOn(1440, 710, 1.55), push: { to: frameOn(1470, 700, 1.9), a: PH.future - 20, b: T.p.to - 20 } },
  { name: "P9 wide", from: T.p9.from - 6, view: "class", cam: frameOn(1250, 650, 1.08) },
];

const VIEW_AT = (f: number): View => (f >= PH.sleepless - 6 && f < PH.fish - 6 ? "night" : f >= PH.fish - 6 && f < PH.cane - 6 ? "meal" : "class");

/* ------------------------------------------------------------------ */
/* Small helpers                                                       */
/* ------------------------------------------------------------------ */

const win = (f: number, a: number, b: number, c: number, d: number) => ramp(f, a, b) * (1 - ramp(f, c, d));
const sn = (f: number, a: number, rate: number, seed: number) => Math.sin(f * rate + seed + a);

/** A boy's smirk behind his hand (hand to the mouth, shoulders shaking), `a` to `b`. */
const smirk = (fr: number, a: number, b: number, seed = 0): Partial<Pose> => {
  const k = win(fr, a, a + 12, b, b + 12);
  const shake = Math.abs(Math.sin(fr * 0.85 + seed * 2)) * k;
  return { mouthHand: -k, smile: lerp(0.3, 0.95, k), cheeks: 0.25 * k, brow: 0.15 * k, lid: 0.2 * k, eyeX: 0.3 * k * sn(fr, 0, 0.07, seed), bodyY: -1.6 * shake, lean: 1.4 * k * sn(fr, 0, 0.85, seed * 2) };
};

interface Seg {
  start: number;
  dur: number;
  fromX: number;
  toX: number;
}
const segAt = (segs: Seg[], f: number): Seg => {
  let s = segs[0];
  for (const q of segs) if (f >= q.start) s = q;
  return s;
};

/* ------------------------------------------------------------------ */
/* The cast: placements and walks                                      */
/* ------------------------------------------------------------------ */

const K = 0.84;
const LAB = { x: 1560, y: 935, s: 0.86 * 1.0 };
const INS_S = 0.86;
const INS_Y = 985;
const BOY_S = 0.72;

const INS_SEGS: Seg[] = [
  { start: T.ag4.from - 4, dur: 150, fromX: 2150, toX: 1390 },
  { start: PH.suddenly + 14, dur: 56, fromX: 1390, toX: INS_POST.x },
  { start: T.l.from + 6, dur: 36, fromX: INS_POST.x, toX: 1190 },
  { start: T.p.from - 14, dur: 64, fromX: 1190, toX: 1390 },
  { start: T.p9.from + 10, dur: 80, fromX: 1390, toX: 2150 },
];
const RUN_SEG: Seg = { start: PH.news - 14, dur: 40, fromX: 1990, toX: 1715 };
const RUN_OUT: Seg = { start: PH.news + 62, dur: 44, fromX: 1715, toX: 2060 };
const RUN_Y = 950;

interface PupilDef {
  key: "s1" | "s2" | "s3";
  who: S03CastId;
  role: string;
  x: number;
  y: number;
  i: number;
  up?: number;
  down?: number;
}
const PUPILS: PupilDef[] = [
  { key: "s1", who: "s1", role: "student1", x: 640, y: 945, i: 1 },
  { key: "s2", who: "s2", role: "student2", x: 800, y: 945, i: 2, up: T.l.from + 22, down: T.n.from + 8 },
  { key: "s3", who: "s3", role: "student3", x: 960, y: 945, i: 3, up: T.n.from + 30, down: T.p.from + 14 },
];

/** Balak stands for the Q and A (a cut hides the swap): from the end of 03d to the sit in 03l. */
const balakStandsAt = (f: number) => f >= T.d.to + 4 && f < T.l.from - 8;

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

const NOPOSE: Partial<Pose> = {};
const PRELOAD = [PLATE];

export const Scene03InspectorBirthDate: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotAt(f, SHOTS);
  const view = VIEW_AT(f);
  const cam: Cam = plateKeep({ ...camAt(f, shot), focus: 1, dof: 0 }, PLATE_RECT);
  const zoom = cam.zoom;
  const vx0 = cam.x + 960 - 960 / zoom - 240;
  const vx1 = cam.x + 960 + 960 / zoom + 240;
  const inX = (x: number) => x > vx0 && x < vx1;

  const garlands = f >= T.ag4.from - 14;
  const night = view === "night";
  const decorated = garlands;

  /* ---------------- Balak ---------------- */
  const bm = roleMouth7(SC, "balak", f);
  const glow = ep05GlowBeat(f, PH.tuesday, Math.max(30, T.k.to - PH.tuesday), T.p8.frames + 4, 70);
  const bStand = balakStandsAt(f);
  const greetK = win(f, PH.arrived + 18, PH.arrived + 34, PH.arrived + 62, PH.arrived + 78);
  const balakPose = greetK > 0.5 ? "bowHands" : "sitCross";
  const bLookX = 0.25 * ramp(f, PH.suddenly, PH.suddenly + 16) * (1 - ramp(f, T.p9.from, T.p9.from + 10)) + 0.1 * Math.sin(f * 0.02);
  const bSmile = 0.2 + 0.18 * ramp(f, T.k.to - 30, T.k.to + 10) * (1 - ramp(f, T.l.from + 20, T.l.from + 50)) + 0.12 * ramp(f, T.p9.from - 40, T.p9.from);
  const balakStandProps = (fr: number) => {
    const base = ep05StandingProps({ x: BAL.x, y: BAL.y, s: EP07_CHILD_SCALE.standingBalak.s * K, f: fr, lifeF: fr, pose: "standQuiet", poseStart: 0, headScale: EP07_CHILD_SCALE.standingBalak.headScale });
    return base;
  };
  const sb = balakStandProps(f);
  const jb = standingChildJoints(sb);
  const handHome = standingLocal(jb.handNear, BAL.x, BAL.y, sb.s ?? 1, false);
  const chestL = standingLocal(jb.chest, BAL.x, BAL.y, sb.s ?? 1, false);
  const chestK = win(f, T.e.from + 2, T.e.from + 16, T.p7.to + 8, T.p7.to + 30);
  const handTarget = { x: lerp(handHome.x, chestL.x + 22, chestK), y: lerp(handHome.y, chestL.y - 34, chestK) };

  /* ---------------- Labababu ---------------- */
  const labBase = (fr: number): Partial<Pose> => ({ smile: 0.2, bodyTurn: 0.5 });
  const labActing = (fr: number): Partial<Pose> => {
    const a1 = win(fr, T.a.from + 4, T.a.from + 14, T.a.from + 60, T.a.from + 90); // relieved smile + wave-off
    const toRun = ramp(fr, PH.news - 20, PH.news + 4) * (1 - ramp(fr, PH.coming + 60, PH.coming + 90));
    const read = win(fr, PH.news + 36, PH.news + 52, PH.coming - 2, PH.coming + 8);
    const shock = win(fr, PH.coming, PH.coming + 9, PH.sleepless - 40, PH.sleepless - 14);
    const caneLook = win(fr, PH.cane + 4, PH.cane + 16, PH.cane + 28, PH.cane + 40);
    const teach = win(fr, PH.buddha - 8, PH.buddha + 10, T.b.from - 40, T.b.from - 20);
    const eye = ramp(fr, T.b.to - 40, T.b.to - 26) * (1 - ramp(fr, T.b.to, T.b.to + 10)); // snaps round at the whisper's end
    const stiff = win(fr, T.ag4.from - 14, T.ag4.from + 6, PH.arrived + 90, PH.arrived + 120);
    const nam = win(fr, PH.arrived + 8, PH.arrived + 24, PH.arrived + 56, PH.arrived + 76);
    const lesson = win(fr, PH.teach - 6, PH.teach + 14, PH.suddenly + 4, PH.suddenly + 26);
    const nerv = win(fr, PH.suddenly, PH.suddenly + 20, T.k.from + 60, T.k.from + 90);
    const proud = win(fr, T.k.from + 120, T.p8.from + 10, T.l.from + 40, T.l.from + 90);
    const wince = win(fr, T.m.from + 10, T.m.from + 40, T.o.from - 6, T.o.from + 6);
    const horror = win(fr, T.o.from + 6, T.o.from + 18, T.o.from + 52, T.o.from + 70);
    const beam = ramp(fr, PH.likedHim, PH.likedHim + 40);
    const bow = win(fr, T.p9.from - 6, T.p9.from + 8, T.p9.to, T.p9.to + 10);
    const turnR = Math.max(toRun, win(fr, T.p.from - 40, T.p.from - 8, T.p9.from - 20, T.p9.from)); // faces the Inspector (right) when he walks to him
    const bt = lerp(0.5, -0.34, turnR);
    return {
      bodyTurn: bt,
      smile: 0.1 + 0.55 * a1 + 0.2 * read * 0 + 0.3 * proud + 0.75 * beam - 0.15 * shock - 0.1 * nerv,
      brow: 0.25 * a1 + 0.5 * read + 0.95 * shock + 0.3 * nerv + 0.4 * proud + 0.6 * horror + 0.3 * beam,
      browTilt: -0.3 * caneLook - 0.15 * teach,
      gasp: 0.4 * shock + 0.25 * horror,
      lean: 4 * teach - 3 * shock + 4 * lesson - 2 * horror + 4 * nam,
      headNod: -6 * caneLook + 3 * nam + 3 * bow + headNods(fr, PH.likedHim + 50, 2, 16, 3) * beam + 5 * read,
      headTilt: 3 * a1 * sn(fr, 0, 0.1, 0) - 4 * wince + 3 * beam,
      headTurn: 0.12 * a1 + 0.1 * Math.sin(fr * 0.04),
      eyeX: -0.45 * eye + 0.3 * nerv * sn(fr, 1, 0.1, 0) + 0.3 * sn(fr, 0, 0.03, 4),
      eyeY: 0.55 * read - 0.5 * caneLook + 0.2 * teach,
      lid: 0.25 * read + 0.4 * wince,
      flush: 0.2 * shock,
      // the right (near) arm: wave-off, gestures while teaching, the nervous fidget
      rS: 6 + 44 * a1 + 26 * teach * (0.5 + 0.5 * Math.sin(fr * 0.07)) + 28 * lesson * (0.5 + 0.5 * Math.sin(fr * 0.06 + 1)) + 6 * nerv * sn(fr, 0, 0.3, 1),
      rE: -8 + 40 * a1 + 30 * teach + 26 * lesson + 24 * nerv,
      rHand: a1 > 0.2 || teach > 0.2 || lesson > 0.2 ? "open" : "relaxed",
      // the left arm holds the notice, then the Buddha slate
      lProp: read > 0.01 || shock > 0.01 ? "letter" : teach > 0.05 || lesson > 0.05 ? "slate" : "",
      lHand: "hold",
      lS: read > 0.01 || shock > 0.01 ? 46 : teach > 0.05 || lesson > 0.05 ? 40 : 6,
      lE: read > 0.01 || shock > 0.01 ? 96 : teach > 0.05 || lesson > 0.05 ? 88 : -8,
      mouthHand: -0.8 * shock * (1 - 0) * 0,
      join: Math.max(nam * 0.9, 0.7 * proud * (1 - ramp(fr, T.l.from + 20, T.l.from + 60)), 0.8 * beam * (1 - ramp(fr, T.p9.from + 10, T.p9.to)) * 0.0 + 0.8 * beam * win(fr, PH.likedHim, PH.likedHim + 40, T.p9.to + 30, T.p9.to + 40)),
      rProp: "",
      headHands: horror,
      scratch: -0.8 * wince,
      hunch: 0.35 * wince + 0.2 * horror,
      stamp: 0,
      bodyY: 0.8 * Math.sin(fr * 0.045) * (1 - stiff * 0.6) + 0 * bow,
    };
  };
  void labBase;

  /* ---------------- Labababu, seated at night and at the meal ---------------- */
  const labSeatedActing = (fr: number): Partial<Pose> => {
    const isNight = fr < PH.fish - 6;
    if (isNight) {
      const t = fr - PH.sleepless;
      const toss = Math.sin(t * 0.045) * 0.5 + Math.sin(t * 0.11 + 1) * 0.25;
      const sighs = Math.max(win(fr, PH.sleepless + 26, PH.sleepless + 44, PH.sleepless + 54, PH.sleepless + 74), win(fr, PH.sleepless + 80, PH.sleepless + 96, PH.sleepless + 108, PH.sleepless + 126));
      const scr = win(fr, PH.sleepless + 8, PH.sleepless + 20, PH.sleepless + 60, PH.sleepless + 72);
      const glance = win(fr, PH.sleepless + 100, PH.sleepless + 112, PH.sleepless + 128, PH.sleepless + 140);
      return {
        bodyTurn: 0.4 + 0.15 * toss,
        lean: 2 + 3 * toss + 3 * sighs,
        headNod: 3 + 3 * sighs - 3 * glance,
        headTilt: 5 * toss,
        eyeX: 0.4 * glance + 0.2 * Math.sin(t * 0.05),
        eyeY: 0.2 + 0.3 * glance,
        brow: 0.5 + 0.3 * sighs,
        browTilt: 0.45,
        lid: 0,
        smile: 0,
        gasp: 0.18 * sighs,
        scratch: -scr,
        rHand: "relaxed",
        lHand: "relaxed",
      };
    }
    // the meal: three nibbles at the fish, then he waves the plate off
    const picks = PH.fish;
    const pick = (a: number) => win(fr, a, a + 5, a + 9, a + 14);
    const toPlate = Math.max(pick(picks + 2), pick(picks + 18), pick(picks + 34));
    const toMouth = Math.max(win(fr, picks + 10, picks + 14, picks + 18, picks + 22), win(fr, picks + 26, picks + 30, picks + 34, picks + 38), win(fr, picks + 42, picks + 46, picks + 49, picks + 52));
    const waveOff = win(fr, PH.milk + 6, PH.milk + 18, PH.milk + 36, PH.milk + 50);
    return {
      bodyTurn: 0.45,
      lean: 12 * toPlate - 2 * toMouth,
      headNod: 6 * toPlate + 4 * waveOff,
      eyeY: 0.5 * toPlate + 0.3 * waveOff,
      brow: 0.5,
      browTilt: 0.5,
      lid: 0.2 * waveOff,
      smile: 0,
      reach: toPlate * 0.0 + 0,
      mouthHand: -toMouth,
      rS: 6 + 70 * waveOff - 0,
      rE: -8 + 20 * waveOff,
      rHand: waveOff > 0.2 ? "open" : "relaxed",
    };
  };

  /* ---------------- The Inspector ---------------- */
  const insSeg = segAt(INS_SEGS, f);
  const insX = f >= INS_SEGS[0].start ? walkTravel(f, { ...insSeg, startIn: 12, stopIn: 12 }).bodyX : INS_SEGS[0].fromX;
  const insWalkOpts = (s: Seg) => ({ ...s, startIn: 12, stopIn: 12, scale: INS_S, height: 1.02, seed: 709, flip: true, kind: "hurry" as const, carrySide: -1 as const });
  const insWalking = f >= insSeg.start && f < insSeg.start + insSeg.dur - 6;
  const umbrellaOpenK = ramp(f, T.p9.from + 20, T.p9.from + 40);
  const umbrellaRenderer: PropRenderer = makeEp07UmbrellaInHand(umbrellaOpenK > 0.03 ? { open: umbrellaOpenK, angle: 6, length: 90 } : { angle: 8, length: 78 });
  const insActing = (fr: number): Partial<Pose> => {
    const s2 = segAt(INS_SEGS, fr);
    const walking = fr >= s2.start && fr < s2.start + s2.dur - 6;
    const base = walkPose(fr, insWalkOpts(s2));
    const toPupils = walking ? 0 : 1;
    const watch = win(fr, T.ag4.from + 120, T.ag4.from + 140, PH.suddenly - 8, PH.suddenly + 8); // scans the class (eyes lead)
    const nodGreet = win(fr, PH.arrived + 12, PH.arrived + 24, PH.arrived + 46, PH.arrived + 60);
    const turnB = ramp(fr, PH.suddenly - 4, PH.suddenly + 10);
    const point = win(fr, T.d.from + 40, T.d.from + 52, T.d.from + 120, T.d.from + 136);
    const lean = win(fr, T.d.to - 30, T.d.to - 10, T.p7.to, T.f.from + 30) + win(fr, T.h.from - 10, T.h.from, T.h.to, T.h.to + 14) + win(fr, T.j.from - 6, T.j.from + 10, T.j.to, T.j.to + 20);
    const impressed = win(fr, T.k.to - 40, T.k.to - 10, T.l.from + 10, T.l.from + 30);
    const toClass = ramp(fr, T.l.from - 6, T.l.from + 12) * (1 - ramp(fr, T.p.from - 24, T.p.from - 8));
    const askS2 = win(fr, T.l.from + 40, T.l.from + 54, T.l.to - 4, T.l.to + 10);
    const patient = win(fr, T.m.from + 20, T.m.from + 40, T.m.to, T.n.from + 4);
    const askS3 = win(fr, T.n.from + 40, T.n.from + 52, T.n.to - 4, T.n.to + 10);
    const toLab = ramp(fr, T.p.from - 24, T.p.from - 8) * (1 - ramp(fr, T.p9.from + 6, T.p9.from + 16));
    const dry = win(fr, T.o.from + 20, T.o.from + 34, T.o.to + 8, T.o.to + 24); // a very straight face after "ভূমিদাস"
    const praise = win(fr, T.p.from + 4, T.p.from + 14, T.p.to - 10, T.p.to);
    const jabB = jabPulse(fr, PH.boyLittle - 4, 40, 1, 10);
    const emphasis = gestureEnv(fr, PH.talent - 8, 40, 8) + gestureEnv(fr, PH.future - 6, 36, 8);
    const turnLeft = Math.max(watch * 0.5, turnB * (1 - toLab), toClass * 0.6);
    const bt = walking ? base.bodyTurn ?? 0.7 : lerp(0.2, 0.55, turnLeft) - 0.9 * toLab * 0 + (toLab > 0.05 ? -0.4 * toLab - 0.15 : 0);
    return {
      ...(walking ? base : {}),
      bodyTurn: walking ? bt : toLab > 0.05 ? -0.3 * toLab - 0.05 : lerp(0.28, 0.5, Math.max(turnB, watch, toClass)),
      lean: (walking ? base.lean ?? 0 : 0) + 4 * lean + 3 * impressed + 2 * praise,
      bodyY: walking ? base.bodyY ?? 0 : 0,
      // umbrella in the near hand: carried while he walks, a stick when he stands, open at the parting
      rProp: "umbrella",
      rHand: "hold",
      rS: walking ? (base.rS ?? 20) * 0.4 + 14 : lerp(10, 66, umbrellaOpenK),
      rE: walking ? 56 : lerp(34, 100, umbrellaOpenK),
      // the free (far) arm: greeting, pointing, open-palm gestures
      lS: 6 + 34 * nodGreet + 48 * point * (1 - 0) + 22 * askS2 + 22 * askS3 + 20 * emphasis + 10 * praise,
      lE: -8 + 40 * nodGreet + 24 * point + 40 * askS2 + 36 * askS3 + 34 * emphasis,
      lHand: nodGreet > 0.2 || askS2 > 0.2 || askS3 > 0.2 || emphasis > 0.2 ? "open" : point > 0.2 ? "point" : "relaxed",
      brow: 0.3 * turnB + 0.35 * point + 0.55 * impressed + 0.3 * nodGreet - 0.1 * dry,
      browTilt: -0.2 * watch + 0.2 * impressed,
      smile: 0.1 + 0.3 * nodGreet + 0.25 * point * 0 + 0.55 * impressed + 0.25 * praise + 0.15 * lean * 0,
      headNod: 4 * nodGreet + headNods(fr, T.k.to + 4, 2, 14, 4) * impressed + 5 * lean + headNods(fr, T.p7.from + 4, 1, 16, 4) + headNods(fr, T.p.from + 80, 1, 14, 3) * praise,
      headTilt: 3 * lean - 3 * dry,
      headTurn: 0.06 * Math.sin(fr * 0.045) + 0.1 * turnB,
      eyeX: 0.5 * watch * Math.sin((fr - T.ag4.from) * 0.05) + 0.35 * turnB + 0.3 * toClass + 0.25 * Math.sin(fr * 0.03),
      eyeY: 0.25 * lean,
      lid: 0.12 * dry,
      jab: 0,
      stamp: 0 * jabB * toPupils,
    };
  };
  const insPoint = (fr: number) => ({ x: BAL.x + 10, y: 800 - 8 * ramp(fr, T.d.from + 40, T.d.from + 56) });

  /* ---------------- The runner ---------------- */
  const runSeg = f >= RUN_OUT.start ? RUN_OUT : RUN_SEG;
  const runWalking = f >= runSeg.start && f < runSeg.start + runSeg.dur - 6;
  const runX = walkTravel(f, { ...runSeg, startIn: 8, stopIn: 8 }).bodyX;
  const runPass = f >= S03_SOUND.letterPass;
  const runActing = (fr: number): Partial<Pose> => {
    const sg = fr >= RUN_OUT.start ? RUN_OUT : RUN_SEG;
    const walking = fr >= sg.start && fr < sg.start + sg.dur - 6;
    const base = walkPose(fr, { ...sg, startIn: 8, stopIn: 8, scale: 0.84, height: 1.0, seed: 357, flip: true, kind: "run", carrySide: 1 });
    const offer = win(fr, PH.news + 14, PH.news + 26, PH.news + 44, PH.news + 58);
    const out = fr > RUN_OUT.start;
    return {
      ...(walking ? base : {}),
      bodyTurn: walking ? base.bodyTurn ?? 0.8 : 0.5,
      lean: walking ? base.lean ?? 0 : 4 * offer,
      rProp: runPass ? "" : "letter",
      rHand: "hold",
      rS: walking ? base.rS ?? 10 : 10 + 62 * offer,
      rE: walking ? base.rE ?? 40 : 30 + 20 * offer,
      brow: 0.2,
      smile: 0.1,
      gasp: 0.25 * (walking ? 1 : 0.4),
      bodyY: walking ? base.bodyY ?? 0 : 0,
      headNod: out ? 0 : 3 * offer,
    };
  };
  const letterProps: Record<string, PropRenderer> = { letter: makeLetterInHand() };

  /* ---------------- the pupils ---------------- */
  const pupilActing = (p: PupilDef) => (fr: number): Partial<Pose> => {
    const stag = (p.i * 4) % 11;
    const seed = p.i * 2.3;
    const writeA = win(fr, PH.buddha + stag, PH.buddha + stag + 14, T.b.from - 30 + stag, T.b.from - 14);
    const writeB = win(fr, T.b.to + 40 + stag, T.b.to + 52 + stag, PH.arrived - 10, PH.arrived + 4) * 0 + win(fr, PH.teach + stag, PH.teach + stag + 12, PH.suddenly - 6 + stag, PH.suddenly + 8);
    const write = Math.max(writeA, writeB);
    const toRunner = win(fr, PH.news - 6 + stag, PH.news + 6 + stag, PH.coming - 4, PH.coming + 12 + stag);
    const buzz = win(fr, PH.coming + 14 + stag, PH.coming + 26 + stag, PH.coming + 66, PH.coming + 78 + stag);
    const sit = win(fr, T.ag4.from - 6 + stag, T.ag4.from + 10 + stag, PH.arrived + 90, PH.arrived + 100 + stag);
    const nam = win(fr, PH.arrived + 18 + stag, PH.arrived + 32 + stag, PH.arrived + 62, PH.arrived + 76 + stag);
    const toBalak = ramp(fr, PH.suddenly + 4 + stag, PH.suddenly + 18 + stag);
    const hold = win(fr, T.p7.from - 4, T.p7.from + 6, T.p7.to - 2, T.p7.to + 8);
    const amazed = win(fr, T.k.to - 6 + stag, T.k.to + 8 + stag, T.l.from + 6, T.l.from + 30 + stag);
    const giggle = win(fr, T.o.from + 36 + stag, T.o.from + 46 + stag, T.p.from - 10, T.p.from + 6 + stag);
    const relief = win(fr, T.a.from + 14 + stag, T.a.from + 30 + stag, T.a.from + 60, T.a.from + 84);
    const whisperWatch = win(fr, T.b.from + 14 + stag, T.b.from + 28 + stag, T.b.to - 30, T.b.to - 16);
    const freeze = ramp(fr, T.b.to - 22 + stag, T.b.to - 12 + stag) * (1 - ramp(fr, T.ag4.from + 6, T.ag4.from + 20));
    const eyes = 0.3 * Math.sin(fr * 0.043 + seed);
    const base: Partial<Pose> = {
      bodyTurn: 0.42,
      eyeX: eyes * (1 - hold),
      headTurn: 0.06 * Math.sin(fr * 0.031 + seed * 1.7) * (1 - hold),
      headNod: 1.2 * Math.sin(fr * 0.027 + seed * 2.1) * (1 - hold) + 8 * write - 2 * sit,
      eyeY: 0.6 * write - 0.1 * sit,
      lid: 0.25 * write + 0.3 * relief,
      lean: 0.8 * Math.sin(fr * 0.023 + seed) + 3 * relief - 2 * sit * (1 - hold),
      smile: 0.15 + 0.15 * relief + 0.1 * amazed,
      brow: 0.3 * hold + 0.4 * toRunner + 0.35 * buzz + 0.4 * amazed,
      gasp: 0.3 * amazed + 0.2 * hold,
      lProp: write > 0.05 ? "slate" : "",
      lHand: "hold",
      lS: write > 0.05 ? 34 : 6,
      lE: write > 0.05 ? 84 : -8,
      rS: 6 + 26 * write,
      rE: -8 + 82 * write + 5 * write * Math.sin(fr * 0.55 + seed),
      rHand: "relaxed",
      join: nam * 0.95,
    };
    // reactions
    base.eyeX = (base.eyeX ?? 0) + 0.45 * toRunner + (buzz > 0.1 ? (p.i % 2 === 0 ? -0.5 : 0.35) * buzz : 0) + 0.4 * toBalak * (1 - hold) + 0.2 * whisperWatch;
    base.headTurn = (base.headTurn ?? 0) + 0.1 * toRunner + (p.i % 2 === 0 ? -0.18 : 0.1) * buzz + 0.1 * toBalak - 0.2 * whisperWatch * (p.i === 2 ? 1 : 0.4) + giggle * 0.08 * Math.sin(fr * 0.8 + seed);
    if (freeze > 0.05) base.eyeY = (base.eyeY ?? 0) - 0.2 * freeze;
    return base;
  };
  const s1Extra = (fr: number): Partial<Pose> => ({ ...smirk(fr, T.k.to + 24, T.l.from + 30, 1), ...smirk(fr, T.o.from + 40, T.p.from + 6, 5) });
  const s2Acting = (fr: number): Partial<Pose> => {
    const upK = ramp(fr, PUPILS[1].up!, PUPILS[1].up! + 26) * (1 - ramp(fr, PUPILS[1].down!, PUPILS[1].down! + 26));
    const nervous = win(fr, PUPILS[1].up!, PUPILS[1].up! + 20, PUPILS[1].down!, PUPILS[1].down! + 14);
    const sweat = 0.5 + 0.5 * Math.sin(fr * 0.34);
    return {
      ...pupilActing(PUPILS[1])(fr),
      kneel: 1 - upK,
      behind: 0.9 * nervous,
      hunch: 0.35 * nervous,
      flush: 0.55 * nervous,
      brow: 0.7 * nervous,
      browTilt: 0.5 * nervous,
      lid: 0,
      eyeX: 0.5 * nervous * Math.sin(fr * 0.19) * 1.2,
      eyeY: 0.45 * nervous + 0.1 * sweat * nervous,
      gasp: 0.15 * nervous * sweat,
      smile: 0.04,
      headNod: 4 * nervous + 2 * Math.sin(fr * 0.42) * nervous,
      lProp: "",
      rS: 6 * (1 - nervous),
      rE: -8 * (1 - nervous),
    };
  };
  const s3Acting = (fr: number): Partial<Pose> => {
    const U = PUPILS[2];
    const upK = ramp(fr, U.up!, U.up! + 26) * (1 - ramp(fr, U.down!, U.down! + 26));
    const proud = win(fr, U.up! + 20, U.up! + 36, U.down!, U.down! + 12);
    const whis = win(fr, T.b.from + 10, T.b.from + 24, T.b.from + 84, T.b.from + 100);
    const dismay = win(fr, T.p.from + 6, T.p.from + 24, U.down!, U.down! + 14);
    const snick = Math.max(smirk(fr, T.m.from + 50, T.m.to - 4, 3).mouthHand ?? 0, 0);
    return {
      ...pupilActing(U)(fr),
      kneel: 1 - upK,
      lean: 12 * whis * -1 + 5 * proud - 1 * dismay,
      headTilt: -8 * whis,
      mouthHand: -whis * 0.9,
      smile: 0.3 + 0.45 * whis + 0.5 * proud - 0.25 * dismay,
      brow: 0.1 + 0.5 * proud,
      browTilt: -0.3 * whis,
      eyeX: -0.5 * whis + 0.4 * (1 - proud) * Math.sin(fr * 0.07),
      headTurn: -0.28 * whis + 0.04 * Math.sin(fr * 0.05),
      bodyTurn: lerp(0.42, 0.2, proud * 0.8),
      hips: 0.0,
      lProp: "",
      rS: 6 + 0 * snick,
      rE: -8,
      ...(proud > 0.05 ? { hips: 0.55 * proud } : {}),
    };
  };
  const pupilMouth = (role: string, fr: number) => {
    const m = roleMouth7(SC, role, fr);
    return mouthFromRms(m, fr);
  };

  /* ---------------- pandits ---------------- */
  const panditWrite = (fr: number): Partial<Pose> => {
    const up = ramp(fr, T.ag4.from + 40, T.ag4.from + 60) * (1 - ramp(fr, PH.arrived + 90, PH.arrived + 120));
    return {
      bodyTurn: 0.35,
      lean: lerp(10, 2, up),
      headNod: lerp(7, 0, up),
      eyeY: lerp(0.7, -0.1, up),
      lid: 0.2,
      rProp: "reedPen",
      rHand: "hold",
      rS: 34,
      rE: 78 + 4 * Math.sin(fr * 0.4) * (1 - up),
      smile: 0.1,
    };
  };
  const panditSit = (fr: number): Partial<Pose> => ({ bodyTurn: 0.4, lean: 1, headNod: 1 + 1.5 * Math.sin(fr * 0.03), eyeX: 0.3 * Math.sin(fr * 0.04 + 2), smile: 0.1, brow: 0.15 * win(fr, T.ag4.from, T.ag4.from + 20, PH.arrived + 100, PH.arrived + 130) });

  /* ---------------- render ---------------- */
  const sortedFigs: Array<{ y: number; node: React.ReactNode }> = [];
  const classRender = view === "class";
  if (classRender) {
    // principals (Puppets)
    PUPILS.forEach((p) => {
      if (!inX(p.x)) return;
      const act = p.key === "s2" ? s2Acting : p.key === "s3" ? s3Acting : (fr: number) => ({ ...pupilActing(p)(fr), ...s1Extra(fr) });
      sortedFigs.push({
        y: p.y,
        node: (
          <S03StandIn
            key={p.key}
            who={p.who}
            f={f}
            lifeF={f}
            x={p.x}
            y={p.y}
            scale={BOY_S}
            seated={p.up === undefined}
            sitStyle="crossLegged"
            light={S03_LIGHT}
            acting={act}
            mouth={(fr) => pupilMouth(p.role, fr)}
            talk={(fr) => roleMouth7(SC, p.role, fr)}
            props={{ slate: makeSlateInHand(p.key === "s1" ? "বুদ্ধ" : p.key === "s2" ? "অ আ" : "ক খ", p.i * 3) }}
          />
        ),
      });
    });
    // pandits (silent)
    if (inX(470))
      sortedFigs.push({ y: 828, node: <S03StandIn key="pa" who="pandit1" f={f} lifeF={f} x={470} y={828} scale={0.6} seated sitStyle="crossLegged" light={S03_LIGHT} acting={panditSit} mouth={() => mouthFromRms(0, 0)} talk={() => 0} /> });
    if (inX(1060))
      sortedFigs.push({ y: 812, node: <S03StandIn key="pb" who="pandit2" f={f} lifeF={f} x={1060} y={812} scale={0.6} seated sitStyle="crossLegged" light={S03_LIGHT} acting={panditWrite} mouth={() => mouthFromRms(0, 0)} talk={() => 0} /> });
    // Balak
    if (inX(BAL.x))
      sortedFigs.push({
        y: BAL.y,
        node: bStand ? (
          <Ep05StandingBalak
            key="bal"
            x={BAL.x}
            y={BAL.y}
            s={EP07_CHILD_SCALE.standingBalak.s * K}
            headScale={EP07_CHILD_SCALE.standingBalak.headScale}
            f={f}
            lifeF={f}
            pose="standQuiet"
            poseStart={0}
            expression="serene"
            handTargets={{ near: handTarget }}
            face={{ lookX: 0.2, smile: 0.12 + 0.2 * ramp(f, T.k.to - 20, T.k.to + 10), eyesDown: 0.1 * (1 - chestK) }}
            mouth={bm}
            talk={bm > 0.06 ? 1 : 0}
            glowK={glow}
            zoom={zoom}
            inkDefs={false}
          />
        ) : (
          <Ep05SeatedBalak
            key="bal"
            x={BAL.x}
            y={BAL.y}
            s={EP07_CHILD_SCALE.seatedBalak.s * K}
            f={f}
            lifeF={f}
            pose={balakPose}
            prevPose={"sitCross"}
            poseStart={PH.arrived + 18}
            expression="serene"
            face={{ lookX: bLookX, smile: bSmile, eyesDown: 0 }}
            mouth={0}
            talk={0}
            glowK={f >= T.l.from - 8 ? glow : 0}
            zoom={zoom}
            inkDefs={false}
          />
        ),
      });
    // Labababu (day)
    if (inX(LAB.x))
      sortedFigs.push({ y: LAB.y, node: <S03StandIn key="lab" who="labababu" f={f} lifeF={f} x={LAB.x} y={LAB.y} scale={LAB.s} flip light={S03_LIGHT} acting={labActing} mouth={() => mouthFromRms(0, 0)} talk={() => 0} props={{ letter: makeLetterInHand(), slate: makeSlateInHand("বুদ্ধ", -8) }} /> });
    // Inspector
    if (f >= T.ag4.from - 6 && inX(insX))
      sortedFigs.push({
        y: INS_Y,
        node: (
          <S03StandIn
            key="ins"
            who="inspector"
            f={f}
            lifeF={f}
            x={insX}
            y={INS_Y}
            scale={INS_S}
            flip
            light={S03_LIGHT}
            acting={insActing}
            mouth={(fr) => mouthFromRms(roleMouth7(SC, "inspector", fr), fr)}
            talk={(fr) => roleMouth7(SC, "inspector", fr)}
            pointAt={insPoint}
            props={{ umbrella: umbrellaRenderer }}
          />
        ),
      });
    // the runner
    if (f >= RUN_SEG.start - 4 && f < RUN_OUT.start + RUN_OUT.dur + 4 && inX(runX))
      sortedFigs.push({ y: RUN_Y, node: <S03StandIn key="run" who="runner" f={f} lifeF={f} x={runX} y={RUN_Y} scale={0.84} flip light={S03_LIGHT} acting={runActing} mouth={() => mouthFromRms(0, 0)} talk={() => 0} props={letterProps} /> });
  }
  sortedFigs.sort((a, b) => a.y - b.y);

  void runWalking;
  void insWalking;
  void NOPOSE;
  void clamp;

  return (
    <AbsoluteFill style={{ background: "#d9c79a", overflow: "hidden" }}>
      <GhibliStage cam={cam} background="#d9c79a">
        <GhibliPreload files={PRELOAD} />
        <PaintedPlate href={PLATE} />

        {/* ---- the set: tiers, desk, garlands, cane ---- */}
        <GhibliLayer depth={1}>
          {/* class 3: the bamboo macha at the back, class 2: the set-in posts are under the middle row */}
          {classRender && <S03Macha x={880} y={838} w={720} drop={34} />}
          <S03Register x={1112} y={738} s={0.8} open />
          <S03HungCane x={1722} y={520} s={0.9} />
          {decorated && (
            <g>
              <S03Garland x1={370} y1={440} x2={808} y2={398} sag={30} seed={1} />
              <S03Garland x1={830} y1={410} x2={1198} y2={478} sag={28} seed={2} />
              <S03Garland x1={1214} y1={492} x2={1722} y2={498} sag={34} seed={3} />
              <S03LeafStrip x={820} y={418} len={96} seed={3} />
              <S03LeafStrip x={1205} y={486} len={80} seed={5} />
              <S03LeafStrip x={1728} y={504} len={90} seed={7} />
              <S03LeafStrip x={366} y={448} len={70} seed={9} />
            </g>
          )}
        </GhibliLayer>

        {/* ---- painted back rows (pupils of classes 2 and 3, drawn behind the principals) ---- */}
        {classRender && (
          <GhibliLayer depth={1}>
            <Ep07PupilFillers x={470} y={832} scale={0.6} count={5} seed={11} mode="mixed" lifeF={f} />
            <Ep07PupilFillers x={500} y={892} scale={0.7} count={6} seed={4} mode="seated" lifeF={f} />
            <Ep07PupilFillers x={440} y={952} scale={0.8} count={1} seed={21} mode="seated" lifeF={f} />
          </GhibliLayer>
        )}

        {/* ---- the night: a navy wash over the shed, the lamp pool of warm light ---- */}
        {night && (
          <GhibliLayer depth={1}>
            <rect x={-240} y={-135} width={2400} height={1350} fill="#0e1736" opacity={0.66} />
          </GhibliLayer>
        )}

        {/* ---- the figures ---- */}
        <GhibliLayer depth={1}>
          <FigureDefs f={f} zoom={zoom} />
          {sortedFigs.map((o) => o.node)}

          {night && (
            <g>
              <S03StandIn who="labababu" f={f} lifeF={f} x={1000} y={935} scale={0.92} seated sitStyle="crossLegged" light={S03_LIGHT_NIGHT} acting={labSeatedActing} mouth={() => mouthFromRms(0, 0)} talk={() => 0} />
              <S03Diya x={1130} y={925} s={1.5} lifeF={f} />
              <S03Letter x={900} y={940} s={1.2} rot={-8} />
            </g>
          )}
          {view === "meal" && (
            <g>
              <S03StandIn who="labababu" f={f} lifeF={f} x={800} y={935} scale={0.92} seated sitStyle="crossLegged" light={S03_LIGHT} acting={labSeatedActing} mouth={() => mouthFromRms(0, 0)} talk={() => 0} />
              <S03MealTray x={1010 + (f >= S03_SOUND.thaliPush ? 14 * ramp(f, S03_SOUND.thaliPush, S03_SOUND.thaliPush + 14) : 0)} y={955} s={1.0} count={mealCount(f)} />
            </g>
          )}
        </GhibliLayer>

        {/* night lamp glow over everything near the flame */}
        {night && (
          <GhibliLayer depth={1} blend="screen">
            <defs>
              <radialGradient id="s03lamp">
                <stop offset="0%" stopColor="#ffb460" stopOpacity={0.55} />
                <stop offset="55%" stopColor="#ffb460" stopOpacity={0.2} />
                <stop offset="100%" stopColor="#ffb460" stopOpacity={0} />
              </radialGradient>
            </defs>
            <ellipse cx={1120} cy={890} rx={380} ry={250} fill="url(#s03lamp)" />
          </GhibliLayer>
        )}

        {/* ---- life: foreground grass and flowers (still), butterflies and birds (creatures) ---- */}
        <GhibliLayer depth={1}>
          <PondBankGroundCover
            patches={[
              { x: 140, y: 1060, w: 520, s: 1.15, ferns: 2, flowers: 5, seed: 3 },
              { x: 1860, y: 1075, w: 560, s: 1.2, ferns: 2, flowers: 6, seed: 9 },
              { x: 1500, y: 1110, w: 380, s: 1.0, ferns: 1, flowers: 3, seed: 14 },
            ]}
            lifeF={0}
            shadows={false}
          />
          {!night && <PondButterflies flowers={[{ x: 170, y: 1050 }, { x: 1830, y: 1062 }]} lifeF={f} s={1.1} />}
          {!night && <GhibliBirdFlock f={f} start={0} dur={420} from={{ x: -120, y: 210 }} to={{ x: 2100, y: 150 }} count={6} s={0.8} loop lifeF={f} />}
          {!night && <GhibliDappledLight region={{ x: 420, y: 800, w: 1300, h: 240 }} lifeF={0} intensity={0.3} squash={0.4} />}
        </GhibliLayer>
        <GhibliGrade warmth={0.26} vignette={0.34} bloomAt={[75, 22]} paperOpacity={0.22} />
      </GhibliStage>
      <WarmWash amount={night ? 0.02 : 0.1} />
    </AbsoluteFill>
  );
};

/** Fish on the plate: 20 at the start (এক কুড়ি), 4 at the end (এক গণ্ডা): three nibbles. */
const mealCount = (f: number) => {
  const p = PH.fish;
  return f < p + 12 ? 20 : f < p + 28 ? 12 : f < p + 44 ? 7 : 4;
};

