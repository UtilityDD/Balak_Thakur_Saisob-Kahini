/**
 * Library sample: Gesture-seated-talk (+ detail CU + sheet)
 *
 * Cinema-grade Bengal morning courtyard (veranda, tulsi mancha, mango canopy,
 * golden sunbeams, woven madur mat, shiuli blossoms). Seated Balak ref2 runs on
 * a single unbroken timeline clock with natural syllabic speech cadence, eye-lead,
 * smooth expression blends, and a gentle breathing portrait camera.
 *
 * Reuse in episodes: `seatedGestureProps` from GesturePhrases.ts
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BN_FONT } from "../../cinematic/fonts";
import { SeatedChild } from "../../episode03/rig/SeatedChild";
import { GhibliLayer, GrassField } from "../DepthKit";
import {
  SEATED_GESTURE_CATALOG,
  cueAt,
  gestureEnvelope,
  seatedGestureById,
  seatedGestureProps,
  type SeatedGestureId,
} from "./GesturePhrases";
import {
  GESTURE_FLOOR,
  GestureYardDressing,
  GestureYardShell,
  SeatedClothFootAccents,
  SeatedContactPad,
  gestureCinemaCam,
} from "./GestureYard";

export const GESTURE_SEG = 96;
const REST_PAD = 6;

const CYCLE: SeatedGestureId[] = [
  "speak-palm",
  "bless",
  "namaskar",
  "look-up",
  "point",
  "speak-palm",
];

export const GESTURE_SEATED_TALK_FRAMES = CYCLE.length * GESTURE_SEG;

const PHASE_LABELS: Record<string, string> = {
  rest: "rest · calm breath",
  anticipate: "anticipate · eye-lead",
  rise: "rise",
  hold: "hold · natural cadence",
  settle: "settle",
  return: "return to rest",
};

/** Shared seated Balak block: woven madur + contact occlusion + ref2 figure on unbroken clock. */
const SeatedGestureFigure: React.FC<{
  x: number;
  y: number;
  s: number;
  f: number;
  lifeF: number;
  id: SeatedGestureId;
  cue: number;
  hold?: number;
  inkZoom?: number;
  speechSeed?: number;
}> = ({ x, y, s, f, lifeF, id, cue, hold = 32, inkZoom = 1.45, speechSeed = 0 }) => {
  const gProps = seatedGestureProps(f, {
    timing: { cue, hold, returnDur: 24 },
    gesture: id,
    plateLook: "ref2",
    offerTuck: 1,
    lifeF,
    inkZoom,
    speechSeed,
  });
  return (
    <g>
      <SeatedContactPad x={x} y={y} s={s * 0.96} f={lifeF} seed={3} />
      <SeatedClothFootAccents x={x} y={y} s={s} f={lifeF} />
      <SeatedChild x={x} y={y} s={s} f={f} design="plate" age={5} {...gProps} />
    </g>
  );
};

/**
 * Hero reel — continuous unbroken 576-frame timeline across all 6 seated gestures.
 * Zero clock resets at segment boundaries, natural syllabic speech cadence,
 * eye-lead, smooth expression blends, and breathing cinematic portrait framing.
 */
export const GestureSeatedTalkScene: React.FC<{ localF?: number }> = ({ localF }) => {
  const frame = useCurrentFrame();
  const f = localF ?? frame;
  const i = Math.min(CYCLE.length - 1, Math.floor(f / GESTURE_SEG));
  const segStart = i * GESTURE_SEG;
  const id = CYCLE[i];
  const def = seatedGestureById(id);
  const cue = segStart + cueAt(REST_PAD, 8, 7);
  const env = gestureEnvelope(f, { cue, hold: 32, returnDur: 24 }, def.pose);
  const cam = gestureCinemaCam(f, true, GESTURE_SEATED_TALK_FRAMES);

  return (
    <GestureYardShell
      lifeF={f}
      close
      totalFrames={GESTURE_SEATED_TALK_FRAMES}
      bn={`${i + 1}. ${def.bn}`}
      en={def.en}
      phase={PHASE_LABELS[env.phase] ?? env.phase}
    >
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={GESTURE_FLOOR - 14} h={250} f={f} seed={21} path={false} />
        <SeatedGestureFigure
          x={960}
          y={GESTURE_FLOOR}
          s={1.58}
          f={f}
          lifeF={f}
          id={id}
          cue={cue}
          inkZoom={cam.zoom}
          speechSeed={i * 3 + 1}
        />
        <GestureYardDressing f={f} floor={GESTURE_FLOOR} />
      </GhibliLayer>
    </GestureYardShell>
  );
};

/**
 * Detail CU — living close-up on speak-palm: Balak breathes, blinks, speaks with
 * natural syllabic cadence, and holds his warm teaching palm on the woven madur.
 */
export const GestureSeatedDetailScene: React.FC<{ localF?: number }> = ({ localF }) => {
  const frame = useCurrentFrame();
  const f = localF ?? frame;
  // Already settled into the teaching palm hold from frame 0, with continuous life & speech
  const cue = -24;
  const cam = gestureCinemaCam(f, true, 96);
  const gProps = seatedGestureProps(f, {
    timing: { cue, hold: 240, returnDur: 32 },
    gesture: "speak-palm",
    plateLook: "ref2",
    offerTuck: 1,
    lifeF: f,
    inkZoom: cam.zoom * 1.28,
    speechSeed: 7,
  });

  return (
    <GestureYardShell
      lifeF={f}
      close
      totalFrames={96}
      bn="বালক ঠাকুর · কথা বলা (বিস্তারিত)"
      en="Portrait CU · living speech cadence · teaching palm · woven madur · chadar folds"
    >
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={GESTURE_FLOOR - 14} h={250} f={f} seed={22} path={false} />
        <SeatedContactPad x={975} y={GESTURE_FLOOR + 24} s={1.36} f={f} seed={7} />
        <SeatedClothFootAccents x={975} y={GESTURE_FLOOR + 24} s={1.72} f={f} />
        <SeatedChild
          x={975}
          y={GESTURE_FLOOR + 24}
          s={2.02}
          f={f}
          design="plate"
          age={5}
          {...gProps}
        />
        <g opacity={0.94}>
          <GestureYardDressing f={f} floor={GESTURE_FLOOR + 24} />
        </g>
      </GhibliLayer>
    </GestureYardShell>
  );
};

/** Catalog sheet on a soft sunlit yard wash (still place-toned, not paper void). */
export const GestureSeatedTalkSheet: React.FC = () => {
  const f = useCurrentFrame();
  const items = SEATED_GESTURE_CATALOG.filter((g) => g.id !== "rest");
  return (
    <AbsoluteFill style={{ background: "#d6e8c8" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="gss-bg" cx="50%" cy="32%" r="76%">
            <stop offset="0%" stopColor="#f3f4dc" />
            <stop offset="100%" stopColor="#bdd2a4" />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#gss-bg)" />
        <text x={32} y={48} fontFamily={BN_FONT} fontSize={28} fontWeight={700} fill="#2a1f14">
          বসে কথা বলার অঙ্গভঙ্গি — লাইব্রেরি
        </text>
        <text x={32} y={76} fontFamily={BN_FONT} fontSize={15} fill="#4a3828">
          Seated gesture catalog · mid-hold · natural speech & expressions · woven madur craft
        </text>
        {items.map((g, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const cx = 200 + col * 380;
          const cy = 540 + row * 460;
          const cue = -24;
          return (
            <g key={g.id}>
              <SeatedContactPad x={cx} y={cy} s={0.56} f={f} seed={i + 2} />
              <SeatedClothFootAccents x={cx} y={cy} s={0.78} f={f + i * 5} />
              <SeatedChild
                x={cx}
                y={cy}
                s={0.88}
                f={f}
                design="plate"
                age={5}
                {...seatedGestureProps(f, {
                  timing: { cue, hold: 240 },
                  gesture: g.id,
                  plateLook: "ref2",
                  offerTuck: 1,
                  lifeF: f + i * 13,
                  inkZoom: 1.0,
                  speechSeed: i * 5 + 2,
                })}
              />
              <text
                x={cx}
                y={cy + 66}
                textAnchor="middle"
                fontFamily={BN_FONT}
                fontSize={22}
                fontWeight={700}
                fill="#2a1f14"
              >
                {g.bn}
              </text>
              <text
                x={cx}
                y={cy + 92}
                textAnchor="middle"
                fontFamily={BN_FONT}
                fontSize={14}
                fill="#4a3828"
              >
                {g.en}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const GestureSeatedTalkComp: React.FC = () => <GestureSeatedTalkScene />;
export const GestureSeatedTalkSheetComp: React.FC = () => <GestureSeatedTalkSheet />;
export const GestureSeatedDetailComp: React.FC = () => <GestureSeatedDetailScene />;
