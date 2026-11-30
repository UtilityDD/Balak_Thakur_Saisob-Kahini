import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clamp, EASE, lerp } from "../../../cinematic/core/anim";
import type { Cam } from "../../../cinematic/core/Stage";
import { BN_FONT, ensureBanglaFont } from "../../../cinematic/fonts";
import { CAST, EP06_CHILD_SCALE } from "../../../cinematic/rig/cast";
import { GESTURES6, type Pose, walkPose, walkTravel } from "../../../cinematic/rig/Puppet";
import { standingChildJoints } from "../../../episode05/rig/StandingChild";
import { CARD_PALETTE } from "../../../episode/SeriesCards";
import { GhibliBirdFlock, GhibliDappledLight } from "../../core/GhibliLifeKit";
import { PondButterflies } from "../../episode04/Ep04PondLife";
import { GhibliGrade, GhibliLayer, GhibliPreload, GhibliStage } from "../../GhibliStage";
import { ep05GlowBeat } from "../../episode05_rewrite/Ep05BalakDivine";
import { Ep05StandingBalak, ep05StandingProps, EP05R_LIGHT } from "../../episode05_rewrite/Ep05RewriteCast";
import { camAt, FigureDefs, frameOn, PaintedPlate, PLATE_RECT, plateKeep, ramp, type Shot, shotAt, WarmWash } from "../../episode05_rewrite/scenes/RewriteKit";
import { CalmGroundCover } from "../../episode06_rewrite/scenes/Ep06Calm";
import { mixPose } from "../../episode06_rewrite/scenes/Scene06FittingLesson";
import { EP07_CAST, EP07_GESTURES, Ep07Inspector, Ep07Labababu } from "../Ep07Cast";
import { ep07rCueLocal, ep07rPhraseLocal } from "../subtitles";
import { ep07rScene } from "../timing";
import { EP08_GLIMPSE_PLATE, Ep08Glimpse } from "./S99_Glimpse";

/**
 * Scene 99 `99_closing_sequential_outro` (blueprint Block 99; TTL-09, TTL-10a). ONE narrator clip over the whole scene.
 * PLACE: a green Bengal village lane (`ghibli_ep06/village_lane_back.png`: STAND-IN, the pathshala yard plate is not painted yet),
 * morning light warming slowly to golden over the scene ("days pass in the pathshala", the book's last sentence, unvoiced).
 *   leave    "ইন্সপেক্টর বাবু চলে যেতেই": the Inspector (babukaka Puppet, STAND-IN) walks off down the lane; Labababu and Balak watch him go.
 *   pat      "লববাবু খুশি হয়ে বীরুকে আদর করলেন": Labababu bends to Balak and pats his head slowly, again and again; Balak looks up, calm eye-smile.
 *   moral    "সরল সত্য আর সহজ প্রাণের, প্রকাশই তো আসল প্রতিভা!": slow push-in on the two; hand rests on Balak's shoulder; GLOW BEAT (soft halo).
 *   title    "ছোটদের বালক ঠাকুরের গল্প—": the series title rises; the camera eases wide, birds cross (days go by).
 *   glimpse  "আসছে পরের পর্ব...": the soft boxless Episode 8 glimpse (S99_Glimpse.tsx: Ujanchar veranda at dawn, the master beside an
 *            absorbed Biru), the label, then a fade to black (the shell's outro fade).
 * Every time comes from the generated caption cues, so it follows the measured clip. Plants stand still; birds, butterflies and the people live.
 */

const SC = "99_closing_sequential_outro";
const EP8_LABEL = "পর্ব আট";
const EP8_NAME = "আনন্দ মাস্টার ও মাতৃপ্রীতি";
const W = 1920;
const VIG_W = 1270;
const VIG_H = 620;
const VIG_TOP = 120;
const VIG_MASK =
  "radial-gradient(ellipse closest-side at 50% 48%, #000 0%, #000 42%, rgba(0,0,0,0.82) 58%, rgba(0,0,0,0.45) 74%, rgba(0,0,0,0.14) 88%, rgba(0,0,0,0) 100%)";
const labelShadow =
  "0 1px 2px rgba(70,22,10,0.85), 0 0 10px rgba(70,22,10,0.55), 0 0 26px rgba(255,190,110,0.55), 0 0 48px rgba(255,170,90,0.35)";

/** every stand-in plate of this scene in one place (a real plate drops in here) */
export const EP07_VIEWS = {
  lane: "images/ghibli_ep06/village_lane_back.png",
  glimpse: EP08_GLIMPSE_PLATE,
};
const PRELOAD = [EP07_VIEWS.lane, EP07_VIEWS.glimpse];

/** layout on the lane (world px) */
const LABA = { x: 1303, y: 992, s: 0.86 };
const BAL = { x: 1420, y: 996, s: EP06_CHILD_SCALE.standingBalak.s * 0.86, hs: EP06_CHILD_SCALE.standingBalak.headScale };
const INSP = { y: 868, s: 0.34, from: 1580, to: 2160, start: 6, dur: 120 };

const cueOf = (snip: string, fb: number) => ep07rCueLocal(SC, snip) ?? { from: fb, to: fb + 40 };
/** the clock of the pats (the same numbers the component uses) */
const PAT_FROM = Math.max(cueOf("আদর করলেন", 56).from + 14, cueOf("চলে যেতেই", 14).to + 8);
const PAT_PERIOD = 24;

/**
 * SOUND the picture needs (scene-local frames; the sound pass anchors to these names, not to numbers; add 8000 for the episode frame).
 * Bed under all of it: a quiet village morning (hens, a crow far off, a light breeze), then dawn birds under the glimpse.
 */
export const S99_SOUND = {
  /** soft footsteps on the dirt lane, far off, fading as the Inspector goes (0.15) */
  INSPECTOR_FOOTSTEPS: { from: INSP.start, to: INSP.start + INSP.dur, note: "distant steps on dirt, fade out" },
  /** the pats on the head (one every 24 frames until the moral line): soft cloth-and-hair taps (0.2), at the hand's lowest point */
  HEAD_PATS: { times: Array.from({ length: 9 }, (_, i) => PAT_FROM + PAT_PERIOD / 2 + i * PAT_PERIOD).filter((t) => t < cueOf("সরল সত্য", 260).from - 6), note: "soft pat, volume 0.2" },
  /** a warm quiet chuckle from Labababu as he turns to Balak (0.25) */
  LABABABU_CHUCKLE: { at: cueOf("চলে যেতেই", 14).to + 4, note: "warm quiet laugh" },
  /** divine shimmer on the moral line, restrained (AUD-08a, 0.12), rising with the halo */
  MORAL_SHIMMER: { from: cueOf("সরল সত্য", 260).from - 4, note: "soft_magical_shimmer 0.12" },
  /** birds overhead during the title (days go by) and the outro title sting (AUD-07 cue sheet) */
  TITLE_STING: { at: ep07rPhraseLocal(SC, "ছোটদের বালক ঠাকুরের গল্প", 342), note: "outro title sting; birds cross overhead 0.2" },
  /** the glimpse in: dawn birds and quiet room tone under the veranda (0.2), fading out with the black */
  GLIMPSE_DAWN: { at: ep07rPhraseLocal(SC, "আসছে পরের পর্ব", 457), note: "dawn birds + room tone, fade out to the end" },
} as const;

export const Scene99Outro: React.FC = () => {
  ensureBanglaFont();
  const f = useCurrentFrame();
  const frames = ep07rScene(SC).durationFrames;
  const cue = cueOf;
  const cLeave = cue("চলে যেতেই", 14);
  const cPat = cue("আদর করলেন", 56);
  const cMoral = cue("সরল সত্য", 260);
  const seriesAt = ep07rPhraseLocal(SC, "ছোটদের বালক ঠাকুরের গল্প", 342);
  const previewAt = ep07rPhraseLocal(SC, "আসছে পরের পর্ব", 457);
  const previewEnd = frames - 52;

  /* ---------------- the clock ---------------- */
  const patFrom = PAT_FROM; // the first hand-down after the Inspector is gone
  const patTo = cMoral.from - 6;
  const restOn = patTo; // the hand settles on the shoulder
  const restOff = seriesAt + 20;
  const gold = ramp(f, 40, frames - 60); // morning warms to golden: days go by
  const glow = ep05GlowBeat(f, cMoral.from - 4, 44, 96, 70);

  /* ---------------- Balak ---------------- */
  const balakProps = ep05StandingProps({
    x: BAL.x,
    y: BAL.y,
    s: BAL.s,
    f,
    lifeF: f,
    headScale: BAL.hs,
    pose: "standQuiet",
    poseStart: 0,
    yaw: 0.75,
    expression: "serene",
    prevExpression: "serene",
    expressionStart: 0,
    gaze: [
      { at: { x: (1720 - BAL.x) / BAL.s, y: (820 - BAL.y) / BAL.s }, start: 0 }, // the Inspector, away down the lane to the right
      { at: { x: (LABA.x - BAL.x) / BAL.s, y: (LABA.y - 340 * LABA.s - BAL.y) / BAL.s }, start: cLeave.to + 4 }, // up at Labababu's face
    ],
    face: { smile: 0.1 + 0.3 * ramp(f, cPat.from + 10, cPat.from + 50) },
  });
  const bj = standingChildJoints(balakProps);

  /* ---------------- Labababu ---------------- */
  const patK = ramp(f, patFrom - 8, patFrom + 14) * (1 - ramp(f, patTo - 2, patTo + 16));
  const restK = ramp(f, restOn, restOn + 22) * (1 - ramp(f, restOff, restOff + 26));
  const reachK = Math.max(patK, restK);
  const pat = (fr: number) => 0.5 - 0.5 * Math.cos(((fr - patFrom) / PAT_PERIOD) * Math.PI * 2); // 24-frame pats until the moral line
  const handAt = (fr: number) => {
    const onHead = { x: bj.headTop.x - 4, y: bj.headTop.y + 4 + 9 * pat(fr) };
    const onShoulder = { x: bj.chin.x + 16, y: bj.chin.y + 38 * BAL.s };
    const k = ramp(fr, restOn, restOn + 22);
    return { x: lerp(onHead.x, onShoulder.x, k), y: lerp(onHead.y, onShoulder.y, k) };
  };
  const labaActing = (fr: number): Partial<Pose> => {
    const watch = 1 - ramp(fr, cLeave.to - 6, cLeave.to + 14);
    const bend = ramp(fr, patFrom - 14, patFrom + 14) * (1 - ramp(fr, restOn + 10, restOn + 40) * 0.5) * (1 - ramp(fr, restOff, restOff + 30));
    const base = mixPose({}, GESTURES6.bendToChild, bend);
    return {
      ...base,
      bodyTurn: 0.3,
      eyeX: 0.45 * watch + 0.2 * (1 - watch),
      eyeY: 0.1 + 0.5 * bend,
      smile: 0.12 + 0.5 * ramp(fr, cLeave.to - 6, cPat.from + 30),
      cheeks: 0.4 * ramp(fr, cPat.from + 20, cPat.from + 60),
      reach: -1 * reachK,
      reachUp: 0,
      lHand: reachK > 0.2 ? "open" : "relaxed",
    };
  };

  /* ---------------- the Inspector going away ---------------- */
  const inspWalk = { start: INSP.start, dur: INSP.dur, fromX: INSP.from, toX: INSP.to, scale: INSP.s, height: EP07_CAST.inspector.height, seed: EP07_CAST.inspector.seed, kind: "hurry" as const };
  const inspX = walkTravel(f, inspWalk).bodyX;
  const inspNow = f < INSP.start + INSP.dur;

  /* ---------------- camera ---------------- */
  const shots: Shot[] = [
    { name: "leave", from: 0, view: "lane", cam: frameOn(1560, 790, 1.35), push: { to: frameOn(1510, 780, 1.45), a: 8, b: cLeave.to + 30 } },
    { name: "pat", from: patFrom - 8, view: "lane", cam: frameOn(1350, 790, 1.95) },
    { name: "moral", from: cMoral.from - 7, view: "lane", cam: frameOn(1380, 780, 2.05), push: { to: frameOn(1395, 770, 2.35), a: cMoral.from + 4, b: cMoral.to + 30 } },
    { name: "wide", from: seriesAt - 4, view: "lane", cam: frameOn(1400, 740, 1.7), push: { to: frameOn(1420, 720, 1.3), a: seriesAt + 4, b: previewAt + 10 } },
  ];
  const shot = shotAt(f, shots);
  const cam: Cam = plateKeep({ ...camAt(f, shot), focus: 1, dof: 0 }, PLATE_RECT);

  /* ---------------- title and glimpse ---------------- */
  const titleIn = EASE.out(clamp((f - seriesAt + 6) / 40));
  const inT = clamp((f - previewAt) / 30);
  const gOpacity = f < previewAt || f >= previewEnd ? 0 : Math.min(EASE.inOut(inT), 1 - EASE.inOut(clamp((f - (previewEnd - 30)) / 30)));
  const life = EASE.inOut(clamp((f - previewAt) / Math.max(1, previewEnd - previewAt)));
  const labelIn = EASE.inOut(clamp((f - previewAt - 14) / 26)) * (gOpacity > 0 ? 1 : 0);
  const light = EP05R_LIGHT.lateMorning;

  return (
    <AbsoluteFill style={{ background: CARD_PALETTE.night, overflow: "hidden" }}>
      <GhibliPreload files={PRELOAD} />
      <div style={{ position: "absolute", inset: 0, opacity: 1 - EASE.inOut(clamp((f - previewAt) / 14)) }}>
        <GhibliStage cam={cam} background="#d8c79a">
          <PaintedPlate href={EP07_VIEWS.lane} />
          <GhibliLayer depth={1}>
            <CalmGroundCover
              patches={[
                { x: 560, y: 1060, w: 330, s: 0.9, ferns: 2, flowers: 3, seed: 5 },
                { x: 1790, y: 1058, w: 300, s: 0.9, ferns: 1, flowers: 4, seed: 9 },
              ]}
              lifeF={f}
            />
            <GhibliDappledLight region={{ x: 700, y: 900, w: 1100, h: 200 }} lifeF={f} intensity={lerp(0.34, 0.5, gold)} squash={0.4} lightColor={gold > 0.4 ? "#ffd9a0" : undefined} />
          </GhibliLayer>
          <GhibliLayer depth={1}>
            <GhibliBirdFlock f={f} start={seriesAt - 20} dur={230} from={{ x: -80, y: 280 }} to={{ x: 2000, y: 190 }} count={5} s={1.2} lifeF={f} />
          </GhibliLayer>
          <GhibliLayer depth={1}>
            <FigureDefs f={f} zoom={cam.zoom} rim={lerp(0.5, 0.85, gold)} />
            {inspNow && (
              <Ep07Inspector
                f={f}
                lifeF={f}
                x={inspX}
                y={INSP.y}
                scale={INSP.s}
                light={light}
                acting={(fr) => ({ ...walkPose(fr, inspWalk), ...EP07_GESTURES.umbrellaCarried, smile: 0.2 })}
              />
            )}
            <Ep07Labababu f={f} lifeF={f} x={LABA.x} y={LABA.y} scale={LABA.s} light={light} acting={labaActing} reachAt={handAt} reachExact />
            <Ep05StandingBalak
              {...balakProps}
              zoom={cam.zoom}
              inkDefs={false}
              glowK={glow}
            />
          </GhibliLayer>
          <GhibliLayer depth={1}>
            <PondButterflies flowers={[{ x: 520, y: 1050 }, { x: 1800, y: 1054 }]} lifeF={f} s={1.1} />
          </GhibliLayer>
          <GhibliGrade warmth={lerp(0.24, 0.4, gold)} vignette={0.36} bloomAt={[75, 22]} paperOpacity={0.22} />
        </GhibliStage>
        <WarmWash amount={lerp(0.1, 0.3, gold)} vignette={0.1 + 0.06 * gold} color={gold > 0.3 ? "#ffb868" : "#ffcf8a"} />
      </div>

      {/* the series title */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 150,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: titleIn * (1 - ramp(f, previewAt - 4, previewAt + 26)),
          transform: `translateY(${(1 - titleIn) * 14}px)`,
        }}
      >
        <div style={{ fontFamily: BN_FONT, fontSize: 64, fontWeight: 700, color: "#FFF1D6", textShadow: labelShadow }}>ছোটদের বালক ঠাকুরের গল্প</div>
        <div style={{ marginTop: 20, width: 440, height: 3, borderRadius: 2, background: `linear-gradient(90deg, transparent, ${CARD_PALETTE.gold}, transparent)` }} />
      </div>

      {/* the soft boxless Episode 8 glimpse (TTL-10a) */}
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
              pointerEvents: "none",
            }}
          >
            <Ep08Glimpse f={f - previewAt} life={life} />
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
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 2, color: "#FFE8B0", textShadow: labelShadow }}>{EP8_LABEL}</div>
            <div style={{ marginTop: 2, fontSize: 30, fontWeight: 600, color: "#FFF3DC", textShadow: labelShadow, whiteSpace: "nowrap" }}>{EP8_NAME}</div>
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

