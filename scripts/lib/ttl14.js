"use strict";
/**
 * TTL-14 caption splitting shared by scripts/build_ep06g_timing.js and scripts/check_ep06g_lines.js (one truth, so the
 * checker fails exactly when the generator would warn). Same algorithm as scripts/build_ep05g_timing.js.
 *
 * A line's text is split at its `<short pause>` marks; a piece longer than `maxChars` is split again at the best natural
 * break: danda / ! / ? first, then a dash, then a comma, then a word boundary, the split closest to the middle.
 */

const clen = (s) => Array.from(s).length;
const CLOSERS = new Set(["'", "’", '"', "”", ")"]);
const PAUSE_UNITS = 5; // a <short pause> (about 0.45 s) in characters of speech

/** Candidate break positions (index after which to cut) with priorities: 3 sentence end, 2 dash, 1 comma, 0 space. */
const breakCandidates = (chars) => {
  const out = [];
  for (let i = 0; i < chars.length - 1; i++) {
    const c = chars[i];
    let pri = -1;
    if (c === "।" || c === "!" || c === "?") pri = 3;
    else if (c === "—" || c === "–") pri = 2;
    else if (c === "," || c === ";" || c === ":") pri = 1;
    else if (c === " ") pri = 0;
    if (pri < 0) continue;
    // keep "?!" / "!'" together: cut after the last of a run of punctuation and closing quotes
    let j = i;
    if (pri > 0) {
      while (j + 1 < chars.length && (chars[j + 1] === "!" || chars[j + 1] === "?" || CLOSERS.has(chars[j + 1]))) j++;
    }
    out.push({ at: pri === 0 ? i : j + 1, pri, punctGap: pri === 3 ? 2 : pri >= 1 ? 1 : 0 });
  }
  return out;
};

/** Split one string into pieces of at most `max` characters at the best natural breaks. */
const splitPiece = (text, max) => {
  const t = text.trim();
  if (clen(t) <= max) return [{ text: t, gapUnits: 0 }];
  const chars = Array.from(t);
  const cands = breakCandidates(chars)
    .map((c) => {
      const left = chars.slice(0, c.at).join("").trim();
      const right = chars.slice(c.at).join("").trim();
      return { ...c, left, right, ll: clen(left), rl: clen(right) };
    })
    .filter((c) => c.ll >= 4 && c.rl >= 4);
  if (!cands.length) return [{ text: t, gapUnits: 0 }];
  const mid = chars.length / 2;
  const fits = cands.filter((c) => c.ll <= max && c.rl <= max);
  const pool = fits.length ? fits : cands;
  const best = pool.reduce((a, b) => {
    if (b.pri !== a.pri) {
      // a stronger break wins unless it is badly unbalanced (one side under a quarter of the line)
      const bal = (c) => Math.min(c.ll, c.rl) / chars.length;
      if (b.pri > a.pri && bal(b) >= 0.22) return b;
      if (a.pri > b.pri && bal(a) >= 0.22) return a;
    }
    return Math.abs(b.at - mid) < Math.abs(a.at - mid) ? b : a;
  });
  const L = splitPiece(best.left, max);
  const R = splitPiece(best.right, max);
  R[0].gapUnits = best.punctGap;
  return [...L, ...R];
};

/** Pieces of a line's text, each with the speech-time weight of the gap before it. */
const piecesOfLine = (text, cap) => {
  const parts = text
    .split(cap.pauseMarker)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  const out = [];
  parts.forEach((p, i) => {
    const sub = splitPiece(p, cap.maxChars);
    sub[0].gapUnits = i === 0 ? 0 : PAUSE_UNITS;
    out.push(...sub);
  });
  return out;
};

module.exports = { clen, splitPiece, piecesOfLine, PAUSE_UNITS };
