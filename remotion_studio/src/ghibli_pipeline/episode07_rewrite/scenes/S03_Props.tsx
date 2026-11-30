import React from "react";
import { BN_FONT } from "../../../cinematic/fonts";
import type { PropRenderer } from "../../../cinematic/rig/Puppet";

/**
 * S03_Props: ink-style SVG props for Scene 03 `03_inspector_visit_and_birth_date` (Ghibli Episode 7 rewrite).
 * Everything a hand touches is drawn here (never a painted image): the Inspector's umbrella (closed, then opened as he
 * leaves), the pupils' and Labababu's slates, the folded notice, the kaviraj fish plate (20 -> 4 fish) with the milk
 * bowl, banana and radish, the debdaru leaf garlands, the bamboo cane on its peg, the oil lamp, the bamboo macha bench
 * and the pandit's register. Thin warm ink (#3A2618), flat watercolour fills, no hard black outlines.
 * Plants and garlands STAND STILL (no sway clocks): only the lamp flame and creatures move.
 */

export const S03_INK = "#3A2618";
const IW = 1.5;

/* ------------------------------------------------------------------ */
/* Hand-held renderers (Puppet `props`)                                */
/* ------------------------------------------------------------------ */

/** The Inspector's black cloth umbrella. Closed: hangs from the fist (crook up, tip toward the ground), kept hanging
 *  vertical in the world. `openAt(f)` 0..1 opens the canopy above the fist (the parting prop). */
export const makeUmbrellaInHand =
  (openAt: (f: number) => number = () => 0): PropRenderer =>
  ({ f, worldRot, side, scale }) => {
    const o = Math.min(1, Math.max(0, openAt(f)));
    const rot = -worldRot * 0.92 + side * 3;
    return (
      <g transform={`scale(${scale}) rotate(${rot.toFixed(2)})`}>
        {/* shaft and ferrule */}
        <path d="M 0 -4 L 0 150" stroke="#2a2018" strokeWidth={3.2} strokeLinecap="round" />
        {o < 0.5 && (
          <g opacity={1 - o * 2}>
            {/* closed cloth, tapering to the tip, with a tie band */}
            <path d="M -4 18 C -13 52 -15 92 -3 140 L 3 140 C 15 92 13 52 4 18 Z" fill="#2c2623" stroke={S03_INK} strokeWidth={IW * 0.7} />
            <path d="M -9 70 Q 0 74 9 70" stroke="#8a7a5a" strokeWidth={2} fill="none" />
            <path d="M -6 30 Q -9 70 -4 120" stroke="#5a4e46" strokeWidth={1.2} fill="none" opacity={0.7} />
          </g>
        )}
        {o > 0.02 && (
          <g opacity={Math.min(1, o * 2)}>
            {/* the open canopy: a dome above the fist */}
            <path
              d={`M ${(-78 * o).toFixed(1)} -34 Q ${(-60 * o).toFixed(1)} ${(-34 - 62 * o).toFixed(1)} 0 ${(-34 - 70 * o).toFixed(1)} Q ${(60 * o).toFixed(1)} ${(-34 - 62 * o).toFixed(1)} ${(78 * o).toFixed(1)} -34 Q ${(52 * o).toFixed(1)} -28 ${(26 * o).toFixed(1)} -34 Q 0 -27 ${(-26 * o).toFixed(1)} -34 Q ${(-52 * o).toFixed(1)} -28 ${(-78 * o).toFixed(1)} -34 Z`}
              fill="#2c2623"
              stroke={S03_INK}
              strokeWidth={IW * 0.8}
            />
            {[-0.6, -0.2, 0.2, 0.6].map((k) => (
              <path key={k} d={`M 0 ${(-34 - 70 * o).toFixed(1)} L ${(78 * o * k * 1.25).toFixed(1)} -33`} stroke="#6a5c52" strokeWidth={1} opacity={0.6} />
            ))}
            <path d={`M ${(-40 * o).toFixed(1)} ${(-34 - 46 * o).toFixed(1)} Q ${(-18 * o).toFixed(1)} ${(-34 - 62 * o).toFixed(1)} ${(8 * o).toFixed(1)} ${(-34 - 66 * o).toFixed(1)}`} stroke="#8d7d70" strokeWidth={2} fill="none" opacity={0.45} />
          </g>
        )}
        {/* crook handle, in the fingers */}
        <path d="M 0 6 L 0 -8 Q 0 -20 -9 -20 Q -15 -20 -15 -13" stroke="#6a4a2a" strokeWidth={4.2} strokeLinecap="round" fill="none" />
      </g>
    );
  };

/** A slate (in a wooden frame) held by a pupil or by Labababu. `text` is written in white chalk. */
export const makeSlateInHand = (text = "অ আ ক খ", tilt = 0): PropRenderer =>
  ({ worldRot, side, scale }) => (
    <g transform={`scale(${scale}) rotate(${(-worldRot * 0.55 + tilt).toFixed(1)})`}>
      <S03SlateArt x={0} y={14} w={50} h={38} text={text} side={side} />
    </g>
  );

export const S03SlateArt: React.FC<{ x: number; y: number; w?: number; h?: number; text?: string; side?: number }> = ({ x, y, w = 50, h = 38, text = "অ আ", side = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={3} fill="#6b4a2a" stroke={S03_INK} strokeWidth={IW * 0.8} />
    <rect x={-w / 2 + 4} y={-h / 2 + 4} width={w - 8} height={h - 8} rx={1.5} fill="#38413a" />
    <text x={0} y={h * 0.16} textAnchor="middle" fontFamily={`${BN_FONT}, sans-serif`} fontSize={h * 0.42} fill="#f4efe2" opacity={0.9} transform={`scale(${side >= 0 ? 1 : 1})`}>
      {text}
    </text>
  </g>
);

/** A folded notice (the official letter) with a red string. */
export const makeLetterInHand = (): PropRenderer =>
  ({ worldRot, scale }) => (
    <g transform={`scale(${scale}) rotate(${(-worldRot * 0.5 + 12).toFixed(1)})`}>
      <S03Letter x={0} y={14} />
    </g>
  );

export const S03Letter: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-17} y={-12} width={34} height={24} rx={1.5} fill="#f3ead2" stroke={S03_INK} strokeWidth={IW * 0.7} />
    <path d="M -17 -12 L 0 3 L 17 -12" stroke="#b9a578" strokeWidth={1} fill="none" />
    <path d="M -17 0 L 17 0" stroke="#b83a2e" strokeWidth={1.8} />
    <circle cx={0} cy={0} r={3.4} fill="#a82a22" stroke={S03_INK} strokeWidth={0.6} />
  </g>
);

/* ------------------------------------------------------------------ */
/* Set dressing and insert props                                       */
/* ------------------------------------------------------------------ */

const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** A debdaru (deodar) leaf garland: a cord from (x1,y1) to (x2,y2) sagging by `sag`, hung with long narrow dark-green
 *  leaves in pairs, a few marigold buds and small paper flags. Still. */
export const S03Garland: React.FC<{ x1: number; y1: number; x2: number; y2: number; sag?: number; seed?: number; flags?: boolean; leafLen?: number }> = ({
  x1,
  y1,
  x2,
  y2,
  sag = 36,
  seed = 1,
  flags = true,
  leafLen = 22,
}) => {
  const n = Math.max(8, Math.round(Math.hypot(x2 - x1, y2 - y1) / 17));
  const pt = (t: number) => ({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t + 4 * sag * t * (1 - t) });
  const greens = ["#4f7a3a", "#5d8a42", "#456a33", "#6a9648"];
  return (
    <g pointerEvents="none">
      <path d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${(y1 + y2) / 2 + 2 * sag} ${x2} ${y2}`} stroke="#6f5a38" strokeWidth={2} fill="none" />
      {Array.from({ length: n + 1 }, (_, i) => {
        const t = i / n;
        const p = pt(t);
        const h1 = hash(seed * 7 + i * 3.1);
        const h2 = hash(seed * 13 + i * 5.7);
        const L = leafLen * (0.8 + 0.4 * h1);
        const a = 8 + 14 * h2;
        return (
          <g key={i} transform={`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`}>
            {[-1, 1].map((sd) => (
              <path
                key={sd}
                d={`M 0 0 Q ${(sd * 5).toFixed(1)} ${(L * 0.45).toFixed(1)} ${(sd * a * 0.3).toFixed(1)} ${L.toFixed(1)} Q ${(-sd * 2).toFixed(1)} ${(L * 0.5).toFixed(1)} 0 0 Z`}
                fill={greens[(i + (sd > 0 ? 1 : 0)) % greens.length]}
                stroke={S03_INK}
                strokeWidth={0.6}
                transform={`rotate(${(sd * a).toFixed(1)})`}
              />
            ))}
            {i % 4 === 2 && <circle cx={0} cy={3} r={3.4} fill="#e8982e" stroke={S03_INK} strokeWidth={0.5} />}
            {flags && i % 5 === 3 && (
              <path d={`M 0 2 L 9 2 L 4.5 ${(15).toFixed(0)} Z`} fill={["#c8392d", "#e7b73a", "#3f7f9a"][(i / 5) % 3 | 0]} stroke={S03_INK} strokeWidth={0.5} />
            )}
          </g>
        );
      })}
    </g>
  );
};

/** A hanging leaf bunch (torana strip) from the beam at (x, y), `len` long. */
export const S03LeafStrip: React.FC<{ x: number; y: number; len: number; seed?: number }> = ({ x, y, len, seed = 3 }) => (
  <g pointerEvents="none">
    <path d={`M ${x} ${y} L ${x} ${y + len}`} stroke="#6f5a38" strokeWidth={1.8} />
    {Array.from({ length: Math.round(len / 14) }, (_, i) => {
      const yy = y + 8 + i * 14;
      const h = hash(seed + i);
      return (
        <g key={i}>
          <path d={`M ${x} ${yy} Q ${x - 9} ${yy + 8} ${x - 14 - 4 * h} ${yy + 20}`} stroke={S03_INK} strokeWidth={0.5} fill="#55803d" />
          <path d={`M ${x} ${yy} Q ${x + 9} ${yy + 8} ${x + 14 + 4 * h} ${yy + 20}`} stroke={S03_INK} strokeWidth={0.5} fill="#5f8e45" />
        </g>
      );
    })}
    <circle cx={x} cy={y + len + 3} r={4.5} fill="#e8982e" stroke={S03_INK} strokeWidth={0.6} />
  </g>
);

/** The bamboo cane (কঞ্চি) hung high on its peg, out of reach, dusty and unused. */
export const S03HungCane: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* the peg in the post */}
    <path d="M -3 0 L 16 -4 L 17 2 L -3 6 Z" fill="#7a5a34" stroke={S03_INK} strokeWidth={IW * 0.7} />
    {/* the cane hangs from a cord loop */}
    <path d="M 12 -2 Q 20 14 16 30" stroke="#9a8a62" strokeWidth={1.6} fill="none" />
    <path d="M 16 18 L 12 168" stroke="#b9a24a" strokeWidth={6} strokeLinecap="round" />
    <path d="M 16 18 L 12 168" stroke={S03_INK} strokeWidth={0.9} opacity={0.8} />
    {[40, 74, 108, 142].map((yy) => (
      <path key={yy} d={`M ${15 - (yy / 168) * 4 - 4} ${yy} l 9 0`} stroke="#6a5a28" strokeWidth={1.6} />
    ))}
    {/* dust cobweb on the peg */}
    <path d="M 20 4 Q 28 8 34 2 M 20 4 Q 30 14 34 16 M 20 4 Q 24 14 24 22" stroke="#d6d0c0" strokeWidth={0.7} fill="none" opacity={0.8} />
  </g>
);

/** A small brass-footed clay oil lamp (diya) with a flame that flickers on the life clock. */
export const S03Diya: React.FC<{ x: number; y: number; s?: number; lifeF: number; glow?: number }> = ({ x, y, s = 1, lifeF, glow = 1 }) => {
  const fl = 1 + 0.12 * Math.sin(lifeF * 0.9) + 0.07 * Math.sin(lifeF * 2.3 + 1);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={60} ry={14} fill="#ffcf80" opacity={0.2 * glow} />
      <path d="M -14 -8 Q 0 6 16 -9 L 9 -2 Q 0 4 -8 -2 Z" fill="#b8693a" stroke={S03_INK} strokeWidth={IW * 0.7} />
      <path d="M -14 -8 Q 0 -3 16 -9" stroke={S03_INK} strokeWidth={1} fill="none" />
      <g transform={`translate(10 -10) scale(${(0.95 + 0.1 * (fl - 1)).toFixed(3)} ${fl.toFixed(3)})`}>
        <path d="M 0 0 Q -5 -8 0 -20 Q 6 -9 0 0 Z" fill="#ffd45a" stroke="#e0801e" strokeWidth={0.7} />
        <path d="M 0 -1 Q -2 -6 0 -11 Q 2 -6 0 -1 Z" fill="#fff4c4" />
      </g>
    </g>
  );
};

/** A bamboo macha (raised bench row): `w` wide at the front, top surface at y, legs down `drop` px. */
export const S03Macha: React.FC<{ x: number; y: number; w: number; drop?: number }> = ({ x, y, w, drop = 40 }) => (
  <g pointerEvents="none">
    {[-0.46, -0.16, 0.16, 0.46].map((k) => (
      <path key={k} d={`M ${x + k * w} ${y + 6} L ${x + k * w * 1.02} ${y + drop}`} stroke="#8a7236" strokeWidth={7} strokeLinecap="round" />
    ))}
    {[-0.46, -0.16, 0.16, 0.46].map((k) => (
      <path key={`o${k}`} d={`M ${x + k * w} ${y + 6} L ${x + k * w * 1.02} ${y + drop}`} stroke={S03_INK} strokeWidth={0.8} opacity={0.7} />
    ))}
    <path d={`M ${x - w / 2} ${y + drop * 0.55} L ${x + w / 2} ${y + drop * 0.55}`} stroke="#9a8040" strokeWidth={5} strokeLinecap="round" />
    {[0, 6, 12].map((dy) => (
      <g key={dy}>
        <path d={`M ${x - w / 2} ${y + dy} L ${x + w / 2} ${y + dy}`} stroke="#c6ab52" strokeWidth={6.5} strokeLinecap="round" />
        <path d={`M ${x - w / 2} ${y + dy + 3} L ${x + w / 2} ${y + dy + 3}`} stroke={S03_INK} strokeWidth={0.7} opacity={0.6} />
      </g>
    ))}
    {Array.from({ length: Math.round(w / 90) }, (_, i) => (
      <path key={i} d={`M ${x - w / 2 + 45 + i * 90} ${y - 2} l 0 16`} stroke="#8a7236" strokeWidth={1} opacity={0.6} />
    ))}
  </g>
);

/** A short thick post set in the ground (the "gachha" seat of the middle class). */
export const S03PostSeat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} pointerEvents="none">
    <ellipse cx={0} cy={2} rx={20} ry={5} fill="#3a2a14" opacity={0.25} />
    <path d="M -12 0 L -11 -22 Q 0 -26 11 -22 L 12 0 Z" fill="#9c7a46" stroke={S03_INK} strokeWidth={0.9} />
    <ellipse cx={0} cy={-22} rx={11} ry={3.4} fill="#c4a064" stroke={S03_INK} strokeWidth={0.7} />
  </g>
);

/** The pandit's open register / ledger (red cloth cover) lying on a low desk top at (x, y) = top-surface centre. */
export const S03Register: React.FC<{ x: number; y: number; s?: number; open?: boolean }> = ({ x, y, s = 1, open = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {open ? (
      <g>
        <path d="M -30 0 L -2 -4 L -2 -22 L -30 -18 Z" fill="#f2e8cc" stroke={S03_INK} strokeWidth={IW * 0.7} />
        <path d="M 30 0 L 2 -4 L 2 -22 L 30 -18 Z" fill="#f7eed4" stroke={S03_INK} strokeWidth={IW * 0.7} />
        {[-8, -12, -16].map((yy, i) => (
          <path key={i} d={`M -26 ${yy + 1 - i * 0.6} L -6 ${yy - 3}`} stroke="#8a7a58" strokeWidth={0.7} opacity={0.8} />
        ))}
        {[-8, -12, -16].map((yy, i) => (
          <path key={`r${i}`} d={`M 26 ${yy + 1 - i * 0.6} L 6 ${yy - 3}`} stroke="#8a7a58" strokeWidth={0.7} opacity={0.8} />
        ))}
        <path d="M -33 2 L 33 2 L 31 -1 L -31 -1 Z" fill="#a8312a" stroke={S03_INK} strokeWidth={0.8} />
      </g>
    ) : (
      <g>
        <rect x={-30} y={-14} width={60} height={16} rx={2} fill="#a8312a" stroke={S03_INK} strokeWidth={IW * 0.8} />
        <path d="M -30 -6 L 30 -6" stroke="#e0b24a" strokeWidth={1} />
      </g>
    )}
  </g>
);

/** The kaviraj's meal on a low tray (side view, slightly from above): a brass thali with `count` small fried fish, a brass
 *  bowl of milk (untouched, full), a banana and a white radish. Fish are drawn two rows deep, 10 to a row. */
export const S03MealTray: React.FC<{ x: number; y: number; s?: number; count: number; milk?: number; fishOutAt?: number }> = ({ x, y, s = 1, count, milk = 1 }) => {
  const rows = [
    { y: -6, n: 10 },
    { y: 6, n: 10 },
  ];
  let idx = 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={26} rx={250} ry={24} fill="#2a1a10" opacity={0.22} />
      {/* the low wooden tray */}
      <path d="M -230 20 L 230 20 L 214 34 L -214 34 Z" fill="#8a5e34" stroke={S03_INK} strokeWidth={IW} />
      <path d="M -230 20 Q 0 -6 230 20" fill="#a67a48" stroke={S03_INK} strokeWidth={IW} />
      {/* thali with the fish */}
      <ellipse cx={-70} cy={8} rx={120} ry={24} fill="#d9a83a" stroke={S03_INK} strokeWidth={IW} />
      <ellipse cx={-70} cy={7} rx={104} ry={18} fill="#e8c05a" stroke="#b88a24" strokeWidth={1} />
      {rows.map((r, ri) =>
        Array.from({ length: r.n }, (_, i) => {
          const k = idx++;
          if (k >= count) return null;
          const fx = -70 - 88 + ((i + 0.5) / r.n) * 176 + (ri === 1 ? 5 : -3);
          const fy = 7 + r.y * 0.62;
          const h = hash(k * 3.3 + 1);
          return (
            <g key={k} transform={`translate(${fx.toFixed(1)} ${fy.toFixed(1)}) rotate(${(-8 + 16 * h).toFixed(1)})`}>
              <ellipse cx={0} cy={0} rx={9.5} ry={3.6} fill="#b8844a" stroke={S03_INK} strokeWidth={0.7} />
              <path d="M 8 0 L 14 -3.4 L 14 3.4 Z" fill="#a8723a" stroke={S03_INK} strokeWidth={0.6} />
              <circle cx={-5} cy={-0.6} r={0.9} fill="#2a1a10" />
            </g>
          );
        }),
      )}
      {/* the milk bowl (bati): full, with a skin */}
      <g transform="translate(112 10)">
        <ellipse cx={0} cy={4} rx={42} ry={8} fill="#2a1a10" opacity={0.18} />
        <path d="M -38 -8 Q -34 22 0 24 Q 34 22 38 -8 Z" fill="#d6a238" stroke={S03_INK} strokeWidth={IW} />
        <ellipse cx={0} cy={-8} rx={38} ry={9} fill="#d9a83a" stroke={S03_INK} strokeWidth={IW} />
        <ellipse cx={0} cy={-8} rx={32} ry={6.6} fill={milk > 0.5 ? "#f7f2e6" : "#e8dcc0"} />
      </g>
      {/* the forgotten banana and radish */}
      <g transform="translate(190 4)">
        <path d="M -16 4 Q -4 -12 18 -6 Q 4 2 -16 4 Z" fill="#e6c43a" stroke={S03_INK} strokeWidth={0.9} />
        <path d="M -14 8 Q 0 -6 20 2 Q 4 8 -14 8 Z" fill="#edd04a" stroke={S03_INK} strokeWidth={0.9} />
      </g>
      <g transform="translate(-205 8)">
        <path d="M -20 0 Q 0 -9 22 -4 Q 8 6 -20 0 Z" fill="#f3efe2" stroke={S03_INK} strokeWidth={0.9} />
        <path d="M 22 -4 l 9 -5 M 22 -4 l 10 -1 M 22 -4 l 8 4" stroke="#4f7a3a" strokeWidth={2} strokeLinecap="round" />
      </g>
    </g>
  );
};
