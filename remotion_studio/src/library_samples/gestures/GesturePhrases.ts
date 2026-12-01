/**
 * Reusable seated-gesture phrases for the asset library (and episode scenes).
 *
 * Fixes the common stiff-Thakur failure: pose A → pose B with no anticipation/settle,
 * talk that only changes breath, and metronomic sine bob.
 *
 * MOT-12 (anticipation / settle), MOT-15 (start ~6–8f before the line, return ~20f after),
 * MOT-21 (conversational hands prefer "relaxed" at chest — scenes choose the pose).
 *
 * Does NOT edit SeatedChild. Scenes call `seatedGestureProps(...)` and spread onto <SeatedChild />.
 */
import type { SeatedChildProps, SeatedPose } from "../../episode03/rig/SeatedChild";
import { clamp, lerp } from "../../cinematic/core/anim";
import { ghibliEase } from "../../ghibli_pipeline/core/ghibliActing";

export type GesturePhase = "rest" | "anticipate" | "rise" | "hold" | "settle" | "return";

export type GesturePhraseTiming = {
  /** Frame the gesture is meant for (narration cue). Rise begins `lead` frames before this. */
  cue: number;
  /** Frames before cue when anticipation starts. Default 7 (MOT-15). */
  lead?: number;
  /** Anticipation dip length. Default 6. */
  anticipate?: number;
  /** Main rise into the gesture. Default 12. */
  rise?: number;
  /** Hold at the gesture (story wait; life continues on lifeF). Default 28. */
  hold?: number;
  /** Settle overshoot after hold. Default 10. */
  settle?: number;
  /** Return to rest after settle. Default 20 (MOT-15). */
  returnDur?: number;
};

export type GestureEnvelope = {
  /** 0 = rest pose, 1 = full gesture (ghibliEase, may briefly overshoot >1 then clamp for pose). */
  u: number;
  /** 0..1 how “in” the gesture window we are (for talk / look). */
  active: number;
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
  /** Soft look toward a listener while gesturing. */
  lookX?: number;
};

/** Catalog — gold seated talk / teaching gestures for Balak. */
export const SEATED_GESTURE_CATALOG: readonly SeatedGestureDef[] = [
  { id: "rest", pose: "sitCross", bn: "শান্ত হয়ে বসা", en: "Serene seat · life only", lookX: 0.1 },
  { id: "speak-palm", pose: "palmRaise", bn: "কথা বলা / বোঝানো", en: "Speaking · open teaching palm (child Hand)", lookX: 0.35 },
  { id: "bless", pose: "bless", bn: "আশীর্বাদ", en: "Blessing · abhaya", lookX: 0.2 },
  { id: "namaskar", pose: "bowHands", bn: "নমস্কার", en: "Namaskar", lookX: 0 },
  { id: "look-up", pose: "lookUp", bn: "উপরের দিকে তাকানো", en: "Thoughtful look up", lookX: 0 },
  { id: "point", pose: "pointIn", bn: "ইশারা", en: "Point (index only)", lookX: 0.45 },
] as const;

export const seatedGestureById = (id: SeatedGestureId): SeatedGestureDef =>
  SEATED_GESTURE_CATALOG.find((g) => g.id === id) ?? SEATED_GESTURE_CATALOG[0];

const defaults = (t: GesturePhraseTiming) => {
  const lead = t.lead ?? 7;
  const anticipate = t.anticipate ?? 6;
  const rise = t.rise ?? 12;
  const hold = t.hold ?? 28;
  const settle = t.settle ?? 10;
  const returnDur = t.returnDur ?? 28;
  const antStart = t.cue - lead - anticipate;
  const riseStart = t.cue - lead;
  const holdStart = riseStart + rise;
  const settleStart = holdStart + hold;
  const returnStart = settleStart + settle;
  const end = returnStart + returnDur;
  return { lead, anticipate, rise, hold, settle, returnDur, antStart, riseStart, holdStart, settleStart, returnStart, end };
};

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

  if (ff < d.antStart) {
    return {
      u: 0,
      active: 0,
      phase: "rest",
      talk: 0,
      poseStart: 0,
      prevPoseStart: 0,
      pose: restPose,
      prevPose: undefined,
    };
  }

  if (ff < d.riseStart) {
    // Anticipation: tiny reverse (u dips negative conceptually; keep pose at rest, talk quiet)
    const t = (ff - d.antStart) / d.anticipate;
    return {
      u: -0.06 * Math.sin(clamp(t, 0, 1) * Math.PI),
      active: 0.15 * clamp(t, 0, 1),
      phase: "anticipate",
      talk: 0,
      poseStart: d.antStart,
      prevPoseStart: 0,
      pose: restPose,
      prevPose: undefined,
    };
  }

  if (ff < d.holdStart) {
    const t = (ff - d.riseStart) / d.rise;
    const u = ghibliEase(t, 0.1, 0.08);
    return {
      u,
      active: clamp(u, 0, 1),
      phase: "rise",
      talk: 0.35 + 0.55 * clamp(u, 0, 1),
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
      phase: "hold",
      talk: 0.85,
      poseStart: d.riseStart,
      prevPoseStart: d.antStart,
      pose: gesturePose,
      prevPose: restPose,
    };
  }

  if (ff < d.returnStart) {
    const t = (ff - d.settleStart) / d.settle;
    // soft overshoot settle while still in gesture pose
    const u = 1 + 0.06 * Math.sin(clamp(t, 0, 1) * Math.PI) * (1 - t);
    return {
      u,
      active: 0.85,
      phase: "settle",
      talk: 0.55 * (1 - t),
      poseStart: d.riseStart,
      prevPoseStart: d.antStart,
      pose: gesturePose,
      prevPose: restPose,
    };
  }

  if (ff < d.end) {
    const t = (ff - d.returnStart) / d.returnDur;
    const u = 1 - ghibliEase(t, 0.04, 0.05);
    return {
      u,
      active: clamp(u, 0, 1),
      phase: "return",
      talk: 0.2 * (1 - t),
      poseStart: d.returnStart,
      prevPoseStart: d.riseStart,
      pose: restPose,
      prevPose: gesturePose,
    };
  }

  return {
    u: 0,
    active: 0,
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
  /** Extra mouth open while talk > 0 (0..1). Default follows talk. */
  mouthAmp?: number;
  lookX?: number;
  plateLook?: "ref2";
  offerTuck?: number;
};

/**
 * Ready-to-spread SeatedChild props for one phrased gesture.
 * Keep lifeF on the real frame so breath/blinks continue in holds (PIT-03).
 */
export function seatedGestureProps(
  f: number,
  opts: SeatedGesturePropsOpts,
): Pick<
  SeatedChildProps,
  "pose" | "prevPose" | "poseStart" | "prevPoseStart" | "talk" | "mouth" | "face" | "plateLook" | "offerTuck" | "lifeF"
> {
  const def =
    typeof opts.gesture === "string" && SEATED_GESTURE_CATALOG.some((g) => g.id === opts.gesture)
      ? seatedGestureById(opts.gesture as SeatedGestureId)
      : {
          id: "speak-palm" as SeatedGestureId,
          pose: opts.gesture as SeatedPose,
          bn: "",
          en: "",
          lookX: opts.lookX,
        };
  const rest = opts.restPose ?? "sitCross";
  const env = gestureEnvelope(f, opts.timing, def.pose, rest);
  const look = opts.lookX ?? def.lookX ?? 0.2;
  const mouthAmp = opts.mouthAmp ?? 0.55;
  return {
    pose: env.pose,
    prevPose: env.prevPose,
    poseStart: env.poseStart,
    prevPoseStart: env.prevPoseStart,
    talk: env.talk,
    mouth: env.talk * mouthAmp,
    face: { lookX: lerp(0.05, look, env.active) },
    plateLook: opts.plateLook ?? "ref2",
    offerTuck: opts.offerTuck ?? 1,
    lifeF: f,
  };
}

/** Total span of a phrase window (for sequencing reels). */
export function gesturePhraseLength(timing: GesturePhraseTiming): number {
  const d = defaults(timing);
  return d.end - d.antStart;
}

/** Build a cue so the gesture rise lands on `localFrame` inside a segment. */
export function cueAt(localFrame: number, lead = 7, anticipate = 6): number {
  return localFrame + lead + anticipate;
}
