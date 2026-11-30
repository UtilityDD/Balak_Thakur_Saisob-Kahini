#!/usr/bin/env node
/* Ghibli Episode 7 (Labababu's pathshala): synthesized foley and ambience placeholders, no recording, no network.
   README: remotion_studio/public/audio/sfx/ep07_rewrite/README.md
   Re-run: node scripts/synthesize_ep07g_sfx.js   (deterministic: seeded LCG reset per file; 48 kHz mono 16-bit)
   Loops are written without end fades and are seam-free (circular placement or equal-power crossfade). */
const fs = require("fs");
const path = require("path");
const SR = 48000;
const OUT = path.join(__dirname, "..", "remotion_studio", "public", "audio", "sfx", "ep07_rewrite");
fs.mkdirSync(OUT, { recursive: true });

let seed = 1;
const reseed = (name) => { let h = 20261130; for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0; seed = h || 1; };
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
const u = () => (rnd() + 1) / 2; // 0..1
const buf = (sec) => new Float64Array(Math.round(sec * SR));
const env = (t, a, d) => (t < 0 ? 0 : Math.min(1, t / a) * Math.exp(-t / d));
const lp = (x, fc) => { const a = 1 - Math.exp(-2 * Math.PI * fc / SR); const y = new Float64Array(x.length); let s = 0; for (let i = 0; i < x.length; i++) { s += a * (x[i] - s); y[i] = s; } return y; };
const hp = (x, fc) => { const l = lp(x, fc); return x.map((v, i) => v - l[i]); };
const bp = (x, lo, hi) => hp(lp(x, hi), lo);
const noise = (n) => { const y = new Float64Array(n); for (let i = 0; i < n; i++) y[i] = rnd(); return y; };
const add = (dst, src, at = 0, g = 1, wrap = false) => {
  const o = Math.round(at * SR), n = dst.length;
  for (let i = 0; i < src.length; i++) { let k = o + i; if (wrap) k %= n; else if (k >= n) break; dst[k] += src[i] * g; }
};
const shaped = (n, fn) => { const y = new Float64Array(n); for (let i = 0; i < n; i++) y[i] = fn(i / SR); return y; };
const bump = (t, a, b) => (t <= a || t >= b ? 0 : Math.sin(Math.PI * (t - a) / (b - a)) ** 1.4);
const reson = (x, fc, bw) => {
  const r = Math.exp(-Math.PI * bw / SR), c = 2 * r * Math.cos(2 * Math.PI * fc / SR), d = -r * r;
  const y = new Float64Array(x.length); let y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) { const v = (1 - r) * x[i] + c * y1 + d * y2; y2 = y1; y1 = v; y[i] = v; }
  return y;
};
const voiced = (sec, f0fn, formants, ampfn, lpHz = 0) => {
  const n = Math.round(sec * SR), x = new Float64Array(n); let ph = 0;
  for (let i = 0; i < n; i++) { const t = i / SR; ph += f0fn(t) / SR; ph -= Math.floor(ph); x[i] = (1 - 2 * ph) + 0.03 * rnd(); }
  let y = new Float64Array(n);
  for (const [fc, bw, g] of formants) { const r = reson(x, fc, bw); for (let i = 0; i < n; i++) y[i] += r[i] * g; }
  if (lpHz) y = lp(y, lpHz);
  for (let i = 0; i < n; i++) y[i] *= ampfn(i / SR);
  return y;
};
/** seam-free loop from a longer render: the first `xf` seconds are blended with the extra tail (equal power) */
const loopify = (x, xf) => {
  const k = Math.round(xf * SR), n = x.length - k, y = new Float64Array(n);
  for (let i = 0; i < n; i++) y[i] = x[i];
  for (let i = 0; i < k; i++) { const w = i / k; y[i] = x[i] * Math.sin(w * Math.PI / 2) + x[n + i] * Math.cos(w * Math.PI / 2); }
  return y;
};
const peakOf = (x) => { let m = 0; for (const v of x) m = Math.max(m, Math.abs(v)); return m; };
function write(name, x, peak = 0.4, fade = 0.004) {
  const g = peakOf(x) > 0 ? peak / peakOf(x) : 1;
  const n = x.length, f = Math.round(fade * SR);
  const b = Buffer.alloc(44 + n * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) {
    const k = f ? Math.min(1, i / f, (n - 1 - i) / f) : 1;
    b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, x[i] * g * k)) * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(OUT, name + ".wav"), b);
  console.log(name, (n / SR).toFixed(2) + " s", "peak", peak);
}
const VOW = { a: [[800, 110, 1], [1250, 150, 0.5], [2800, 250, 0.2]], o: [[500, 90, 1], [900, 120, 0.4], [2700, 250, 0.1]], i: [[320, 80, 1], [2200, 180, 0.4], [3000, 250, 0.2]], e: [[500, 90, 1], [1900, 160, 0.45], [2700, 250, 0.2]], u: [[350, 80, 1], [800, 110, 0.3], [2600, 250, 0.1]] };

/* ---- chant and classroom ---- */
/* boys_chorus_chant_loop: seven boys sing-song a rhythmic vowel phrase (no words), 8 s, two phrases, soft room tone; loops by circular placement */
reseed("chorus");
{
  const L = 8, x = buf(L);
  const notes = [0, 2, 4, 2, 0, 2, 4, 5];
  const vows = ["a", "o", "a", "e", "a", "o", "i", "u"];
  const beat = L / 16;
  for (let v = 0; v < 7; v++) {
    const base = 255 + v * 17 + 20 * u(), det = 1 + 0.006 * rnd(), vib = 4.5 + u() * 1.5;
    for (let s = 0; s < 16; s++) {
      const st = notes[s % 8] + (s >= 8 ? 2 : 0), f0 = base * 2 ** (st / 12) * det;
      const dur = beat * (s % 8 === 7 ? 1.7 : 0.82), at = s * beat + 0.05 * rnd();
      const note = voiced(dur, (t) => f0 * (1 + 0.012 * Math.sin(2 * Math.PI * vib * t)), VOW[vows[s % 8]], (t) => bump(t, 0, dur) * (0.8 + 0.2 * u()), 4200);
      add(x, note, at < 0 ? at + L : at, 1 / 7, true);
    }
  }
  const room = loopify(lp(noise(Math.round((L + 0.5) * SR)), 700), 0.5);
  const lpx = lp(x, 5000), pk = peakOf(lpx) / (peakOf(room) || 1);
  for (let i = 0; i < x.length; i++) x[i] = lpx[i] + room[i] * pk * 0.08;
  write("boys_chorus_chant_loop", x, 0.22, 0);
}
/* cane_swish: a thin bamboo cane through the air (0.3 s) */
reseed("swish");
{
  const x = buf(0.3), n = noise(x.length);
  add(x, bp(n, 1800, 7000).map((v, i) => v * bump(i / SR, 0.02, 0.26) ** 1.8), 0, 1);
  add(x, bp(n, 600, 2200).map((v, i) => v * bump(i / SR, 0.0, 0.2) * 0.4), 0, 1);
  write("cane_swish", x, 0.3, 0.01);
}
/* cane_crack: a dry bamboo cane snapping across a back (0.35 s) */
reseed("crack");
{
  const x = buf(0.35);
  add(x, hp(noise(x.length), 1800).map((v, i) => v * env(i / SR, 0.0006, 0.012)), 0, 1);
  add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * 1150 * t) * env(t, 0.0008, 0.018)), 0, 0.5);
  add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * 2300 * t) * env(t, 0.0006, 0.01)), 0, 0.3);
  add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * 140 * t) * env(t, 0.002, 0.05)), 0.002, 0.45);
  add(x, bp(noise(x.length), 500, 2500).map((v, i) => v * env(i / SR - 0.006, 0.004, 0.04)), 0, 0.3);
  write("cane_crack", x, 0.45, 0.004);
}
/* rod_tap_desk: a wooden rod tapped twice on a plank desk (0.45 s) */
reseed("rodtap");
{
  const x = buf(0.45);
  for (const [at, g] of [[0.01, 1], [0.2, 0.8]]) {
    add(x, shaped(x.length, (t) => (Math.sin(2 * Math.PI * 420 * t) + 0.5 * Math.sin(2 * Math.PI * 910 * t)) * env(t, 0.0008, 0.022)), at, g);
    add(x, bp(noise(x.length), 800, 4000).map((v, i) => v * env(i / SR, 0.0005, 0.006)), at, 0.5 * g);
  }
  write("rod_tap_desk", x, 0.4, 0.004);
}
/* class_murmur_loop: a classroom of small children murmuring, 8 s, quiet, no words */
reseed("murmur");
{
  const L = 8, x = buf(L), vs = Object.keys(VOW);
  for (let k = 0; k < 120; k++) {
    const dur = 0.07 + 0.13 * u(), f0 = 240 + 200 * u(), vo = VOW[vs[Math.floor(u() * 5) % 5]];
    add(x, voiced(dur, (t) => f0 * (1 + 0.1 * Math.sin(t * 40 + k)), vo, (t) => bump(t, 0, dur), 3800), u() * L, 0.15 + 0.2 * u(), true);
  }
  const bed = loopify(bp(noise(Math.round((L + 0.5) * SR)), 300, 2400), 0.5);
  const slow = shaped(x.length, (t) => 0.7 + 0.3 * Math.sin(2 * Math.PI * t / L * 2));
  const kx = peakOf(x) / (peakOf(bed) || 1);
  for (let i = 0; i < x.length; i++) x[i] = (x[i] + bed[i] * kx * 0.3) * slow[i];
  write("class_murmur_loop", x, 0.18, 0);
}

/* ---- kitchen ---- */
/* rice_simmer_loop: rice bubbling in a pot, lid rattling now and then, 6 s */
reseed("simmer");
{
  const L = 6, x = buf(L);
  for (let k = 0; k < 170; k++) {
    const f = 280 + 600 * u(), d = 0.012 + 0.02 * u();
    add(x, shaped(Math.round(0.08 * SR), (t) => Math.sin(2 * Math.PI * (f + f * 2.2 * t) * t) * env(t, 0.002, d)), u() * L, 0.12 + 0.35 * u(), true);
  }
  for (const at of [1.4, 1.62, 3.9, 4.1, 4.28, 5.2]) add(x, shaped(Math.round(0.1 * SR), (t) => (Math.sin(2 * Math.PI * 2050 * t) + 0.5 * Math.sin(2 * Math.PI * 3180 * t)) * env(t, 0.0006, 0.012)), at, 0.4 + 0.2 * u(), true);
  const hiss = loopify(bp(noise(Math.round((L + 0.5) * SR)), 900, 3600), 0.5);
  const kx = peakOf(x) / (peakOf(hiss) || 1);
  for (let i = 0; i < x.length; i++) x[i] = x[i] + hiss[i] * kx * 0.25;
  write("rice_simmer_loop", x, 0.2, 0);
}
/* ladle_pot_rim: a metal ladle knocked on the pot rim, ringing (0.7 s) */
reseed("ladle");
{
  const x = buf(0.7);
  for (const [f, g, d] of [[1180, 1, 0.16], [1830, 0.6, 0.12], [2750, 0.4, 0.07], [3560, 0.2, 0.05]]) add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * f * t) * env(t, 0.0005, d)), 0, g);
  add(x, hp(noise(x.length), 2500).map((v, i) => v * env(i / SR, 0.0004, 0.004)), 0, 0.5);
  write("ladle_pot_rim", x, 0.35, 0.006);
}
/* chulha_crackle_loop: wood burning in a clay stove, soft pops over a low roar, 6 s */
reseed("chulha");
{
  const L = 6, x = buf(L);
  for (let k = 0; k < 40; k++) {
    const g = 0.2 + 0.8 * u() ** 2, d = 0.003 + 0.012 * u();
    add(x, bp(noise(Math.round(0.06 * SR)), 1000 + 1500 * u(), 5000).map((v, i) => v * env(i / SR, 0.0004, d)), u() * L, g, true);
  }
  const roar = loopify(lp(noise(Math.round((L + 0.5) * SR)), 380), 0.5);
  const kx = peakOf(x) / (peakOf(roar) || 1);
  for (let i = 0; i < x.length; i++) x[i] = x[i] + roar[i] * kx * 0.35;
  write("chulha_crackle_loop", x, 0.2, 0);
}

/* ---- movement and props ---- */
/* bare_feet_earth: two soft bare steps on beaten earth (0.7 s) */
reseed("feet");
{
  const x = buf(0.7);
  for (const [at, g] of [[0.03, 1], [0.38, 0.85]]) {
    add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * (100 - 35 * Math.min(1, t * 9)) * t) * env(t, 0.004, 0.05)), at, 0.8 * g);
    add(x, lp(noise(x.length), 900).map((v, i) => v * env(i / SR, 0.003, 0.04)), at, 0.7 * g);
    add(x, bp(noise(x.length), 2000, 6000).map((v, i) => v * env(i / SR - 0.02, 0.004, 0.03)), at, 0.12 * g);
  }
  write("bare_feet_earth", x, 0.3, 0.008);
}
/* cloth_rustle: a dhoti or chadar shifting (0.7 s) */
reseed("cloth");
{
  const x = buf(0.7), n = bp(noise(x.length), 1200, 6500);
  const slow = lp(noise(x.length), 18).map((v) => Math.abs(v));
  const m = peakOf(slow) || 1;
  for (let i = 0; i < x.length; i++) x[i] = n[i] * (slow[i] / m) ** 1.2 * bump(i / SR, 0, 0.7);
  add(x, lp(noise(x.length), 500).map((v, i) => v * bump(i / SR, 0.05, 0.5) * 0.5 * peakOf(x)), 0, 1);
  write("cloth_rustle", x, 0.22, 0.02);
}
/* door_flap: a bamboo-mat door swung and let fall against the frame (0.6 s) */
reseed("door");
{
  const x = buf(0.6);
  add(x, lp(noise(x.length), 900).map((v, i) => v * bump(i / SR, 0, 0.18) * 0.5), 0, 1);
  add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * (130 - 40 * Math.min(1, t * 10)) * t) * env(t, 0.003, 0.06)), 0.17, 1);
  add(x, bp(noise(x.length), 600, 3000).map((v, i) => v * env(i / SR, 0.002, 0.05)), 0.17, 0.5);
  for (const at of [0.25, 0.3, 0.36]) add(x, bp(noise(x.length), 1500, 4500).map((v, i) => v * env(i / SR, 0.001, 0.012)), at, 0.25);
  write("door_flap", x, 0.35, 0.006);
}
/* register_flip: stiff paper pages of a register turned quickly (0.6 s) */
reseed("register");
{
  const x = buf(0.6);
  for (const [at, g, d] of [[0.02, 1, 0.05], [0.14, 0.7, 0.04], [0.23, 0.55, 0.035], [0.36, 0.35, 0.05]]) {
    add(x, bp(noise(x.length), 1800, 8000).map((v, i) => v * env(i / SR, 0.003, d)), at, g);
  }
  add(x, lp(noise(x.length), 400).map((v, i) => v * env(i / SR, 0.004, 0.03)), 0.02, 0.3);
  write("register_flip", x, 0.25, 0.01);
}
/* umbrella_tap_floor: the ferrule of a pocket umbrella set down on a floor (0.35 s) */
reseed("umbrella");
{
  const x = buf(0.35);
  add(x, shaped(x.length, (t) => (Math.sin(2 * Math.PI * 620 * t) + 0.4 * Math.sin(2 * Math.PI * 1480 * t)) * env(t, 0.0008, 0.03)), 0, 1);
  add(x, hp(noise(x.length), 2000).map((v, i) => v * env(i / SR, 0.0005, 0.006)), 0, 0.4);
  add(x, shaped(x.length, (t) => Math.sin(2 * Math.PI * 110 * t) * env(t, 0.002, 0.05)), 0, 0.4);
  write("umbrella_tap_floor", x, 0.35, 0.004);
}
/* tin_roof_tick_loop: a tin roof ticking as it warms in the sun, very soft, 8 s */
reseed("tin");
{
  const L = 8, x = buf(L);
  for (let k = 0; k < 14; k++) {
    const f = 1500 + 1800 * u(), g = 0.3 + 0.7 * u();
    add(x, shaped(Math.round(0.08 * SR), (t) => (Math.sin(2 * Math.PI * f * t) + 0.4 * Math.sin(2 * Math.PI * f * 1.62 * t)) * env(t, 0.0005, 0.011)), u() * L, g, true);
  }
  write("tin_roof_tick_loop", x, 0.15, 0);
}

/* ---- vocal and animal ---- */
/* child_giggle_burst: a child's giggle, six little pulses falling away (0.9 s) */
reseed("giggle");
{
  const x = buf(0.9);
  for (let k = 0; k < 6; k++) {
    const at = 0.02 + k * 0.12 + 0.01 * rnd(), f = 440 - k * 14;
    add(x, voiced(0.1, (t) => f + 45 * Math.sin(t * 30), [[330, 80, 1], [2300, 220, 0.5]], (t) => bump(t, 0, 0.1) * (1 - k * 0.12)), at, 1);
  }
  write("child_giggle_burst", x, 0.3, 0.01);
}
/* gasp_surprised: a short sharp in-breath of surprise (0.3 s) */
reseed("gasp");
{
  const x = buf(0.3);
  add(x, bp(noise(x.length), 700, 3800).map((v, i) => v * bump(i / SR, 0, 0.24) ** 0.6), 0, 1);
  add(x, voiced(0.1, (t) => 300 + 90 * t / 0.1, [[550, 100, 1], [1600, 200, 0.3]], (t) => bump(t, 0, 0.1) * 0.3, 1600), 0.14, 0.5);
  write("gasp_surprised", x, 0.3, 0.008);
}
/* birds_morning_loop: soft village morning birds, 10 s (PLACEHOLDER: replace with a real recording) */
reseed("birds");
{
  const L = 10, x = buf(L);
  const chirp = (f0, f1, d, m = 0) => shaped(Math.round(d * SR), (t) => Math.sin(2 * Math.PI * (f0 + (f1 - f0) * (t / d)) * t + m * Math.sin(2 * Math.PI * 38 * t)) * bump(t, 0, d));
  for (let k = 0; k < 22; k++) {
    const at = u() * L, f = 2400 + 1800 * u(), g = 0.3 + 0.7 * u(), trill = u() < 0.4;
    const reps = trill ? 3 + Math.floor(u() * 4) : 1 + Math.floor(u() * 2);
    for (let r = 0; r < reps; r++) add(x, chirp(f, f * (0.8 + 0.5 * u()), 0.05 + 0.05 * u(), 3), at + r * 0.11, g, true);
  }
  for (let k = 0; k < 4; k++) { const at = u() * L, f = 1400 + 500 * u(); add(x, chirp(f, f * 1.5, 0.22, 6), at, 0.5, true); add(x, chirp(f * 1.4, f * 1.1, 0.18, 6), at + 0.28, 0.4, true); }
  const air = loopify(bp(noise(Math.round((L + 0.5) * SR)), 400, 2500), 0.5);
  const kx = peakOf(x) / (peakOf(air) || 1);
  for (let i = 0; i < x.length; i++) x[i] = x[i] + air[i] * kx * 0.08;
  write("birds_morning_loop", x, 0.2, 0);
}
/* crow_distant_caw: two far-off crow caws (1.6 s) (PLACEHOLDER) */
reseed("crow");
{
  const x = buf(1.6);
  for (const [at, g] of [[0.05, 1], [0.7, 0.75]]) add(x, voiced(0.42, (t) => 560 - 170 * (t / 0.42), [[800, 150, 1], [1500, 250, 0.6], [2400, 300, 0.2]], (t) => bump(t, 0, 0.42) * (0.8 + 0.2 * Math.sin(2 * Math.PI * 70 * t)), 2600), at, g);
  const d = lp(x, 2200); const y = Float64Array.from(d); for (let i = 5760; i < x.length; i++) y[i] += d[i - 5760] * 0.25;
  write("crow_distant_caw", y, 0.2, 0.02);
}
/* dog_bark_distant: two far barks across fields (1.2 s) (PLACEHOLDER) */
reseed("dog");
{
  const x = buf(1.2);
  for (const [at, g] of [[0.05, 1], [0.5, 0.85]]) {
    add(x, voiced(0.18, (t) => 440 - 130 * (t / 0.18), [[650, 120, 1], [1100, 160, 0.6], [2000, 250, 0.2]], (t) => bump(t, 0, 0.18) * (t < 0.02 ? t / 0.02 : 1)), at, g);
    add(x, bp(noise(x.length), 500, 2500).map((v, i) => v * env(i / SR, 0.002, 0.03)), at, 0.12 * g);
  }
  const d = lp(x, 1800); const y = Float64Array.from(d); for (let i = 7200; i < x.length; i++) y[i] += d[i - 7200] * 0.22;
  write("dog_bark_distant", y, 0.2, 0.01);
}
/* hen_cluck: a hen's staccato "buk-buk-bukaak" (0.8 s) (PLACEHOLDER) */
reseed("hen");
{
  const x = buf(0.8);
  for (const [at, d, f, g] of [[0.03, 0.07, 380, 1], [0.15, 0.07, 400, 0.9], [0.29, 0.28, 330, 1]]) {
    add(x, voiced(d, (t) => f + 120 * Math.sin(Math.PI * t / d) * (d > 0.1 ? 1 : 0.2) + 25 * Math.sin(t * 160), [[900, 140, 1], [1900, 220, 0.5], [3000, 300, 0.15]], (t) => bump(t, 0, d), 3600), at, g);
  }
  write("hen_cluck", x, 0.28, 0.008);
}
