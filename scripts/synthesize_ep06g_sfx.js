#!/usr/bin/env node
/* Ghibli Episode 6 rewrite: synthesized foley with no recording (README in public/audio/sfx/ep06_rewrite).
   Re-run: node scripts/synthesize_ep06g_sfx.js   (deterministic; 48 kHz mono 16-bit, peak -6 dBFS, short fades) */
const fs = require("fs");
const path = require("path");
const SR = 48000;
const OUT = path.join(__dirname, "..", "remotion_studio", "public", "audio", "sfx", "ep06_rewrite");
fs.mkdirSync(OUT, { recursive: true });

let seed = 20261129;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const buf = (sec) => new Float64Array(Math.round(sec * SR));
const env = (t, a, d) => (t < 0 ? 0 : Math.min(1, t / a) * Math.exp(-t / d));
/** one-pole lowpass / highpass on a copy */
const lp = (x, fc) => { const a = 1 - Math.exp(-2 * Math.PI * fc / SR); const y = new Float64Array(x.length); let s = 0; for (let i = 0; i < x.length; i++) { s += a * (x[i] - s); y[i] = s; } return y; };
const hp = (x, fc) => { const l = lp(x, fc); return x.map((v, i) => v - l[i]); };
const bp = (x, lo, hi) => hp(lp(x, hi), lo);
const noise = (n) => { const y = new Float64Array(n); for (let i = 0; i < n; i++) y[i] = rnd(); return y; };
const add = (dst, src, at = 0, g = 1) => { const o = Math.round(at * SR); for (let i = 0; i < src.length && o + i < dst.length; i++) dst[o + i] += src[i] * g; };
const shaped = (n, fn) => { const y = new Float64Array(n); for (let i = 0; i < n; i++) y[i] = fn(i / SR); return y; };

function write(name, x, peak = 0.5, fade = 0.004) {
  let m = 0; for (const v of x) m = Math.max(m, Math.abs(v));
  const g = m > 0 ? peak / m : 1;
  const n = x.length, f = Math.round(fade * SR);
  const b = Buffer.alloc(44 + n * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const k = Math.min(1, i / f, (n - 1 - i) / f);
    b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i] * g * k)) * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(OUT, name + ".wav"), b);
  console.log(name, (n / SR).toFixed(2) + " s");
}

/* slap_back_cloth: a flat palm on a cotton-clad back: a dull thump (0.01 s) with a short cloth slap above it */
{
  const x = buf(0.6);
  add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * (150 - 70 * Math.min(1, t * 8)) * t) * env(t - 0.005, 0.002, 0.07)), 0, 1.0);
  add(x, bp(noise(x.length), 400, 3500).map((v, i) => v * env(i / SR - 0.003, 0.0015, 0.03)), 0, 0.9);
  add(x, lp(noise(x.length), 900).map((v, i) => v * env(i / SR - 0.02, 0.01, 0.12)), 0, 0.25);
  write("slap_back_cloth", x);
}
/* ball_seam_pop: the stitched seam of an old ball gives: a snap, a falling "poof" and escaping air */
{
  const x = buf(0.7);
  add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * (520 - 380 * Math.min(1, t * 9)) * t) * env(t, 0.001, 0.045)), 0, 0.9);
  add(x, hp(noise(x.length), 2500).map((v, i) => v * env(i / SR, 0.001, 0.012)), 0, 0.7);
  add(x, bp(noise(x.length), 1500, 6000).map((v, i) => v * env(i / SR - 0.03, 0.03, 0.18) * (0.6 + 0.4 * Math.sin(i / SR * 60))), 0, 0.3);
  write("ball_seam_pop", x);
}
/* dheki_pedal_thud: the pestle falls on the rice pit: a woody low "dhup" with a short return knock; 0.58 s = 28 frames */
{
  const x = buf(28 / 24);
  x.fill(0);
  const t = buf(28 / 24);
  add(t, shaped(t.length, (s) => Math.sin(2 * Math.PI * (95 - 40 * Math.min(1, s * 10)) * s) * env(s, 0.002, 0.11)), 0, 1.0);
  add(t, bp(noise(t.length), 120, 900).map((v, i) => v * env(i / SR, 0.001, 0.04)), 0, 0.8);
  add(t, shaped(t.length, (s) => Math.sin(2 * Math.PI * 310 * s) * env(s, 0.001, 0.025)), 0, 0.25);
  add(t, shaped(t.length, (s) => Math.sin(2 * Math.PI * 200 * s) * env(s, 0.001, 0.03)), 0.31, 0.2);
  write("dheki_pedal_thud", t, 0.5, 0.006);
}
/* dheki_pedal_creak: the wooden beam's pivot groans as the foot presses (0.45 s) */
{
  const x = buf(0.45);
  const w = shaped(x.length, (t) => { const f = 180 + 70 * Math.sin(t * 9) + 40 * t; return Math.sin(2 * Math.PI * f * t) * 0.5 + Math.sin(2 * Math.PI * f * 2.03 * t) * 0.25; });
  const rough = bp(noise(x.length), 300, 1400);
  const a = shaped(x.length, (t) => Math.sin(Math.PI * Math.min(1, t / 0.45)) ** 1.5);
  for (let i = 0; i < x.length; i++) x[i] = (w[i] * 0.6 + rough[i] * 0.5) * a[i];
  write("dheki_pedal_creak", x, 0.35, 0.02);
}
/* water_splash_tiny: a drop or two into a puddle (0.55 s) */
{
  const x = buf(0.55);
  add(x, bp(noise(x.length), 900, 5500).map((v, i) => v * env(i / SR, 0.002, 0.03)), 0, 0.7);
  for (const [at, f0, g] of [[0.005, 900, 1], [0.05, 1300, 0.6], [0.11, 1700, 0.4]]) {
    add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * (f0 + 1400 * t) * t) * env(t, 0.003, 0.03)), at, g * 0.5);
  }
  add(x, bp(noise(x.length), 2000, 7000).map((v, i) => v * env(i / SR - 0.14, 0.01, 0.05)), 0, 0.15);
  write("water_splash_tiny", x, 0.45);
}
/* leaf_fall_tick: one dry leaf touching the ground (0.2 s) */
{
  const x = buf(0.2);
  add(x, bp(noise(x.length), 2500, 7500).map((v, i) => v * env(i / SR, 0.001, 0.012)), 0, 1);
  add(x, bp(noise(x.length), 900, 2500).map((v, i) => v * env(i / SR - 0.035, 0.002, 0.02)), 0, 0.4);
  write("leaf_fall_tick", x, 0.4);
}
/* lozenge_tick: a boiled sweet touching the glass jar or the palm: a small glassy tick (0.25 s) */
{
  const x = buf(0.25);
  for (const [f, g, d] of [[2400, 1, 0.025], [3350, 0.6, 0.018], [5100, 0.25, 0.01]]) add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * f * t) * env(t, 0.0008, d)), 0, g);
  add(x, hp(noise(x.length), 3000).map((v, i) => v * env(i / SR, 0.0005, 0.004)), 0, 0.3);
  write("lozenge_tick", x, 0.35);
}
/* stamp_thump: a bare foot stamped once on beaten earth, soft (0.4 s) */
{
  const x = buf(0.4);
  add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * (110 - 50 * Math.min(1, t * 8)) * t) * env(t, 0.003, 0.08)), 0, 1);
  add(x, lp(noise(x.length), 700).map((v, i) => v * env(i / SR, 0.002, 0.04)), 0, 0.6);
  write("stamp_thump", x, 0.5);
}
/* boy_land_thud: a boy drops from a low bough onto the ground: a dull thud and a cloth flap (0.5 s) */
{
  const x = buf(0.5);
  add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * (90 - 35 * Math.min(1, t * 9)) * t) * env(t, 0.003, 0.09)), 0, 1);
  add(x, lp(noise(x.length), 1100).map((v, i) => v * env(i / SR, 0.002, 0.05)), 0, 0.7);
  add(x, bp(noise(x.length), 500, 2500).map((v, i) => v * env(i / SR - 0.04, 0.01, 0.07)), 0, 0.25);
  write("boy_land_thud", x, 0.5);
}

/* ---- vocal-ish foley for the outro (soft, wordless; formant-filtered pulse trains, no speech) ---- */
/** two-pole resonator */
const reson = (x, fc, bw) => {
  const r = Math.exp(-Math.PI * bw / SR), c = 2 * r * Math.cos(2 * Math.PI * fc / SR), d = -r * r;
  const y = new Float64Array(x.length); let y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) { const v = (1 - r) * x[i] + c * y1 + d * y2; y2 = y1; y1 = v; y[i] = v; }
  return y;
};
/** a voiced sound: f0(t) pulse train through formants, amplitude env(t), optional lowpass for "muffled" */
const voiced = (sec, f0fn, formants, ampfn, lpHz = 0) => {
  const n = Math.round(sec * SR), x = new Float64Array(n); let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; ph += f0fn(t) / SR; ph -= Math.floor(ph); x[i] = (1 - 2 * ph) + 0.03 * rnd(); } // saw plus a little breath
  let y = new Float64Array(n);
  for (const [fc, bw, g] of formants) { const r = reson(x, fc, bw); for (let i = 0; i < n; i++) y[i] += r[i] * g; }
  if (lpHz) y = lp(y, lpHz);
  for (let i = 0; i < n; i++) y[i] *= ampfn(i / SR);
  return y;
};
const bump = (t, a, b) => (t <= a || t >= b ? 0 : Math.sin(Math.PI * (t - a) / (b - a)) ** 1.4);

/* happy_mmm: a closed-mouth hum of pleasure (0.55 s, nasal formants, a small rise and fall) */
write("happy_mmm", voiced(0.55, (t) => 215 + 55 * Math.sin(Math.PI * Math.min(1, t / 0.5)) + 3 * Math.sin(t * 40), [[260, 90, 1], [1100, 200, 0.12], [2300, 300, 0.04]], (t) => bump(t, 0, 0.55), 1800), 0.35, 0.02);
/* chew_soft: soft moist chewing, four small closed-mouth clicks (0.4 s) */
{
  const x = buf(0.4);
  for (const [at, g] of [[0.03, 1], [0.12, 0.8], [0.21, 0.9], [0.30, 0.6]]) {
    add(x, bp(noise(x.length), 350, 2200).map((v, i) => v * env(i / SR, 0.002, 0.018)), at, g);
    add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * 160 * t) * env(t, 0.002, 0.02)), at, 0.4 * g);
  }
  write("chew_soft", x, 0.3, 0.01);
}
/* giggle_soft: a child's soft giggle, five little "hi" pulses falling away (0.7 s) */
{
  const x = buf(0.7);
  for (let k = 0; k < 5; k++) {
    const at = 0.02 + k * 0.115, f = 430 - k * 12;
    add(x, voiced(0.1, (t) => f + 40 * Math.sin(t * 30), [[330, 80, 1], [2300, 220, 0.5]], (t) => bump(t, 0, 0.1) * (1 - k * 0.14)), at, 1);
  }
  write("giggle_soft", x, 0.3, 0.01);
}
/* khik_khik: two short stifled nasal snickers (0.42 s), a boy laughing behind his hand */
{
  const x = buf(0.42);
  for (const at of [0.02, 0.19]) {
    add(x, bp(noise(x.length), 1500, 4500).map((v, i) => v * env(i / SR, 0.001, 0.012)), at, 0.5);
    add(x, voiced(0.09, (t) => 520 - 80 * t / 0.09, [[350, 90, 1], [2400, 250, 0.45]], (t) => bump(t, 0.005, 0.09)), at + 0.01, 1);
  }
  write("khik_khik", x, 0.3, 0.008);
}
/* comic_ow_muffled: a boy's "ow!" with Dada's hand on his ear, muffled and short (0.45 s) */
write("comic_ow_muffled", voiced(0.45, (t) => 330 - 150 * Math.min(1, t / 0.4) + 8 * Math.sin(t * 50), [[650, 110, 1], [1000, 150, 0.5]], (t) => bump(t, 0, 0.4) * (t < 0.04 ? t / 0.04 : 1), 1000), 0.35, 0.01);
/* gasp_soft: a small sharp in-breath of astonishment, the "থ" of the stunned boys (0.35 s) */
{
  const x = buf(0.35);
  add(x, bp(noise(x.length), 700, 3800).map((v, i) => v * bump(i / SR, 0, 0.3) ** 0.7), 0, 1);
  add(x, voiced(0.12, () => 260, [[500, 100, 1], [1500, 200, 0.3]], (t) => bump(t, 0, 0.12) * 0.3, 1500), 0.2, 0.5);
  write("gasp_soft", x, 0.3, 0.01);
}

/* ---- Biru crying (Scene 01, "বীরু কাঁদতে লাগল"). SYNTHESIZED: no usable CC0/CC-BY recording of a 6-9 year old boy was found
   (Commons has none; Freesound candidates have unverified ages), so this is formant synthesis, not a recording. A child's voice:
   f0 300-520 Hz, formants about 1000/1700/3300 Hz, breathy, wobbling pitch, falling "ah" sobs, squeaky wet inhales, hiccups. ---- */
const CHILD_A = [[1000, 120, 1], [1700, 170, 0.6], [3300, 300, 0.25]];
const breathy = (n, g) => bp(noise(n), 900, 4200).map((v) => v * g);
/** one sob: an "ah" falling from f0a to f0b over `sec`, amplitude shaped, with breath */
const sob = (sec, f0a, f0b, wob = 6, gain = 1) => {
  const v = voiced(sec, (t) => (f0a + (f0b - f0a) * (t / sec) ** 0.8) * (1 + 0.025 * Math.sin(2 * Math.PI * wob * t) + 0.012 * Math.sin(t * 91)), CHILD_A, (t) => bump(t, 0, sec) * (0.7 + 0.3 * Math.sin(2 * Math.PI * 11 * t)) * gain);
  const b = breathy(v.length, 0.18).map((x, i) => x * bump(i / SR, 0, sec));
  return v.map((x, i) => x + b[i]);
};
/** a wet, squeaky inhale between sobs */
const inhale = (sec, gain = 1) => {
  const n = Math.round(sec * SR);
  const air = bp(noise(n), 600, 3800).map((v, i) => v * bump(i / SR, 0, sec) * 0.5);
  const sq = voiced(sec, (t) => 620 + 160 * t / sec, [[900, 100, 1], [2200, 200, 0.3]], (t) => bump(t, 0.02, sec) * 0.35);
  return air.map((x, i) => (x + sq[i]) * gain);
};
const place = (x, parts) => { for (const [at, src, g = 1] of parts) add(x, src, at, g); return x; };

/* cry_onset: the hurt gasp right after the swat, then the first quavering wail (1.0 s) */
write("cry_onset", place(buf(1.0), [[0, inhale(0.22, 0.9)], [0.2, sob(0.62, 330, 470, 7, 0.9)], [0.52, sob(0.45, 450, 300, 6, 0.8)]]), 0.85, 0.01);
/* cry_sob_a: two broken sobs with a wet inhale between (1.0 s) */
write("cry_sob_a", place(buf(1.0), [[0, sob(0.34, 420, 290, 5.5)], [0.36, inhale(0.14, 0.8)], [0.5, sob(0.42, 400, 270, 5)]]), 0.85, 0.01);
/* cry_sob_b: three shorter, higher sobs, trembling (1.2 s) */
write("cry_sob_b", place(buf(1.2), [[0, sob(0.28, 470, 340, 6)], [0.3, inhale(0.1, 0.7)], [0.4, sob(0.3, 450, 320, 6, 0.9)], [0.72, inhale(0.1, 0.7)], [0.82, sob(0.34, 430, 290, 5, 0.8)]]), 0.85, 0.01);
/* cry_wail_build: a rising, wobbling cry that breaks into sobs (2.3 s), for "বীরু কাঁদতে লাগল" */
{
  const x = buf(2.3);
  add(x, voiced(1.5, (t) => (300 + 230 * (t / 1.5) ** 0.9) * (1 + 0.03 * Math.sin(2 * Math.PI * 6.5 * t) + 0.012 * Math.sin(t * 77)), CHILD_A, (t) => bump(t, 0, 1.5) * (0.25 + 0.75 * (t / 1.5)) * (0.75 + 0.25 * Math.sin(2 * Math.PI * 5 * t))), 0.05, 1);
  add(x, breathy(Math.round(1.5 * SR), 0.2).map((v, i) => v * bump(i / SR, 0, 1.5) * (0.3 + 0.7 * i / SR / 1.5)), 0.05, 1);
  add(x, inhale(0.16, 0.9), 1.55, 1);
  add(x, sob(0.38, 440, 300, 6), 1.72, 0.9);
  add(x, inhale(0.12, 0.7), 2.1, 0.8);
  write("cry_wail_build", x, 0.85, 0.02);
}
/* cry_hiccup: the cry dying away, three hiccuping sobs getting smaller (1.0 s) */
write("cry_hiccup", place(buf(1.0), [[0, sob(0.22, 400, 300, 5, 0.9)], [0.28, inhale(0.08, 0.6)], [0.36, sob(0.2, 380, 290, 5, 0.6)], [0.62, inhale(0.07, 0.5)], [0.7, sob(0.18, 360, 280, 5, 0.35)]]), 0.7, 0.01);
/* cry_shaky_breath: the last shuddering breaths after crying (0.8 s) */
{
  const x = buf(0.8);
  add(x, bp(noise(x.length), 500, 3200).map((v, i) => v * bump(i / SR, 0, 0.8) * (0.6 + 0.4 * Math.sin(2 * Math.PI * 9 * i / SR))), 0, 0.8);
  add(x, inhale(0.12, 0.6), 0.1, 1);
  add(x, inhale(0.12, 0.45), 0.42, 1);
  write("cry_shaky_breath", x, 0.5, 0.02);
}
