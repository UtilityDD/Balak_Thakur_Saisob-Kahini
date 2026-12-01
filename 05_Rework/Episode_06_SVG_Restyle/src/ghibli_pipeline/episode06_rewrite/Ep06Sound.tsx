import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { CLACKS, HEN_SCATTER, HIT as S01_HIT, SNIFFS as S01_SNIFFS, TAPS as S01_TAPS } from "./scenes/Scene01TwoBrothers";
import { S02_SOUND } from "./scenes/Scene02SavingBrother";
import { DHEKI_THUDS } from "./scenes/Scene04DhekiGhar";
import { ep06rCueLocal, ep06rPhraseLocal } from "./subtitles";
import { EP06R_AUDIO, EP06R_SCENES, EP06R_TOTAL_FRAMES, ep06rAbs } from "./timing";

/**
 * Ghibli Episode 6 rewrite: THE SOUND LAYER (beds, AUD-09 score, SFX, hard stops).
 * Brief: AGENT_BRIEF_ep6_sound.md; audio plan: 02_Audio/Ep06_Ghibli_Rewrite_Audio_Master_Plan.md.
 * Built like Episode05Rewrite's sound: BEDS (6A, ducked under speech), MUSIC_CUES (6C, AUD-09: music/ep05 + music/ep06),
 * PLACED_SFX (6B). All frames are ABSOLUTE. Cues that exist as scene exports (swat HIT, CLACKS, TAPS, SNIFFS, HEN_SCATTER,
 * S02_SOUND, DHEKI_THUDS) are read from the scenes, so a retimed picture keeps its sound; the rest are the brief's frames
 * (verified against the scenes' own constants: Scene 03 T_DROP = 3248).
 * HARD STOPS (storytelling): the swat (music and bed die in 2 f), the dheki (stops dead on the outcry), P2 (-12 dB), P7 (dead silence).
 * Voices are NOT played here (Episode06Rewrite.tsx keeps them), but they drive the ducking.
 */

const ease = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, t)));
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const INTRO = "00_intro";
const SOURCE = "00b_source_attribution";
const S01 = "01_two_brothers_and_khadam";
const S02 = "02_saving_brother_and_forgiveness";
const CB1 = "cb1_chapter_break";
const S03 = "03_detached_boy_and_stitched_ball";
const S04 = "04_dheki_ghar_here_too_puja";
const CB2 = "cb2_chapter_break";
const S05 = "05_field_treasurer_and_ten_rupees";
const S06 = "06_fitting_lesson_and_marble_lozenges";
const OUTRO = "99_closing_sequential_outro";

const sceneStart = (id: string): number => EP06R_SCENES.find((s) => s.sceneId === id)?.startFrame ?? 0;
const S = (scene: string, off = 0): number => sceneStart(scene) + off;
const A = (scene: string, key: string, off = 0): number => ep06rAbs(scene, key).from + off;
const Z = (scene: string, key: string, off = 0): number => ep06rAbs(scene, key).to + off;

/** line / beat keys */
const L = {
  twoBrothers: "01a_Narrator_TwoBrothers.wav",
  scold: "01b_Brother_LateFoodScold.wav",
  swatNarr: "01c_Narrator_SwatAndKhadam.wav",
  where1: "02a_Surendra_WhereIsHe1.wav",
  forgive: "02f_Balak_ForgiveProtect.wav",
  scold2d: "02d_Surendra_ScoldAsk.wav",
  dhekiSetup: "04a_Narrator_DhekiGharSetup.wav",
  outcry: "04b_DhekiWoman_Outcry.wav",
  here: "04e_Balak_HereTooPuja.wav",
  inner: "05e_Balak_InnerDilemma.wav",
  returned: "05h_Narrator_ReturnedToBoudi.wav",
  billy: "03b_Narrator_BallAndMarbleTrick.wav",
} as const;

/* ------------------------------------------------------------------ */
/* Speech-aware ducking (as Episodes 4 and 5)                          */
/* ------------------------------------------------------------------ */

const VOICES = EP06R_AUDIO.filter((a) => !a.estimated);
const mergeSpeech = (gap: number): [number, number][] => {
  const spans = VOICES.map((v) => [v.startFrame, v.startFrame + v.frames] as [number, number]).sort((x, y) => x[0] - y[0]);
  const merged: [number, number][] = [];
  for (const s of spans) {
    const last = merged[merged.length - 1];
    if (last && s[0] - last[1] < gap) last[1] = Math.max(last[1], s[1]);
    else merged.push([s[0], s[1]]);
  }
  return merged;
};
const speechAmountOf = (map: [number, number][], ramp: number) => (frame: number): number => {
  let amt = 0;
  for (const [a, b] of map) {
    if (frame < a - ramp) break;
    let t = 0;
    if (frame >= a && frame <= b) t = 1;
    else if (frame < a) t = (frame - (a - ramp)) / ramp;
    else if (frame <= b + ramp) t = 1 - (frame - b) / ramp;
    amt = Math.max(amt, ease(t));
  }
  return amt;
};
const bedSpeech = speechAmountOf(mergeSpeech(20), 10);
const musicSpeech = speechAmountOf(mergeSpeech(30), 14);

/* ------------------------------------------------------------------ */
/* Key frames (absolute)                                               */
/* ------------------------------------------------------------------ */

/* RE-SYNC 2026-11-29 (new AI Studio voices): NO cue holds a literal absolute frame. Every cue is a scene start, a clip or pause
   start/end from timing.ts (A/Z/B below), or a scene export (S01 HIT/CLACKS/TAPS/SNIFFS/HEN_SCATTER, S02_SOUND, DHEKI_THUDS).
   VERIFIED against the settled scene files (2026-11-29): Scene 03 / 04 / 05 cue frames are the scene-local frames the scene
   agents gave (S03 98/112/536-666/709/739/769/772/927/971/993/1033; S04 gag 608; S05 188/218/248/429/467/495) and Scene 05 / 06
   cues use the scenes' own constants (ag9 + 40 bark, + 60 slide; TN = 05b + 4; Scene 06 phrase anchors via ep06rPhraseLocal). */
/* RE-SYNC 2026-11-29 (new AI Studio voices): NO cue holds a literal absolute frame. Every cue is a scene start, a clip or pause
   start/end from timing.ts (A/Z/S below), or a scene export (S01 HIT/CLACKS/TAPS/SNIFFS/HEN_SCATTER, S02_SOUND, DHEKI_THUDS). */
const SWAT = S(S01, S01_HIT); // the palm lands: everything stops
const DART_ABS = HEN_SCATTER + S(S01) - 26; // the elder bolts (HEN_SCATTER = DART + 26)
const P2 = ep06rAbs(S02, "P2");
const P3 = ep06rAbs(S02, "P3");
const P7 = ep06rAbs(S06, "P7");
const OUTCRY = A(S04, L.outcry);

const RELIEF_F = 295; // bansuri_relief, 12.311 s
const COMPASSION_F = 228; // bansuri_compassion, 9.529 s

/* ------------------------------------------------------------------ */
/* 6A. Beds (loops <= 0.25 open; lower under speech)                   */
/* ------------------------------------------------------------------ */

const BED_CAP = 0.25;
/** A hole drops the layer to `floor` (0 = silence) between a and b, with 10 f ramps. */
interface Hole {
  a: number;
  b: number;
  floor: number;
}
interface BedLayer {
  file: string;
  open: number;
  under: number;
  holes?: readonly Hole[];
}
interface Bed {
  name: string;
  from: number;
  to: number;
  fadeIn: number;
  fadeOut: number;
  layers: BedLayer[];
}

const LIFE = "sfx/ghibli_life";
const R5 = "sfx/ep05_rewrite";
const BIRDS = `${R5}/afternoon_birds_loop.wav`;
const HENS = "sfx/ep06/hens_cluck_loop.wav";
const KIDS = "sfx/ep06/children_far_loop.wav";
const WIND = "sfx/ep02/wind_soft.wav";
const WIND_LEAVES = `${LIFE}/wind_leaves.wav`;
const LEAVES = "sfx/ep05/banana_leaves.wav";

/** The swat: bed and music die in 2 f to near silence, only the sniffs live on (1221 + ~70). */
const SWAT_HOLE: Hole = { a: SWAT, b: SWAT + 60, floor: 0.12 };
/** P2: the choice, -12 dB near-silence through the pause. */
const P2_HOLE: Hole = { a: P2.from + 4, b: P2.to - 4, floor: 0.25 };
/** P7: dead silence. */
const P7_HOLE: Hole = { a: P7.from, b: P7.to, floor: 0 };

const BEDS: readonly Bed[] = [
  {
    // the lane and the Ujanchar courtyard, afternoon
    name: "01-lane-and-yard",
    from: S(S01),
    to: S(S02, 12),
    fadeIn: 24,
    fadeOut: 24,
    layers: [
      { file: BIRDS, open: 0.2, under: 0.1, holes: [SWAT_HOLE] },
      { file: HENS, open: 0.12, under: 0.06, holes: [SWAT_HOLE] },
    ],
  },
  {
    name: "02-courtyard",
    from: S(S02, -10),
    to: S(CB1, 8),
    fadeIn: 24,
    fadeOut: 20,
    layers: [
      { file: BIRDS, open: 0.2, under: 0.1, holes: [P2_HOLE] },
      { file: WIND, open: 0.1, under: 0.05, holes: [P2_HOLE] },
    ],
  },
  {
    // the playing field: birds, air, far children (0.05 under voice, 0.10 open: the plan)
    name: "03-field",
    from: S(S03),
    to: S(S04, 12),
    fadeIn: 14,
    fadeOut: 24,
    layers: [
      { file: BIRDS, open: 0.18, under: 0.08 },
      { file: WIND, open: 0.1, under: 0.05 },
      { file: KIDS, open: 0.1, under: 0.05 },
    ],
  },
  {
    // the dheki-ghar yard: birds; the thud itself is in PLACED_SFX
    name: "04-dheki-ghar",
    from: S(S04, -12),
    to: S(CB2, 8),
    fadeIn: 24,
    fadeOut: 20,
    layers: [
      { file: BIRDS, open: 0.18, under: 0.08 },
      { file: WIND_LEAVES, open: 0.08, under: 0.05 },
    ],
  },
  {
    // the treasurer's field and Boudi's house
    name: "05-field-and-house",
    from: S(S05, -12),
    to: S(S06, 24),
    fadeIn: 24,
    fadeOut: 20,
    layers: [
      { file: BIRDS, open: 0.18, under: 0.08 },
      { file: WIND_LEAVES, open: 0.08, under: 0.05 },
    ],
  },
  {
    // the fitting lesson: P7 is dead silence
    name: "06-lesson",
    from: S(S06, 12),
    to: S(OUTRO, 8),
    fadeIn: 24,
    fadeOut: 12,
    layers: [
      { file: BIRDS, open: 0.16, under: 0.07, holes: [P7_HOLE] },
      { file: WIND, open: 0.08, under: 0.04, holes: [P7_HOLE] },
    ],
  },
  {
    // the outro: evening air, the birds fly home; fades to the end
    name: "99-outro",
    from: S(OUTRO, -8),
    to: EP06R_TOTAL_FRAMES,
    fadeIn: 24,
    fadeOut: 44,
    layers: [
      { file: BIRDS, open: 0.14, under: 0.07 },
      { file: WIND_LEAVES, open: 0.1, under: 0.06 },
      { file: `${LIFE}/dawn_birds_loop.wav`, open: 0.06, under: 0.03 },
    ],
  },
];

const HOLE_RAMP = 10;
const holeFactor = (abs: number, holes?: readonly Hole[]): number => {
  if (!holes) return 1;
  let k = 1;
  for (const h of holes) {
    const inside = ease(clamp01(Math.min((abs - (h.a - HOLE_RAMP)) / HOLE_RAMP, (h.b + HOLE_RAMP - abs) / HOLE_RAMP)));
    k = Math.min(k, 1 - inside * (1 - h.floor));
  }
  return k;
};
/** The swat cuts in 2 frames, not 10. */
const swatCut = (abs: number): number => (abs >= SWAT - 2 && abs < SWAT ? 1 - (abs - (SWAT - 2)) / 2 : 1);

const bedLayerVolume = (bed: Bed, layer: BedLayer) => (f: number) => {
  const abs = bed.from + f;
  const len = bed.to - bed.from;
  const edge = Math.max(0, Math.min(1, f / Math.max(1, bed.fadeIn), (len - f) / Math.max(1, bed.fadeOut)));
  const open = Math.min(BED_CAP, layer.open);
  const under = Math.min(open, layer.under);
  const base = (open + (under - open) * bedSpeech(abs)) * edge;
  const holes = layer.holes;
  if (holes && holes.length === 1 && holes[0] === SWAT_HOLE) {
    // sharp entry (2 f), soft return
    const h = holes[0];
    const back = abs > h.b ? ease((abs - h.b) / HOLE_RAMP) : 0;
    const inHole = abs >= SWAT ? h.floor + (1 - h.floor) * back : 1;
    return base * (abs < SWAT ? swatCut(abs) * 1 : inHole);
  }
  return base * holeFactor(abs, holes);
};

/* ------------------------------------------------------------------ */
/* 6C. Score (AUD-09: music/ep05 + the Episode 6 wordless figures)     */
/* ------------------------------------------------------------------ */

interface MusicFile {
  lufs: number;
  seconds: number;
  loop: boolean;
}
const MUSIC_LIB: Record<string, MusicFile> = {
  "music/ep05/tanpura_drone": { lufs: -24.0, seconds: 33.714, loop: true },
  "music/ep05/tanpura_drone_low_hot": { lufs: -21.0, seconds: 33.714, loop: true },
  "music/ep05/play_plucks": { lufs: -24.0, seconds: 8.211, loop: true },
  "music/ep05/tabla_soft": { lufs: -24.0, seconds: 9.87, loop: true },
  "music/ep05/cheeky_pluck_1": { lufs: -20.0, seconds: 2.511, loop: false },
  "music/ep05/cheeky_pluck_4": { lufs: -20.0, seconds: 2.356, loop: false },
  "music/ep05/drum_hit_low": { lufs: -20.0, seconds: 2.6, loop: false },
  "music/ep05/bansuri_relief": { lufs: -20.0, seconds: 12.311, loop: false },
  "music/ep05/bansuri_compassion": { lufs: -20.0, seconds: 9.529, loop: false },
  "music/ep06/bansuri_field": { lufs: -20.0, seconds: 2.486, loop: false },
  "music/ep06/bansuri_pastoral": { lufs: -20.0, seconds: 1.728, loop: false },
  "music/ep06/bansuri_question": { lufs: -20.0, seconds: 2.581, loop: false },
  "music/ep06/heartbeat_soft": { lufs: -21.1, seconds: 0.96, loop: false },
  "music/ep06/khadam_pulse": { lufs: -20.1, seconds: 0.84, loop: false },
  "music/ep06/pluck_bright": { lufs: -20.0, seconds: 1.314, loop: false },
  "music/ep06/pluck_duck": { lufs: -20.0, seconds: 1.249, loop: false },
  "music/ep06/pluck_jolt": { lufs: -20.0, seconds: 0.487, loop: false },
  "music/ep06/tabla_tag": { lufs: -20.6, seconds: 1.28, loop: false },
};
const lufsToVol = (target: number, file: string) => Math.min(1, Math.pow(10, (target - (MUSIC_LIB[file]?.lufs ?? -20)) / 20));

interface MusicCue {
  beat: string;
  file: string;
  from: number;
  to: number;
  fadeIn: number;
  fadeOut: number;
  under: number;
  open: number;
  hit?: boolean;
}
const M = (name: string) => `music/${name}`;

const DRONE = { under: -36, open: -23.5 };
const LOW_DRONE = { under: -36, open: -23 };
const PLUCKS = { under: -34, open: -24.5 };
const TABLA = { under: -38, open: -25.5 };
const PLUCK_HIT = { under: -31, open: -22.5 };
const BANSURI = { under: -31, open: -21.5 };

const CLACK_ABS = CLACKS.map((c) => S(S01, c));
/** Biru's crying (Scene01TwoBrothers.tsx): tears build HIT+2..+28, wipeEye pose HIT+56 and CRY-4, hurtBack CRY+56; CRY = the phrase
    "বীরু কাঁদতে" (SNIFFS[2] = CRY + 8); the crying fades as the khadam starts (CLACKS[0]) */
const CRY_AT = S(S01, S01_SNIFFS[2] - 8);
const GLOW = S(S02, S02_SOUND.glowBeat);
const AG3 = ep06rAbs(S02, "AG3_father_leaves");
const AG6 = ep06rAbs(S03, "AG6_ball_bursts");
/** Scene 03 seam pop: scene-local 772 (AG6 opens at 787) */
const POP = S(S03, 772);
const DHEKI_ABS = DHEKI_THUDS.map((t) => S(S04, t));
const DHEKI_STOP = OUTCRY - 2;
const P5 = ep06rAbs(S04, "P5");
const P4 = ep06rAbs(S03, "P4");
const AG8 = ep06rAbs(S04, "AG8_boys_bolt");
const AG9 = ep06rAbs(S05, "AG9_pocket_theft");
const AG10 = ep06rAbs(S05, "AG10_haystack_walk");
const P6 = ep06rAbs(S05, "P6");
const RELIEF_BOUDI_AT = A(S05, L.returned, 40);
/* scene 06 clips */
const C6 = (key: string, off = 0): number => A(S06, key, off);
const ph6 = (snippet: string, fb: number): number => S(S06, ep06rPhraseLocal(S06, snippet, fb));
/** Scene 06's own phrase anchors (same snippets as Scene06FittingLesson.tsx) */
const THREAT_AT = ph6("আমি কিন্তু", ep06rAbs(S06, "06e_Culprit_ThreatDada.wav").from - S(S06) + 40);
const SUMMON_AT = ph6("তৎক্ষণাৎ", ep06rAbs(S06, "06h_Narrator_PocketCheckSummon.wav").from - S(S06) + 90);
const MONKEY_AT = ph6("বানর", ep06rAbs(S06, "06k_FriendsDada_Furious.wav").from - S(S06) + 10);
const IF_NOT_AT = ph6("নইলে তোকে", ep06rAbs(S06, "06k_FriendsDada_Furious.wav").to - S(S06) - 34);
const L6 = {
  b: "06b_Balak_StillHere.wav",
  e: "06e_Culprit_ThreatDada.wav",
  g: "06g_Culprit_AccuseBiru.wav",
  h: "06h_Narrator_PocketCheckSummon.wav",
  j: "06j_Balak_YesITookIt.wav",
  k: "06k_FriendsDada_Furious.wav",
} as const;
/* scene 03 clips */
const C3 = (key: string, off = 0): number => A(S03, key, off);
const L3 = { b: L.billy } as const;
/** outro: local frames of the rebuilt outro (scene start + n) */
const O = (n: number): number => S(OUTRO, n);
const outroCue = (text: string, fallback: number) => ep06rCueLocal(OUTRO, text)?.from ?? fallback;
const outroPun = outroCue("অপরাধী", 125);
const outroCoins = outroCue("দু'আনা", 184);
const outroGasp = outroCue("'থ'", 341);
const outroCall = outroCue("সবাইকে ডেকে", 362);
const outroJar = outroCue("মিষ্টি মার্বেল", 380) - 2;
const outroTitle = outroCue("ছোটদের বালক ঠাকুরের গল্প", 461);
const outroPreview = Math.max(outroCue("আসছে পরের পর্ব", 607), outroJar + 30 + 4 * 32 + 6);
const outroGives = [0, 1, 2, 3].map((n) => outroJar + 30 + n * 32 + (n === 0 ? 10 : 3));


const MUSIC_CUES: readonly MusicCue[] = [
  /* Intro and source card (the series theme as Episodes 4 and 5) */
  { beat: "M0-IntroDrone", file: M("ep05/tanpura_drone"), from: 0, to: S(S01, 30), fadeIn: 6, fadeOut: 30, under: -35, open: -24.5 },
  { beat: "M0-IntroBansuri", file: M("ep05/bansuri_relief"), from: 0, to: RELIEF_F, fadeIn: 2, fadeOut: 12, under: -32, open: -20.5, hit: true },
  { beat: "M0-SourceTabla", file: M("ep05/tabla_soft"), from: S(SOURCE, -18), to: S(S01, 12), fadeIn: 30, fadeOut: 24, under: -38, open: -24.5 },

  /* Scene 01: the lane walk (pastoral flute over a drone) -> light plucks at the scold -> the swat: ALL MUSIC STOPS DEAD (2 f) ->
     the khadam: 3 pulses paired with the 3 clacks over a hot low drone */
  { beat: "M1-LaneDrone", file: M("ep05/tanpura_drone"), from: S(S01, 20), to: SWAT, fadeIn: 30, fadeOut: 2, ...DRONE },
  { beat: "M1-LanePastoral", file: M("ep06/bansuri_pastoral"), from: S(S01, 8), to: S(S01, 8) + 41, fadeIn: 2, fadeOut: 12, ...BANSURI, hit: true },
  { beat: "M1-ScoldPlucks", file: M("ep05/play_plucks"), from: A(S01, L.scold, -10), to: SWAT, fadeIn: 20, fadeOut: 2, ...PLUCKS },
  { beat: "M1-ClackDrone", file: M("ep05/tanpura_drone_low_hot"), from: CLACK_ABS[0] - 18, to: A(S02, L.where1, 40), fadeIn: 14, fadeOut: 24, under: -34, open: -24 },
  ...CLACK_ABS.map((c, i): MusicCue => ({ beat: `M1-KhadamPulse${i + 1}`, file: M("ep06/khadam_pulse"), from: c, to: c + 20, fadeIn: 1, fadeOut: 8, under: -27, open: -23, hit: true })),

  /* Scene 02: one pulse into P2, two heartbeats, then -12 dB near-silence (the beds are held down too); bright drone opens
     on 02f; the relief phrase as the father leaves (NO drum); bare drone as Dada steps out; the compassion phrase on Glow Beat 1 */
  { beat: "M2-ChoicePulse", file: M("ep06/khadam_pulse"), from: P2.from, to: P2.from + 20, fadeIn: 1, fadeOut: 8, under: -27, open: -23, hit: true },
  ...S02_SOUND.heartbeats.map((h, i): MusicCue => ({ beat: `M2-Heartbeat${i + 1}`, file: M("ep06/heartbeat_soft"), from: S(S02, h), to: S(S02, h) + 23, fadeIn: 1, fadeOut: 8, under: -28, open: -25, hit: true })),
  { beat: "M2-BrightDrone", file: M("ep05/tanpura_drone"), from: A(S02, L.forgive, -10), to: S(CB1, 6), fadeIn: 24, fadeOut: 30, ...DRONE },
  { beat: "M2-FatherLeavesRelief", file: M("ep05/bansuri_relief"), from: AG3.from, to: AG3.from + RELIEF_F, fadeIn: 2, fadeOut: 24, under: -31, open: -21, hit: true },
  { beat: "M2-GlowCompassion", file: M("ep05/bansuri_compassion"), from: GLOW, to: S(CB1, 22), fadeIn: 2, fadeOut: 40, under: -33, open: -21.5, hit: true },

  /* Scene 03: the field flute under the kite tilt -> playful plucks under the trick, stopped by the seam pop -> low hit ->
     the blink pluck (P4) */
  { beat: "M3-FieldBansuri", file: M("ep06/bansuri_field"), from: S(S03, 6), to: S(S03, 6) + 59, fadeIn: 2, fadeOut: 14, ...BANSURI, hit: true },
  { beat: "M3-TrickPlucks", file: M("ep05/play_plucks"), from: C3(L3.b, -14), to: POP, fadeIn: 24, fadeOut: 2, ...PLUCKS },
  { beat: "M3-PopHit", file: M("ep05/drum_hit_low"), from: POP, to: POP + 62, fadeIn: 1, fadeOut: 14, under: -28, open: -22.5, hit: true },
  { beat: "M3-BlinkPluck", file: M("ep05/cheeky_pluck_1"), from: P4.from, to: P4.from + 60, fadeIn: 1, fadeOut: 10, ...PLUCK_HIT, hit: true },

  /* Scene 04: light tabla with the dheki, STOPPED DEAD on the outcry -> a soft wistful flute after "হায় রে, এখানেও পূজো!" */
  { beat: "M4-DhekiTabla", file: M("ep05/tabla_soft"), from: S(S04, 6), to: DHEKI_STOP, fadeIn: 24, fadeOut: 2, ...TABLA },
  { beat: "M4-QuestionBansuri", file: M("ep06/bansuri_question"), from: P5.from + 2, to: P5.from + 2 + 61, fadeIn: 2, fadeOut: 14, ...BANSURI, hit: true },

  /* Scene 05: dry light tabla -> the pocket jolt -> the hanging question flute on the dilemma -> the duck pluck on the haystack
     walk -> the warm relief phrase as the note goes back to Boudi */
  { beat: "M5-TreasurerTabla", file: M("ep05/tabla_soft"), from: S(S05, -6), to: AG9.from + 34, fadeIn: 30, fadeOut: 4, ...TABLA },
  { beat: "M5-JoltPluck", file: M("ep06/pluck_jolt"), from: AG9.from + 40, to: AG9.from + 52, fadeIn: 1, fadeOut: 3, under: -27, open: -22, hit: true },
  { beat: "M5-DilemmaFlute", file: M("ep06/bansuri_question"), from: A(S05, L.inner, 24), to: A(S05, L.inner, 24) + 61, fadeIn: 2, fadeOut: 14, ...BANSURI, hit: true },
  { beat: "M5-HaystackDuck", file: M("ep06/pluck_duck"), from: AG10.from + 2, to: AG10.from + 32, fadeIn: 1, fadeOut: 8, ...PLUCK_HIT, hit: true },
  { beat: "M5-BoudiRelief", file: M("ep05/bansuri_relief"), from: RELIEF_BOUDI_AT, to: S(S06, 24), fadeIn: 2, fadeOut: 36, under: -30, open: -21, hit: true },

  /* Scene 06: comic plucks -> a low drone under the pocket check and the confession -> a low hit on "বানর কোথাকার!" ->
     NO MUSIC in P7 (the cue table ends well before it) */
  { beat: "M6-StillHerePluck", file: M("ep05/cheeky_pluck_1"), from: C6(L6.b, 2), to: C6(L6.b, 62), fadeIn: 1, fadeOut: 10, ...PLUCK_HIT, hit: true },
  { beat: "M6-ThreatPluck", file: M("ep05/cheeky_pluck_4"), from: THREAT_AT - 40, to: THREAT_AT + 18, fadeIn: 1, fadeOut: 10, ...PLUCK_HIT, hit: true },
  { beat: "M6-SummonDrone", file: M("ep05/tanpura_drone_low_hot"), from: C6(L6.g, 22), to: Z(S06, L6.j, 4), fadeIn: 30, fadeOut: 26, under: -35, open: -24 },
  { beat: "M6-FuriousHit", file: M("ep05/drum_hit_low"), from: MONKEY_AT, to: MONKEY_AT + 62, fadeIn: 1, fadeOut: 14, under: -26, open: -22, hit: true },

  /* Outro (rebuilt in the green field; local frames from the scene start): tabla tag across the stunned "থ" -> the bright pluck
     on the jar match cut -> the (C) drone under the sharing, golden hour building into a soft bansuri SWELL that crests with
     the halo beat at 523 and settles toward the end */
  { beat: "M9-TablaTag", file: M("ep06/tabla_tag"), from: O(outroGasp), to: O(outroGasp) + 30, fadeIn: 1, fadeOut: 8, under: -29, open: -21, hit: true },
  { beat: "M9-JarPluck", file: M("ep06/pluck_bright"), from: O(outroJar + 5), to: O(outroJar + 5) + 31, fadeIn: 1, fadeOut: 10, under: -30, open: -21.5, hit: true },
  { beat: "M9-GoldenDrone", file: M("ep05/tanpura_drone"), from: O(outroJar + 12), to: EP06R_TOTAL_FRAMES, fadeIn: 60, fadeOut: 40, under: -34, open: -23.5 },
  { beat: "M9-GoldenSwell", file: M("ep05/bansuri_compassion"), from: O(outroTitle + 9), to: O(outroTitle + 9) + COMPASSION_F, fadeIn: 53, fadeOut: 60, under: -30, open: -21, hit: true },
];

const MUSIC_PLACED = MUSIC_CUES.filter((c) => MUSIC_LIB[c.file] !== undefined && c.to > c.from);
const cueFrames = (c: MusicCue): number => {
  const lib = MUSIC_LIB[c.file];
  const win = c.to - c.from;
  return lib && !lib.loop ? Math.max(1, Math.min(win, Math.floor(lib.seconds * 24))) : win;
};
const musicVolume = (c: MusicCue) => {
  const len = cueFrames(c);
  const open = lufsToVol(c.open, c.file);
  const under = Math.min(open, lufsToVol(c.under, c.file));
  return (f: number) => {
    const abs = c.from + f;
    const edge = ease(Math.min(f / Math.max(1, c.fadeIn), (len - f) / Math.max(1, c.fadeOut)));
    return (open + (under - open) * musicSpeech(abs)) * edge;
  };
};

/* ------------------------------------------------------------------ */
/* 6B. SFX (0.15 to 0.45)                                              */
/* ------------------------------------------------------------------ */

const RW = "sfx/ep06_rewrite";
const E6 = "sfx/ep06";
const E2 = "sfx/ep02";
const SFX_SECONDS: Record<string, number> = {
  "sfx/chime_pop.wav": 1.2,
  "sfx/soft_magical_shimmer.wav": 2.5,
  [`${RW}/slap_back_cloth.wav`]: 0.6,
  [`${RW}/ball_seam_pop.wav`]: 0.7,
  [`${RW}/dheki_pedal_thud.wav`]: 28 / 24,
  [`${RW}/dheki_pedal_creak.wav`]: 0.45,
  [`${RW}/water_splash_tiny.wav`]: 0.55,
  [`${RW}/leaf_fall_tick.wav`]: 0.2,
  [`${RW}/lozenge_tick.wav`]: 0.25,
  [`${RW}/stamp_thump.wav`]: 0.4,
  [`${RW}/boy_land_thud.wav`]: 0.5,
  [`${RW}/happy_mmm.wav`]: 0.55,
  [`${RW}/chew_soft.wav`]: 0.4,
  [`${RW}/giggle_soft.wav`]: 0.7,
  [`${RW}/khik_khik.wav`]: 0.42,
  [`${RW}/comic_ow_muffled.wav`]: 0.45,
  [`${RW}/gasp_soft.wav`]: 0.35,
  [`${RW}/cry_onset.wav`]: 1.0,
  [`${RW}/cry_sob_a.wav`]: 1.0,
  [`${RW}/cry_sob_b.wav`]: 1.2,
  [`${RW}/cry_wail_build.wav`]: 2.3,
  [`${RW}/cry_hiccup.wav`]: 1.0,
  [`${RW}/cry_shaky_breath.wav`]: 0.8,
  [`${E6}/jar_lid_down.wav`]: 0.6,
  [`${E6}/slate_tap.wav`]: 1.05,
  [`${E6}/plate_clink.wav`]: 1.1,
  [`${E6}/plate_clink_1.wav`]: 0.91,
  [`${E6}/child_sniff.wav`]: 1.3,
  [`${E6}/child_sniff_1.wav`]: 0.51,
  [`${E6}/khadam_step_1.wav`]: 0.5,
  [`${E6}/khadam_step_2.wav`]: 0.5,
  [`${E6}/khadam_step_3.wav`]: 0.5,
  [`${E6}/crow_takeoff.wav`]: 3.4,
  [`${E6}/hens_scatter.wav`]: 1.45,
  [`${E6}/sparrow_chirp.wav`]: 1.9,
  [`${E6}/ball_thump.wav`]: 1.15,
  [`${E6}/marbles_click.wav`]: 1.75,
  [`${E6}/coins_palm.wav`]: 0.6,
  [`${E6}/dog_bark.wav`]: 1.7,
  [`${E6}/jar_lid_up.wav`]: 0.8,
  [`${E6}/paper_twist.wav`]: 1.9,
  [`${E2}/paper_rustle.wav`]: 1.0,
  [`${E2}/cloth_rustle.wav`]: 1.2,
  [`${E2}/footsteps_mud.wav`]: 3.0,
  [`${E2}/footsteps_floor.wav`]: 3.0,
  [`${E2}/whoosh_soft.wav`]: 1.2,
  [`${LIFE}/water_glide.wav`]: 24.0,
  [`${E2}/wind_soft.wav`]: 6.0,
  [`${R5}/run_barefoot_single.wav`]: 2.23,
  "sfx/ep03/girls_giggle.wav": 1.2,
  [`${R5}/palm_fan_flap.wav`]: 2.6,
  [`${R5}/adults_murmur_laugh.wav`]: 12.0,
  "sfx/ep05/banana_leaves.wav": 15.0,
  [`${LIFE}/pigeon_flutter.wav`]: 2.2,
};

interface PlacedSfx {
  id: string;
  file: string;
  from: number;
  volume: number;
  /** play only this many frames (faded); the file loops if the window is longer than it */
  frames?: number;
  fadeIn?: number;
  fadeOut?: number;
  rate?: number;
  /** 0..1: how far the cue ducks under speech (volume * (1 - duck * speech)); louder in the gaps */
  duck?: number;
}

const steps = [`${E6}/khadam_step_1.wav`, `${E6}/khadam_step_2.wav`, `${E6}/khadam_step_3.wav`];
const marbles = `${E6}/marbles_click.wav`;
const coins = `${E6}/coins_palm.wav`;

const PLACED_SFX: readonly PlacedSfx[] = [
  { id: "intro chime", file: "sfx/chime_pop.wav", from: 0, volume: 0.3 },

  /* Scene 01 (exports: TAPS x6, SNIFFS x5, CLACKS, HEN_SCATTER, HIT) */
  { id: "the elder lays the slate down", file: `${E6}/slate_tap.wav`, from: A(S01, "01a_Narrator_TwoBrothers.wav", 19), volume: 0.28 }, // Scene01 SLATE_LAY = CROUCH + 11 = 01a start + 19 (the scene file)
  ...S01_TAPS.map((t, i): PlacedSfx => ({ id: `plate tap ${i + 1}`, file: `${E6}/${i % 2 ? "plate_clink_1" : "plate_clink"}.wav`, from: S(S01, t), volume: 0.26 })),
  { id: "SWAT: the palm lands on the back", file: `${RW}/slap_back_cloth.wav`, from: SWAT, volume: 0.42 },
  ...S01_SNIFFS.map((s, i): PlacedSfx => ({ id: `elder sniffs over the crying ${i + 1}`, file: `${E6}/${i % 2 ? "child_sniff_1" : "child_sniff"}.wav`, from: S(S01, s), volume: 0.24 })),
  /* Biru cries (SYNTHESIZED, see README): onset on the swat reaction, sobs on the wipes, a rising wail on "বীরু কাঁদতে লাগল", sobs
     under "কান্না শুনে…", hiccups and shaky breath dying away as the khadam starts. Ducked 30% under the narrator (louder in the gaps);
     the sniffs above sit between the sobs. */
  { id: "cry: gasp and first wail (swat reaction)", file: `${RW}/cry_onset.wav`, from: SWAT + 4, volume: 0.22, duck: 0.3 },
  { id: "cry: sobs while he wipes his eye", file: `${RW}/cry_sob_a.wav`, from: SWAT + 52, volume: 0.24, duck: 0.3 },
  { id: "cry: sobs (hurtBack again)", file: `${RW}/cry_sob_b.wav`, from: SWAT + 98, volume: 0.24, duck: 0.3, rate: 0.95 },
  { id: "cry: the wail builds (বীরু কাঁদতে লাগল)", file: `${RW}/cry_wail_build.wav`, from: CRY_AT - 6, volume: 0.3, duck: 0.3 },
  { id: "cry: sobs under the narration", file: `${RW}/cry_sob_a.wav`, from: CRY_AT + 56, volume: 0.28, duck: 0.3, rate: 1.05 },
  { id: "cry: hiccups, dying away", file: `${RW}/cry_hiccup.wav`, from: CLACK_ABS[0] - 34, volume: 0.22, duck: 0.3 },
  { id: "cry: shaky breath as the khadam starts", file: `${RW}/cry_shaky_breath.wav`, from: CLACK_ABS[0] - 8, volume: 0.16, duck: 0.3 },
  ...CLACK_ABS.map((c, i): PlacedSfx => ({ id: `khadam clack ${i + 1} (nearer)`, file: steps[i % 3], from: c, volume: [0.24, 0.32, 0.4][i] ?? 0.4 })),
  { id: "crow takes off at the third clack", file: `${E6}/crow_takeoff.wav`, from: CLACK_ABS[2] - 6, volume: 0.22 },
  { id: "hens scatter", file: `${E6}/hens_scatter.wav`, from: S(S01, HEN_SCATTER), volume: 0.28 },
  { id: "elder bolts", file: `${R5}/run_barefoot_single.wav`, from: DART_ABS, volume: 0.24, frames: 44, fadeIn: 3, fadeOut: 12 },

  /* Scene 02 (S02_SOUND exports) */
  ...S02_SOUND.khadamClacks.map((c, i): PlacedSfx => ({ id: `father's clack ${i + 1}, leaving (NO drum)`, file: steps[(i + 1) % 3], from: S(S02, c), volume: Math.max(0.12, 0.34 - i * 0.04) })),
  { id: "the classmates run", file: `${E2}/footsteps_mud.wav`, from: S(S02, S02_SOUND.classmatesRun), volume: 0.2, frames: 40, fadeIn: 3, fadeOut: 12 },
  ...S02_SOUND.sniffs.map((s, i): PlacedSfx => ({ id: `Biru sniffs ${i + 1}`, file: `${E6}/child_sniff_1.wav`, from: S(S02, s), volume: 0.18 })),
  { id: "Dada walks out", file: `${E2}/footsteps_mud.wav`, from: S(S02, S02_SOUND.dadaWalkOut), volume: 0.16, frames: 64, fadeIn: 6, fadeOut: 14 },
  { id: "Dada runs off laughing", file: `${R5}/run_barefoot_single.wav`, from: S(S02, S02_SOUND.dadaRun), volume: 0.22, frames: 46, fadeIn: 4, fadeOut: 12 },
  { id: "Dada giggles (khik khik) 1", file: `${RW}/khik_khik.wav`, from: S(S02, S02_SOUND.dadaRun) + 4, volume: 0.16 },
  { id: "Dada giggles (khik khik) 2", file: `${RW}/khik_khik.wav`, from: S(S02, S02_SOUND.dadaRun) + 30, volume: 0.12, rate: 1.1 },
  { id: "Glow Beat 1 shimmer", file: "sfx/soft_magical_shimmer.wav", from: GLOW, volume: 0.12 },
  ...S02_SOUND.sparrowHops.map((h, i): PlacedSfx => ({ id: `sparrow hop ${i + 1}`, file: `${E6}/sparrow_chirp.wav`, from: S(S02, h), volume: i === 1 ? 0.12 : 0.16, ...(i === 1 ? { rate: 1.12 } : {}) })),
  { id: "sparrow peck", file: `${RW}/leaf_fall_tick.wav`, from: S(S02, S02_SOUND.sparrowPeck), volume: 0.16 },
  { id: "CB1 chime", file: "sfx/chime_pop.wav", from: S(CB1, 4), volume: 0.18 },

  /* Scene 03 (scene-local frames from the scene agent: drop 98, step 112, test pats 536..666 every 26, strikes 709/739/769, pop 772, toss 927, split 971, halves 993, coins 1033) */
  { id: "kite flutter", file: `${R5}/palm_fan_flap.wav`, from: S(S03), volume: 0.2, frames: 62, fadeIn: 6, fadeOut: 18 },
  { id: "the wind lifts with the kite", file: `${E2}/wind_soft.wav`, from: S(S03), volume: 0.2, frames: 72, fadeIn: 8, fadeOut: 24 },
  { id: "the ball drops on the grass", file: `${E6}/ball_thump.wav`, from: S(S03, 98), volume: 0.3 },
  { id: "first calm step away", file: `${E2}/footsteps_mud.wav`, from: S(S03, 112), volume: 0.12, frames: 80, fadeIn: 6, fadeOut: 20 },
  ...[536, 562, 588, 614, 640, 666].map((o, i): PlacedSfx => ({ id: `test pat ${i + 1} (soft tick)`, file: `${E6}/ball_thump.wav`, from: S(S03, o), volume: 0.1 + i * 0.01, rate: 1.5, frames: 6, fadeIn: 1, fadeOut: 3 })),
  ...[709, 739, 769].map((o, i): PlacedSfx => ({ id: `palm strike ${i + 1}`, file: `${E6}/ball_thump.wav`, from: S(S03, o), volume: [0.26, 0.3, 0.34][i] })),
  { id: "the seam pops", file: `${RW}/ball_seam_pop.wav`, from: POP, volume: 0.38 },
  { id: "the ball is tossed", file: `${E6}/ball_thump.wav`, from: S(S03, 927), volume: 0.2, rate: 1.1 },
  { id: "the glued marble cracks", file: marbles, from: S(S03, 971), volume: 0.3 },
  { id: "the halves hit the grass", file: marbles, from: S(S03, 993), volume: 0.2, rate: 1.25 },
  { id: "coins into his palm", file: coins, from: S(S03, 1033), volume: 0.3 },

  /* Scene 04 (DHEKI_THUDS export; the boys drop from the boughs at 04c - 28/-22/-33 and land 9 f later (BOYS in Scene04DhekiGhar); they bolt at AG8 + 2; leaves fall at 04c - 34; the murmur runs 04d + 40 to 04d + 183) */
  ...DHEKI_ABS.flatMap((t, i): PlacedSfx[] => [
    { id: `dheki thud ${i + 1}`, file: `${RW}/dheki_pedal_thud.wav`, from: t, volume: 0.18 },
    { id: `pedal creak ${i + 1}`, file: `${RW}/dheki_pedal_creak.wav`, from: t - 15, volume: 0.1 },
  ]),
  /* the tree gag (local 608 = abs 5736): the boys pour water from the bough; stream 618-660, splash on the thatch 636, eave drips,
     Gini-side drips, soft giggles 612-806 stopping at the outcry */
  { id: "gag: the water stream pours", file: `${LIFE}/water_glide.wav`, from: S(S04, 618), volume: 0.14, frames: 42, fadeIn: 8, fadeOut: 10 },
  { id: "gag: splash on the thatch", file: `${RW}/water_splash_tiny.wav`, from: S(S04, 636), volume: 0.2 },
  ...[650, 660, 672].map((o, i): PlacedSfx => ({ id: `gag: eave drip ${i + 1}`, file: `${RW}/water_splash_tiny.wav`, from: S(S04, o), volume: i % 2 ? 0.15 : 0.18, rate: i % 2 ? 1.2 : 1.05 })),
  ...[666, 680].map((o, i): PlacedSfx => ({ id: `gag: Gini-side drip ${i + 1}`, file: `${RW}/water_splash_tiny.wav`, from: S(S04, o), volume: 0.14, rate: 1.3 })),
  ...[612, 634, 656].map((o, i): PlacedSfx => ({ id: `gag: the boys giggle ${i + 1}`, file: `${RW}/giggle_soft.wav`, from: S(S04, o), volume: [0.1, 0.12, 0.1][i], rate: [1.15, 1.3, 1.05][i] })),
  { id: "boy C lands (drops 04c - 33)", file: `${RW}/boy_land_thud.wav`, from: A(S04, "04c_Playmate2_BlameBiru.wav", -24), volume: 0.28, rate: 1.05 },
  { id: "boy 2 lands (drops 04c - 28)", file: `${RW}/boy_land_thud.wav`, from: A(S04, "04c_Playmate2_BlameBiru.wav", -19), volume: 0.3 },
  { id: "boy B lands (drops 04c - 22)", file: `${RW}/boy_land_thud.wav`, from: A(S04, "04c_Playmate2_BlameBiru.wav", -13), volume: 0.26, rate: 1.1 },
  { id: "the boys bolt", file: `${E2}/footsteps_mud.wav`, from: AG8.from + 2, volume: 0.24, frames: 46, fadeIn: 3, fadeOut: 14 },
  { id: "sparrows scatter", file: `${E6}/sparrow_chirp.wav`, from: AG8.from + 4, volume: 0.18 },
  { id: "sparrows scatter wings", file: `${LIFE}/pigeon_flutter.wav`, from: AG8.from + 6, volume: 0.16 },
  { id: "boughs rustle as the boys climb down", file: "sfx/ep05/banana_leaves.wav", from: A(S04, "04c_Playmate2_BlameBiru.wav", -34), volume: 0.2, frames: 62, fadeIn: 8, fadeOut: 20 },
  { id: "boughs shake at the outcry", file: "sfx/ep05/banana_leaves.wav", from: A(S04, L.outcry, 110), volume: 0.12, frames: 40, fadeIn: 8, fadeOut: 14 },
  { id: "scolding murmur (very low)", file: `${R5}/adults_murmur_laugh.wav`, from: A(S04, "04d_Narrator_LeftAloneScolded.wav", 40), volume: 0.1, frames: 143, fadeIn: 18, fadeOut: 30 },
  { id: "CB2 chime", file: "sfx/chime_pop.wav", from: S(CB2, 4), volume: 0.18 },

  /* Scene 05 (scene-local: items dropped 188/218/248, take-backs 429/467, marbles 495; AG9 bark +40, slide +60; TN = 05b + 4) */
  { id: "boy 1 drops his things (marbles)", file: marbles, from: S(S05, 188), volume: 0.24 },
  { id: "boy 2 drops his coins", file: coins, from: S(S05, 218), volume: 0.28 },
  { id: "boy 3 drops his marbles", file: marbles, from: S(S05, 248), volume: 0.22, rate: 1.1 },
  { id: "boy takes back his coins", file: coins, from: S(S05, 429), volume: 0.26 },
  { id: "boy takes back his marbles", file: marbles, from: S(S05, 467), volume: 0.22 },
  { id: "the last marbles", file: marbles, from: S(S05, 495), volume: 0.22, rate: 1.1 },
  { id: "the dog barks", file: `${E6}/dog_bark.wav`, from: AG9.from + 40, volume: 0.3 },
  { id: "the note slides out", file: `${E2}/paper_rustle.wav`, from: AG9.from + 60, volume: 0.18 },
  { id: "pressed into Biru's hands", file: `${E2}/cloth_rustle.wav`, from: A(S05, "05b_Narrator_TenRupeeGiven.wav", 4), volume: 0.15, frames: 20, fadeIn: 3, fadeOut: 8 },
  { id: "the culprit leaves", file: `${E2}/footsteps_mud.wav`, from: A(S05, L.inner, 6), volume: 0.2, frames: 46, fadeIn: 3, fadeOut: 14 },
  { id: "haystack walk", file: `${E2}/footsteps_mud.wav`, from: AG10.from + 2, volume: 0.16, frames: 82, fadeIn: 8, fadeOut: 18 },
  { id: "a sparrow at the house", file: `${E6}/sparrow_chirp.wav`, from: A(S05, "05f_Balak_AskBoudiPromise.wav", 30), volume: 0.14 },
  { id: "the note returned", file: `${E2}/paper_rustle.wav`, from: Z(S05, "05b_Narrator_TenRupeeGiven.wav", 8), volume: 0.16 },
  { id: "the note returned to Boudi", file: `${E2}/paper_rustle.wav`, from: A(S05, L.returned, 40), volume: 0.16 },

  /* Scene 06 (the scene's own phrase anchors: threat, summon, monkey, "নইলে তোকে" jabs; arm sags from 06l) */
  { id: "the foot stamps", file: `${RW}/stamp_thump.wav`, from: C6(L6.e, 30), volume: 0.24 },
  { id: "Dada hurries in", file: `${E2}/footsteps_floor.wav`, from: SUMMON_AT - 10, volume: 0.26, frames: 46, fadeIn: 14, fadeOut: 8 },
  { id: "Dada beckons", file: `${E2}/cloth_rustle.wav`, from: SUMMON_AT - 6, volume: 0.15, frames: 46, fadeIn: 4, fadeOut: 14 },
  { id: "Dada's arm jabs 1 (06k)", file: `${E2}/whoosh_soft.wav`, from: IF_NOT_AT + 4, volume: 0.12 },
  { id: "Dada's arm jabs 2 (06k)", file: `${E2}/whoosh_soft.wav`, from: IF_NOT_AT + 22, volume: 0.12 },
  { id: "Dada's arm sags (06l)", file: `${E2}/cloth_rustle.wav`, from: C6("06l_Balak_GaveToBoudi.wav", 6), volume: 0.1, frames: 30, fadeIn: 4, fadeOut: 12 },
  { id: "P7 a single leaf (optional)", file: `${RW}/leaf_fall_tick.wav`, from: P7.from + 26, volume: 0.15 },

  /* Outro, rebuilt (local frames from the scene start; the picture's own timing) */
  { id: "Boudi hurries in", file: `${E2}/footsteps_mud.wav`, from: O(16), volume: 0.2, frames: 66, fadeIn: 6, fadeOut: 14 },
  { id: "she holds up the note (rustle)", file: `${E2}/paper_rustle.wav`, from: O(58), volume: 0.18, frames: 28, fadeIn: 3, fadeOut: 10 },
  { id: "the punishment: Dada's grip (cloth)", file: `${E2}/cloth_rustle.wav`, from: O(outroPun + 6), volume: 0.15, frames: 30, fadeIn: 4, fadeOut: 10 },
  { id: "the punishment: a muffled comic ow", file: `${RW}/comic_ow_muffled.wav`, from: O(outroPun + 11), volume: 0.2 },
  { id: "the punishment: a second ow", file: `${RW}/comic_ow_muffled.wav`, from: O(outroPun + 37), volume: 0.15, rate: 1.12 },
  { id: "Boudi crosses to Biru", file: `${E2}/footsteps_mud.wav`, from: O(outroCoins), volume: 0.18, frames: 40, fadeIn: 4, fadeOut: 12 },
  { id: "two annas drop into the palm", file: coins, from: O(outroCoins + 20), volume: 0.26 },
  { id: "the last clink", file: coins, from: O(outroCoins + 36), volume: 0.2, rate: 1.2 },
  ...[0, 1, 2].map((i): PlacedSfx => ({ id: `the stunned boys gasp ${i + 1}`, file: `${RW}/gasp_soft.wav`, from: O(outroGasp) + i * 3, volume: 0.14 - i * 0.02, rate: [1, 1.15, 0.92][i] })),
  { id: "Biru beckons them in", file: `${E2}/cloth_rustle.wav`, from: O(outroCall), volume: 0.15, frames: 22, fadeIn: 4, fadeOut: 8 },
  { id: "the jar lid lifts", file: `${E6}/jar_lid_up.wav`, from: O(outroJar + 6), volume: 0.3 },
  { id: "the lid is set on the grass", file: `${E6}/jar_lid_down.wav`, from: O(outroJar + 22), volume: 0.2 },
  ...outroGives.map((f) => f - 10).flatMap((p, i): PlacedSfx[] => [
    { id: `lozenge ${i + 1} picked up`, file: `${RW}/lozenge_tick.wav`, from: O(p), volume: 0.2, rate: [1, 1.1, 0.94, 1.05][i] },
    { id: `lozenge ${i + 1} glint`, file: `${RW}/lozenge_tick.wav`, from: O(p) + 5, volume: 0.09, rate: 1.5 },
    { id: `lozenge ${i + 1} handed over (paper twist)`, file: `${E6}/paper_twist.wav`, from: O(p + 11), volume: 0.18, frames: 24, fadeIn: 3, fadeOut: 10 },
  ]),
  ...outroGives.map((f, i) => f + (i === 1 || i === 2 ? 24 : 17)).flatMap((p, i): PlacedSfx[] => [
    { id: `boy ${i + 1}: first-taste mmm`, file: `${RW}/happy_mmm.wav`, from: O(p), volume: 0.17, rate: [1.0, 1.12, 0.94, 1.2][i] },
    { id: `boy ${i + 1}: chewing`, file: `${RW}/chew_soft.wav`, from: O(p) + 2, volume: 0.16, rate: [1, 1.06, 0.95, 1.1][i] },
  ]),
  { id: "Boudi laughs", file: `${RW}/giggle_soft.wav`, from: O(457), volume: 0.14, rate: 0.85 },
  { id: "Boudi laughs (again)", file: `${RW}/giggle_soft.wav`, from: O(468), volume: 0.1, rate: 0.9 },
  { id: "boyC giggles", file: `${RW}/giggle_soft.wav`, from: O(530), volume: 0.15, rate: 1.25 },
  { id: "boyC giggles (again)", file: `${RW}/giggle_soft.wav`, from: O(538), volume: 0.1, rate: 1.3 },
  { id: "title rises", file: "sfx/chime_pop.wav", from: O(outroTitle), volume: 0.12 },
  { id: "a sparrow touches down 1", file: `${E6}/sparrow_chirp.wav`, from: O(507), volume: 0.14 },
  { id: "halo beat (the mood lifts)", file: "sfx/soft_magical_shimmer.wav", from: O(outroGives[3] + 4), volume: 0.12 },
  { id: "a sparrow touches down 2", file: `${E6}/sparrow_chirp.wav`, from: O(535), volume: 0.12, rate: 1.1 },
  { id: "Episode 7 glimpse", file: "sfx/chime_pop.wav", from: O(outroPreview), volume: 0.11, rate: 0.9 },
];

const sfxDuration = (c: PlacedSfx): number => c.frames ?? Math.max(1, Math.ceil(((SFX_SECONDS[c.file] ?? 2) * 24) / (c.rate ?? 1)));
const sfxVolume = (c: PlacedSfx) => {
  if (c.duck !== undefined && c.frames === undefined) {
    const d = c.duck;
    return (f: number) => c.volume * (1 - d * musicSpeech(c.from + f));
  }
  if (c.frames === undefined) return c.volume;
  const frames = c.frames;
  const def = Math.max(1, Math.min(8, Math.floor(frames / 4)));
  const fi = Math.max(1, c.fadeIn ?? def);
  const fo = Math.max(1, c.fadeOut ?? def);
  return (f: number) => c.volume * Math.max(0, Math.min(1, f / fi, (frames - f) / fo));
};

/** The tables, exported for the cue report and the audio-only checks. */
export const EP06_SOUND_TABLES = { BEDS, MUSIC_CUES: MUSIC_PLACED, PLACED_SFX };
export const EP06_SOUND_KEYS = { SWAT, DART_ABS, CLACK_ABS, GLOW, POP, P2, P3, P7, DHEKI_ABS, DHEKI_STOP };

/** All of the episode's sound except the voices. Mount once inside the composition. */
export const Ep06Sound: React.FC = () => (
  <>
    {BEDS.map((bed) =>
      bed.layers.map((layer) => (
        <Sequence key={`bed-${bed.name}-${layer.file}`} from={bed.from} durationInFrames={Math.max(1, bed.to - bed.from)} layout="none">
          <Audio src={staticFile(`audio/${layer.file}`)} loop loopVolumeCurveBehavior="extend" volume={bedLayerVolume(bed, layer)} />
        </Sequence>
      )),
    )}
    {MUSIC_PLACED.map((c, idx) => (
      <Sequence key={`music-${idx}-${c.beat}`} from={c.from} durationInFrames={cueFrames(c)} layout="none">
        <Audio src={staticFile(`audio/${c.file}.wav`)} loop={MUSIC_LIB[c.file].loop && !c.hit} loopVolumeCurveBehavior="extend" volume={musicVolume(c)} />
      </Sequence>
    ))}
    {PLACED_SFX.map((c, idx) => (
      <Sequence key={`sfx-${idx}-${c.file}-${c.from}`} from={c.from} durationInFrames={sfxDuration(c)} layout="none">
        <Audio src={staticFile(`audio/${c.file}`)} loop={c.frames !== undefined} loopVolumeCurveBehavior="extend" volume={sfxVolume(c)} playbackRate={c.rate ?? 1} />
      </Sequence>
    ))}
  </>
);

void INTRO;
void L;
