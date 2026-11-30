import React from "react";
import { noise1 } from "../../../cinematic/core/anim";
import type { PropRenderer } from "../../../cinematic/rig/Puppet";

/**
 * S02_Props: ink-style SVG props for Ghibli Episode 7 scene 02 (the kitchen and the school). Everything a hand touches is
 * drawn here (never a painted image) and placed from the hand's own target every frame, so nothing floats.
 * Figure-space groups: a prop group is drawn with `translate(x y) scale(s)` of the figure that uses it, so its units are
 * the figure's units (ground y = 0, up is negative).
 */

export const INK = "#3A2618";
const CLAY = "#b9825a";
const CLAY_DK = "#8f5c3c";
const CLAY_LT = "#d3a278";
const SOOT = "#2a1c14";
const BRASS = "#d1a23e";
const BRASS_DK = "#8d6a1e";
const BRASS_LT = "#f2d27a";
const WOOD = "#9a6a3c";
const WOOD_DK = "#6e4824";

/** Where things are in the hearth's own units (figure units of Biru, ground 0). Shared by the scene's hand targets. */
export const HEARTH = {
  x: 128,
  topY: -108, // the chulha's top surface (pot seat)
  potH: 84,
  rimY: -192, // centre of the pot's mouth
  rimRx: 38,
  rimRy: 9,
};

/** The ladle's stir: tip position inside the pot mouth at frame f (figure units) and the grip the hand holds. */
export const ladleAt = (f: number, start: number, period = 44, radius = 15) => {
  const live = f >= start ? 1 : 0;
  const th = ((f - start) / period) * Math.PI * 2;
  const tip = { x: HEARTH.x + live * radius * Math.cos(th) + (1 - live) * 6, y: HEARTH.rimY + 6 + live * 3.6 * Math.sin(th) };
  const dir = { x: -0.5, y: -0.866 };
  const L = 112;
  const grip = { x: tip.x + dir.x * L, y: tip.y + dir.y * L };
  const end = { x: tip.x + dir.x * L * 1.28, y: tip.y + dir.y * L * 1.28 };
  return { tip, grip, end, th };
};

/** The clay chulha (a built mud hearth with a fire mouth), drawn in figure units, base on the ground. */
export const Chulha: React.FC<{ f: number; lit?: number }> = ({ f, lit = 1 }) => {
  const x = HEARTH.x;
  const flick = 0.7 + 0.3 * noise1(f * 0.21, 4) + 0.12 * Math.sin(f * 0.9);
  return (
    <g>
      <ellipse cx={x} cy={2} rx={92} ry={13} fill="#1c120a" opacity={0.26} />
      {/* body */}
      <path d={`M ${x - 66} 0 C ${x - 74} -40, ${x - 62} -88, ${x - 52} ${HEARTH.topY} L ${x + 52} ${HEARTH.topY} C ${x + 62} -88, ${x + 74} -40, ${x + 66} 0 Z`} fill={CLAY} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <path d={`M ${x - 62} -30 C ${x - 66} -56, ${x - 58} -86, ${x - 50} -100 L ${x - 30} -104 C ${x - 40} -78, ${x - 44} -50, ${x - 40} -20 Z`} fill={CLAY_LT} opacity={0.5} />
      <path d={`M ${x + 40} -20 C ${x + 48} -50, ${x + 52} -80, ${x + 48} -100 L ${x + 56} -98 C ${x + 64} -80, ${x + 70} -40, ${x + 62} -4 Z`} fill={CLAY_DK} opacity={0.5} />
      {/* top rim */}
      <ellipse cx={x} cy={HEARTH.topY} rx={54} ry={9} fill={CLAY_LT} stroke={INK} strokeWidth={1.8} />
      <ellipse cx={x} cy={HEARTH.topY} rx={40} ry={6} fill={CLAY_DK} opacity={0.6} />
      {/* fire mouth */}
      <path d={`M ${x - 24} -2 C ${x - 26} -34, ${x - 14} -52, ${x} -54 C ${x + 14} -52, ${x + 26} -34, ${x + 24} -2 Z`} fill={SOOT} stroke={INK} strokeWidth={1.8} />
      <ellipse cx={x} cy={-16} rx={17 * flick * lit} ry={19 * flick * lit} fill="#f2a23a" opacity={0.85 * lit} />
      <ellipse cx={x} cy={-12} rx={9 * flick * lit} ry={12 * flick * lit} fill="#ffe29a" opacity={0.9 * lit} />
      {/* glowing sticks at the mouth */}
      <rect x={x - 30} y={-6} width={26} height={5} rx={2} fill={WOOD_DK} stroke={INK} strokeWidth={1.2} transform={`rotate(-8 ${x - 20} -4)`} />
      <rect x={x + 8} y={-8} width={26} height={5} rx={2} fill={WOOD} stroke={INK} strokeWidth={1.2} transform={`rotate(10 ${x + 20} -6)`} />
      {/* smoke-blackened lip */}
      <path d={`M ${x - 28} -52 C ${x - 14} -66, ${x + 14} -66, ${x + 28} -52`} fill="none" stroke={SOOT} strokeWidth={5} opacity={0.35} strokeLinecap="round" />
    </g>
  );
};

/** The rice handi on the chulha: round clay-and-soot pot, rim, two lugs; steam above it (the steam moves on `lf`). */
export const Handi: React.FC<{ lf: number; steam?: number }> = ({ lf, steam = 1 }) => {
  const x = HEARTH.x;
  const base = HEARTH.topY;
  const top = HEARTH.rimY;
  const wisps = [0, 1, 2, 3].map((i) => {
    const t = ((lf * 0.9 + i * 22) % 88) / 88;
    const wx = x + (i - 1.5) * 15 + Math.sin(t * 5 + i * 1.7) * 7;
    const wy = top - 10 - t * 96;
    return { wx, wy, o: (1 - t) * Math.min(1, t * 6) * 0.5 * steam, r: 8 + t * 14 };
  });
  return (
    <g>
      {/* belly */}
      <path d={`M ${x - 40} ${top + 8} C ${x - 58} ${top + 30}, ${x - 54} ${base - 12}, ${x - 30} ${base} L ${x + 30} ${base} C ${x + 54} ${base - 12}, ${x + 58} ${top + 30}, ${x + 40} ${top + 8} Z`} fill="#8a5a3a" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <path d={`M ${x - 36} ${top + 14} C ${x - 50} ${top + 36}, ${x - 46} ${base - 16}, ${x - 28} ${base - 4} L ${x - 14} ${base - 4} C ${x - 32} ${base - 30}, ${x - 32} ${top + 34}, ${x - 24} ${top + 14} Z`} fill="#b27a52" opacity={0.55} />
      <path d={`M ${x + 22} ${top + 14} C ${x + 44} ${top + 40}, ${x + 40} ${base - 18}, ${x + 24} ${base - 4} L ${x + 34} ${base - 4} C ${x + 52} ${base - 18}, ${x + 56} ${top + 34}, ${x + 40} ${top + 10} Z`} fill={SOOT} opacity={0.4} />
      {/* soot kiss at the base */}
      <path d={`M ${x - 30} ${base} C ${x - 40} ${base - 14}, ${x + 40} ${base - 14}, ${x + 30} ${base} Z`} fill={SOOT} opacity={0.45} />
      {/* lugs */}
      <path d={`M ${x - 52} ${top + 24} q -14 -2 -12 10 q 2 8 12 4`} fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
      <path d={`M ${x + 52} ${top + 24} q 14 -2 12 10 q -2 8 -12 4`} fill="none" stroke={INK} strokeWidth={4.2} strokeLinecap="round" />
      {/* mouth */}
      <ellipse cx={x} cy={top + 6} rx={HEARTH.rimRx + 4} ry={HEARTH.rimRy + 1} fill="#a56d46" stroke={INK} strokeWidth={2} />
      <ellipse cx={x} cy={top + 7} rx={HEARTH.rimRx - 3} ry={HEARTH.rimRy - 2} fill="#e8dcc0" stroke={INK} strokeWidth={1.2} />
      {/* rice, a touch of boil */}
      {[-18, -6, 8, 20].map((dx, i) => (
        <ellipse key={i} cx={x + dx} cy={top + 6 + (i % 2) * 1.6} rx={3.4} ry={1.4} fill="#fffaf0" opacity={0.9} />
      ))}
      {/* steam */}
      {wisps.map((w, i) => (
        <ellipse key={i} cx={w.wx} cy={w.wy} rx={w.r} ry={w.r * 0.8} fill="#fff6e6" opacity={w.o} />
      ))}
    </g>
  );
};

/** The ladle: a long wooden handle from the tip in the pot through the hand's grip, and its round bowl at the tip. */
export const Ladle: React.FC<{ tip: { x: number; y: number }; end: { x: number; y: number } }> = ({ tip, end }) => {
  const dx = end.x - tip.x;
  const dy = end.y - tip.y;
  const a = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <g>
      <line x1={tip.x} y1={tip.y} x2={end.x} y2={end.y} stroke={INK} strokeWidth={7.6} strokeLinecap="round" />
      <line x1={tip.x} y1={tip.y} x2={end.x} y2={end.y} stroke={WOOD} strokeWidth={5} strokeLinecap="round" />
      <line x1={tip.x + dx * 0.1} y1={tip.y + dy * 0.1} x2={end.x - dx * 0.08} y2={end.y - dy * 0.08} stroke="#c28d58" strokeWidth={1.6} strokeLinecap="round" opacity={0.7} />
      <g transform={`translate(${tip.x} ${tip.y}) rotate(${a})`}>
        <ellipse cx={-4} cy={0} rx={11} ry={8} fill={WOOD_DK} stroke={INK} strokeWidth={1.6} />
      </g>
    </g>
  );
};

/** A small stack of brass pots and a lota. Static furniture; origin is the ground centre. */
export const BrassPots: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={52} ry={8} fill="#1c120a" opacity={0.26} />
    <g>
      <path d="M -40 0 C -46 -22, -36 -40, -22 -42 L -8 -42 C 6 -40, 16 -22, 10 0 Z" fill={BRASS} stroke={INK} strokeWidth={1.8} />
      <path d="M -34 -4 C -38 -20, -30 -34, -20 -37 L -14 -37 C -26 -30, -30 -16, -26 -4 Z" fill={BRASS_LT} opacity={0.7} />
      <ellipse cx={-15} cy={-42} rx={13} ry={3.4} fill={BRASS_DK} stroke={INK} strokeWidth={1.4} />
    </g>
    <g>
      <path d="M 16 0 C 12 -16, 18 -30, 30 -34 L 38 -34 C 50 -30, 54 -16, 50 0 Z" fill={BRASS} stroke={INK} strokeWidth={1.8} />
      <path d="M 22 -4 C 20 -16, 24 -26, 32 -30 L 36 -30 C 28 -24, 26 -14, 28 -4 Z" fill={BRASS_LT} opacity={0.7} />
      <path d="M 28 -34 L 28 -52 C 28 -58, 40 -58, 40 -52 L 40 -34" fill={BRASS} stroke={INK} strokeWidth={1.6} />
    </g>
  </g>
);

/** The pandit's cane (a thin bamboo kanchi): hangs from the hand, kept near-vertical in the world by the hand's rotation. */
export const caneProp = (tilt: (f: number) => number, len = 175): PropRenderer => ({ f, worldRot, scale }) => {
  const u = 1.9 * scale;
  return (
    <g transform={`rotate(${-worldRot + tilt(f)})`}>
      <g transform={`scale(${u / 2})`}>
        <line x1={0} y1={-14} x2={0} y2={len} stroke={INK} strokeWidth={5.4} strokeLinecap="round" />
        <line x1={0} y1={-14} x2={0} y2={len} stroke="#b08a3e" strokeWidth={3.2} strokeLinecap="round" />
        {[30, 78, 124].map((y) => (
          <line key={y} x1={-3.4} y1={y} x2={3.4} y2={y} stroke={INK} strokeWidth={1.6} />
        ))}
        <line x1={-0.8} y1={-8} x2={-0.8} y2={len - 6} stroke="#e9cf8a" strokeWidth={1} opacity={0.7} />
      </g>
    </g>
  );
};

/** A small bundle of firewood and a coil of dry leaves (fuel for the chulha). Origin: ground centre. */
export const Firewood: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={42} ry={7} fill="#1c120a" opacity={0.24} />
    {[
      [-26, -8, 52, -4],
      [-24, -14, 50, 2],
      [-28, -20, 54, -2],
    ].map(([x0, y0, w, r], i) => (
      <g key={i} transform={`rotate(${r} ${x0 + w / 2} ${y0})`}>
        <rect x={x0} y={y0 - 4} width={w} height={8} rx={4} fill={i % 2 ? WOOD : WOOD_DK} stroke={INK} strokeWidth={1.4} />
        <ellipse cx={x0 + w} cy={y0} rx={2.6} ry={4} fill="#d9b47a" stroke={INK} strokeWidth={1} />
      </g>
    ))}
    <path d="M -14 -26 C -4 -34, 8 -34, 18 -26" stroke="#6a8a3a" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);
