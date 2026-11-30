import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SeriesSubtitles } from "../../episode/SeriesSubtitles";
import { GhibliScene00Intro } from "../episode03/scenes/GhibliScene00Intro";
import { GhibliScene00bSource } from "../episode03/scenes/GhibliScene00bSource";
import { Scene01PathshalaRules } from "./scenes/Scene01PathshalaRules";
import { Scene02MaChhuteParenNa } from "./scenes/Scene02MaChhuteParenNa";
import { Scene03InspectorBirthDate } from "./scenes/Scene03InspectorBirthDate";
import { Scene99Outro } from "./scenes/Scene99Outro";
import { EP07R_CUES } from "./subtitles";
import { EP07R_AUDIO, EP07R_SCENES } from "./timing";

/**
 * Ghibli Episode 7 rewrite, SKELETON: composition `Episode07GhibliRewrite`
 * ("পর্ব সাত — লববাবুর পাঠশালা", watercolour + sepia-ink, 1920 x 1080, 24 fps; length from the generated timing).
 * Plan: 03_Episodes/Episode_07_Labababus_Pathshala/01_Script_and_Storyboard/Episode_07_FULL_PRODUCTION_BLUEPRINT.md (DRAFT).
 * README: ./README.md.
 *
 * TIMING is generated (never hand-edited): python -X utf8 scripts/prepare_ep07g_voices.py && node scripts/build_ep07g_timing.js
 *
 * Shell (the Episode 6 rewrite's): title card (no captions) · source card (the delivered Episode 5 card and narration, unchanged)
 * · scene 01 · chapter break CB1 · scene 02 · CB2 · scene 03 · outro with the soft boxless Episode 8 glimpse (TTL-10a).
 * No beds, score or SFX yet (waits for the approved blueprint); the measured voices play here.
 */

const INTRO = "00_intro";
const SOURCE = "00b_source_attribution";
const S01 = "01_pathshala_chanting_and_rules";
const CB1 = "cb1_chapter_break";
const S02 = "02_ma_chhute_paren_na";
const CB2 = "cb2_chapter_break";
const S03 = "03_inspector_visit_and_birth_date";
const OUTRO = "99_closing_sequential_outro";

const ease = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, t)));

/** Fades: the scene before a chapter break fades out, the one after fades in (CAM-10); a short dip before the outro; the outro fades out. */
const SCENE_FADE: Record<string, { in?: number; out?: number; color?: string }> = {
  [S01]: { in: 14, out: 12, color: "#120d08" },
  [S02]: { in: 12, out: 12, color: "#120d08" },
  [S03]: { in: 12, out: 12, color: "#120d08" },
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
      return <GhibliScene00Intro episodeLabel="পর্ব সাত" episodeName="লববাবুর পাঠশালা" />;
    case SOURCE:
      return <GhibliScene00bSource frames={frames} />;
    case S01:
      return <Scene01PathshalaRules />;
    case CB1:
    case CB2:
      return <ChapterBreak />;
    case S02:
      return <Scene02MaChhuteParenNa />;
    case S03:
      return <Scene03InspectorBirthDate />;
    case OUTRO:
      return <Scene99Outro />;
    default:
      return null;
  }
};

/** Only clips whose WAV was measured by the prepare script; estimated ones (WAV missing) never reach <Audio>. */
const VOICES = EP07R_AUDIO.filter((a) => !a.estimated);

export const Episode07Rewrite: React.FC = () => (
  <div style={{ position: "relative", width: 1920, height: 1080, backgroundColor: "#120d08" }}>
    {EP07R_SCENES.map((scene) => {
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

    {/* voices (measured clips only) */}
    {VOICES.map((a) => (
      <Sequence key={a.file} from={a.startFrame} durationInFrames={a.frames} layout="none">
        <Audio src={staticFile(`audio/ep07_ghibli_rewrite/${a.file}`)} volume={1} />
      </Sequence>
    ))}

    {/* TTL-14 one-line Bengali captions (none on the title page or the source card) */}
    <SeriesSubtitles cues={EP07R_CUES.filter((c) => c.text !== "ছোটদের বালক ঠাকুরের গল্প—")} />
  </div>
);
