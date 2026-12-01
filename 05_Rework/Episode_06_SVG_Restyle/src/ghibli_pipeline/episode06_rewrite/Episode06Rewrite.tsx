import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SeriesSubtitles } from "../../episode/SeriesSubtitles";
import { GhibliScene00Intro } from "../episode03/scenes/GhibliScene00Intro";
import { GhibliScene00bSource } from "../episode03/scenes/GhibliScene00bSource";
import { Scene01TwoBrothers } from "./scenes/Scene01TwoBrothers";
import { Scene02SavingBrother } from "./scenes/Scene02SavingBrother";
import { Scene03DetachedBoy } from "./scenes/Scene03DetachedBoy";
import { Scene04DhekiGhar } from "./scenes/Scene04DhekiGhar";
import { Scene05FieldTreasurer } from "./scenes/Scene05FieldTreasurer";
import { Scene06FittingLesson } from "./scenes/Scene06FittingLesson";
import { Scene99Outro } from "./scenes/Scene99Outro";
import { Ep06Sound } from "./Ep06Sound";
import { EP06R_CUES } from "./subtitles";
import { EP06R_AUDIO, EP06R_SCENES } from "./timing";

/**
 * Ghibli Episode 6 rewrite, SKELETON: composition `Episode06GhibliRewrite`
 * ("পর্ব ছয় — জ্যেষ্ঠ ভ্রাতাকে উদ্ধার ও খেলার সাথী", watercolour + sepia-ink, 1920 x 1080, 24 fps; length from the generated timing).
 * Plan: 03_Episodes/Episode_06_Rescuing_Brother_and_Playmates/01_Script_and_Storyboard/Episode_06_FULL_PRODUCTION_BLUEPRINT.md.
 * README: ./README.md (file map, re-running the pipeline when the voices arrive, what is estimated, what is a stand-in).
 *
 * TIMING is generated (never hand-edited): python scripts/prepare_ep06g_voices.py && node scripts/build_ep06g_timing.js
 * (--estimate while voices are missing: such clips are `estimated`, not played, and the picture runs on a character-count length).
 *
 * Shell (the Episode 5 rewrite's): title card (no captions) · source card (the delivered Episode 5 card and narration, unchanged)
 * · scenes 01, 02 · chapter break CB1 (fade to black, a quiet hold, fade in: CAM-10) · scenes 03, 04 · CB2 · scenes 05, 06
 * · outro with the soft boxless Episode 7 glimpse (TTL-10a). SOUND: Ep06Sound.tsx (beds, score, SFX per the audio master plan, AUD-09); the voices play here, the measured ones.
 */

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

const ease = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, t)));

/** Fades: the scene before a chapter break fades out, the one after fades in (CAM-10); the outro fades to night. */
const SCENE_FADE: Record<string, { in?: number; out?: number; color?: string }> = {
  [S01]: { in: 14, color: "#1c120a" },
  [S02]: { out: 12, color: "#120d08" },
  [S03]: { in: 12, color: "#120d08" },
  [S04]: { out: 12, color: "#120d08" },
  [S05]: { in: 12, color: "#120d08" },
  /* director 2026-11-29: Scene 06 and the outro read as one scene; a short dip to warm dark separates them (same field). */
  [S06]: { out: 12, color: "#120d08" },
  [OUTRO]: { in: 16, out: 40, color: "#120d08" },
};

const EdgeFade: React.FC<{ fadeIn?: number; fadeOut?: number; durationFrames: number; color?: string; children: React.ReactNode }> = ({
  fadeIn,
  fadeOut,
  durationFrames,
  color = "#120d08",
  children,
}) => {
  const f = useCurrentFrame();
  let v = 1;
  if (fadeIn) v = Math.min(v, ease(f / fadeIn));
  if (fadeOut) v = Math.min(v, ease((durationFrames - f) / fadeOut));
  return (
    <AbsoluteFill>
      {children}
      {v < 1 && <AbsoluteFill style={{ background: color, opacity: 1 - v, pointerEvents: "none" }} />}
    </AbsoluteFill>
  );
};

const ChapterBreak: React.FC = () => <AbsoluteFill style={{ background: "#120d08" }} />;

const sceneNode = (id: string, frames: number): React.ReactNode => {
  switch (id) {
    case INTRO:
      return <GhibliScene00Intro episodeLabel="পর্ব ছয়" episodeName="জ্যেষ্ঠ ভ্রাতাকে উদ্ধার ও খেলার সাথী" />;
    case SOURCE:
      return <GhibliScene00bSource frames={frames} />;
    case S01:
      return <Scene01TwoBrothers />;
    case S02:
      return <Scene02SavingBrother />;
    case CB1:
    case CB2:
      return <ChapterBreak />;
    case S03:
      return <Scene03DetachedBoy />;
    case S04:
      return <Scene04DhekiGhar />;
    case S05:
      return <Scene05FieldTreasurer />;
    case S06:
      return <Scene06FittingLesson />;
    case OUTRO:
      return <Scene99Outro />;
    default:
      return null;
  }
};

/** Only clips whose WAV was measured by the prepare script; estimated ones (WAV missing) never reach <Audio>. */
const VOICES = EP06R_AUDIO.filter((a) => !a.estimated);

export const Episode06Rewrite: React.FC<{ masteredAudio?: string }> = ({ masteredAudio }) => (
  <div style={{ position: "relative", width: 1920, height: 1080, backgroundColor: "#120d08" }}>
    {EP06R_SCENES.map((scene) => {
      const node = sceneNode(scene.sceneId, scene.durationFrames);
      if (!node) return null;
      const fade = SCENE_FADE[scene.sceneId];
      const wrapped = fade ? (
        <EdgeFade fadeIn={fade.in} fadeOut={fade.out} durationFrames={scene.durationFrames} color={fade.color}>
          {node}
        </EdgeFade>
      ) : (
        node
      );
      return (
        <Sequence key={scene.sceneId} from={scene.startFrame} durationInFrames={scene.durationFrames} name={scene.sceneId}>
          {wrapped}
        </Sequence>
      );
    })}

    {masteredAudio ? (
      <Audio src={staticFile(masteredAudio)} />
    ) : (
      <>
        {/* SOUND: beds, score (AUD-09) and SFX with the hard stops (swat, dheki, P2, P7): Ep06Sound.tsx */}
        <Ep06Sound />

        {/* voices (measured clips only) */}
        {VOICES.map((a) => (
          <Sequence key={a.file} from={a.startFrame} durationInFrames={a.frames} layout="none">
            <Audio src={staticFile(`audio/ep06_ghibli_rewrite/${a.file}`)} volume={1} />
          </Sequence>
        ))}
      </>
    )}

    {/* TTL-14 one-line Bengali captions (none on the title page or the source card) */}
    <SeriesSubtitles cues={EP06R_CUES.filter((c) => c.text !== "ছোটদের বালক ঠাকুরের গল্প—")} />
  </div>
);
