import React from "react";
import { S03_INK } from "./S03_Props";

/**
 * S03_Pupils: Scene 03's own painted back rows (Ep07PupilFillers only offers closed or lowered eyes). Every pupil has OPEN eyes
 * that look toward `gazeX(f)` (the current speaker), a head that turns a few px toward that speaker, blinks and breathing on the
 * life clock with a per-pupil phase, and reaction channels from `state(f, i)`: writing (head and eyes down), a smile, an
 * amazed look, a stifled-giggle shake. Seated cross-legged boys seen three-quarter, a seated boy is about 175 px tall at s = 1.
 */

export interface PupilSpec {
  x: number;
  y: number;
  s: number;
  skin: string;
  hair: string;
  top?: string;
  seed: number;
  /** 0 cropped, 1 tousled, 2 parted */
  hairStyle?: 0 | 1 | 2;
}

export interface PupilState {
  /** 0..1 head and eyes down (writing) */
  down: number;
  /** 0..1 smile */
  smile: number;
  /** 0..1 amazed (brows up, eyes wide) */
  amaze: number;
  /** 0..1 stifled giggle: shoulders and head shake */
  shake: number;
  /** 0..1 hold still (the held breath of P7) */
  hold: number;
}

const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = (v: number) => Math.max(0, Math.min(255, Math.round(v * k)));
  return `rgb(${c((n >> 16) & 255)},${c((n >> 8) & 255)},${c(n & 255)})`;
};

const Pupil: React.FC<{ p: PupilSpec; f: number; gaze: number; st: PupilState }> = ({ p, f, gaze, st }) => {
  const seed = p.seed;
  const period = 78 + ((seed * 13) % 57);
  const bt = (f + seed * 37) % period;
  const blink = bt < 5 ? Math.sin((bt / 5) * Math.PI) : 0;
  const dx = Math.max(-1, Math.min(1, (gaze - p.x) / 420));
  const hold = st.hold;
  const wander = (1 - hold) * 0.35 * Math.sin(f * 0.04 + seed * 1.9);
  const look = dx * (1 - st.down) + wander * (1 - st.down);
  const breath = 1.2 * Math.sin(f * 0.07 + seed * 2.3) * (1 - 0.5 * hold);
  const shk = st.shake * Math.abs(Math.sin(f * 0.85 + seed * 2));
  const headX = look * 5;
  const nod = 11 * st.down + 1.5 * Math.sin(f * 0.031 + seed) * (1 - hold) - 3 * st.amaze;
  const tilt = 4 * Math.sin(f * 0.023 + seed * 1.3) * (1 - hold) * (1 - st.down) + 5 * st.shake * Math.sin(f * 0.8 + seed);
  const top = p.top;
  const skinS = shade(p.skin, 0.8);
  const eyeY = -128 + nod * 0.55;
  const lid = Math.max(blink, 0.35 * st.down);
  const eyeRy = 4.6 * (1 - lid) * (1 + 0.25 * st.amaze);
  const sm = 0.3 + 0.7 * st.smile;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>
      <ellipse cx={0} cy={4} rx={66} ry={13} fill="#2a1a10" opacity={0.2} />
      {/* crossed legs under a white dhoti */}
      <path d="M -58 0 Q -62 -22 -30 -30 L 34 -30 Q 62 -22 58 0 Q 0 12 -58 0 Z" fill="#f4eedd" stroke={S03_INK} strokeWidth={1.3} />
      <path d="M -30 -8 Q 0 -2 30 -8" stroke="#cfc3a6" strokeWidth={1.2} fill="none" />
      {/* torso */}
      <g transform={`translate(0 ${(-breath * 0.5 - 30 * 0).toFixed(2)})`}>
        <path d={`M -27 -28 Q -31 -78 -20 -98 L 20 -98 Q 31 -78 27 -28 Z`} fill={top ?? p.skin} stroke={S03_INK} strokeWidth={1.3} />
        <path d="M -22 -36 Q -26 -68 -17 -92" stroke={top ? shade(top, 0.78) : skinS} strokeWidth={5} fill="none" opacity={0.5} />
        {/* arms folded in the lap */}
        <path d="M -24 -80 Q -34 -52 -14 -38 Q 4 -34 8 -42" stroke={p.skin} strokeWidth={9} strokeLinecap="round" fill="none" />
        <path d="M 24 -80 Q 32 -52 14 -38" stroke={skinS} strokeWidth={8} strokeLinecap="round" fill="none" />
      </g>
      {/* neck and head */}
      <g transform={`translate(${headX.toFixed(2)} ${(nod * 0.35 - shk * 1.6).toFixed(2)}) rotate(${tilt.toFixed(2)} 0 -100)`}>
        <rect x={-7} y={-106} width={14} height={14} fill={skinS} />
        <ellipse cx={-26} cy={-124} rx={5} ry={7} fill={p.skin} stroke={S03_INK} strokeWidth={0.9} />
        <ellipse cx={26} cy={-124} rx={5} ry={7} fill={p.skin} stroke={S03_INK} strokeWidth={0.9} />
        <ellipse cx={0} cy={-126} rx={27} ry={30} fill={p.skin} stroke={S03_INK} strokeWidth={1.4} />
        {/* hair */}
        {p.hairStyle === 1 ? (
          <path d="M -29 -128 Q -32 -160 -6 -158 Q 4 -166 16 -158 Q 34 -156 29 -128 Q 22 -146 0 -146 Q -22 -146 -29 -128 Z" fill={p.hair} stroke={S03_INK} strokeWidth={1} />
        ) : p.hairStyle === 2 ? (
          <path d="M -29 -126 Q -30 -158 0 -157 Q 30 -158 29 -126 Q 20 -146 -4 -146 Q -22 -142 -29 -126 Z" fill={p.hair} stroke={S03_INK} strokeWidth={1} />
        ) : (
          <path d="M -28 -128 Q -28 -156 0 -156 Q 28 -156 28 -128 Q 18 -144 0 -144 Q -18 -144 -28 -128 Z" fill={p.hair} stroke={S03_INK} strokeWidth={1} />
        )}
        {/* eyes: open, gaze to the speaker, blink on the life clock */}
        {[-10, 10].map((ex) => (
          <g key={ex} transform={`translate(${ex + look * 2} ${eyeY + 2})`}>
            <ellipse cx={0} cy={0} rx={5.6} ry={Math.max(0.5, eyeRy)} fill="#fbf6ea" stroke={S03_INK} strokeWidth={0.8} />
            {eyeRy > 1.5 && <circle cx={look * 2.6} cy={0.6 + 1.2 * st.down} r={2.7} fill="#1a100c" />}
            <path d={`M -6.5 ${(-6.4 - 2.4 * st.amaze).toFixed(1)} Q 0 ${(-9.4 - 2.6 * st.amaze).toFixed(1)} 6.5 ${(-6.4 - 2.4 * st.amaze).toFixed(1)}`} stroke={p.hair} strokeWidth={1.5} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <path d="M 1 -118 Q 5 -112 1 -110" stroke={skinS} strokeWidth={1.2} fill="none" />
        {/* mouth: small, a smile when amused or amazed */}
        <path d={`M -7 ${-100 - 1 * st.smile} Q 0 ${-100 + 4 * sm + 2 * st.amaze} 7 ${-100 - 1 * st.smile}`} stroke="#7a3a30" strokeWidth={1.7} fill="none" strokeLinecap="round" />
        {st.amaze > 0.4 && <ellipse cx={0} cy={-98} rx={3.4} ry={3.6 * st.amaze} fill="#5a2a24" />}
      </g>
    </g>
  );
};

export const S03Pupils: React.FC<{ pupils: readonly PupilSpec[]; f: number; gazeX: number; state: (f: number, i: number) => PupilState }> = ({ pupils, f, gazeX, state }) => (
  <g pointerEvents="none">
    {pupils.map((p, i) => (
      <Pupil key={i} p={p} f={f} gaze={gazeX} st={state(f, i)} />
    ))}
  </g>
);

const SK = ["#b97a52", "#c58a5c", "#a9714a", "#d2a070", "#ad7048", "#c99668"];
const HR = ["#150e0c", "#1a1211", "#2a1c14"];
const TP = [undefined, "#5f7f9e", undefined, "#b0674a", "#c9b07a", undefined, "#6f8d6a"];
const mk = (n: number, x0: number, dx: number, y: number, s: number, seed0: number): PupilSpec[] =>
  Array.from({ length: n }, (_, i) => ({
    x: x0 + i * dx,
    y,
    s,
    skin: SK[(i + seed0) % SK.length],
    hair: HR[(i * 2 + seed0) % HR.length],
    top: TP[(i + seed0 * 2) % TP.length],
    seed: seed0 * 10 + i,
    hairStyle: ((i + seed0) % 3) as 0 | 1 | 2,
  }));

/** Class 3 on the macha, class 2 on the set-in posts, and one extra boy at the front-left edge of class 1. */
export const S03_ROWS: PupilSpec[] = [...mk(6, 600, 118, 830, 0.6, 3), ...mk(6, 540, 128, 890, 0.7, 5), ...mk(1, 470, 0, 945, 0.8, 7)];
