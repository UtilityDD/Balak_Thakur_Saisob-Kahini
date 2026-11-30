import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { clamp, lerp, noise1, track } from "../../../cinematic/core/anim";
import { CAST } from "../../../cinematic/rig/cast";
import {
  BASE_POSE,
  type CastMember,
  gestureEnv,
  headShake,
  type Pose,
  Puppet,
  scoldPulse,
  stampPulse,
  throwUpPulse,
  walkPose,
  walkTravel,
  type WalkOpts,
} from "../../../cinematic/rig/Puppet";
import { SeatedChild, seatedChildHands, type SeatedChildProps } from "../../../episode03/rig/SeatedChild";
import { StandingChild, standingChildJoints, type GazeKey, type StandingChildProps, type StandingPose } from "../../../episode05/rig/StandingChild";
import { PROP_REF, Slate } from "../../../episode06/props/Ep06Props";
import { ContactShadow, GhibliGrade, GhibliLayer, GhibliPreload, GhibliStage } from "../../GhibliStage";
import { balakLivingBodyTransform } from "../../core/ghibliBalak";
import { GhibliBirdFlock, GhibliDappledLight } from "../../core/GhibliLifeKit";
import { withGhibliAlive } from "../../core/ghibliMotion";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { PondButterflies } from "../../episode04/Ep04PondLife";
import { EP05_BALAK_AGE, EP05_BALAK_LOOK } from "../../episode05_rewrite/ep05BalakLook";
import { EP05_BALAK_INK, EP05_GLOW, Ep05BalakDivine, Ep05BalakGroundGlow, ep05GlowLevel } from "../../episode05_rewrite/Ep05BalakDivine";
import {
  camAt,
  FigureDefs,
  frameOn,
  PaintedPlate,
  PLATE_RECT,
  plateKeep,
  type Shot,
  shotAt,
  SUN_AFTERNOON,
  SUN_MORNING,
  WarmWash,
} from "../../episode05_rewrite/scenes/RewriteKit";
import { GrassTufts, HibiscusBush, MarigoldClump, YardBack, YardFront } from "../../episode06_rewrite/scenes/Scene01TwoBrothers";
import { EP06_CALM_RATE } from "../../episode06_rewrite/scenes/Ep06Calm";
import { EP07_CAST } from "../Ep07Cast";
import { ep07rPhraseLocal } from "../subtitles";
import { ep07rRoleRms, ep07rSpan } from "../timing";
import { BrassPots, Chulha, Firewood, Handi, HEARTH, Ladle, ladleAt, caneProp } from "./S02_Props";

/**
 * Ghibli Episode 7, Scene 02 `02_ma_chhute_paren_na` ("মা ছুঁতে পারেন না"), scene-local frames 0..2222 (absolute 2707..4929).
 * Blueprint section 4; census events E22..E35 (the empty place and the order to fetch him, the boys find Biru cooking, the
 * report, three days later, the copy-cat excuses, the motherless boy's "thakuma", the explosion, Biru's innocent reply, the
 * melting). PAUSES: P4 (after 02d, Labababu weighs the report, strokes his chin), P5 (after 02k, dead stillness, the line-up),
 * P6 (after 02m, 2.0 s: the stern face melts). ACTION GAP AG3 (the boys run to Biru's house). Voices and spans come ONLY from timing.ts.
 *
 * STAND-INS (the director will paint the real plates): the school is `glimpse_ep07_pathshala.png` (open thatched shed, mats) and
 * Biru's kitchen is the veranda plate `ujanchar_veranda_back.png` with an ink-SVG clay chulha, pot, ladle and brass pots on its
 * floor (the real `ujanchar_kitchen_hearth_interior` plate will replace it). Both plate paths live in EP07_VIEWS. Labababu and
 * the pupils are Puppets behind ONE wrapper, `S02StandIn` (Ep07Cast.tsx did not exist when this was written): swap the table
 * STAND_IN_CAST for the real Labababu / Student looks later.
 *
 * Clocks: this episode's pauses are silences between clips (the voices are not cut), so the story clock `f` is the scene frame.
 * Life (blinks, breath, steam, flame, butterflies) runs on the same frame and never stops.
 *
 * PROTECTED: plants stand still (EP06_CALM_RATE = 0, tufts and flowers get `lf * 0`); creatures, steam and flame move; Biru is
 * ~7 (EP05_BALAK_LOOK, no tilak, restrained halo only, no glow beat in this scene); the cane is a prop in a Puppet hand; every
 * hand that holds the ladle or the pot is solved from the object each frame (handTargets from ladleAt / HEARTH); faces above y 820.
 */
const SC = "02_ma_chhute_paren_na";
const span = ep07rSpan;
const ph = (snippet: string, fallback: number) => ep07rPhraseLocal(SC, snippet, fallback);
const io = "inOut" as const;
const sstep = (t: number) => {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
};

/** Every stand-in plate in ONE place (a real plate drops in here). */
export const EP07_VIEWS = {
  school: { plate: "images/ghibli_ep06/glimpse_ep07_pathshala.png", standIn: "pathshala interior stand-in (open thatched shed)" },
  kitchen: { plate: "images/ghibli_ep06/ujanchar_veranda_back.png", standIn: "Biru's kitchen hearth stand-in (veranda plate + ink-SVG chulha)" },
} as const;
const PRELOAD = [EP07_VIEWS.school.plate, EP07_VIEWS.kitchen.plate, "images/ghibli_ep06/prop_bamboo_basket.png"];

const A02a = span(SC, "02a_Labababu_SendBoys.wav");
const AG3 = span(SC, "AG3_boys_sent_to_fetch");
const A02b = span(SC, "02b_Student1_AskCooking.wav");
const A02c = span(SC, "02c_Balak_MaChhuteParenNa.wav");
const A02d = span(SC, "02d_Student1_ReportLabababu.wav");
const P4 = span(SC, "P4");
const A02e = span(SC, "02e_Labababu_AskReturn.wav");
const A02f = span(SC, "02f_Balak_CookedThreeDays.wav");
const A02g = span(SC, "02g_Narrator_NewTrick.wav");
const A02h = span(SC, "02h_Student2_Thakuma.wav");
const A02i = span(SC, "02i_Labababu_WhoRepeat.wav");
const A02j = span(SC, "02j_Student2_ThakumaAgain.wav");
const A02k = span(SC, "02k_Labababu_Explode.wav");
const P5 = span(SC, "P5");
const A02l = span(SC, "02l_Labababu_AskBiruToo.wav");
const A02m = span(SC, "02m_Balak_InnocentReply.wav");
const P6 = span(SC, "P6");

/* ============================================================================================================== */
/* Key frames (all from narration cues or spans)                                                                    */
/* ============================================================================================================== */
const SEND = ph("যা, দেখে আয়", A02a.from + 52);
const WORRY = ph("বাড়িতে কারও", A02a.from + 104);
const ORDER = ph("সবাই মিলে", A02a.from + 196);
const KITCHEN_IN = AG3.from; // cut to Biru's house
const SCHOOL_AGAIN = A02d.from - 6;
const JUMP = P4.to; // time jump: three days later (a dip to black hides the cut)
const TRICK = A02g.from;
const MOTHERLESS = ph("একদিন এক মাতৃহীন", A02g.from + 200);
const TOLD_MOM = ph("মা ছুঁতে পারেন না কিনা", A02c.from + 120);
const K_ARE = A02k.from;
const K_ORE = ph("ওরে, এই বুঝি", A02k.from + 80);
const K_HARAM = ph("হারামজাদারা", A02k.from + 156);
const K_AAY = ph("আয়, এদিকে আয়", A02k.from + 240);
const MELT = P6.from;

/** Perspective used in this scene: the mat band y 860..1000, the veranda floor at 868. */
/** The veranda plate's own depth (door about 300 px tall): K 0.69 on the veranda floor (y 836), 0.82 on the grass (y 985). */
const kKit = (y: number) => clamp(0.69 + 0.00087 * (y - 836), 0.55, 0.95);
const kS = (y: number) => clamp(0.82 * (1 + 0.0021 * (y - 985)), 0.5, 1.0);

/* ============================================================================================================== */
/* The ONE stand-in wrapper (Ep07Cast.tsx is built by another agent: swap the cast table when it exists)             */
/* ============================================================================================================== */
export type S02Who = "labababu" | "student1" | "student2" | "student3" | "pupilB" | "pupilD" | "pupilE" | "pupilF1" | "pupilF2";
/** Real Ep07Cast entries for Labababu and Students 1-3; STAND-IN only for the unnamed filler pupils (village-boy / gopal / rama Puppets). */
const STAND_IN_CAST: Record<S02Who, CastMember> = {
  labababu: EP07_CAST.labababu,
  student1: EP07_CAST.student1,
  student2: EP07_CAST.student2,
  student3: EP07_CAST.student3,
  pupilB: CAST.villageBoyB,
  pupilD: CAST.villageBoyD,
  pupilE: CAST.villageBoyE,
  pupilF1: { ...CAST.gopal, headScale: 0.8 },
  pupilF2: { ...CAST.rama, headScale: 0.8 },
};
const WHO_ROLE: Partial<Record<S02Who, string>> = { labababu: "labababu", student1: "student1", student2: "student2", student3: "student3" };

const roleMouth = (role: string | undefined, f: number): number => (role ? ep07rRoleRms(SC, role, f) : 0);

export const S02StandIn: React.FC<{
  who: S02Who;
  f: number;
  x: number;
  y: number;
  acting: (f: number) => Partial<Pose>;
  breathRate?: number;
  props?: Parameters<typeof Puppet>[0]["props"];
  pointAt?: (f: number) => { x: number; y: number };
  reachAt?: (f: number) => { x: number; y: number };
  opacity?: number;
  scale?: number;
  sit?: boolean;
}> = ({ who, f, x, y, acting, breathRate, props, pointAt, reachAt, opacity, scale, sit = true }) => {
  const cast = STAND_IN_CAST[who];
  const m = roleMouth(WHO_ROLE[who], f);
  const s = scale ?? kS(y);
  return (
    <g opacity={opacity}>
      <ContactShadow x={x} y={y + 2} rx={(who === "labababu" ? 40 : 34) * s} ry={9 * s} opacity={0.3} castStretch={1.15} />
      <g filter="url(#ghibli-char-ink)">
        <Puppet
          cast={cast}
          f={f}
          lifeF={f}
          x={x}
          y={y}
          scale={s}
          light={SUN_MORNING}
          sitStyle={sit ? "crossLegged" : undefined}
          acting={acting}
          mouth={() => mouthFromRms(m, f)}
          talk={() => m}
          breathRate={breathRate}
          props={props}
          pointAt={pointAt}
          reachAt={reachAt}
        />
      </g>
    </g>
  );
};

/* ============================================================================================================== */
/* The pupils: places, schedules and acting                                                                         */
/* ============================================================================================================== */
interface Spot {
  x: number;
  y: number;
}
interface Pupil {
  who: S02Who;
  seed: number;
  seat: Spot;
  /** phases A (0..258) and A2 (the report): standing in front of Labababu */
  stand?: Spot;
  /** where he stops at Biru's house */
  kitchen?: Spot;
  /** the line-up before Labababu (from K_AAY) */
  line?: Spot;
  delay: number;
}
const PUPILS: Pupil[] = [
  { who: "student1", seed: 3, seat: { x: 700, y: 985 }, stand: { x: 1262, y: 986 }, kitchen: { x: 972, y: 994 }, line: { x: 1236, y: 984 }, delay: 0 },
  { who: "student3", seed: 5, seat: { x: 880, y: 992 }, stand: { x: 1336, y: 994 }, kitchen: { x: 806, y: 1000 }, line: { x: 1030, y: 992 }, delay: 5 },
  { who: "pupilD", seed: 7, seat: { x: 1120, y: 986 }, stand: { x: 1404, y: 984 }, kitchen: { x: 884, y: 1010 }, delay: 9 },
  { who: "pupilE", seed: 9, seat: { x: 1290, y: 992 }, stand: { x: 1474, y: 992 }, kitchen: { x: 728, y: 992 }, line: { x: 1126, y: 982 }, delay: 13 },
  { who: "pupilB", seed: 11, seat: { x: 722, y: 932 }, delay: 0 },
  { who: "student2", seed: 13, seat: { x: 1190, y: 934 }, line: { x: 1330, y: 990 }, delay: 0 },
  { who: "pupilF1", seed: 15, seat: { x: 556, y: 938 }, delay: 0 },
  { who: "pupilF2", seed: 17, seat: { x: 1398, y: 936 }, delay: 0 },
];
const P = (who: S02Who): Pupil => PUPILS.find((p) => p.who === who) as Pupil;
const BIRU_SEAT = { x: 1010, y: 934 };
const LABA = { x: 1590, y: 948 };
const LABA_LINE = { x: 1588, y: 962 };
const BIRU_LINE = { x: 1432, y: 984 };
/** The place in front of Labababu where Student 2 stands to tell his thakuma (and the parade stands before). */
const FRONT_OF_LABA = { x: 1392, y: 962 };

const runOpts = (fromX: number, toX: number, start: number, dur: number, who: S02Who, y: number, k: (y: number) => number = kS): WalkOpts => ({
  start,
  dur,
  fromX,
  toX,
  scale: k(y),
  height: STAND_IN_CAST[who].height,
  seed: STAND_IN_CAST[who].seed,
  child: true,
  kind: "run",
  startIn: 6,
  stopIn: 5,
});
const walkOpts = (fromX: number, toX: number, start: number, dur: number, who: S02Who, y: number): WalkOpts => ({
  start,
  dur,
  fromX,
  toX,
  scale: kS(y),
  height: STAND_IN_CAST[who].height,
  seed: STAND_IN_CAST[who].seed,
  child: true,
  kind: "hurry",
  startIn: 8,
  stopIn: 8,
});

/** Parades of the copy-cat excuses (02g): a pupil gets up, walks to Labababu, joins his hands, is waved off and returns. */
const PARADE: Array<{ who: S02Who; t0: number; join: number }> = [
  { who: "student3", t0: TRICK + 24, join: 0.0 },
  { who: "pupilD", t0: TRICK + 108, join: 0.0 },
];
const PARADE_UP = 14;
const PARADE_WALK = 34;
const PARADE_STAY = 40;
const parade = (who: S02Who) => PARADE.find((p) => p.who === who);
const paradeWalks = (who: S02Who) => {
  const p = parade(who);
  if (!p) return null;
  const pu = P(who);
  const y0 = pu.seat.y;
  const wOut = walkOpts(pu.seat.x, FRONT_OF_LABA.x - (who === "pupilD" ? 60 : 0), p.t0 + PARADE_UP - 2, PARADE_WALK, who, y0);
  const tBack = wOut.start + PARADE_WALK + PARADE_STAY;
  const wBack = walkOpts(wOut.toX, pu.seat.x, tBack, PARADE_WALK, who, y0);
  return { wOut, wBack, down: wBack.start + PARADE_WALK };
};

type PState = { x: number; y: number; kneel: number; walk: WalkOpts | null; face: number };
/** Where a pupil is, whether he sits (kneel 1) or stands (0), and the walk he is in, at scene frame f. */
const pupilState = (pu: Pupil, f: number): PState => {
  const x0 = pu.seat.x;
  const y0 = pu.seat.y;
  const sitting: PState = { x: x0, y: y0, kneel: 1, walk: null, face: 0.5 };
  if (f >= K_AAY && pu.line) return { x: pu.line.x, y: pu.line.y, kneel: 0, walk: null, face: 0.5 };
  if (pu.who === "student2") {
    if (f < MOTHERLESS + 10) return sitting;
    const w = walkOpts(x0, FRONT_OF_LABA.x, MOTHERLESS + 14, 40, "student2", y0);
    const x = f < w.start ? x0 : walkTravel(f, w).bodyX;
    const u = clamp((f - w.start) / w.dur);
    const kneel = track(f, [[MOTHERLESS + 6, 1], [MOTHERLESS + 20, 0]]);
    return { x, y: lerp(y0, FRONT_OF_LABA.y, sstep(u)), kneel, walk: f >= w.start && f <= w.start + w.dur + 2 ? w : null, face: 0.5 };
  }
  // the fetchers: standing in front of Labababu before and after the trip (set A), at Biru's house, then seated (set B)
  if (pu.stand && pu.kitchen) {
    if (f < KITCHEN_IN) {
      const ex = runOpts(pu.stand.x, pu.stand.x - 440, A02a.to - 40 + pu.delay, 34, pu.who, pu.stand.y);
      if (f >= ex.start) return { x: walkTravel(f, ex).bodyX, y: pu.stand.y, kneel: 0, walk: f <= ex.start + ex.dur + 2 ? ex : null, face: -0.6 };
      return { x: pu.stand.x, y: pu.stand.y, kneel: 0, walk: null, face: -0.55 };
    }
    if (f < SCHOOL_AGAIN) {
      const run = runOpts(-150 - pu.delay * 8, pu.kitchen.x, KITCHEN_IN - 1 + pu.delay, 36 + (pu.delay % 5), pu.who, pu.kitchen.y, kKit);
      const x = f < run.start ? run.fromX : walkTravel(f, run).bodyX;
      return { x, y: pu.kitchen.y, kneel: 0, walk: f <= run.start + run.dur + 2 ? run : null, face: 0.5 };
    }
    if (f < JUMP) return { x: pu.stand.x, y: pu.stand.y, kneel: 0, walk: null, face: -0.5 };
    const pr = paradeWalks(pu.who);
    if (pr && parade(pu.who)) {
      const t0 = parade(pu.who)!.t0;
      if (f < t0) return sitting;
      if (f < pr.wOut.start) return { x: x0, y: y0, kneel: track(f, [[t0, 1], [t0 + PARADE_UP, 0]]), walk: null, face: 0.5 };
      if (f < pr.wBack.start) {
        const u = clamp((f - pr.wOut.start) / PARADE_WALK);
        const walking = f <= pr.wOut.start + PARADE_WALK + 2;
        return { x: walkTravel(f, pr.wOut).bodyX, y: lerp(y0, FRONT_OF_LABA.y, sstep(u)), kneel: 0, walk: walking ? pr.wOut : null, face: 0.5 };
      }
      if (f < pr.down) {
        const u = clamp((f - pr.wBack.start) / PARADE_WALK);
        const walking = f <= pr.wBack.start + PARADE_WALK + 2;
        return { x: walkTravel(f, pr.wBack).bodyX, y: lerp(FRONT_OF_LABA.y, y0, sstep(u)), kneel: 0, walk: walking ? pr.wBack : null, face: -0.5 };
      }
      return { x: x0, y: y0, kneel: track(f, [[pr.down, 0], [pr.down + 16, 1]]), walk: null, face: 0.5 };
    }
    return sitting;
  }
  return sitting;
};

/** A listener's pose: glances, small sways, a stifled snicker, a cringe at the explosion, reactions staggered per pupil. */
const pupilPose = (pu: Pupil, st: PState, f: number): Partial<Pose> => {
  const s = pu.seed;
  const n = (k: number, o = 0) => noise1(f * k + o, s);
  // where he looks: toward Labababu (right), the empty place, a neighbour, the floor
  const glance = Math.sin(f * 0.019 + s * 2.1) * Math.sin(f * 0.0071 + s);
  let headTurn = 0.16 * glance + 0.12 * n(0.011);
  let eyeX = 0.4 * glance + 0.25 * n(0.05);
  let eyeY = 0.08 * n(0.03);
  let lean = 1.2 * n(0.016) + (st.kneel > 0.5 ? 0 : 0);
  let headTilt = 2.4 * n(0.013, 3);
  let headNod = 0;
  let brow = 0.1;
  let smile = 0.2;
  let gasp = 0;
  let hunch = 0;
  let mouthHand = 0;
  let scratch = 0;
  let behind = 0;
  // 02a / 02d: the fetchers listen to the order, then stand ready
  const listening = f < A02a.to + 20 || (f >= SCHOOL_AGAIN && f < JUMP);
  if (listening && pu.stand) {
    headTurn = track(f, [[0, 0.3], [SEND, 0.3], [SEND + 16, 0.02], [ORDER, 0.02], [ORDER + 12, -0.12]]) + (f >= SCHOOL_AGAIN ? 0.2 : 0);
    eyeX = 0.55;
    brow = f >= SCHOOL_AGAIN ? 0.3 : 0.45 * gestureEnv(f, WORRY - 8, 40, 8);
    headNod = 3 * gestureEnv(f, ORDER + 4, 26, 6) * Math.sin((f - ORDER) * 0.42);
    smile = 0.12;
    if (f >= SCHOOL_AGAIN && f < JUMP) {
      // the report: Student 1 speaks; the others chime in with a nod or a glance at one another
      const talk = pu.who === "student1";
      headNod = talk ? 2 * Math.sin(f * 0.3) * (ep07rRoleRms(SC, "student1", f) > 0.06 ? 1 : 0) : 2.4 * gestureEnv(f, A02d.from + 40 + pu.delay * 5, 20, 5) * Math.sin((f - A02d.from) * 0.36);
      headTurn = talk ? 0.1 : track(f, [[A02d.from + pu.delay * 6, 0.25], [A02d.from + 60 + pu.delay * 6, -0.1], [A02d.from + 118 + pu.delay * 4, 0.28]]);
      eyeX = talk ? 0.5 : 0.3;
    }
  }
  // 02a: Student 1's "oh dear" brow + the others glance toward the empty place
  // the excuse parade and its audience: sly glances between the pupils
  if (f >= TRICK && f < MOTHERLESS) {
    const peek = gestureEnv(f, TRICK + 40 + pu.delay * 11, 26, 6);
    headTurn += 0.3 * peek;
    smile = 0.3 + 0.35 * peek;
    mouthHand = pu.who === "pupilE" || pu.who === "pupilF1" ? -0.9 * gestureEnv(f, TRICK + 90 + pu.delay * 9, 30, 8) : 0;
  }
  // 02h / 02i / 02j: the thakuma joke lands (a stifled snicker for the cheeky ones), then 02k the cringe
  const snickerAt = A02h.from + 36 + pu.delay * 3;
  const cheeky = pu.who === "student3" || pu.who === "pupilD" || pu.who === "pupilE" || pu.who === "pupilF2";
  if (f >= A02h.from && f < K_ARE && cheeky && st.kneel > 0.5) {
    const k = gestureEnv(f, snickerAt, 70, 8);
    mouthHand = -0.95 * k;
    smile = 0.25 + 0.55 * k;
    headNod += 2.6 * k * Math.sin((f - snickerAt) * 0.9);
    lean += 2 * k * Math.sin((f - snickerAt) * 0.9);
    eyeX = 0.6;
    headTurn += 0.12;
  }
  if (f >= A02h.from && f < K_ARE && !cheeky && st.kneel > 0.5) {
    // the quiet ones watch the master (eyes first, then the head)
    eyeX = 0.7;
    headTurn = track(f, [[A02h.from, 0.06], [A02h.from + 14, 0.3]]);
    brow = 0.35;
  }
  // 02k: the explosion, they shrink; staggered 0..9 frames; the pause keeps them still, then the line-up
  const cr = track(f, [[K_ARE + (s % 5) - 2, 0], [K_ARE + 8 + (s % 5), 1], [K_AAY + 40, 1]]);
  if (f >= K_ARE - 2 && f < K_AAY + 40) {
    hunch = 0.8 * cr;
    gasp = 0.1 * cr;
    brow = lerp(brow, 0.85, cr);
    eyeY = lerp(eyeY, 0.5, cr);
    eyeX = lerp(eyeX, 0.1, cr);
    mouthHand = lerp(mouthHand, 0, cr);
    smile = lerp(smile, 0, cr);
    headNod = lerp(headNod, 4, cr);
    lean += -1.8 * cr;
  }
  // the line-up: heads down, hands behind the back, one weight shift; Student 1 peeks up once
  if (st.kneel < 0.5 && f >= K_AAY) {
    behind = sstep((f - K_AAY - 8) / 14);
    hunch = 0.35;
    headNod = 4 + 1.5 * Math.sin(f * 0.07 + s);
    eyeY = 0.45;
    brow = 0.7;
    smile = 0;
    headTurn = f > A02l.from ? (pu.who === "student1" ? -0.2 : 0.1) : 0;
    eyeX = f > A02m.from ? 0.5 : 0;
    if (f > A02m.from && f < P6.from) headTurn = 0.28 * gestureEnv(f, A02m.from + pu.delay * 3 + 4, 60, 12) * (pu.who === "student1" ? 1 : 0.6);
    if (f >= P6.from) {
      // relief: a sigh, a tiny grin, behind-hands let go
      behind = 1 - sstep((f - P6.from - 10) / 16);
      smile = 0.35 * sstep((f - P6.from - 6) / 18);
      brow = 0.3;
    }
  }
  void behind;
  return {
    lean,
    headTurn,
    headTilt,
    headNod,
    eyeX,
    eyeY,
    brow,
    browTilt: 0.15,
    smile,
    gasp,
    hunch,
    mouthHand,
    scratch,
    behind,
    bodyTurn: st.walk ? undefined : st.face,
    kneel: st.kneel,
    join: 0,
  };
};

/** The pupil on screen at frame f (schedule, state, the walk pose) as one Puppet. */
const PupilFig: React.FC<{ pu: Pupil; f: number }> = ({ pu, f }) => {
  const st = pupilState(pu, f);
  const acting = (fr: number): Partial<Pose> => {
    const base = { ...BASE_POSE, ...pupilPose(pu, st, fr) } as Pose;
    // the parade and the thakuma boy stand and speak to Labababu: joined hands, a small bow before him
    const stand = st.kneel < 0.5;
    const pr = parade(pu.who);
    const joined = pr && fr >= (paradeWalks(pu.who)?.wOut.start ?? 1e9) + PARADE_WALK - 4 && fr < (paradeWalks(pu.who)?.wBack.start ?? 0);
    const motherless = pu.who === "student2" && fr >= MOTHERLESS + 56 && fr < K_ARE - 4;
    if (stand && (joined || motherless) && !st.walk) {
      const k = joined ? sstep((fr - ((paradeWalks(pu.who)?.wOut.start ?? 0) + PARADE_WALK - 4)) / 12) : sstep((fr - (MOTHERLESS + 56)) / 12);
      base.join = k;
      base.rHand = "pranam";
      base.lHand = "pranam";
      base.headNod += 3 * k + (joined ? 0 : 1.5 * Math.sin(fr * 0.5) * (ep07rRoleRms(SC, "student2", fr) > 0.06 ? 1 : 0));
      base.brow = 0.55 * k;
      base.smile = 0.05;
      base.eyeX = 0.55;
      base.bodyTurn = 0.45;
      base.headTurn = 0.2;
    }
    if (pu.who === "student2" && stand && fr >= A02j.from - 4 && fr < K_ARE - 4) {
      // "ঠাকুমা!": a small squeak, shoulders up, eyes pleading
      const q = gestureEnv(fr, A02j.from + 6, 40, 8);
      base.hunch = 0.35 * q;
      base.brow = 0.75;
      base.headTilt = 6 * q;
    }
    if (st.walk) Object.assign(base, walkPose(fr, st.walk));
    // the walkers' own arms only; the group at Biru's house reacts to his reply
    if (fr >= KITCHEN_IN && fr < SCHOOL_AGAIN && !st.walk) {
      const j = pu.delay;
      base.bodyTurn = 0.5;
      base.kneel = 0;
      const ask = pu.who === "student1" ? gestureEnv(fr, A02b.from + 2, 90, 8) : 0;
      base.brow = 0.35 + 0.4 * ask + 0.3 * gestureEnv(fr, A02c.from + 6, 60, 8);
      base.headTurn = track(fr, [[A02b.from - 8, 0.05], [A02b.from + 40 + j * 2, 0.0], [A02c.from + 60 + j * 3, -0.18], [TOLD_MOM - 4, -0.18], [TOLD_MOM + 26 + j, 0.2]]);
      base.headTilt = 4 * gestureEnv(fr, A02c.from + 30 + j * 4, 60, 10);
      base.eyeY = -0.25; // looking up at Biru on the veranda
      base.lean = 2.2 * ask - 0.5;
      base.mouthHand = 0;
      // the puzzled scratch ("ভীষণ ব্যাপার?") and a shrug as he finishes
      if (pu.who === "student1") base.scratch = 0.9 * gestureEnv(fr, TOLD_MOM - 4, 46, 10);
      if (pu.who === "pupilD") base.hunch = 0.4 * gestureEnv(fr, TOLD_MOM + 14, 30, 8);
      if (pu.who === "student3") base.headNod = 3 * gestureEnv(fr, A02c.from + 70, 24, 6) * Math.sin((fr - A02c.from) * 0.4);
      if (pu.who === "student1" && ep07rRoleRms(SC, "student1", fr) > 0.06) {
        base.rS = 36;
        base.rE = -40;
        base.rHand = "relaxed";
      }
    }
    return base;
  };
  return (
    <S02StandIn
      who={pu.who}
      f={f}
      x={st.x}
      y={st.y}
      acting={withGhibliAlive(acting as (f: number) => Pose, pu.seed, st.kneel > 0.5 ? 0.6 : 0.9)}
      breathRate={f >= K_ARE && f < K_AAY + 40 ? 1.9 : 1.15 + (pu.seed % 4) * 0.08}
      sit
      scale={f >= KITCHEN_IN && f < SCHOOL_AGAIN ? kKit(st.y) : undefined}
    />
  );
};

/* ============================================================================================================== */
/* Labababu                                                                                                         */
/* ============================================================================================================== */
const CANE_TILT = (f: number): number => {
  // the cane hangs a little forward of vertical; it taps at the order, trembles in the rage, lowers for the melting
  const tap = Math.sin(clamp((f - (ORDER + 4)) / 14) * Math.PI) * 24;
  const rage = gestureEnv(f, K_ARE, A02k.frames, 10) * (22 + 14 * Math.sin((f - K_ARE) * 0.34));
  return 14 + tap + rage + 4 * Math.sin(f * 0.04);
};
const LABA_PROPS = { cane: caneProp(CANE_TILT) };

const labaKeys = (() => {
  const hold = { rProp: "cane", rHand: "hold", rS: 10, rE: -28 } as Partial<Pose>;
  const ks: Array<Partial<Pose> & { f: number; in?: number; ease?: "inOut" | "out" }> = [
    { f: 0, ...hold, bodyTurn: -0.5, headTurn: -0.12, brow: -0.2, browTilt: -0.4, smile: 0, eyeX: -0.7, lean: 0 },
    // 02a: his eyes go to the empty place first, the head follows, a puzzled lift of one brow
    { f: A02a.from - 2, in: 10, ease: io, eyeX: -0.95, headTurn: -0.28, brow: 0.2, browTilt: -0.1, lean: 2, headTilt: 3 },
    { f: SEND - 4, in: 12, ease: io, eyeX: -0.7, headTurn: -0.1, brow: -0.05, browTilt: -0.4, lean: 3, headTilt: 0, lS: 40, lE: -70, lHand: "relaxed" },
    // "বাড়িতে কারও কিছু হয়নি তো!": worry, the open hand
    { f: WORRY - 2, in: 10, ease: io, brow: 0.6, browTilt: 0.5, headTilt: -4, lS: 26, lE: -90, eyeY: 0.1, smile: 0 },
    // "আর কিছু না হয়ে থাকলে ... সবাই মিলে ধরে নিয়ে আসবি!": the brow comes down, the cane taps
    { f: ph("আর কিছু না", A02a.from + 148) - 2, in: 10, ease: io, brow: -0.1, browTilt: -0.7, headTilt: 0, lS: 10, lE: -30, lean: 2 },
    { f: ORDER - 2, in: 8, ease: io, lean: 6, browTilt: -0.9, headNod: 2, rS: 22, rE: -46 },
    { f: A02a.to + 14, in: 18, ease: io, lean: 1, headNod: 0, brow: -0.1, browTilt: -0.4, rS: 10, rE: -28, lS: 6, lE: -8 },
    // 02d: he listens to the report: a puzzled brow, then the narrowed eyes
    { f: SCHOOL_AGAIN, in: 6, ease: io, bodyTurn: -0.5, headTurn: -0.2, eyeX: -0.8, brow: 0.2, lean: 1 },
    { f: ph("ওদের বাড়িতে", A02d.from + 30), in: 10, ease: io, brow: 0.55, browTilt: 0.4, headTilt: -5 },
    { f: ph("তাই ওকে", A02d.from + 120), in: 10, ease: io, brow: -0.15, browTilt: -0.6, lid: 0.18, headTilt: 3, lean: 3, eyeY: -0.1 },
    // P4: he strokes his chin, weighing it (fingertips to the chin, a slow nod, eyes drift up)
    { f: P4.from + 2, in: 12, ease: io, mouthHand: -0.9, lid: 0.12, headNod: 2, eyeX: -0.2, eyeY: -0.35, headTurn: -0.05, lean: 0 },
    { f: P4.from + 20, in: 10, ease: io, headNod: -1, eyeY: -0.1, brow: 0.1, browTilt: -0.3 },
    // 02e: three days later, he asks Biru
    { f: JUMP + 2, in: 4, ease: io, mouthHand: 0, lid: 0, bodyTurn: -0.5, headTurn: -0.15, eyeX: -0.85, eyeY: 0.35, brow: 0.1, browTilt: -0.55, lean: 3, headNod: 0, headTilt: 0, lS: 6, lE: -8 },
    { f: A02e.from - 4, in: 10, ease: io, lean: 4, browTilt: -0.7, brow: 0.15, eyeY: 0.4 },
    // 02f: waits, then a slow understanding nod ("hm") and says nothing more (E28)
    { f: A02e.to + 6, in: 12, ease: io, lean: 1, brow: 0.3, browTilt: -0.2, headTilt: 4 },
    { f: A02f.to - 30, in: 12, ease: io, headTilt: 0, headNod: 3, lid: 0.15, browTilt: -0.4 },
    { f: A02f.to + 4, in: 12, ease: io, headNod: 0, lid: 0, lean: 0, brow: 0, eyeY: 0.1, eyeX: -0.5, headTurn: -0.18 },
    // 02g: the excuses file past; a tired nod and a flick of the hand each time
    { f: TRICK + 60, in: 14, ease: io, headNod: 3, headTilt: 3, lid: 0.1, lS: 26, lE: -40 },
    { f: TRICK + 82, in: 12, ease: io, headNod: 0, lid: 0.05, lS: 6, lE: -8 },
    { f: TRICK + 144, in: 14, ease: io, headNod: 3, headTilt: -3, lid: 0.12, lS: 30, lE: -44 },
    { f: TRICK + 170, in: 12, ease: io, headNod: 0, lS: 6, lE: -8, lid: 0, eyeX: -0.2, headTurn: -0.1, browTilt: -0.3 },
    // 02h: the motherless boy comes before him
    { f: MOTHERLESS + 30, in: 14, ease: io, eyeX: -0.85, headTurn: -0.25, lean: 3, brow: 0.1, browTilt: -0.55 },
    { f: A02h.from + 40, in: 10, ease: io, brow: 0.35, browTilt: -0.2, lean: 4 },
    // 02i: the eyes pop, he jerks forward: "অ্যাঁ! কী বললি—কে ছুঁতে পারেন না?!"
    { f: A02i.from - 3, in: 5, ease: io, gasp: 0.3, brow: 1, browTilt: 0.2, lean: 9, headTilt: -4, eyeY: -0.1, lid: -0.1 },
    { f: A02i.from + 40, in: 10, ease: io, gasp: 0.15, lean: 7, headTilt: 5, browTilt: -0.2, brow: 0.8 },
    { f: A02i.to + 4, in: 10, ease: io, lean: 5, brow: 0.2, browTilt: -0.8, gasp: 0, headTilt: 0 },
    // 02j: the boy says it again; the colour rises
    { f: A02j.from + 20, in: 14, ease: io, flush: 0.4, brow: -0.2, browTilt: -1, lean: 5, cheeks: 0.1, smile: 0 },
    // 02k: the explosion
    { f: K_ARE - 4, in: 6, ease: io, lean: -4, gasp: 0.3, brow: 0.5, flush: 0.6 },
    { f: K_ARE + 2, in: 5, ease: io, lean: 8, gasp: 0, brow: -0.3, browTilt: -1, flush: 0.8, headNod: -2 },
    { f: K_ORE, in: 6, ease: io, lean: 3, browTilt: -0.8, headTilt: 4 },
    { f: K_HARAM - 2, in: 6, ease: io, hips: 0, lean: 10, brow: -0.35, browTilt: -1, headNod: -3, flush: 0.9, headTilt: -2 },
    { f: K_AAY - 2, in: 8, ease: io, lean: 6, browTilt: -0.9 },
    // P5: chest heaving, cane trembling, still
    { f: A02k.to + 2, in: 10, ease: io, lean: 3, flush: 0.8, headNod: 0, lS: 6, lE: -8 },
    // 02l: the line-up; he looks hard at Biru, the tone drops: sly
    { f: A02l.from - 6, in: 10, ease: io, bodyTurn: -0.55, headTurn: -0.15, eyeX: -0.9, eyeY: 0.4, lean: 4, brow: 0.15, browTilt: -0.7, flush: 0.55, lid: 0.12, headTilt: 5 },
    { f: A02l.to + 2, in: 12, ease: io, lean: 2, headTilt: 0, flush: 0.4 },
    // 02m: Biru's reply; he blinks, the squint softens
    { f: A02m.from + 40, in: 14, ease: io, brow: 0.5, browTilt: 0, lid: 0, headTilt: -4, flush: 0.2, lean: 1 },
    { f: A02m.to - 12, in: 12, ease: io, brow: 0.35, headTilt: -6, lid: 0.15, smile: 0.1, flush: 0.1 },
    // P6: the stern face melts into an amused smile, a slow shake of the head, a wave of the hand to his place
    { f: P6.from + 8, in: 14, ease: io, smile: 0.9, brow: 0.55, browTilt: 0.35, cheeks: 0.25, lid: 0.2, headTilt: 5, lean: 1, flush: 0, lS: 30, lE: -50, lHand: "relaxed" },
    { f: P6.from + 34, in: 12, ease: io, lS: 6, lE: -8, smile: 0.7, headTilt: 3, lean: 0 },
  ];
  return ks;
})();

const labaAct = (f: number): Partial<Pose> => {
  const keys = [...labaKeys].sort((a, b) => a.f - b.f);
  // sample: per numeric field a track through the keys (inherit earlier values like makeActing)
  const cur: Record<string, unknown> = { ...BASE_POSE };
  const out: Record<string, unknown> = { ...BASE_POSE };
  const states: Array<{ f: number; inD: number; p: Record<string, unknown> }> = [];
  for (const k of keys) {
    const { f: kf, in: inD, ease: _e, ...rest } = k as Record<string, unknown> & { f: number; in?: number; ease?: string };
    void _e;
    Object.assign(cur, rest);
    states.push({ f: kf, inD: (inD as number | undefined) ?? 10, p: { ...cur } });
  }
  const fields = new Set<string>();
  for (const s of states) for (const key of Object.keys(s.p)) fields.add(key);
  for (const key of fields) {
    let v: unknown = states[0].p[key];
    if (f <= states[0].f) v = states[0].p[key];
    else {
      v = states[states.length - 1].p[key];
      for (let i = 0; i < states.length - 1; i++) {
        const a = states[i];
        const b = states[i + 1];
        if (f <= b.f) {
          const start = Math.max(a.f, b.f - b.inD);
          const u = sstep((f - start) / Math.max(1, b.f - start));
          const va = a.p[key];
          const vb = b.p[key];
          v = typeof va === "number" && typeof vb === "number" ? lerp(va, vb, u) : u < 0.5 ? va : vb;
          break;
        }
      }
    }
    out[key] = v;
  }
  const p = out as unknown as Pose;
  // overlays
  const jabS = scoldPulse(f, K_ARE + 4, K_ORE - K_ARE - 8, 11);
  const jabQ = f >= K_AAY - 2 && f < K_AAY + 44 ? gestureEnv(f, K_AAY - 2, 40, 6) : 0;
  if (jabS > 0) {
    p.jab = -0.8 * jabS;
  }
  if (jabQ > 0) p.jab = -0.85 * jabQ;
  for (const t of [K_ORE + 6, K_ORE + 44]) {
    const tu = throwUpPulse(f, t, 8);
    if (tu > 0) p.throwUp = -tu;
  }
  const st = stampPulse(f, K_ARE + 22);
  const st2 = stampPulse(f, K_HARAM + 4);
  if (st.stamp > 0) {
    p.stamp = st.stamp;
    p.bodyY += st.dY;
  }
  if (st2.stamp > 0) {
    p.stamp = st2.stamp;
    p.bodyY += st2.dY;
  }
  if (f >= K_HARAM && f < K_HARAM + 56) p.hips = 0;
  p.headTurn += headShake(f, K_ORE, 70, 0.14, 4) + headShake(f, P6.from + 10, 40, 0.14, 2);
  // the chuckle in P6: shoulders bounce
  if (f >= P6.from + 14 && f < P6.from + 46) p.lean += 1.4 * Math.sin((f - P6.from) * 0.9);
  return p;
};

/* ============================================================================================================== */
/* Balak                                                                                                            */
/* ============================================================================================================== */
const BIRU_KITCHEN = { x: 1150, y: 836 };
const BIRU_HS = 1.45;
const biruSKitchen = () => 0.525 * kKit(BIRU_KITCHEN.y);

/** Biru at the hearth: both hands solved from the ladle and the pot lug every frame. */
const birustirs = (f: number) => ladleAt(f, KITCHEN_IN + 6, 44, 15);
const biruKitchenProps = (f: number): StandingChildProps => {
  const l = birustirs(f);
  const m = ep07rRoleRms(SC, "balak", f);
  const eyes = (x: number, y: number, start: number): GazeKey => ({ at: { x, y }, start });
  const gaze: GazeKey[] = [
    eyes(HEARTH.x, HEARTH.rimY, -100),
    eyes(-300, -330, KITCHEN_IN + 24), // the boys run up: he glances over his shoulder
    eyes(HEARTH.x, HEARTH.rimY, KITCHEN_IN + 52),
    eyes(-300, -330, A02b.from - 2), // "কী হয়েছে রে তোর?"
    eyes(-260, -300, A02c.from - 2), // "ভাই, ভীষণ ব্যাপার!"
    eyes(HEARTH.x, HEARTH.rimY, ph("রান্নাবান্না", A02c.from + 66) - 2),
    eyes(-280, -320, TOLD_MOM - 4),
    eyes(HEARTH.x, HEARTH.rimY, TOLD_MOM + 40),
  ];
  return {
    x: BIRU_KITCHEN.x,
    y: BIRU_KITCHEN.y,
    s: biruSKitchen(),
    headScale: BIRU_HS,
    f,
    lifeF: f,
    age: EP05_BALAK_AGE,
    build: "healthy",
    sturdy: true,
    pose: "standQuiet",
    poseStart: -999,
    yaw: 1,
    bodyLean: 1,
    handTargets: { near: l.grip, far: { x: HEARTH.x - 62, y: HEARTH.rimY + 30 } },
    expression: "serene",
    gaze,
    mouth: m,
    talk: m > 0.06 ? 1 : 0,
    face: { smile: 0.25, eyesDown: 0.15 },
    ...EP05_BALAK_LOOK,
  };
};

const BalakKitchen: React.FC<{ f: number; zoom: number }> = ({ f, zoom }) => {
  const p: StandingChildProps = { ...biruKitchenProps(f), inkZoom: zoom };
  const j = standingChildJoints(p);
  const s = p.s ?? 1;
  const l = birustirs(f);
  const ox = BIRU_KITCHEN.x;
  const oy = BIRU_KITCHEN.y;
  return (
    <g>
      {/* the hearth, the pot and Biru stand on the veranda floor */}
      <g transform={`translate(${ox} ${oy}) scale(${s})`}>
        <Chulha f={f} />
        <Handi lf={f} />
      </g>
      <Ep05BalakDivine cx={j.glowAnchor.x} cy={j.glowAnchor.y} r={EP05_GLOW.haloR * j.headScale} glow={ep05GlowLevel("halo", 0)} f={f} />
      <ContactShadow x={ox} y={oy + 2} rx={40 * s} ry={9 * s} opacity={0.3} castStretch={1.15} />
      <Ep05BalakGroundGlow x={ox} y={oy + 4} rx={110 * s} ry={20 * s} level={ep05GlowLevel("ground", 0)} />
      <g filter={`url(#${EP05_BALAK_INK})`}>
        {/* the ladle lies under his near hand (layerMid): the hand grips it, the tip stirs in the pot */}
        <StandingChild
          {...p}
          layerMid={
            <g transform={`translate(${ox} ${oy}) scale(${s})`}>
              <Ladle tip={l.tip} end={l.end} />
            </g>
          }
        />
      </g>
    </g>
  );
};

const BalakSeated: React.FC<{ f: number; zoom: number }> = ({ f, zoom }) => {
  const m = ep07rRoleRms(SC, "balak", f);
  const s = 0.74 * kS(BIRU_SEAT.y) * 0.9;
  const lookToLaba = track(f, [[JUMP, 0.3], [A02e.from - 8, 0.9]]);
  const props: SeatedChildProps = {
    x: BIRU_SEAT.x,
    y: BIRU_SEAT.y,
    s,
    f,
    lifeF: f,
    flip: false,
    design: "plate",
    age: EP05_BALAK_AGE,
    build: "healthy",
    pose: "sitCross",
    poseStart: 0,
    expression: m > 0.06 ? "serene" : "compassionate",
    face: { lookX: lookToLaba, smile: 0.2 + 0.1 * gestureEnv(f, A02f.from + 4, A02f.frames, 10), eyesDown: f < A02e.from - 8 ? 0.4 : 0 },
    mouth: m,
    talk: m > 0.06 ? 1 : 0,
    headShake: undefined,
    inkZoom: zoom,
    ...EP05_BALAK_LOOK,
  };
  const g = seatedChildHands(props).glowAnchor;
  return (
    <g transform={balakLivingBodyTransform({ x: props.x, y: props.y, f, facing: 1, speechRms: m })}>
      <Ep05BalakDivine cx={g.cx} cy={g.cy} r={g.r * 0.7} glow={ep05GlowLevel("halo", 0)} f={f} />
      <ContactShadow x={props.x} y={props.y + 2} rx={62 * s} ry={12 * s} opacity={0.3} castStretch={1.15} />
      <Ep05BalakGroundGlow x={props.x} y={props.y + 4} rx={150 * s} ry={26 * s} level={ep05GlowLevel("ground", 0)} />
      <g filter={`url(#${EP05_BALAK_INK})`}>
        <SeatedChild {...props} />
      </g>
    </g>
  );
};

const BalakLine: React.FC<{ f: number; zoom: number }> = ({ f, zoom }) => {
  const m = ep07rRoleRms(SC, "balak", f);
  const s = 0.525 * kS(BIRU_LINE.y);
  const toLaba = { x: (LABA_LINE.x - BIRU_LINE.x) / s, y: -330 };
  const gaze: GazeKey[] = [
    { at: toLaba, start: K_AAY - 4 },
    { at: { x: toLaba.x * 0.4, y: -240 }, start: ph("পোন মশায়, ছুঁতে", A02m.from + 2) - 2 },
    { at: toLaba, start: A02m.from + 56 },
  ];
  const p: StandingChildProps = {
    x: BIRU_LINE.x,
    y: BIRU_LINE.y,
    s,
    f,
    lifeF: f,
    age: EP05_BALAK_AGE,
    build: "healthy",
    sturdy: true,
    headScale: BIRU_HS,
    pose: "standQuiet" as StandingPose,
    poseStart: 0,
    expression: f >= A02l.from && f < P6.from ? "thoughtful" : "serene",
    expressionStart: A02l.from,
    gaze,
    mouth: m,
    talk: m > 0.06 ? 1 : 0,
    face: { smile: f >= P6.from ? 0.5 : 0.2, lookX: 0.2, eyesDown: 0.1 },
    headShake: 0,
    inkZoom: zoom,
    yaw: 0.8,
    ...EP05_BALAK_LOOK,
  };
  const j = standingChildJoints(p);
  return (
    <g>
      <Ep05BalakDivine cx={j.glowAnchor.x} cy={j.glowAnchor.y} r={EP05_GLOW.haloR * j.headScale} glow={ep05GlowLevel("halo", 0)} f={f} />
      <ContactShadow x={BIRU_LINE.x} y={BIRU_LINE.y + 2} rx={40 * s} ry={9 * s} opacity={0.3} castStretch={1.15} />
      <Ep05BalakGroundGlow x={BIRU_LINE.x} y={BIRU_LINE.y + 4} rx={110 * s} ry={20 * s} level={ep05GlowLevel("ground", 0)} />
      <g filter={`url(#${EP05_BALAK_INK})`}>
        <StandingChild {...p} />
      </g>
    </g>
  );
};

/* ============================================================================================================== */
/* Cameras                                                                                                           */
/* ============================================================================================================== */
const WIDE_SCHOOL = frameOn(1080, 800, 1.1);
const SHOTS: Shot[] = [
  { name: "02a wide", from: 0, view: "school", cam: WIDE_SCHOOL, push: { to: frameOn(1260, 820, 1.35), a: SEND - 4, b: SEND + 46 }, note: "empty place; Labababu orders the boys" },
  { name: "AG3 run-in", from: KITCHEN_IN, view: "kitchen", cam: frameOn(1010, 800, 1.2), note: "the boys run to Biru's house" },
  { name: "02b two-shot", from: A02b.from - 8, view: "kitchen", cam: frameOn(1000, 810, 1.25), push: { to: frameOn(1050, 800, 1.5), a: A02b.from - 4, b: A02b.to + 8 }, note: "'কী হয়েছে রে তোর?'" },
  { name: "02c Biru", from: A02c.from - 8, view: "kitchen", cam: frameOn(1185, 790, 1.9), push: { to: frameOn(1180, 786, 2.1), a: A02c.from, b: TOLD_MOM - 10 }, note: "Biru stirs and answers" },
  { name: "02c boys", from: TOLD_MOM - 6, view: "kitchen", cam: frameOn(900, 880, 1.6), note: "the boys' puzzled faces" },
  { name: "02d report", from: SCHOOL_AGAIN, view: "school", cam: frameOn(1320, 800, 1.35), push: { to: frameOn(1400, 800, 1.5), a: A02d.from, b: A02d.to }, note: "the report" },
  { name: "P4 chin", from: P4.from - 2, view: "school", cam: frameOn(1560, 770, 1.9), push: { to: frameOn(1560, 770, 2.05), a: P4.from, b: P4.to }, note: "Labababu weighs it" },
  { name: "02e return", from: JUMP, view: "school", cam: frameOn(1290, 830, 1.35), note: "three days later" },
  { name: "02g wide", from: A02g.from - 4, view: "school", cam: frameOn(1060, 810, 1.12), push: { to: frameOn(1220, 820, 1.25), a: TRICK + 6, b: TRICK + 150 }, note: "the excuse parade" },
  { name: "02h boy", from: A02h.from - 8, view: "school", cam: frameOn(1400, 820, 1.45), note: "the motherless boy" },
  { name: "02i CU", from: A02i.from - 8, view: "school", cam: frameOn(1590, 730, 2.1), note: "'অ্যাঁ! কে ছুঁতে পারেন না?!'" },
  { name: "02j boy", from: A02j.from - 8, view: "school", cam: frameOn(1380, 820, 1.7), note: "'ঠাকুমা!'" },
  { name: "02k rage", from: K_ARE - 6, view: "school", cam: frameOn(1560, 790, 1.7), note: "the explosion" },
  { name: "02k class", from: K_ORE - 4, view: "school", cam: frameOn(1130, 830, 1.3), note: "the class shrinks" },
  { name: "02k rage 2", from: K_HARAM - 6, view: "school", cam: frameOn(1570, 760, 2.0), note: "'হারামজাদারা'" },
  { name: "line-up", from: K_AAY - 2, view: "school", cam: frameOn(1260, 820, 1.25), push: { to: frameOn(1300, 815, 1.34), a: A02k.to - 10, b: P5.to }, note: "P5: dead stillness" },
  { name: "02l", from: A02l.from - 8, view: "school", cam: frameOn(1470, 800, 1.55), note: "'তোর মা-ও?'" },
  { name: "02m Biru", from: A02m.from - 8, view: "school", cam: frameOn(1440, 770, 2.0), note: "Biru's innocent reply" },
  { name: "P6", from: P6.from - 3, view: "school", cam: frameOn(1580, 735, 2.0), push: { to: frameOn(1560, 745, 1.9), a: P6.from, b: P6.to }, note: "the stern face melts" },
];

/* ============================================================================================================== */
/* The scene                                                                                                        */
/* ============================================================================================================== */
const SchoolBack: React.FC<{ f: number }> = ({ f }) => (
  <>
    <GhibliDappledLight region={{ x: 430, y: 840, w: 1330, h: 190 }} lifeF={f} intensity={0.26} density={0.7} />
    <GhibliBirdFlock f={f} start={0} dur={520} from={{ x: 1900, y: 160 }} to={{ x: 380, y: 130 }} count={5} loop lifeF={f} />
    <PondButterflies
      flowers={[
        { x: 120, y: 980 },
        { x: 1980, y: 1000 },
      ]}
      lifeF={f}
      s={0.9}
    />
  </>
);
const SchoolFront: React.FC<{ f: number }> = ({ f }) => (
  <>
    <GrassTufts x0={-240} x1={2160} y={1214} lf={f * EP06_CALM_RATE} s={1.4} seed={21} step={46} hMin={22} hMax={52} />
    <HibiscusBush x={-120} y={1236} s={1.5} lf={f * EP06_CALM_RATE} seed={8} />
    <MarigoldClump x={2060} y={1236} s={1.55} lf={f * EP06_CALM_RATE} seed={6} />
  </>
);

/** Biru's place at the start: a slate lying on an empty mat square (the child is absent). */
const EmptyPlace: React.FC = () => {
  const ps = (0.525 * kS(BIRU_SEAT.y)) / PROP_REF.childS;
  return (
    <g>
      <ellipse cx={BIRU_SEAT.x} cy={BIRU_SEAT.y + 2} rx={50} ry={11} fill="#1c120a" opacity={0.1} />
      <Slate x={BIRU_SEAT.x + 6} y={BIRU_SEAT.y - 2} s={ps * 0.9} tilt={0.4} yaw={-8} seed={3} />
    </g>
  );
};

const KitchenProps: React.FC<{ f: number }> = ({ f }) => {
  const s = biruSKitchen();
  return (
    <g>
      <BrassPots x={1452} y={842} s={s * 1.9} />
      <Firewood x={1318} y={844} s={s * 1.9} />
      <ellipse cx={1010} cy={846} rx={32} ry={7} fill="#1c120a" opacity={0.18} />
      <image href={staticFile2("images/ghibli_ep06/prop_bamboo_basket.png")} x={986} y={806} width={52} height={42} preserveAspectRatio="xMidYMax meet" />
      <g />
      {f < 0 ? null : null}
    </g>
  );
};
const staticFile2 = staticFile;

const labaPointAt = (f: number): { x: number; y: number } => {
  const p = pupilState(P("student2"), f);
  return { x: p.x - 10, y: p.y - 150 * kS(p.y) };
};

export const Scene02MaChhuteParenNa: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotAt(f, SHOTS);
  const raw = camAt(f, shot);
  const cam = plateKeep({ ...raw, focus: 1, dof: 0 }, PLATE_RECT);
  const view = shot.view;
  const school = view === "school";
  const plate = school ? EP07_VIEWS.school.plate : EP07_VIEWS.kitchen.plate;
  type Item = { y: number; node: React.ReactNode };
  const items: Item[] = [];
  if (school) {
    for (const pu of PUPILS) {
      const st = pupilState(pu, f);
      if (f >= KITCHEN_IN && f < SCHOOL_AGAIN) continue;
      if (!pu.stand && (f < 0)) continue;
      items.push({ y: st.y, node: <PupilFig key={pu.who} pu={pu} f={f} /> });
    }
    // Biru: absent at first, back in his place after the jump, in the line-up from "আয়, এদিকে আয়"
    if (f < JUMP) items.push({ y: BIRU_SEAT.y - 1, node: <EmptyPlace key="empty" /> });
    else if (f < K_AAY) items.push({ y: BIRU_SEAT.y, node: <BalakSeated key="biru" f={f} zoom={cam.zoom} /> });
    else items.push({ y: BIRU_LINE.y, node: <BalakLine key="biruL" f={f} zoom={cam.zoom} /> });
    items.push({
      y: LABA.y,
      node: (
        <S02StandIn
          key="laba"
          who="labababu"
          f={f}
          scale={kS(f >= K_AAY ? LABA_LINE.y : LABA.y) * 1.1}
          x={f >= K_AAY ? LABA_LINE.x : LABA.x}
          y={f >= K_AAY ? LABA_LINE.y : LABA.y}
          acting={withGhibliAlive(labaAct as (f: number) => Pose, 21, 0.5)}
          breathRate={f >= K_ARE && f < A02l.from ? 2.0 : 1.05}
          props={LABA_PROPS}
          pointAt={labaPointAt}
          sit={false}
        />
      ),
    });
  } else {
    items.push({ y: BIRU_KITCHEN.y, node: <BalakKitchen key="biruK" f={f} zoom={cam.zoom} /> });
    for (const pu of PUPILS) {
      if (!pu.kitchen) continue;
      items.push({ y: pupilState(pu, f).y, node: <PupilFig key={pu.who} pu={pu} f={f} /> });
    }
  }
  items.sort((a, b) => a.y - b.y);
  const dip = track(f, [[JUMP - 12, 0], [JUMP - 2, 1], [JUMP + 8, 0]]);
  return (
    <AbsoluteFill style={{ background: "#e6cfa4", overflow: "hidden" }}>
      <GhibliStage cam={cam} background="#e6cfa4">
        <GhibliPreload files={PRELOAD} />
        <PaintedPlate href={plate} />
        <GhibliLayer depth={1}>
          <FigureDefs f={f} zoom={cam.zoom} />
          {school ? <SchoolBack f={f} /> : <YardBack f={f} />}
          {!school && <KitchenProps f={f} />}
          {items.map((it, i) => (
            <React.Fragment key={i}>{it.node}</React.Fragment>
          ))}
          {school ? <SchoolFront f={f} /> : <YardFront f={f} />}
        </GhibliLayer>
        <GhibliGrade warmth={0.26} vignette={0.34} bloomAt={[75, 22]} paperOpacity={0.22} />
      </GhibliStage>
      <WarmWash amount={school ? 0.08 : 0.1} vignette={0.12} />
      {dip > 0.01 && <AbsoluteFill style={{ background: "#120d08", opacity: dip }} />}
    </AbsoluteFill>
  );
};

void SUN_AFTERNOON;
void noise1;

/* ============================================================================================================== */
/* SOUND the picture needs (scene-local frames; add ep07rScene(SC).startFrame = 2707 for absolute)                    */
/* ============================================================================================================== */
const stirLaps: number[] = [];
for (let t = KITCHEN_IN + 6 + 22; t < SCHOOL_AGAIN; t += 44) stirLaps.push(t);
const runSteps = (opts: WalkOpts[]) => opts.map((o) => o.start + 3);
export const S02_SOUND = {
  /** the school's ambient (murmur is silent: kids wait), birds and wind: whole scene is the bed; kitchen is its own room tone */
  kitchenBed: { from: KITCHEN_IN, to: SCHOOL_AGAIN },
  /** fire crackle loop under the whole kitchen shot window */
  fireCrackle: { from: KITCHEN_IN, to: SCHOOL_AGAIN },
  /** the ladle clinks and drags once per lap round the pot */
  ladleStirs: stirLaps,
  /** the pot's simmer and steam */
  potSimmer: { from: KITCHEN_IN, to: SCHOOL_AGAIN },
  /** fetchers' bare feet: leaving the school (02a tail) and running up to Biru's house (AG3) */
  fetchersLeave: PUPILS.filter((p) => p.stand).map((p) => p.stand && p.delay + A02a.to - 40),
  fetchersRunIn: PUPILS.filter((p) => p.kitchen).map((p) => KITCHEN_IN - 1 + p.delay),
  fetchersArrive: KITCHEN_IN + 36,
  runSteps: runSteps(PUPILS.filter((p) => p.kitchen).map((p) => runOpts(-150, p.kitchen!.x, KITCHEN_IN - 1 + p.delay, 36, p.who, p.kitchen!.y))),
  /** Labababu's cane taps at the order (02a) and on the explosion */
  caneTapOrder: ORDER + 14,
  caneTremble: { from: K_ARE, to: A02k.to },
  /** stamps of rage */
  stamps: [K_ARE + 22 + 8, K_HARAM + 4 + 8],
  /** the pupils' stifled snickers at the thakuma joke (giggle_soft), the cringe gasp at the explosion */
  snickers: [A02h.from + 36, A02h.from + 48, A02h.from + 62, A02i.from + 10],
  explosionGasp: K_ARE + 4,
  classCringe: K_ARE + 8,
  /** P5 is dead silence: the room holds its breath (duck every bed) */
  deadSilence: { from: P5.from, to: P5.to },
  /** cloth rustle of the pupils getting up, the parade walks and sitting back */
  paradeUp: PARADE.map((p) => p.t0),
  paradeWalks: PARADE.map((p) => paradeWalks(p.who)!.wOut.start),
  paradeBack: PARADE.map((p) => paradeWalks(p.who)!.wBack.start),
  /** the motherless boy gets up and comes to the front */
  motherlessUp: MOTHERLESS + 6,
  /** Labababu's tired flicks of the hand (cloth) in the parade */
  waveOff: [TRICK + 60, TRICK + 144],
  /** relief: Labababu's chuckle (P6), a soft shared breath of the pupils */
  chuckle: P6.from + 14,
  pupilsRelief: P6.from + 10,
  /** the dip to black on the time jump (soft low swell, no chime) */
  timeJump: JUMP,
};
