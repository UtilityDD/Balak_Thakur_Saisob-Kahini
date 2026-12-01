/**
 * Ep06OutroLife: the small, quiet life of the Episode 6 outro field (helpers for Scene99Outro only).
 *   Sparrow        a house sparrow that flies down from the right, lands near the crumbs, pecks and hops (all on `f`).
 *   PollenMotes    a few soft golden specks drifting very slowly in the late light (never a burst, never dancing).
 *   Glint          a 4-point soft sparkle that blooms and fades (the lozenge leaving the jar: 2 or 3 of them at most).
 * No swaying foliage here (director note 2026-11-29).
 */
import React from "react";
import { clamp, lerp } from "../../../cinematic/core/anim";

const INK = "#3a2618";
const sm = (t: number) => {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
};
const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

export const Sparrow: React.FC<{
  x: number;
  y: number;
  s?: number;
  f: number;
  /** scene-local frame it leaves the air and lands */
  land: number;
  /** where it comes from (offset from x, y) */
  from?: { dx: number; dy: number };
  face?: 1 | -1;
  seed?: number;
  /** frame it hops away / flies off (optional) */
  leave?: number;
}> = ({ x, y, s = 1, f, land, from = { dx: 260, dy: -300 }, face = 1, seed = 1, leave }) => {
  const flyDur = 26;
  const t0 = land - flyDur;
  if (f < t0) return null;
  const flying = f < land;
  const leaving = leave !== undefined && f >= leave;
  let px = x;
  let py = y;
  let wing = 0;
  let pitch = 0;
  let peck = 0;
  if (flying) {
    const u = (f - t0) / flyDur;
    const e = 1 - Math.pow(1 - u, 2.2);
    px = lerp(x + from.dx, x, e);
    py = lerp(y + from.dy, y, e) - Math.sin(u * Math.PI) * 26 * s;
    wing = Math.sin(f * 1.5 + seed) * (1 - 0.6 * u);
    pitch = lerp(-12, 10, u);
  } else if (leaving) {
    const u = clamp((f - (leave as number)) / 30);
    px = lerp(x, x + from.dx * 0.9, u * u);
    py = lerp(y, y + from.dy, u * u) - Math.sin(Math.min(1, u * 1.6) * Math.PI) * 18 * s;
    wing = Math.sin(f * 1.5 + seed);
    pitch = -14 * u;
  } else {
    const t = f - land;
    // hop every ~40 frames, peck in between
    const per = 38 + Math.floor(hash(seed) * 10);
    const cyc = Math.floor(t / per);
    const ph = t - cyc * per;
    const hopK = ph < 8 ? Math.sin((ph / 8) * Math.PI) : 0;
    py = y - hopK * 7 * s;
    px = x + (cyc % 2 === 0 ? 0 : 1) * face * 5 * s + (hopK > 0 ? face * 2 * (ph / 8) * s : 0);
    // peck: two quick dips after the hop
    const pk = ph > 12 && ph < 30 ? Math.abs(Math.sin(((ph - 12) / 18) * Math.PI * 2)) : 0;
    peck = pk;
    pitch = 4 * peck;
  }
  const flap = flying || leaving ? wing : 0;
  const headDip = peck * 7;
  return (
    <g transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) scale(${(s * face).toFixed(3)} ${s.toFixed(3)}) rotate(${pitch.toFixed(2)})`} pointerEvents="none">
      {!flying && !leaving && <ellipse cx={0} cy={1} rx={10} ry={2.2} fill="#000" opacity={0.18} />}
      {/* legs */}
      {!flying && !leaving && (
        <g stroke="#8a6a50" strokeWidth={0.9} strokeLinecap="round">
          <path d="M -1 -3 L -2 0.5 M 2 -3 L 3 0.5" />
        </g>
      )}
      {/* tail */}
      <path d="M -8 -8 L -17 -9.5 L -16 -6 L -8 -5 Z" fill="#6a4a2e" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
      {/* far wing when flying */}
      {(flying || leaving) && <path d={`M -2 -10 C -6 ${-22 - 8 * flap} 6 ${-24 - 8 * flap} 10 -12 Z`} fill="#8a6a45" stroke={INK} strokeWidth={0.6} opacity={0.8} />}
      {/* body */}
      <ellipse cx={0} cy={-7} rx={10} ry={6.6} fill="#9a7650" stroke={INK} strokeWidth={0.7} />
      <path d="M -6 -4 C -2 0 6 0 9 -5 C 6 -2 -2 -2.4 -6 -4 Z" fill="#e6d8b8" />
      <path d="M -8 -9 C -3 -14 4 -12 6 -8 C 1 -9 -3 -8 -8 -9 Z" fill="#6a4a2e" stroke={INK} strokeWidth={0.5} />
      {/* head */}
      <g transform={`translate(0 ${headDip.toFixed(2)})`}>
        <circle cx={8} cy={-12} r={4.7} fill="#a98260" stroke={INK} strokeWidth={0.7} />
        <path d="M 4 -14 C 6 -18 11 -17 12.5 -13 C 9 -15 6 -14.6 4 -14 Z" fill="#7a4a2a" />
        <circle cx={9.8} cy={-11} r={1.9} fill="#eadfc4" opacity={0.9} />
        <path d="M 8.6 -9.6 C 10 -8.2 11.4 -8.6 11.8 -10" fill="#2e2018" opacity={0.8} />
        <circle cx={9.6} cy={-12.6} r={0.85} fill="#1a110a" />
        <path d="M 12.4 -12.2 L 16 -11.2 L 12.4 -10.4 Z" fill="#d3a25a" stroke={INK} strokeWidth={0.4} strokeLinejoin="round" />
      </g>
      {/* near wing */}
      <path d={flying || leaving ? `M -3 -9 C -8 ${-20 + 9 * flap} 7 ${-22 + 9 * flap} 9 -10 Z` : "M -5 -9 C -2 -5 5 -5 8 -8 C 4 -11 -2 -11 -5 -9 Z"} fill="#7b5636" stroke={INK} strokeWidth={0.6} strokeLinejoin="round" />
    </g>
  );
};

export const PollenMotes: React.FC<{ f: number; k: number; region: { x: number; y: number; w: number; h: number }; count?: number }> = ({ f, k, region, count = 16 }) => {
  if (k <= 0.01) return null;
  return (
    <g pointerEvents="none">
      {Array.from({ length: count }, (_, i) => {
        const h1 = hash(i + 1);
        const h2 = hash(i + 41);
        const h3 = hash(i + 91);
        const per = 520 + h1 * 380;
        const t = (f * (0.35 + 0.4 * h2) + i * 211) % per;
        const u = t / per;
        const x = region.x + h1 * region.w + Math.sin(t * 0.012 + i) * 38 + u * 46;
        const y = region.y + (h2 * region.h - u * 120 + region.h) % region.h + Math.sin(t * 0.017 + i * 2) * 10;
        const a = Math.sin(u * Math.PI) * (0.28 + 0.4 * h3) * k;
        const r = 1.3 + h3 * 2;
        return (
          <g key={i}>
            <circle cx={x} cy={y} r={r * 3.2} fill="#ffe2a0" opacity={a * 0.18} />
            <circle cx={x} cy={y} r={r} fill="#fff1c8" opacity={a} />
          </g>
        );
      })}
    </g>
  );
};

/** A soft four-point glint: blooms over `dur` frames from `start`, then fades. Never a burst. */
export const Glint: React.FC<{ x: number; y: number; f: number; start: number; dur?: number; s?: number; tone?: string }> = ({ x, y, f, start, dur = 16, s = 1, tone = "#fff6d6" }) => {
  const u = (f - start) / dur;
  if (u <= 0 || u >= 1) return null;
  const a = Math.sin(u * Math.PI);
  const r = (7 + 5 * a) * s;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(u * 24).toFixed(1)})`} opacity={0.9 * a} pointerEvents="none">
      <circle r={r * 0.9} fill={tone} opacity={0.22} />
      <path d={`M 0 ${-r} Q 1 -1 ${r * 0.8} 0 Q 1 1 0 ${r} Q -1 1 ${-r * 0.8} 0 Q -1 -1 0 ${-r} Z`} fill={tone} />
    </g>
  );
};
