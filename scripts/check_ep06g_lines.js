#!/usr/bin/env node
/**
 * Checker for the Ghibli Episode 6 rewrite lines (run from the worktree root; exit code 1 on any failure):
 *     node scripts/check_ep06g_lines.js
 *
 * It fails when
 *   1. a clip of the voice script (Episode_06_AI_Studio_Voice_Script.md, "Save As" names) is missing from lines.json,
 *      or lines.json names a clip the script does not have (only 00a_Source_Attribution.wav, the reused card, is allowed);
 *   2. a clip's speech text differs from the script's Speech Box (word for word, whitespace-normalised);
 *   3. a line is not placed exactly once in a scene, or a scene item names an unknown line;
 *   4. any caption phrase is longer than 44 characters after splitting at <short pause> and natural punctuation
 *      (TTL-14; the splitter is scripts/lib/ttl14.js, the same one the timing generator uses);
 *   5. the blueprint's beats are not all there: pauses P1..P7, action gaps AG1..AG10 and chapter breaks CB1, CB2.
 * It only REPORTS (never fails on) the voice WAVs that are not in the voice folder yet.
 */
"use strict";

const fs = require("fs");
const path = require("path");
const { clen, piecesOfLine } = require("./lib/ttl14");

const ROOT = path.resolve(__dirname, "..");
const LINES_JSON = path.join(ROOT, "remotion_studio", "src", "ghibli_pipeline", "episode06_rewrite", "lines.json");
const SCRIPT_MD =
  "C:/Dipankar/Balak_Thakur_AI_Studio/03_Episodes/Episode_06_Rescuing_Brother_and_Playmates/01_Script_and_Storyboard/Episode_06_AI_Studio_Voice_Script.md";

const doc = JSON.parse(fs.readFileSync(LINES_JSON, "utf8"));
const CAP = Object.assign({ maxChars: 44, minPieceFrames: 18, pauseMarker: "<short pause>" }, doc.captions || {});
const errors = [];
const fail = (m) => errors.push(m);
const norm = (s) => s.replace(/\s+/g, " ").trim();

/* 1 + 2: the voice script */
const md = fs.readFileSync(SCRIPT_MD, "utf8").replace(/\r\n/g, "\n");
const scriptClips = new Map();
for (const block of md.split(/\n### \d+\. `/).slice(1)) {
  const file = block.slice(0, block.indexOf("`"));
  const m = block.match(/\*\*Speech Box:\*\*\n```text\n([\s\S]*?)\n```/);
  if (!m) {
    fail(`voice script: no Speech Box for ${file}`);
    continue;
  }
  scriptClips.set(file, norm(m[1]));
}
const byFile = new Map(doc.lines.map((l) => [l.file, l]));
if (byFile.size !== doc.lines.length) fail("lines.json: duplicate file names");
for (const [file, text] of scriptClips) {
  const l = byFile.get(file);
  if (!l) fail(`MISSING clip ${file}: in the voice script, not in lines.json`);
  else if (norm(l.text) !== text) fail(`TEXT differs for ${file}:\n   script: ${text}\n   lines : ${norm(l.text)}`);
}
for (const l of doc.lines) if (!scriptClips.has(l.file) && l.file !== "00a_Source_Attribution.wav") fail(`EXTRA clip ${l.file}: in lines.json, not in the voice script`);

/* 3: placement */
const placed = new Map();
const beats = new Set();
for (const sc of doc.scenes) {
  for (const it of sc.items || []) {
    if (it.line) {
      if (!byFile.has(it.line)) fail(`scene ${sc.sceneId}: unknown line ${it.line}`);
      placed.set(it.line, (placed.get(it.line) || 0) + 1);
      const l = byFile.get(it.line);
      if (l && l.sceneId !== sc.sceneId) fail(`${it.line}: sceneId ${l.sceneId} but placed in ${sc.sceneId}`);
    } else if (it.pause || it.gap) beats.add(it.pause || it.gap);
    else fail(`scene ${sc.sceneId}: item without line/pause/gap`);
  }
  if (sc.kind === "break") beats.add(sc.beatName || "CB1");
}
for (const l of doc.lines) if (placed.get(l.file) !== 1) fail(`${l.file} is placed ${placed.get(l.file) || 0} times (must be once)`);

/* 5: beats */
const wantBeat = (re, n) => {
  for (let i = 1; i <= n; i++) if (![...beats].some((b) => re(i).test(b))) fail(`missing beat ${re(i).source}`);
};
wantBeat((i) => new RegExp(`^P${i}$`), 7);
wantBeat((i) => new RegExp(`^AG${i}(_|$)`), 10);
wantBeat((i) => new RegExp(`^CB${i}$`), 2);

/* 4: captions (TTL-14) */
let longest = 0;
let pieceCount = 0;
for (const l of doc.lines) {
  if (l.caption === false) continue;
  for (const p of piecesOfLine(l.text, CAP)) {
    pieceCount++;
    const n = clen(p.text);
    longest = Math.max(longest, n);
    if (n > CAP.maxChars) fail(`CAPTION over ${CAP.maxChars} chars (${n}) in ${l.file}: ${p.text}`);
  }
}

/* report: voices on disk */
const dir = doc.voiceSourceDir;
const missingWav = doc.lines.filter((l) => !l.sourcePath && !fs.existsSync(path.join(dir, l.file))).map((l) => l.file);

console.log(`lines.json: ${doc.lines.length} lines (${scriptClips.size} in the voice script), ${beats.size} beats, ${pieceCount} caption phrases, longest ${longest} chars`);
console.log(`voice WAVs not in the voice folder yet: ${missingWav.length} of ${doc.lines.filter((l) => !l.sourcePath).length} (information only)`);
if (errors.length) {
  console.error(`\nFAILED: ${errors.length} problem(s)`);
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}
console.log("OK: every clip present with identical text, every line placed once, all beats there, all caption phrases within " + CAP.maxChars + " characters.");
