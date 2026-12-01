/**
 * Reusable seated-gesture phrases for the asset library (and episode scenes).
 *
 * Fixes the common stiff-Thakur failure: pose A → pose B with no anticipation/settle,
 * frozen open mouth during holds, abrupt segment resets, and metronomic sine bob.
 *
 * MOT-12 (anticipation / settle), MOT-15 (start ~6–8f before the line, return ~20f+ after),
 * MOT-21 (conversational hands prefer relaxed / hinged forearm — scenes choose the pose).
 *
 * Does NOT edit SeatedChild. Scenes call `seatedGestureProps(...)` and spread onto <SeatedChild />.
 */
import {
  sighCurve,
  type SeatedChildProps,
  type SeatedExpression,
  type SeatedPose,
} from "../../episode03/rig/SeatedChild";
import { clamp, lerp } from "../../cinematic/core/anim";
import { ghibliEase } from "../../ghibli_pipeline/core/ghibliActing";

export type GesturePhase = "rest" | "anticipate" | "rise" | "hold" | "settle" | "return";

export type GesturePhraseTiming = {
  /** Frame the gesture is meant for (narration cue). Rise begins `lead` frames before this. */
  cue: number;
  /** Frames before cue when anticipation starts. Default 8 (MOT-15). */
  lead?: number;
  /** Anticipation dip length. Default 7. */
  anticipate?: number;
  /** Main rise into the gesture. Default 16 (matches SeatedChild 16f joint blend). */
  rise?: number;
  /** Hold at the gesture (story wait; life continues on lifeF). Default 32. */
  hold?: number;
  /** Settle overshoot after hold. Default 10. */
  settle?: number;
  /** Return to rest after settle. Default 24 (MOT-15). */
  returnDur?: number;
};

export type GestureEnvelope = {
  /** 0 = rest pose, 1 = full gesture (ghibliEase, may briefly overshoot >1 then clamp for pose). */
  u: number;
  /** 0..1 how “in” the gesture window we are (for talk / expression). */
  active: number;
  /** 0..1 eye-lead envelope: eyes turn toward listener ~5f before hand rises. */
  eyeActive: number;
  phase: GesturePhase;
  /** Suggested talk 0..1 while speaking through the gesture. */
  talk: number;
  /** Absolute frame where the current pose began (pass as poseStart). */
  poseStart: number;
  /** Absolute frame where the previous pose began (pass as prevPoseStart when returning). */
  prevPoseStart: number;
  /** Which pose should be current / previous for SeatedChild’s blend. */
  pose: SeatedPose;
  prevPose: SeatedPose | undefined;
};

export type SeatedGestureId =
  | "rest"
  | "speak-palm"
  | "bless"
  | "namaskar"
  | "look-up"
  | "point";

export type SeatedGestureDef = {
  id: SeatedGestureId;
  pose: SeatedPose;
  bn: string;
  en: string;
  /** Target expression during the gesture hold. */
  expression: SeatedExpression;
  /** Soft look toward a listener while gesturing. */
  lookX?: number;
  /** Gentle smile level (0..1) during hold. */
  smile?: number;
  /** Subtle downcast eyes (0..1) for reverence / blessing. */
  eyesDown?: number;
  /** Whether Balak speaks softly during this gesture (drives syllabic mouth cadence). */
  speaks?: boolean;
  /** Optional calm breath beat (sigh) at the start of hold. */
  calmBreath?: boolean;
  /** Optional pointAt target for `pointIn`. */
  pointAt?: { x: number; y: number };
};

/** Catalog — gold seated talk / teaching gestures for Balak. */
export const SEATED_GESTURE_CATALOG: readonly SeatedGestureDef[] = [
  {
    id: "rest",
    pose: "sitCross",
    bn: "শান্ত হয়ে বসা",
    en: "Serene seat · calm breath",
    expression: "serene",
    lookX: 0.08,
    smile: 0.28,
    eyesDown: 0.04,
    speaks: false,
  },
  {
    id: "speak-palm",
    pose: "palmRaise",
    bn: "কথা বলা / বোঝানো",
    en: "Speaking · open teaching palm",
    expression: "compassionate",
    lookX: 0.3,
    smile: 0.42,
    eyesDown: 0,
    speaks: true,
  },
  {
    id: "bless",
    pose: "bless",
    bn: "স্নেহ ও আশীর্বাদ",
    en: "Gentle blessing · joined palms",
    expression: "serene",
    lookX: 0.14,
    smile: 0.56,
    eyesDown: 0.18,
    speaks: true,
  },
  {
    id: "namaskar",
    pose: "bowHands",
    bn: "নমস্কার",
    en: "Reverent namaskar · gentle bow",
    expression: "serene",
    lookX: 0.02,
    smile: 0.38,
    eyesDown: 0.36,
    speaks: false,
  },
  {
    id: "look-up",
    pose: "lookUp",
    bn: "উপরের দিকে তাকানো",
    en: "Contemplative gaze upward",
    expression: "thoughtful",
    lookX: 0.06,
    smile: 0.2,
    eyesDown: 0,
    speaks: false,
    calmBreath: true,
  },
  {
    id: "point",
    pose: "pointIn",
    bn: "ইশারা করে বোঝানো",
    en: "Gentle open-hand indication",
    expression: "joyful",
    lookX: 0.42,
    smile: 0.5,
    eyesDown: 0,
    speaks: true,
    pointAt: { x: 162, y: -116 },
  },
] as const;

export const seatedGestureById = (id: SeatedGestureId): SeatedGestureDef =>
  SEATED_GESTURE_CATALOG.find((g) => g.id === id) ?? SEATED_GESTURE_CATALOG[0];

const defaults = (t: GesturePhraseTiming) => {
  const lead = t.lead ?? 8;
  const anticipate = t.anticipate ?? 7;
  const rise = t.rise ?? 16;
  const hold = t.hold ?? 32;
  const settle = t.settle ?? 10;
  const returnDur = t.returnDur ?? 24;
  const antStart = t.cue - lead - anticipate;
  const riseStart = t.cue - lead;
  const holdStart = riseStart + rise;
  const settleStart = holdStart + hold;
  const returnStart = settleStart + settle;
  const end = returnStart + returnDur;
  return {
    lead,
    anticipate,
    rise,
    hold,
    settle,
    returnDur,
    antStart,
    riseStart,
    holdStart,
    settleStart,
    returnStart,
    end,
  };
};

/**
 * Natural syllabic speech mouth curve (0..1) — replaces frozen open mouth.
 * Combines 2–3 syllable bursts with gentle word-break pauses and varied vowel
 * apertures so Balak speaks with calm, childlike Bengali cadence.
 */
export function speechMouthCadence(f: number, talkEnv: number, seed = 0): number {
  if (talkEnv <= 0.02) return 0;
  const t = f * 0.34 + seed * 1.7;
  // Phrase-level breath pause gate (drops softly every ~22 frames for a 4-frame word pause)
  const phraseWave = 0.5 + 0.5 * Math.sin(f * 0.145 + seed * 0.9);
  const pauseGate = clamp((phraseWave - 0.16) / 0.34, 0, 1);
  // Multi-harmonic syllable envelope (varied open/close, never mechanical sine)
  const sylA = Math.max(0, Math.sin(t * 1.15));
  const sylB = Math.max(0, Math.sin(t * 1.82 + 1.1)) * 0.65;
  const sylC = Math.max(0, Math.sin(t * 0.72 + 2.3)) * 0.4;
  const raw = clamp(sylA * 0.62 + sylB * 0.45 + sylC * 0.25, 0, 1);
  // Soft cubic shaping for smooth lip open/close
  const shaped = raw * raw * (3 - 2 * raw);
  return clamp(talkEnv * pauseGate * (0.1 + 0.9 * shaped), 0, 1);
}

/**
 * Phrase envelope for one seated gesture (rest → anticipate → rise → hold → settle → return → rest).
 * Pass `gesturePose` / `restPose` so SeatedChild gets correct prevPose blends.
 */
export function gestureEnvelope(
  f: number,
  timing: GesturePhraseTiming,
  gesturePose: SeatedPose,
  restPose: SeatedPose = "sitCross",
): GestureEnvelope {
  const d = defaults(timing);
  const ff = f;

  // Eye-lead: eyes begin turning 5 frames before the hand rises, and linger 4 frames on return
  const eyeIn = clamp((ff - (d.riseStart - 5)) / 10, 0, 1);
  const eyeOut = clamp((d.end - 4 - ff) / 14, 0, 1);
  const eyeActive = Math.min(ghibliEase(eyeIn, 0.06, 0.05), ghibliEase(eyeOut, 0.06, 0.05));

  if (ff < d.antStart) {
    return {
      u: 0,
      active: 0,
      eyeActive,
      phase: "rest",
      talk: 0,
      poseStart: d.antStart - 30,
      prevPoseStart: d.antStart - 60,
      pose: restPose,
      prevPose: undefined,
    };
  }

  if (ff < d.riseStart) {
    // Anticipation: tiny subtle breath-in before arm rises; eyes already turning
    const t = clamp((ff - d.antStart) / d.anticipate, 0, 1);
    return {
      u: -0.05 * Math.sin(t * Math.PI),
      active: 0.14 * ghibliEase(t, 0.04, 0.04),
      eyeActive,
      phase: "anticipate",
      talk: 0,
      poseStart: d.antStart,
      prevPoseStart: d.antStart - 30,
      pose: restPose,
      prevPose: undefined,
    };
  }

  if (ff < d.holdStart) {
    const t = clamp((ff - d.riseStart) / d.rise, 0, 1);
    const u = ghibliEase(t, 0.08, 0.06);
    const talkRamp = clamp((t - 0.18) / 0.65, 0, 1);
    return {
      u,
      active: clamp(u, 0, 1),
      eyeActive,
      phase: "rise",
      talk: 0.92 * ghibliEase(talkRamp, 0.05, 0.05),
      poseStart: d.riseStart,
      prevPoseStart: d.antStart,
      pose: gesturePose,
      prevPose: restPose,
    };
  }

  if (ff < d.settleStart) {
    return {
      u: 1,
      active: 1,
      eyeActive,
      phase: "hold",
      talk: 0.95,
      poseStart: d.riseStart,
      prevPoseStart: d.antStart,
      pose: gesturePose,
      prevPose: restPose,
    };
  }

  if (ff < d.returnStart) {
    const t = clamp((ff - d.settleStart) / d.settle, 0, 1);
    const u = 1 + 0.04 * Math.sin(t * Math.PI) * (1 - t);
    return {
      u,
      active: lerp(1, 0.78, t),
      eyeActive,
      phase: "settle",
      talk: 0.65 * (1 - ghibliEase(t, 0.04, 0.04)),
      poseStart: d.riseStart,
      prevPoseStart: d.antStart,
      pose: gesturePose,
      prevPose: restPose,
    };
  }

  if (ff < d.end) {
    const t = clamp((ff - d.returnStart) / d.returnDur, 0, 1);
    const u = 1 - ghibliEase(t, 0.05, 0.06);
    return {
      u,
      active: clamp(u, 0, 1),
      eyeActive,
      phase: "return",
      talk: 0,
      poseStart: d.returnStart,
      prevPoseStart: d.riseStart,
      pose: restPose,
      prevPose: gesturePose,
    };
  }

  return {
    u: 0,
    active: 0,
    eyeActive: 0,
    phase: "rest",
    talk: 0,
    poseStart: d.end,
    prevPoseStart: d.returnStart,
    pose: restPose,
    prevPose: undefined,
  };
}

export type SeatedGesturePropsOpts = {
  timing: GesturePhraseTiming;
  gesture: SeatedGestureId | SeatedPose;
  restPose?: SeatedPose;
  /** Max mouth open while speaking (0..1). Default 0.58. */
  mouthAmp?: number;
  lookX?: number;
  plateLook?: "ref2";
  offerTuck?: number;
  /** Override whether Balak speaks during this gesture. */
  speaks?: boolean;
  /** Pass continuous scene frame for lifeF / speech cadence so breath & speech never jump. */
  lifeF?: number;
  /** Camera zoom of the layer so ref2 ink lines stay ~1px on screen. */
  inkZoom?: number;
  /** Seed for syllabic speech rhythm variation. */
  speechSeed?: number;
};

/**
 * Ready-to-spread SeatedChild props for one phrased gesture.
 * Keep lifeF on the real frame so breath/blinks continue smoothly in holds (PIT-03).
 */
export function seatedGestureProps(
  f: number,
  opts: SeatedGesturePropsOpts,
): Pick<
  SeatedChildProps,
  | "pose"
  | "prevPose"
  | "poseStart"
  | "prevPoseStart"
  | "expression"
  | "prevExpression"
  | "expressionStart"
  | "talk"
  | "mouth"
  | "sigh"
  | "pointAt"
  | "face"
  | "plateLook"
  | "offerTuck"
  | "inkZoom"
  | "lifeF"
> {
  const def: SeatedGestureDef =
    typeof opts.gesture === "string" && SEATED_GESTURE_CATALOG.some((g) => g.id === opts.gesture)
      ? seatedGestureById(opts.gesture as SeatedGestureId)
      : {
          id: "speak-palm",
          pose: opts.gesture as SeatedPose,
          bn: "",
          en: "",
          expression: "compassionate",
          lookX: opts.lookX ?? 0.25,
          smile: 0.38,
          eyesDown: 0,
          speaks: true,
        };

  const rest = opts.restPose ?? "sitCross";
  const env = gestureEnvelope(f, opts.timing, def.pose, rest);
  const d = defaults(opts.timing);
  const lifeClock = opts.lifeF ?? f;

  const speaks = opts.speaks ?? def.speaks ?? true;
  const effectiveTalk = speaks ? env.talk : 0;
  const mouthAmp = opts.mouthAmp ?? 0.58;
  const mouth = speaks
    ? speechMouthCadence(lifeClock, effectiveTalk, opts.speechSeed ?? 0) * mouthAmp
    : 0;

  const lookTarget = opts.lookX ?? def.lookX ?? 0.22;
  const smileTarget = def.smile ?? 0.38;
  const eyesDownTarget = def.eyesDown ?? 0;

  // Expression blends smoothly on rise and returns gently to serene on return
  const inGestureExpr = env.phase === "rise" || env.phase === "hold" || env.phase === "settle";
  const expression: SeatedExpression = inGestureExpr ? def.expression : "serene";
  const prevExpression: SeatedExpression | undefined =
    env.phase === "rise"
      ? "serene"
      : env.phase === "return"
        ? def.expression
        : undefined;
  const expressionStart =
    env.phase === "return" ? d.returnStart : d.riseStart;

  const sigh = def.calmBreath ? sighCurve(d.riseStart + 6) : undefined;

  return {
    pose: env.pose,
    prevPose: env.prevPose,
    poseStart: env.poseStart,
    prevPoseStart: env.prevPoseStart,
    expression,
    prevExpression,
    expressionStart,
    talk: effectiveTalk,
    mouth,
    sigh,
    pointAt: def.pointAt,
    face: {
      lookX: lerp(0.05, lookTarget, env.eyeActive),
      smile: lerp(0.26, smileTarget, env.active),
      eyesDown: lerp(0.03, eyesDownTarget, env.active),
    },
    plateLook: opts.plateLook ?? "ref2",
    offerTuck: opts.offerTuck ?? 1,
    inkZoom: opts.inkZoom,
    lifeF: lifeClock,
  };
}

/** Total span of a phrase window (for sequencing reels). */
export function gesturePhraseLength(timing: GesturePhraseTiming): number {
  const d = defaults(timing);
  return d.end - d.antStart;
}

/** Build a cue so the gesture rise lands on `localFrame` inside a segment. */
export function cueAt(localFrame: number, lead = 8, anticipate = 7): number {
  return localFrame + lead + anticipate;
}
