/**
 * Library sample: Gesture-seated-talk (+ detail CU + sheet)
 *
 * Place-standard yard (Sample 1 / NatureShell craft). Seated Balak ref2 with
 * contact pad, grass over feet, cloth spill accents — feet / hands / cloth must
 * read at the same bar as the other library scenes.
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
} from "./GestureYard";

export const GESTURE_SEG = 96;
const REST_PAD = 10;

const CYCLE: SeatedGestureId[] = [
  "speak-palm",
  "bless",
  "namaskar",
  "look-up",
  "point",
  "speak-palm",
];

export const GESTURE_SEATED_TALK_FRAMES = CYCLE.length * GESTURE_SEG;

function phaseAt(local: number, cue: number, hold = 30, returnDur = 28): string {
  const lead = 7;
  const ant = 6;
  const rise = 12;
  const settle = 10;
  const antStart = cue - lead - ant;
  const riseStart = cue - lead;
  const holdStart = riseStart + rise;
  const settleStart = holdStart + hold;
  const returnStart = settleStart + settle;
  const end = returnStart + returnDur;
  if (local < antStart) return "rest · life";
  if (local < riseStart) return "anticipate";
  if (local < holdStart) return "rise";
  if (local < settleStart) return "hold · talk";
  if (local < returnStart) return "settle";
  if (local < end) return "return";
  return "rest · life";
}

/** Shared seated Balak block: contact pad + accents + ref2 figure. */
const SeatedGestureFigure: React.FC<{
  x: number;
  y: number;
  s: number;
  local: number;
  lifeF: number;
  id: SeatedGestureId;
  cue: number;
  hold?: number;
}> = ({ x, y, s, local, lifeF, id, cue, hold = 30 }) => {
  const gProps = seatedGestureProps(local, {
    timing: { cue, hold, returnDur: 28 },
    gesture: id,
    plateLook: "ref2",
    offerTuck: 1,
  });
  return (
    <g>
      <SeatedContactPad x={x} y={y} s={s * 0.92} f={lifeF} seed={3} />
      <SeatedClothFootAccents x={x} y={y} s={s} f={lifeF} />
      <SeatedChild x={x} y={y} s={s} f={local} design="plate" age={5} {...gProps} lifeF={lifeF} />
    </g>
  );
};

/**
 * Hero reel — place-standard yard, figure large enough for hand/foot/cloth read.
 */
export const GestureSeatedTalkScene: React.FC<{ localF?: number }> = ({ localF }) => {
  const frame = useCurrentFrame();
  const f = localF ?? frame;
  const i = Math.min(CYCLE.length - 1, Math.floor(f / GESTURE_SEG));
  const local = f - i * GESTURE_SEG;
  const id = CYCLE[i];
  const def = seatedGestureById(id);
  const cue = cueAt(REST_PAD, 7, 6);

  return (
    <GestureYardShell
      lifeF={f}
      close
      bn={`${i + 1}. ${def.bn}`}
      en={`Gesture-seated-talk · ${def.en} · feet / hands / cloth at place craft`}
      phase={phaseAt(local, cue)}
    >
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={GESTURE_FLOOR - 12} h={240} f={f} seed={21} path={false} />
        <SeatedGestureFigure
          x={960}
          y={GESTURE_FLOOR}
          s={1.55}
          local={local}
          lifeF={f}
          id={id}
          cue={cue}
        />
        <GestureYardDressing f={f} floor={GESTURE_FLOOR} />
      </GhibliLayer>
    </GestureYardShell>
  );
};

/**
 * Detail CU — hold on speak-palm; camera tight on lap / hands / feet / cloth folds.
 */
export const GestureSeatedDetailScene: React.FC<{ localF?: number }> = ({ localF }) => {
  const frame = useCurrentFrame();
  const f = localF ?? frame;
  const cue = cueAt(8, 7, 6);
  // stay in hold for the whole 96f so detail can be scrubbed
  const local = cue - 7 + 12 + 16;
  const gProps = seatedGestureProps(local, {
    timing: { cue, hold: 200, returnDur: 40 },
    gesture: "speak-palm",
    plateLook: "ref2",
    offerTuck: 1,
  });

  return (
    <GestureYardShell
      lifeF={f}
      close
      bn="হাত · পা · কাপড় — বিস্তারিত"
      en="Gesture detail CU · teaching palm hold · foot contact · dhoti spill · chadar folds"
    >
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={GESTURE_FLOOR - 12} h={240} f={f} seed={22} path={false} />
        <SeatedContactPad x={980} y={GESTURE_FLOOR + 20} s={1.35} f={f} seed={7} />
        <SeatedClothFootAccents x={980} y={GESTURE_FLOOR + 20} s={1.7} f={f} />
        <SeatedChild
          x={980}
          y={GESTURE_FLOOR + 20}
          s={2.05}
          f={local}
          design="plate"
          age={5}
          {...gProps}
          lifeF={f}
        />
        <ClayPotHint f={f} />
      </GhibliLayer>
    </GestureYardShell>
  );
};

const ClayPotHint: React.FC<{ f: number }> = ({ f }) => (
  <g opacity={0.95}>
    <GestureYardDressing f={f} floor={GESTURE_FLOOR + 20} />
  </g>
);

/** Catalog sheet on a soft yard wash (still place-toned, not paper void). */
export const GestureSeatedTalkSheet: React.FC = () => {
  const f = useCurrentFrame();
  const items = SEATED_GESTURE_CATALOG.filter((g) => g.id !== "rest");
  return (
    <AbsoluteFill style={{ background: "#cfe8c4" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <defs>
          <radialGradient id="gss-bg" cx="50%" cy="35%" r="75%">
            <stop offset="0%" stopColor="#e8f2d8" />
            <stop offset="100%" stopColor="#b7cfa0" />
          </radialGradient>
        </defs>
        <rect width={1920} height={1080} fill="url(#gss-bg)" />
        <text x={28} y={42} fontFamily={BN_FONT} fontSize={26} fontWeight={700} fill="#2a1f14">
          বসে কথা বলার অঙ্গভঙ্গি — লাইব্রেরি
        </text>
        <text x={28} y={70} fontFamily={BN_FONT} fontSize={15} fill="#4a3828">
          Gesture sheet · mid-hold · place craft · feet / hands / cloth must read
        </text>
        {items.map((g, i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const cx = 200 + col * 380;
          const cy = 430 + row * 480;
          const cue = cueAt(8, 7, 6);
          const local = cue - 7 + 12 + 14;
          return (
            <g key={g.id}>
              <SeatedContactPad x={cx} y={cy} s={0.55} f={f} seed={i + 2} />
              <SeatedClothFootAccents x={cx} y={cy} s={0.78} f={f + i * 5} />
              <SeatedChild
                x={cx}
                y={cy}
                s={0.85}
                f={local}
                design="plate"
                age={5}
                {...seatedGestureProps(local, {
                  timing: { cue, hold: 40 },
                  gesture: g.id,
                  plateLook: "ref2",
                  offerTuck: 1,
                })}
                lifeF={f + i * 13}
              />
              <text x={cx} y={cy + 62} textAnchor="middle" fontFamily={BN_FONT} fontSize={22} fontWeight={700} fill="#2a1f14">
                {g.bn}
              </text>
              <text x={cx} y={cy + 88} textAnchor="middle" fontFamily={BN_FONT} fontSize={14} fill="#4a3828">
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
