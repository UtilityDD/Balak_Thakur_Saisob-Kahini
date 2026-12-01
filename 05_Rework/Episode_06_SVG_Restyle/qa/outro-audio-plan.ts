import React from "react";
import { Ep06Sound } from "../src/ghibli_pipeline/episode06_rewrite/Ep06Sound";
import { EP06R_AUDIO, EP06R_TOTAL_FRAMES, ep06rScene } from "../src/ghibli_pipeline/episode06_rewrite/timing";

const first = ep06rScene("99_closing_sequential_outro").startFrame - 8;
const voice = EP06R_AUDIO.find((item) => item.file === "99_Outro_Sequential.wav");
if (!voice) throw new Error("Missing outro narration");
const tracks: {file: string; from: number; frames: number; rate: number; loop: boolean; gain: number[]}[] = [];
const walk = (items: React.ReactNode) => React.Children.forEach(items, (node) => {
  if (!React.isValidElement(node)) return;
  const { from, durationInFrames, children } = node.props;
  if (typeof from !== "number") return walk(children);
  if (from + durationInFrames <= first || from >= EP06R_TOTAL_FRAMES) return;
  if (!React.isValidElement(children)) throw new Error("Unexpected audio track");
  const { src, playbackRate = 1, loop = false, volume = 1 } = children.props;
  const frames = Math.min(durationInFrames, EP06R_TOTAL_FRAMES - from);
  tracks.push({
    file: src.replace(/^\/+/, ""),
    from, frames, rate: playbackRate, loop,
    gain: Array.from({ length: frames }, (_, frame) => typeof volume === "function" ? volume(frame) : volume),
  });
});
walk(Ep06Sound({}));
process.stdout.write(JSON.stringify({ first, total: EP06R_TOTAL_FRAMES, voice, tracks }));
