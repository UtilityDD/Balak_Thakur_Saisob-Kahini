import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clamp, hash, lerp } from "../../../cinematic/core/anim";
import { CAST } from "../../../cinematic/rig/cast";
import { Crow, Hen, HenFamily, Sparrow } from "../../../cinematic/life/VillageLife";
import { type CastMember, type Pose, type PuppetAnchors, shoutMouth, stampPulse, walkPose, walkTravel } from "../../../cinematic/rig/Puppet";
import { standingChildJoints, type StandingChildProps, type StandingLegDrive, type GazeKey } from "../../../episode05/rig/StandingChild";
import { ContactShadow, GhibliAtmosphericHaze, GhibliCharFilterDefs, GhibliGrade, GhibliLayer, GhibliPreload, GhibliStage } from "../../GhibliStage";
import { GhibliBirdFlock } from "../../core/GhibliLifeKit";
import { PondButterflies } from "../../episode04/Ep04PondLife";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { ep05GlowBeat } from "../../episode05_rewrite/Ep05BalakDivine";
import { Ep05StandingBalak, ep05StandingProps } from "../../episode05_rewrite/Ep05RewriteCast";
import { camAt, PaintedPlate, PLATE_RECT, plateKeep, type Shot, shotAt, WarmWash } from "../../episode05_rewrite/scenes/RewriteKit";
import { EP07_CAST, EP07_CHILD_SCALE, Ep07Cane, Ep07Labababu, Ep07Pandit, Ep07Person, Ep07PupilFillers, makeEp07CaneInHand } from "../Ep07Cast";
import { frameOn, roleMouth7, SUN_MORNING } from "./Ep07Skel";
import { Banana, BambooClump, Chara, Chatai, EP07_VIEWS, FLOOR, Gachha, INK, Kd, Macha, PaintedBackWall, ramp, S01_PRELOAD, TinRoof, Verge, win } from "./S01_Set";
import { A, AG1, AG2, B, BIR, C, CHANT, CHORUS, D, E, END, NAT, P1, P2, P3, SC } from "./S01_Time";
import { LaneLife, S01_VIG_SOUND, V1, V2A, V2B, V3A, V3B, VIG_PRELOAD, VigBier, VigCloth, VigLane, VigPox, VigRice } from "./S01_Vig";

/**
 * Scene 01 `01_pathshala_chanting_and_rules` (Chapter 13; blueprint section 4, census events E1..E21; STO-22/24).
 *
 * BEATS (scene-local frames from timing.ts spans; the phrase windows come from the voice envelope: S01_Time.ts)
 *   AG1   wide of the new tin chouchala: painted walls, tin roof, banyan, the chant rolling out across the fields (E2).
 *   01a   inside, wide: Student 1 leads the cowrie table from his macha bench, the whole class answers in chorus (E1); P1 the chant dies,
 *         Labababu (standing by his desk, cane in hand) looks up.
 *   01b   NAT[0] the lane (he is famous, a villager joins palms) -> NAT[1] smallpox doorway (neem, no faces) and the blocked cremation
 *         (distant bier) -> NAT[2] rice and dal for Harish Nama's house, then cloth for Nanda Mali's wife -> NAT[3] HARD CUT: the other
 *         face, thunder in the room -> NAT[4] the three tiers tremble one after the other: chatai, gachha, macha.
 *   AG2   the tree yard: two boys with a chara (clay shard) on the forehead looking up, two kneeling (nil-down), a detained boy and his guard.
 *   01c   the guard's retort (jailor joke).   01d the rule (stamp, cane up, the class stiffens).   P2 the rule hangs; Surendra and Biru wait at the door.
 *   01e   admitted (palms joined) -> the tree boys (Biru's eyes go round) -> three kneelers inside, the cane breaks on one's back, he
 *         writhes -> Biru feels it, tears roll; P3 GLOW BEAT 1: the tears fall in silence, the halo brightens gently.
 * STAND-INS (the director paints the real plates): the school is ghibli_ep06/glimpse_ep07_pathshala.png with a TIN roof and a PAINTED bamboo
 *   back wall drawn over it (S01_Set), the vignettes use the lane / field plates and the Ep5/6 house cut-outs (EP07_VIEWS, S01_Vig).
 *   Missing plates: pathshala_interior_3tiers (+ tier rows), pathshala_chouchala_exterior. The back-to-back partition of the three tiers cannot
 *   be staged (the Puppet has no back view): tiers are rows in depth, all facing the master; Ep07PupilFillers stand in for the painted rows.
 * CLOCKS: no pause sits inside a voice clip, so the story clock and the life clock are the scene-local frame.
 * PROTECTED: plants stand still (CalmGroundCover via Verge, Banana: no Math.sin(f on foliage); creatures move). Faces above y 820.
 */

const LIGHT = SUN_MORNING;
const P_ = (x: number, y: number) => ({ x, y });

/* ------------------------------------------------------------------ SOUND anchors (scene-local frames) */
const T_HIT = BIR[2][0] + 20; // the cane breaks on the kneeling boy's back
const T_WIND = T_HIT - 9;
const T_TEARFALL = BIR[5][0] + 14;
export const S01_SOUND = {
  /** the lead's four calls (Student 1) and the class chorus answering each, then the chant dying in P1 */
  chantLeads: CHANT.map((c) => c[0]),
  chorus: CHORUS.map((c) => c[0]),
  chorusEnd: CHORUS[CHORUS.length - 1][1],
  /** hush as Labababu's other face appears, the three tiers trembling (chatai, gachha, macha) */
  thunder: NAT[3][0] + 14,
  trembleTiers: [NAT[4][0], NAT[4][0] + 30, NAT[4][0] + 55],
  /** yard: the guard's retort and the chara boys */
  jailorRetort: C.from + 56,
  /** the rule: Labababu's two stamps and the cane planted */
  ruleStamps: [D.from + 8, D.from + 84],
  classStiffen: D.from + 90,
  /** the cane lifts, snaps across the boy's back, the boy yelps and writhes, the halves clatter */
  caneWind: T_WIND,
  caneSnap: T_HIT,
  boyYelp: T_HIT + 2,
  halvesClatter: T_HIT + 26,
  boyWrithe: [T_HIT + 6, T_HIT + 60],
  /** Biru: the gasp at the tree boys, the first sniff, the tear falls (soft), the sniffs in P3 */
  biruGasp: BIR[1][0] + 52,
  biruSniffs: [BIR[3][0] + 24, BIR[4][0] + 6, P3.from + 14, P3.from + 38],
  tearFall: T_TEARFALL,
  glowBeat1: P3.from - 18,
  ...S01_VIG_SOUND,
  /** village life: birds, hen, crow */
  ambienceFrom: 0,
};

/* ------------------------------------------------------------------ positions */
const HEADH = (y: number, h: number) => h * Kd(y);
const LAB = { x: 1385, y: 930 };
const KNEEL = [
  { x: 1050, y: 1005, cast: CAST.villageBoyC, seed: 3 },
  { x: 1135, y: 1008, cast: CAST.villageBoyD, seed: 5 },
  { x: 1230, y: 1004, cast: CAST.villageBoyE, seed: 8 },
];
const BEATEN = 2; // index of the kneeler the cane breaks on (nearest to Labababu)
const DOOR = { x: 1790, y: 1010 };
const BIRU_DOOR = { x: 1790, y: 1010 };
const SUR_DOOR = { x: 1915, y: 1022 };
const TREE_B = [
  { x: 1870, y: 1132 },
  { x: 1990, y: 1140 },
];
const YARD_K = [
  { x: 1660, y: 1168 },
  { x: 1760, y: 1176 },
];

interface Pupil {
  id: string;
  x: number;
  y: number;
  row: 0 | 1 | 2; // 0 chatai (front), 1 gachha, 2 macha (back)
  cast: CastMember;
  seed: number;
  role?: string;
}
const PUPILS: Pupil[] = [
  { id: "S1", x: 960, y: 846, row: 2, cast: EP07_CAST.student1, seed: 1, role: "student1" },
  { id: "S2", x: 700, y: 935, row: 1, cast: EP07_CAST.student2, seed: 2, role: "student2" },
  { id: "S3", x: 990, y: 935, row: 1, cast: EP07_CAST.student3, seed: 3, role: "student3" },
  { id: "K1", x: 545, y: 990, row: 0, cast: CAST.villageBoyB, seed: 4 },
  { id: "K2", x: 665, y: 992, row: 0, cast: CAST.villageBoyC, seed: 5 },
  { id: "K3", x: 930, y: 992, row: 0, cast: CAST.villageBoyE, seed: 6 },
];
const SEAT_S = 0.92; // seated Puppet scale relative to Kd

/* ------------------------------------------------------------------ helpers */
const blinkAt = (f: number, seed: number) => {
  const per = 70 + ((seed * 17) % 40);
  const g = (f + seed * 11) % per;
  return g < 8 ? Math.sin((Math.PI * g) / 8) * 0.95 : 0;
};
const Late: React.FC<{ draw: () => React.ReactNode }> = ({ draw }) => <>{draw()}</>;
const chorusAmt = (f: number): number => {
  let m = 0;
  for (const [a, b] of CHORUS) m = Math.max(m, ramp(f, a - 2, a + 4) * (1 - ramp(f, b - 4, b + 2)));
  return m;
};
const leadAmt = (f: number): number => {
  let m = 0;
  for (const [a, b] of CHANT) m = Math.max(m, ramp(f, a - 3, a + 3) * (1 - ramp(f, b - 2, b + 4)));
  return m;
};
/** tremble weight for a tier: starts at `t0`, ends a little after the phrase */
const trembleAmt = (f: number, t0: number) => ramp(f, t0, t0 + 14) * (1 - ramp(f, NAT[4][1] + 6, NAT[4][1] + 30));
const rigidAmt = (f: number) => ramp(f, NAT[3][0] + 14, NAT[3][0] + 34) * (1 - ramp(f, NAT[4][1] + 6, NAT[4][1] + 30));

/* ------------------------------------------------------------------ pupils */
const PupilFig: React.FC<{ p: Pupil; f: number }> = ({ p, f }) => {
  const seed = p.seed;
  const chant = ramp(f, A.from - 4, A.from + 12) * (1 - ramp(f, P1.from + 22, P1.from + 46));
  const ch = chorusAmt(f);
  const lead = p.role === "student1" ? leadAmt(f) : 0;
  const tStart = p.row === 0 ? NAT[4][0] : p.row === 1 ? NAT[4][0] + 30 : NAT[4][0] + 55;
  const trem = trembleAmt(f, tStart);
  const rigid = rigidAmt(f);
  const flinchD = win(f, D.from - 4, D.from + 10, D.from + 70, D.from + 110);
  const flinchE = win(f, T_HIT - 2, T_HIT + 8, T_HIT + 40, T_HIT + 80);
  const lookP1 = win(f, P1.from, P1.from + 10, P1.from + 24, P1.from + 36);
  const beat = Math.sin(f * 0.46 + seed * 0.7);
  const mouthM = p.role === "student1" ? roleMouth7(SC, "student1", f) : 0;
  const chorusM = ch * (0.34 + 0.3 * Math.abs(Math.sin(f * 0.62 + seed * 1.9)));
  const m = Math.max(mouthM, p.role === "student1" ? 0 : chorusM, p.role === "student1" ? chorusM : 0);
  const sl = 0.4 * (rigid + flinchD * 0.7 + flinchE * 0.6);
  const lean = 1.2 * Math.sin(f * 0.04 + seed) + chant * 2.2 * beat + trem * 2.6 * Math.sin(f * 1.7 + seed * 2.1) - 1.5 * (rigid + flinchD);
  const acting: Partial<Pose> = {
    lean,
    bodyX: trem * 1.5 * Math.sin(f * 2.1 + seed),
    headNod: chant * 3.4 * Math.max(0, beat) - 2 * rigid + 1.5 * Math.sin(f * 0.05 + seed * 2) - 2 * lookP1 + 3 * flinchD,
    headTilt: 2 * Math.sin(f * 0.03 + seed * 3),
    headTurn: -0.12 * lookP1,
    eyeX: 0.45 + 0.25 * Math.sin(f * 0.07 + seed),
    eyeY: -0.1 * chant,
    lid: Math.max(blinkAt(f, seed), 0.4 * (flinchE * (seed % 2))),
    brow: 0.12 + 0.7 * (rigid + flinchD * 0.8 + flinchE * 0.5) + 0.2 * lead,
    browTilt: 0.5 * (rigid + flinchD) + 0.4 * flinchE,
    smile: Math.max(0.1, 0.25 * chant * (1 - rigid)) * (1 - rigid),
    hunch: Math.min(1, sl + 0.5 * trem),
    cheeks: 0.15 * m,
  };
  const s = Kd(p.y) * SEAT_S;
  return (
    <g>
      <Ep07Person
        cast={p.cast}
        f={f}
        lifeF={f}
        x={p.x}
        y={p.y}
        scale={s}
        seated
        sitStyle="crossLegged"
        light={LIGHT}
        acting={() => acting}
        mouth={() => mouthFromRms(m, f)}
        talk={() => (p.role === "student1" ? mouthM : 0)}
        shadowRx={58 * s}
      />
    </g>
  );
};

/* ------------------------------------------------------------------ kneelers (nil-down) */
const KneelFig: React.FC<{ k: (typeof KNEEL)[number]; i: number; f: number; show: boolean }> = ({ k, i, f, show }) => {
  if (!show) return null;
  const beaten = i === BEATEN;
  const hit = f - T_HIT;
  const post = clamp(hit / 6) * (1 - ramp(f, T_HIT + 110, T_HIT + 190));
  const wr = hit > 0 ? Math.exp(-Math.max(0, hit - 4) / 70) : 0;
  const osc = Math.sin(hit * 0.62);
  const flinch = !beaten ? win(f, T_HIT - 1, T_HIT + 6, T_HIT + 30, T_HIT + 70) : 0;
  const sweat = 0;
  const yelp = beaten ? shoutMouth(f, T_HIT + 2, 26, 3) : undefined;
  const acting: Partial<Pose> = {
    kneel: 1,
    bodyTurn: -0.5,
    lean: beaten ? 12 * post + 6 * wr * osc * post : 3 * flinch + 1.2 * Math.sin(f * 0.04 + i),
    bodyY: beaten ? -10 * wr * Math.max(0, Math.sin(hit * 0.5)) * post : 0,
    bodyX: beaten ? 4 * wr * Math.sin(hit * 0.9) * post : 0,
    headNod: 7 + (beaten ? 10 * post : 3 * flinch) + 1.5 * Math.sin(f * 0.05 + i),
    eyeY: 0.7,
    lid: beaten ? 0.9 * post : Math.max(blinkAt(f, i + 20), 0.3 * flinch),
    brow: beaten ? 0.9 * post : 0.4 * flinch + 0.2,
    browTilt: 0.8 * (beaten ? post : flinch),
    smile: 0,
    hunch: beaten ? 0.7 * post : 0.4 * flinch,
    rS: beaten ? lerp(10, 40 + 28 * osc, post * wr) : 10,
    lS: beaten ? lerp(10, 36 - 28 * osc, post * wr) : 10,
    rE: beaten ? lerp(-8, 24 + 20 * osc, post * wr) : -8,
    lE: beaten ? lerp(-8, 20 - 20 * osc, post * wr) : -8,
    cheeks: 0,
    sweat,
  } as Partial<Pose>;
  const s = Kd(k.y);
  return (
    <Ep07Person cast={k.cast} f={f} lifeF={f} x={k.x} y={k.y} scale={s} flip light={LIGHT} acting={() => acting} mouth={yelp ? () => yelp : undefined} shadowRx={50 * s} />
  );
};

/* ------------------------------------------------------------------ Labababu */
const labProps = {
  caneWind: makeEp07CaneInHand({ angle: 150, grip: 0.22, length: 150 }),
  caneDown: makeEp07CaneInHand({ angle: 38, grip: 0.22, length: 150 }),
  caneSnapped: makeEp07CaneInHand({ snapped: true, angle: 30, grip: 0.2, length: 150 }),
};
interface LabState {
  x: number;
  y: number;
  acting: Partial<Pose>;
  mouth: number;
  flip: boolean;
}
const labAt = (f: number): LabState => {
  const m = roleMouth7(SC, "labababu", f);
  const listen = ramp(f, 0, 20);
  const nodBeat = Math.sin(f * 0.46) * 0.5 + 0.5;
  const chant = ramp(f, A.from, A.from + 12) * (1 - ramp(f, P1.from, P1.from + 10));
  const look = win(f, P1.from + 2, P1.from + 16, P1.to + 4, P1.to + 22);
  const thunder = win(f, NAT[3][0] + 8, NAT[3][0] + 26, NAT[3][1] + 4, NAT[3][1] + 30);
  const rule = win(f, D.from - 8, D.from + 10, D.to - 6, D.to + 18);
  const st1 = stampPulse(f, D.from + 8);
  const st2 = stampPulse(f, D.from + 84);
  const wind = win(f, T_WIND - 4, T_WIND + 6, T_HIT - 1, T_HIT + 1);
  const hitW = ramp(f, T_HIT - 2, T_HIT + 2) * (1 - ramp(f, T_HIT + 30, T_HIT + 60));
  const snapped = f >= T_HIT;
  const edgeA = (inE: number) => inE;
  void edgeA;
  const base: Partial<Pose> = {
    rProp: "cane",
    rHand: "hold",
    rS: 12 + 2.5 * chant * nodBeat,
    rE: 38,
    lS: 8,
    bodyTurn: 0.35,
    lean: 1.5 * Math.sin(f * 0.035) - 1.2 * look + 5 * thunder,
    headNod: 2 * chant * nodBeat - 3 * look + 2 * thunder,
    eyeX: 0.6 * listen,
    eyeY: -0.2 * look,
    brow: 0.25 + 0.4 * look + 0.35 * thunder + 0.4 * rule,
    browTilt: -0.45 * thunder - 0.55 * rule,
    smile: 0.05 + 0.1 * look,
    lid: blinkAt(f, 41),
    hunch: 0,
  };
  const a: Partial<Pose> = { ...base };
  if (thunder > 0.05) {
    a.rProp = "caneRaised";
    a.rS = lerp(base.rS as number, 62, thunder);
    a.rE = lerp(38, 34, thunder);
    a.stamp = 0;
  }
  if (rule > 0.02) {
    a.rProp = "caneRaised";
    a.rS = lerp(base.rS as number, 66, rule);
    a.rE = 34;
    a.lean = (a.lean as number) + 4 * rule;
    a.headNod = 3 * rule;
    a.stamp = -(st1.stamp + st2.stamp);
    a.bodyY = st1.dY + st2.dY;
  }
  if (f >= T_WIND - 12 && f < T_HIT + 90) {
    if (!snapped) {
      a.rProp = "caneWind";
      a.rS = lerp(30, 118, wind);
      a.rE = lerp(30, 52, wind);
      a.lean = -4 * wind;
      a.brow = 0.6;
      a.browTilt = -0.6;
    } else {
      const sw = 1 - ramp(f, T_HIT + 10, T_HIT + 50);
      a.rProp = f < T_HIT + 4 ? "caneDown" : "caneSnapped";
      a.rS = lerp(30, 60, Math.max(hitW, 0));
      a.rE = 40;
      a.lean = 6 * (1 - ramp(f, T_HIT, T_HIT + 24)) * sw;
      a.brow = 0.4;
      a.browTilt = -0.35;
    }
  }
  a.mouthHand = 0;
  return { x: LAB.x, y: LAB.y, acting: a, mouth: m, flip: true };
};

const LabFig: React.FC<{ f: number }> = ({ f }) => {
  const st = labAt(f);
  const s = Kd(st.y);
  return (
    <Ep07Labababu
      f={f}
      lifeF={f}
      x={st.x}
      y={st.y}
      scale={s}
      flip={st.flip}
      light={LIGHT}
      props={labProps}
      acting={() => st.acting}
      mouth={() => mouthFromRms(st.mouth, f)}
      talk={() => st.mouth}
    />
  );
};

/** the snapped half flies off the cane and falls to the floor; both halves lie there afterwards */
const CaneHalves: React.FC<{ f: number }> = ({ f }) => {
  const t = f - T_HIT;
  if (t < 0) return null;
  const x0 = 1240;
  const y0 = 880;
  const g = 1010;
  let x = x0 - 18 * Math.min(t, 30) * 0.9;
  let y = y0;
  let vy = -5;
  for (let q = 0; q < Math.min(t, 60); q++) {
    vy += 0.9;
    y += vy;
    if (y > g) {
      y = g;
      vy = -vy * 0.3;
      if (Math.abs(vy) < 1) vy = 0;
    }
  }
  const rot = y >= g - 1 ? -84 : -t * 22;
  void x;
  return (
    <g>
      <Ep07Cane x={x0 - 22 * Math.min(1, t / 14) - 10} y={y} len={82} rot={rot} />
    </g>
  );
};

/* ------------------------------------------------------------------ Biru, Surendra, pandit */
const BIRU_S = (y: number) => EP07_CHILD_SCALE.standingBalak.s * Kd(y);

const BiruFig: React.FC<{ f: number; zoom: number; at: { x: number; y: number }; flip: boolean; yard?: boolean }> = ({ f, zoom, at, flip, yard }) => {
  const s = BIRU_S(at.y);
  const m = 0;
  const goggle = win(f, BIR[1][0] + 40, BIR[1][0] + 52, BIR[1][1] - 6, BIR[1][1] + 18);
  const hurt = ramp(f, BIR[2][0] + 18, BIR[3][0] + 6);
  const teary = ramp(f, BIR[3][0] + 6, BIR[4][0] + 10);
  const glow = ep05GlowBeat(f, P3.from - 26, 44, 40, 70);
  const expr = f < BIR[1][0] + 40 ? "serene" : f < BIR[2][0] + 14 ? "surprised-calm" : f < BIR[3][0] ? "hurt" : "compassionate";
  const exprStart = f < BIR[1][0] + 40 ? 0 : f < BIR[2][0] + 14 ? BIR[1][0] + 40 : f < BIR[3][0] ? BIR[2][0] + 14 : BIR[3][0];
  const gaze: GazeKey[] = [];
  if (yard) {
    gaze.push({ start: BIR[1][0] + 8, at: P_(-60 / 1, -s * 300) });
    gaze.push({ start: BIR[1][0] + 38, at: P_(-120, -s * 250) });
    gaze.push({ start: BIR[1][1] + 6, at: P_(-80, -s * 380) });
  } else {
    gaze.push({ start: BIR[2][0] - 6, at: P_(-110, -s * 280) });
    gaze.push({ start: T_HIT + 14, at: P_(-100, -s * 160) });
    gaze.push({ start: BIR[4][0], at: undefined });
  }
  const props: StandingChildProps = {
    x: at.x,
    y: at.y,
    s,
    f,
    lifeF: f,
    flip,
    pose: "standQuiet",
    poseStart: 0,
    expression: expr,
    expressionStart: exprStart,
    mouth: m,
    talk: 0,
    teary,
    sniffAt: [BIR[3][0] + 24, BIR[4][0] + 6, P3.from + 14, P3.from + 38],
    face: { eyesDown: 0.25 * hurt, smile: 0 },
    gaze,
    headScale: EP07_CHILD_SCALE.standingBalak.headScale,
    hurtBreath: hurt * 0.5,
  };
  const jn = standingChildJoints(ep05StandingProps(props));
  const r = Math.abs(jn.chin.y - jn.headTop.y) / 2;
  const tearRun = ramp(f, BIR[3][0] + 20, BIR[4][0] + 30);
  const fall = ramp(f, T_TEARFALL, T_TEARFALL + 40);
  const dir = flip ? -1 : 1;
  return (
    <g>
      <Ep05StandingBalak {...props} glowK={glow} zoom={zoom} inkDefs={false} />
      <Late
        draw={() => {
          const hx = jn.head.x;
          const hy = jn.head.y;
          const eyeY = hy + r * 0.12;
          return (
            <g opacity={0.9} pointerEvents="none">
              {[-0.34, 0.3].map((ox, i) => {
                const ex = hx + dir * ox * r * 1.1 + dir * r * 0.14;
                const run = tearRun * (0.7 + 0.3 * Math.sin(f * 0.07 + i * 2));
                const len = r * (0.16 + 0.78 * run);
                const drip = ((f + i * 14) % 52) / 52;
                return (
                  <g key={i}>
                    <path d={`M ${ex} ${eyeY} Q ${ex + dir * r * 0.04} ${eyeY + len * 0.5} ${ex + dir * r * 0.02} ${eyeY + len}`} stroke="#cfe8f3" strokeWidth={Math.max(1.4, r * 0.045)} strokeLinecap="round" fill="none" opacity={0.85 * tearRun} />
                    <ellipse cx={ex + dir * r * 0.02} cy={eyeY + len + fall * r * 0.5 * drip} rx={Math.max(1.4, r * 0.04)} ry={Math.max(2, r * 0.06)} fill="#e6f4fb" stroke="#8fb7c8" strokeWidth={0.6} opacity={tearRun * (1 - 0.4 * fall * drip)} />
                  </g>
                );
              })}
            </g>
          );
        }}
      />
      {goggle > 0 && null}
    </g>
  );
};

const SurFig: React.FC<{ f: number; at: { x: number; y: number }; flip: boolean }> = ({ f, at, flip }) => {
  const s = Kd(at.y);
  const admit = win(f, E.from + 4, E.from + 22, BIR[0][1] - 6, BIR[0][1] + 14);
  const hand = ramp(f, BIR[0][1] + 6, BIR[0][1] + 26) * (1 - ramp(f, BIR[1][1] + 30, BIR[1][1] + 60));
  const flinch = win(f, T_HIT - 2, T_HIT + 8, T_HIT + 40, T_HIT + 70);
  const bs = BIRU_S(BIRU_DOOR.y);
  const shoulder = P_(BIRU_DOOR.x + (flip ? 1 : -1) * 10, BIRU_DOOR.y - 215 * bs / 0.375 * 0.36);
  const acting: Partial<Pose> = {
    join: admit,
    rHand: admit > 0.2 ? "pranam" : "relaxed",
    lHand: admit > 0.2 ? "pranam" : "relaxed",
    bodyTurn: 0.3,
    headNod: 7 * admit + 3 * flinch,
    lean: 2 * admit - 1 * flinch,
    smile: 0.2,
    brow: 0.2 + 0.4 * flinch,
    eyeX: 0.4,
    lid: blinkAt(f, 77),
    reach: hand > 0.05 ? -hand : 0,
    reachUp: 0,
  };
  return <Ep07Person cast={CAST.surendra} f={f} lifeF={f} x={at.x} y={at.y} scale={s} flip={flip} light={LIGHT} acting={() => acting} reachAt={() => shoulder} reachExact />;
};

const PanditFig: React.FC<{ f: number }> = ({ f }) => {
  const x = 520;
  const y = 905;
  const nod = Math.sin(f * 0.46) * 0.5 + 0.5;
  const chant = ramp(f, A.from, A.from + 12) * (1 - ramp(f, P1.from, P1.from + 10));
  const stiff = rigidAmt(f) + win(f, D.from, D.from + 10, D.from + 70, D.from + 100);
  return (
    <Ep07Pandit
      variant="a"
      f={f}
      lifeF={f}
      x={x}
      y={y}
      scale={Kd(y)}
      light={LIGHT}
      acting={() => ({ bodyTurn: 0.3, behind: 0.7, headNod: 2 * chant * nod - stiff, eyeX: 0.4, brow: 0.2 + 0.3 * stiff, smile: 0.05, lid: blinkAt(f, 91), lean: 1.2 * Math.sin(f * 0.03) })}
    />
  );
};

/* ------------------------------------------------------------------ the tree yard (AG2, 01c) */
const ChildChara: React.FC<{ cast: CastMember; f: number; x: number; y: number; seed: number; upward: number; flip?: boolean; wobble?: number }> = ({ cast, f, x, y, seed, upward, flip, wobble = 1 }) => {
  const anc: { cur: PuppetAnchors | null } = { cur: null };
  const s = Kd(y);
  const acting: Partial<Pose> = {
    headNod: -9 * upward + 1.5 * Math.sin(f * 0.05 + seed),
    eyeY: -0.8 * upward,
    lean: -2 * upward + 1.2 * Math.sin(f * 0.04 + seed),
    brow: 0.25,
    smile: 0,
    lid: blinkAt(f, seed + 40),
    rS: 8 + 1.5 * Math.sin(f * 0.05 + seed),
    lS: 8 + 1.5 * Math.sin(f * 0.06 + seed * 2),
    bodyX: 1.2 * Math.sin(f * 0.07 + seed) * wobble,
  };
  return (
    <g>
      <Ep07Person cast={cast} f={f} lifeF={f} x={x} y={y} scale={s} flip={flip} light={LIGHT} acting={() => acting} anchors={(a) => (anc.cur = a)} shadowRx={40 * s} />
      <Late
        draw={() => {
          const h = anc.cur?.head;
          if (!h) return null;
          const rr = 54 * s * cast.height * (cast.headScale ?? 1);
          const tilt = 3 * Math.sin(f * 0.11 + seed) * wobble;
          return <Chara x={h.x + (flip ? 1 : -1) * rr * 0.12} y={h.y - rr * 0.58} r={tilt - 8} s={Math.max(0.8, s * 1.15)} />;
        }}
      />
    </g>
  );
};

const GuardAndPrisoner: React.FC<{ f: number }> = ({ f }) => {
  // 01c: the detained boy squats by the wall; Student 1, his guard, answers the tease: first indignant, then proud
  const m = roleMouth7(SC, "student1", f);
  const ind = win(f, C.from - 4, C.from + 8, C.from + 46, C.from + 54);
  const proud = win(f, C.from + 54, C.from + 64, C.to + 20, C.to + 40);
  const tease = win(f, C.from - 30, C.from - 10, C.from + 40, C.from + 56);
  const grin = win(f, C.from + 62, C.from + 78, C.to + 20, C.to + 50);
  const px = 1790;
  const py = 1196;
  const gx = 1930;
  const gy = 1186;
  const prisoner: Partial<Pose> = {
    smile: 0.35 + 0.4 * tease,
    cheeks: 0.25 * tease,
    lean: 3 * tease - 2 * grin,
    headTurn: -0.1,
    eyeX: 0.55,
    lid: blinkAt(f, 12),
    headNod: 2 + 3 * Math.sin(f * 0.09),
    bodyTurn: 0.3,
    rS: 12,
    lS: 12,
  };
  const guard: Partial<Pose> = {
    bodyTurn: -0.3,
    lean: -2 * proud + 3 * ind,
    headTurn: 0.12 * ind,
    headNod: -4 * proud + 3 * ind,
    brow: 0.45 * ind + 0.1,
    browTilt: -0.5 * ind,
    smile: 0.55 * proud,
    cheeks: 0.12,
    hips: proud * 0.9,
    eyeX: -0.5,
    lid: blinkAt(f, 14),
    rS: 8 + 4 * ind * Math.sin(f * 0.5),
    reach: 0,
  };
  return (
    <g>
      <Ep07Person cast={CAST.villageBoyC} f={f} lifeF={f} x={px} y={py} scale={Kd(py)} seated sitStyle="crossLegged" flip light={LIGHT} acting={() => prisoner} shadowRx={60} />
      <Ep07Person
        cast={EP07_CAST.student1}
        f={f}
        lifeF={f}
        x={gx}
        y={gy}
        scale={Kd(gy)}
        flip
        light={LIGHT}
        acting={() => guard}
        mouth={() => mouthFromRms(m, f)}
        talk={() => m}
        props={{}}
      />
      {grin > 0 && null}
    </g>
  );
};

/* ------------------------------------------------------------------ the school set */
const BenchLayer: React.FC = () => (
  <g>
    <Macha x0={800} x1={1270} y={846} />
    <Macha x0={430} x1={780} y={846} />
    <Chatai x={640} y={1004} w={300} />
    <Chatai x={940} y={1006} w={230} tint={1} />
    <Chatai x={1160} y={1020} w={300} />
    {[PUPILS[1], PUPILS[2]].map((p) => (
      <Gachha key={p.id} x={p.x} y={p.y - 6} />
    ))}
    {[480, 580, 1130, 1230].map((x) => (
      <Gachha key={x} x={x} y={929} w={64} />
    ))}
  </g>
);

const SchoolLife: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Banana x={1930} y={1100} h={330} seed={2} flip />
    <Banana x={2100} y={1115} h={280} seed={6} />
    <Banana x={-120} y={1060} h={340} seed={4} />
    <Verge pts={[[1780, 1196, 1.4], [2100, 1190, 1.5]]} seed={301} ferns={2} flowers={3} />
    <Verge pts={[[-120, 1160, 1.3], [380, 1180, 1.5]]} seed={307} ferns={2} flowers={3} />
    <Verge pts={[[1320, 1090, 1.1], [1620, 1100, 1.2]]} seed={311} ferns={1} flowers={2} />
    <PondButterflies flowers={[{ x: 1760, y: 1190 }, { x: 1980, y: 1170 }, { x: 160, y: 1130 }]} lifeF={f} s={0.9} />
    <Sparrow x={1510} y={1130} s={0.75} lifeF={f} seed={4} flip auto />
    <Sparrow x={420} y={1120} s={0.75} lifeF={f} seed={9} auto />
    <Crow x={1560} y={672} s={0.8} lifeF={f} flip seed={5} />
    <HenFamily x={300} y={1150} s={0.85} lifeF={f} seed={7} chicks={4} />
    <Hen x={1480} y={1170} s={0.85} flip lifeF={f} seed={12} />
  </g>
);

/* ------------------------------------------------------------------ views and shots */
type ViewName = "school" | "lane1" | "pox" | "bier" | "rice" | "cloth";
const PLATES: Record<ViewName, string> = {
  school: EP07_VIEWS.school,
  lane1: EP07_VIEWS.lane,
  pox: EP07_VIEWS.lane,
  bier: EP07_VIEWS.field,
  rice: EP07_VIEWS.lane,
  cloth: EP07_VIEWS.lane,
};
const SHOTS: Shot[] = [
  { name: "AG1 exterior wide", from: 0, view: "school", cam: frameOn(1000, 560, 1.0), push: { to: frameOn(1000, 610, 1.07), a: 0, b: AG1.to - 4 }, note: "tin chouchala, the chant rolls out" },
  { name: "01a chant wide", from: A.from - 8, view: "school", cam: frameOn(1000, 690, 1.0), push: { to: frameOn(900, 730, 1.12), a: CHANT[2][0] - 10, b: CHANT[2][0] + 70 }, note: "Student 1 leads" },
  { name: "P1 Labababu looks up", from: P1.from - 8, view: "school", cam: frameOn(1330, 740, 1.55), note: "the chant dies" },
  { name: "V1 lane", from: V1.a, view: "lane1", cam: frameOn(1130, 760, 1.0), push: { to: frameOn(1180, 770, 1.08), a: V1.a, b: V1.b }, note: "famous" },
  { name: "V2a smallpox doorway", from: V2A.a, view: "pox", cam: frameOn(900, 770, 1.15), push: { to: frameOn(960, 760, 1.28), a: V2A.a + 6, b: V2A.b }, note: "neem on the door" },
  { name: "V2b bier", from: V2B.a, view: "bier", cam: frameOn(900, 820, 1.15), push: { to: frameOn(940, 830, 1.25), a: V2B.a + 20, b: V2B.b }, note: "the blocked cremation" },
  { name: "V3a rice", from: V3A.a, view: "rice", cam: frameOn(940, 800, 1.15), note: "rice and dal" },
  { name: "V3b cloth", from: V3B.a, view: "cloth", cam: frameOn(950, 760, 1.35), note: "cloth" },
  { name: "p4 other face", from: NAT[3][0] - 6, view: "school", cam: frameOn(1310, 720, 1.7), push: { to: frameOn(1300, 715, 1.95), a: NAT[3][0] + 12, b: NAT[3][1] }, note: "thunder" },
  { name: "p5 tremble tiers", from: NAT[4][0] - 8, view: "school", cam: frameOn(640, 820, 1.4), push: { to: frameOn(1080, 770, 1.25), a: NAT[4][0] + 24, b: NAT[4][1] + 20 }, note: "chatai, gachha, macha" },
  { name: "AG2 tree yard", from: AG2.from - 4, view: "school", cam: frameOn(1500, 780, 1.3), push: { to: frameOn(1560, 800, 1.4), a: AG2.from, b: AG2.to }, note: "chara, kneelers" },
  { name: "01c guard", from: C.from - 8, view: "school", cam: frameOn(1830, 960, 1.9), note: "jailor joke" },
  { name: "01d rule", from: D.from - 10, view: "school", cam: frameOn(1330, 740, 1.6), push: { to: frameOn(1300, 735, 1.75), a: D.from + 10, b: D.to - 6 }, note: "the rule" },
  { name: "P2 door wait", from: P2.from - 4, view: "school", cam: frameOn(1260, 760, 1.0), note: "boys freeze, they wait" },
  { name: "01e admitted", from: E.from + 0, view: "school", cam: frameOn(1500, 800, 1.5), note: "Surendra admits Biru" },
  { name: "01e tree boys", from: BIR[1][0] - 8, view: "school", cam: frameOn(1830, 1000, 1.45), note: "Biru's eyes go round" },
  { name: "01e cane", from: BIR[2][0] - 8, view: "school", cam: frameOn(1230, 800, 1.3), note: "the cane breaks" },
  { name: "01e Biru", from: BIR[3][0] - 6, view: "school", cam: frameOn(1790, 870, 1.8), note: "his tears" },
  { name: "P3 glow", from: P3.from - 6, view: "school", cam: frameOn(1790, 860, 2.1), note: "GLOW BEAT 1" },
];

const PRELOAD = [...S01_PRELOAD, ...VIG_PRELOAD];

export const Scene01PathshalaRules: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotAt(f, SHOTS);
  const cam = plateKeep({ ...camAt(f, shot), focus: 1, dof: 0 }, PLATE_RECT);
  const view = shot.view as ViewName;
  const school = view === "school";
  const kneelOn = f >= D.from - 12 && !(f >= AG2.from - 4 && f < D.from - 10);
  const yardShot = shot.name === "AG2 tree yard" || shot.name === "01c guard" || shot.name === "01e tree boys";
  const doorShot = f >= P2.from - 4;
  const biruAt = yardShot ? P_(1880, 1190) : BIRU_DOOR;
  const surAt = yardShot ? P_(1985, 1198) : SUR_DOOR;
  const stage: Record<string, React.ReactNode> = {
    lane1: <VigLane f={f} />,
    pox: <VigPox f={f} />,
    bier: <VigBier f={f} />,
    rice: <VigRice f={f} />,
    cloth: <VigCloth f={f} />,
  };
  const plateFile = PLATES[view];
  return (
    <AbsoluteFill style={{ background: "#e6cfa4", overflow: "hidden" }}>
      <GhibliStage cam={cam} background="#e6cfa4">
        <GhibliPreload files={PRELOAD} />
        <PaintedPlate href={plateFile} />
        <GhibliLayer depth={1}>
          <GhibliCharFilterDefs f={f} />
          {school && (
            <g>
              <PaintedBackWall />
              <TinRoof />
              <BenchLayer />
              {/* back row, behind the principals: painted fillers (the rows of the other pupils) */}
              <Ep07PupilFillers x={470} y={842} scale={0.58} count={3} seed={11} spacing={105} lifeF={f} mode="seated" />
              <Ep07PupilFillers x={1040} y={842} scale={0.58} count={2} seed={23} spacing={110} lifeF={f} mode="mixed" />
              <Ep07PupilFillers x={440} y={929} scale={0.64} count={2} seed={31} spacing={100} lifeF={f} />
              <Ep07PupilFillers x={1100} y={929} scale={0.64} count={2} seed={37} spacing={104} lifeF={f} />
              <Ep07PupilFillers x={420} y={986} scale={0.68} count={1} seed={41} lifeF={f} />
              <PanditFig f={f} />
              {[...PUPILS].sort((a, b) => a.y - b.y).map((p) => (
                <PupilFig key={p.id} p={p} f={f} />
              ))}
              {KNEEL.map((k, i) => (
                <KneelFig key={i} k={k} i={i} f={f} show={kneelOn && !yardShot} />
              ))}
              <LabFig f={f} />
              <CaneHalves f={f} />
              {yardShot && f < C.from - 8 && (
                <g>
                  {TREE_B.map((t, i) => (
                    <ChildChara key={i} cast={i ? CAST.villageBoyB : CAST.villageBoyA} f={f} x={t.x} y={t.y} seed={i + 1} upward={1} flip={i === 0} />
                  ))}
                  {YARD_K.map((k, i) => (
                    <KneelFig key={`yk${i}`} k={{ x: k.x, y: k.y, cast: i ? CAST.villageBoyD : CAST.villageBoyE, seed: i }} i={i} f={f} show />
                  ))}
                </g>
              )}
              <SchoolLife f={f} />
            </g>
          )}
          {!school && stage[view]}
          {!school && <LaneLife f={f} />}
          {school && f >= C.from - 8 && f < D.from - 12 && (
            <g>
              <ChildChara cast={CAST.villageBoyB} f={f} x={1700} y={1150} seed={4} upward={1} flip />
              <ChildChara cast={CAST.villageBoyA} f={f} x={1620} y={1144} seed={7} upward={1} flip />
              <GuardAndPrisoner f={f} />
            </g>
          )}
          {school && f >= BIR[0][0] - 4 && (
            <g>
              <SurFig f={f} at={surAt} flip />
              <BiruFig f={f} zoom={cam.zoom} at={biruAt} flip yard={yardShot} />
            </g>
          )}
          {school && f >= P2.from - 4 && f < BIR[0][0] - 4 && (
            <g>
              <SurFig f={f} at={SUR_DOOR} flip />
              <BiruFig f={f} zoom={cam.zoom} at={BIRU_DOOR} flip />
            </g>
          )}
          <GhibliAtmosphericHaze f={f} intensity={0.3} seed={71} />
        </GhibliLayer>
        <GhibliLayer depth={1}>
          <GhibliBirdFlock f={f} start={20} dur={360} from={{ x: 1900, y: 160 }} to={{ x: 300, y: 110 }} count={5} s={0.5} lifeF={f} />
        </GhibliLayer>
        <GhibliGrade warmth={0.26} vignette={0.34} bloomAt={[75, 22]} paperOpacity={0.22} />
      </GhibliStage>
      <WarmWash amount={0.08} vignette={0.12} />
    </AbsoluteFill>
  );
};
void hash;
void walkPose;
void walkTravel;
void ContactShadow;
void BambooClump;
void INK;
void FLOOR;
void HEADH;
void END;
void doorShotNote;
function doorShotNote() {
  return null;
}
