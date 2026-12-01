import fs from "node:fs";
import { EP06_SOUND_TABLES as tables } from "../src/ghibli_pipeline/episode06_rewrite/Ep06Sound";
import { EP06R_AUDIO, EP06R_SCENES, EP06R_TOTAL_FRAMES } from "../src/ghibli_pipeline/episode06_rewrite/timing";

const assets = new Set([
  ...EP06R_AUDIO.filter((clip) => !clip.estimated).map((clip) => "ep06_ghibli_rewrite/" + clip.file),
  ...tables.BEDS.flatMap((bed) => bed.layers.map((layer) => layer.file)),
  ...tables.MUSIC_CUES.map((cue) => cue.file + ".wav"),
  ...tables.PLACED_SFX.map((cue) => cue.file),
]);

let next = 0;
for (const scene of EP06R_SCENES) {
  if (scene.startFrame !== next) throw new Error("Gap or overlap at " + scene.sceneId);
  next += scene.durationFrames;
}
if (next !== EP06R_TOTAL_FRAMES) throw new Error("Scene layout does not match episode length");
const missing = [...assets].filter((asset) => !fs.existsSync("public/audio/" + asset));
if (missing.length) throw new Error("Missing audio:\n" + missing.join("\n"));
console.log(EP06R_SCENES.length + " sequences and " + EP06R_TOTAL_FRAMES + " frames, with " + assets.size + " audio files present");
fs.writeFileSync("qa/audio-used.json", JSON.stringify([...assets].sort(), null, 2));
