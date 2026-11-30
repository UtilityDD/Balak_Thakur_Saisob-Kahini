/**
 * Vedic pond life — Medinimandal ghat bank (STO-25).
 * Shapla and padma on the water, kash at the margin, one dragonfly on the
 * life clock, fallen shiuli on the near grass. A bathing kolshi and a folded
 * gamchha sit on the left bank.
 *
 * No people. No photo water. No water fill — the arch and the world own the
 * pond. SVG <g> only. Plants sway 1–2°; the dragonfly may travel.
 *
 * y is the bank ground (ROOM_GROUND when the sample calls this).
 * The brick sitting step is VedicPondArch, not this file. Life stays out of
 * world x 1040–1500 so it does not cover the child (keep-clear about 1100–1460).
 *
 * The pond surface is just below the bank (about y+26 and deeper).
 *   lilies, pads and kochuripana float on that water
 *   a rajhans and a pankouri swim on the open water, left of the ghat
 *   reeds stand at the margin
 *   the dragonfly skims the surface
 * On the near bank (larger y), outside the ghat:
 *   shiuli at y+3 … y+20
 *   kolshi base at x=630, y+2; gamchha at x=760, y+3
 */
import React from "react";
import { hash, noise1 } from "../../cinematic/core/anim";
import { LilyCluster, ReedClump } from "../SampleLife";

const INK = "#3A2618";

const swayDeg = (f: number, phase: number, amp: number) => {
  const a = Math.min(2, Math.max(1, amp));
  const wobble = Math.sin(f * 0.043 + phase) * (a * 0.78) + noise1(f * 0.018, phase) * (a * 0.22);
  return Math.max(-2, Math.min(2, wobble));
};

/** One foreshortened shiuli lying on the grass. Crushed blooms keep two petals. */
const FallenShiuli: React.FC<{ x: number; y: number; s?: number; rot?: number; crushed?: boolean }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  crushed = false,
}) => {
  const petals = crushed ? [20, 200] : [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${s.toFixed(2)} ${(s * 0.56).toFixed(2)})`}>
      <ellipse cx={0.4} cy={2.4} rx={6.2} ry={2.1} fill="#2a2216" opacity={0.2} />
      {petals.map((a) => (
        <ellipse
          key={a}
          cx={0}
          cy={-4.4}
          rx={crushed ? 1.8 : 2.15}
          ry={crushed ? 3.6 : 4.5}
          fill={a % 144 === 0 ? "#fffaf2" : "#f4efe4"}
          stroke={INK}
          strokeWidth={0.4}
          strokeOpacity={0.5}
          transform={`rotate(${a})`}
        />
      ))}
      <circle r={crushed ? 1.35 : 1.7} fill="#e68524" stroke={INK} strokeWidth={0.32} strokeOpacity={0.45} />
    </g>
  );
};

/** Empty shapla pad, bobbing under a pixel so it stays a floater, not a dancer. */
const BarePad: React.FC<{ x: number; y: number; r: number; rot: number; f: number; phase: number; tone: string }> = ({
  x,
  y,
  r,
  rot,
  f,
  phase,
  tone,
}) => {
  const bob = Math.sin(f * 0.05 + phase) * 0.7;
  const ry = r * 0.32;
  const d = `M 0 0 Q ${r} ${ry * 0.3} ${r * 0.95} 0 Q 0 ${-ry * 0.2} ${-r * 0.95} 0 Q ${-r} ${ry * 0.3} 0 0 Z`;
  return (
    <g transform={`translate(${x.toFixed(1)} ${(y + bob).toFixed(2)}) rotate(${rot})`}>
      <ellipse cx={0} cy={ry * 0.4} rx={r * 1.02} ry={ry} fill="#2f4f3f" opacity={0.18} />
      <path d={d} fill={tone} opacity={0.92} stroke={INK} strokeWidth={0.45} strokeOpacity={0.35} />
      <ellipse cx={-r * 0.2} cy={-ry * 0.15} rx={r * 0.36} ry={ry * 0.28} fill="#c5d89a" opacity={0.28} />
    </g>
  );
};

/** Kochuripana raft. Leaves hold a static rosette; only the breeze term is 1–2°. */
const HyacinthRaft: React.FC<{ x: number; y: number; s?: number; f: number; seed: number }> = ({
  x,
  y,
  s = 1,
  f,
  seed,
}) => {
  const bob = Math.sin(f * 0.048 + seed) * 0.8;
  return (
    <g transform={`translate(${x} ${(y + bob).toFixed(2)}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={34} ry={5.5} fill="#1e3a2c" opacity={0.2} />
      {Array.from({ length: 8 }, (_, i) => {
        const spread = -70 + i * 18 + (hash(seed + i) - 0.5) * 8;
        const deg = swayDeg(f, seed * 0.4 + i * 1.3, 1.1);
        const len = 10 + hash(seed + i * 2.1) * 8;
        const fill = ["#3f7a38", "#5a9a48", "#4e8a40", "#6aaa52"][i % 4];
        return (
          <g key={i} transform={`rotate(${(spread * 0.35 + deg).toFixed(2)}) translate(${((i - 3.5) * 7).toFixed(1)} 0)`}>
            <ellipse cx={0} cy={2} rx={3.2} ry={len * 0.35} fill="#6a9a44" />
            <ellipse cx={0} cy={-len * 0.15} rx={11} ry={7.2} fill={fill} stroke={INK} strokeWidth={0.4} strokeOpacity={0.35} />
            <ellipse cx={-2} cy={-len * 0.35} rx={4} ry={2} fill="#d7ecc0" opacity={0.45} />
          </g>
        );
      })}
      <g transform={`translate(${((hash(seed + 9) - 0.5) * 12).toFixed(1)} -2) rotate(${swayDeg(f, seed + 2, 1.4).toFixed(2)})`}>
        <path d="M 0 0 Q 1.2 -14 0 -30" stroke="#5d8a45" strokeWidth={1.5} fill="none" strokeLinecap="round" />
        {[0, 1, 2, 3, 4].map((k) => (
          <ellipse
            key={k}
            cx={k % 2 === 0 ? -2.4 : 2.4}
            cy={-14 - k * 3.3}
            rx={2.7}
            ry={1.9}
            fill={k % 2 === 0 ? "#c7aee2" : "#b79ad6"}
            stroke="#5a3f7a"
            strokeWidth={0.3}
            strokeOpacity={0.6}
          />
        ))}
      </g>
    </g>
  );
};

/** Foreground kash blade. Rest lean is the curve; the rotation is the 1–2° breeze. */
const ReedBlade: React.FC<{
  x: number;
  y: number;
  h: number;
  w: number;
  f: number;
  phase: number;
  amp: number;
  lean: number;
  cattail?: boolean;
}> = ({ x, y, h, w, f, phase, amp, lean, cattail = false }) => {
  const deg = swayDeg(f, phase, amp);
  const fill = ["#5d7636", "#7a8f45", "#6c7a3c", "#97a457"][Math.abs(Math.round(phase)) % 4];
  return (
    <g transform={`rotate(${deg.toFixed(2)} ${x.toFixed(1)} ${y.toFixed(1)})`}>
      <path
        d={`M ${x - w} ${y} Q ${x + lean * 0.35} ${y - h * 0.55} ${x + lean} ${y - h} Q ${x + lean * 0.35 + w * 0.45} ${y - h * 0.48} ${x + w} ${y} Z`}
        fill={fill}
        stroke={INK}
        strokeWidth={0.4}
        strokeOpacity={0.32}
      />
      {cattail && (
        <ellipse
          cx={x + lean * 0.82}
          cy={y - h * 0.84}
          rx={w * 1.35}
          ry={Math.max(5, h * 0.09)}
          fill="#7a5532"
          stroke={INK}
          strokeWidth={0.4}
          strokeOpacity={0.42}
        />
      )}
    </g>
  );
};

/** ReedClump for the mass, plus three blades whose only motion is a 1–2° sway. */
const ReedStation: React.FC<{ x: number; y: number; s?: number; f: number; seed: number; amp?: number }> = ({
  x,
  y,
  s = 1,
  f,
  seed,
  amp = 1.45,
}) => (
  <g>
    <ReedClump x={x} y={y} s={s} f={f} seed={seed} />
    {[0, 1, 2].map((i) => (
      <ReedBlade
        key={i}
        x={x + (i - 1) * 13 * s}
        y={y + 1}
        h={(42 + hash(seed + i * 1.7) * 26) * s}
        w={(1.35 + hash(seed + i + 4) * 0.7) * s}
        f={f}
        phase={seed * 0.17 + i * 1.9}
        amp={Math.min(2, amp + i * 0.2)}
        lean={(hash(seed + i * 3 + 1) - 0.5) * 14 * s}
        cattail={i === 1}
      />
    ))}
  </g>
);

/** One clay kolshi left on the bank after a bath. Base centre on (x, y). */
const BankKolshi: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={1} cy={2} rx={16} ry={3.4} fill="#2a1a0c" opacity={0.26} />
    <path
      d="M -8 -34 C -8 -28 -18 -26 -18 -14 C -18 -3 -9 0 0 0 C 9 0 18 -3 18 -14 C 18 -26 8 -28 8 -34 Z"
      fill="#b25a2e"
      stroke={INK}
      strokeWidth={0.8}
      strokeLinejoin="round"
    />
    <ellipse cx={0} cy={-34.5} rx={10} ry={3.1} fill="#8e4220" stroke={INK} strokeWidth={0.55} />
    <path d="M -12 -22 C -8 -25 -2 -26 3 -25" stroke="#e08a52" strokeWidth={2.4} fill="none" opacity={0.55} strokeLinecap="round" />
    <path d="M -16 -13 C -6 -9 7 -9 16 -13" stroke="#7a3818" strokeWidth={1.1} fill="none" opacity={0.5} />
  </g>
);

/** Folded red gamchha on the grass, checks foreshortened. Left edge at x. */
const FoldedGamchha: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={30} cy={3} rx={34} ry={4.2} fill="#2a1a0c" opacity={0.16} />
    <path d="M 0 0 L 64 -1.5 L 68 -13 L 4 -11.5 Z" fill="#a8342a" stroke={INK} strokeWidth={0.65} strokeLinejoin="round" />
    {[6, 18, 30, 42, 54].map((gx) => (
      <path key={gx} d={`M ${gx} -0.6 L ${gx + 5.5} -0.8 L ${gx + 7.2} -12.2 L ${gx + 1.6} -11.8 Z`} fill="#f6f1e6" opacity={0.88} />
    ))}
    <path d="M 6 -12 L 60 -14 L 56 -18 L 4 -16 Z" fill="#8e2c24" stroke={INK} strokeWidth={0.55} strokeLinejoin="round" />
    <path d="M 10 -15.2 L 52 -16.6" stroke="#f6f1e6" strokeWidth={1.1} opacity={0.7} />
  </g>
);

/** One dragonfly skimming the open water left of the ghat. Wings beat; the body drifts with f. */
const SkimDragonfly: React.FC<{ f: number; y: number }> = ({ f, y }) => {
  const t = f * 0.034;
  const x = 470 + Math.sin(t) * 300 + Math.sin(t * 0.47 + 1.2) * 70;
  const py = y + 18 + Math.sin(t * 1.6) * 8 + Math.cos(t * 0.55) * 4;
  const face = Math.cos(t) >= 0 ? 1 : -1;
  const beat = Math.sin(f * 1.65);
  const tilt = Math.sin(t * 1.4) * 5;
  const wing = (side: 1 | -1, fore: boolean) => {
    const lift = beat * (fore ? 26 : 18);
    const len = fore ? 22 : 16;
    const sign = side;
    return (
      <g key={`${side}-${fore ? "f" : "h"}`} transform={`rotate(${(sign * lift).toFixed(2)})`}>
        <path
          d={`M 1 ${fore ? -0.6 : 0.8} Q ${sign * len * 0.5} ${fore ? -9 : -6} ${sign * len} ${fore ? -1.5 : 1.2} Q ${sign * len * 0.55} ${fore ? 2.2 : 4.2} 1 ${fore ? 0.6 : 1.6} Z`}
          fill={fore ? "#e7f7f6" : "#c9e6ea"}
          stroke="#2c5c62"
          strokeWidth={0.45}
          opacity={0.84}
        />
        <path
          d={`M 2 0 Q ${sign * len * 0.55} ${fore ? -3 : -1} ${sign * (len - 2)} ${fore ? -1 : 1}`}
          stroke="#3d7378"
          strokeWidth={0.35}
          fill="none"
          opacity={0.55}
        />
      </g>
    );
  };
  return (
    <g pointerEvents="none">
      <ellipse cx={x} cy={py + 11} rx={13} ry={2.3} fill="#16302c" opacity={0.16} />
      <path
        d={`M ${(x - 18).toFixed(1)} ${(py + 13).toFixed(1)} Q ${x.toFixed(1)} ${(py + 16).toFixed(1)} ${(x + 18).toFixed(1)} ${(py + 12.5).toFixed(1)}`}
        stroke="#9ec8c0"
        strokeWidth={0.7}
        fill="none"
        opacity={0.4}
      />
      <g transform={`translate(${x.toFixed(2)} ${py.toFixed(2)}) rotate(${tilt.toFixed(2)}) scale(${face} 1)`}>
        {wing(-1, true)}
        {wing(1, true)}
        {wing(-1, false)}
        {wing(1, false)}
        <path d="M -18 0.3 Q -8 1.4 1 0.2" stroke="#1a4c56" strokeWidth={2.5} fill="none" strokeLinecap="round" />
        <path d="M -16 -0.15 Q -8 0.15 -1 0" stroke="#8fd4ce" strokeWidth={0.7} fill="none" opacity={0.75} />
        <ellipse cx={3.4} cy={0} rx={3.1} ry={1.7} fill="#1a6a72" />
        <ellipse cx={6.6} cy={-0.15} rx={2.15} ry={1.55} fill="#124e58" stroke={INK} strokeWidth={0.35} />
        <circle cx={7.5} cy={-0.7} r={0.62} fill="#f4fffc" />
        <circle cx={7.5} cy={0.55} r={0.62} fill="#f4fffc" />
        <path d="M 2.2 1.1 L 0.4 3.6 M 3.4 1.2 L 3.6 3.8 M 4.6 1 L 6.8 3.2" stroke="#1a4c56" strokeWidth={0.4} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Rajhans — white swan, orange bill, swimming with a small wake. */
const Rajhans: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
  const bob = Math.sin(f * 0.06) * 1.1;
  return (
    <g transform={`translate(${x} ${(y + bob).toFixed(2)})`}>
      <path d={`M -28 6 Q 0 12 34 5`} fill="none" stroke="#d7eee6" strokeWidth={1.1} opacity={0.55} />
      <path d="M -6 4 Q -2 14 10 6" fill="none" stroke="#f4fffb" strokeWidth={0.8} opacity={0.4} />
      <ellipse cx={0} cy={2} rx={26} ry={8} fill="#f7f4ee" stroke={INK} strokeWidth={0.6} />
      <ellipse cx={-6} cy={0} rx={14} ry={5} fill="#fff" opacity={0.7} />
      <path d="M 16 -2 Q 28 -16 22 -34 Q 18 -18 14 -4" fill="#f7f4ee" stroke={INK} strokeWidth={0.55} />
      <circle cx={23} cy={-32} r={4.2} fill="#f7f4ee" stroke={INK} strokeWidth={0.5} />
      <path d="M 25 -33 L 38 -31 L 26 -29 Z" fill="#e07a28" stroke={INK} strokeWidth={0.4} />
      <circle cx={30} cy={-32.2} r={1.3} fill="#1a140c" />
      <circle cx={22.2} cy={-33.4} r={0.7} fill="#1a140c" />
      <path d="M -22 0 Q -34 -2 -30 3" fill="#f4f1ea" stroke={INK} strokeWidth={0.4} />
    </g>
  );
};

/** Pankouri — little cormorant, body low, neck up, dark. */
const Pankouri: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
  const bob = Math.sin(f * 0.07 + 1.2) * 0.8;
  return (
    <g transform={`translate(${x} ${(y + bob).toFixed(2)})`}>
      <path d="M -18 5 Q 0 10 22 4" fill="none" stroke="#c5ddd4" strokeWidth={1} opacity={0.45} />
      <ellipse cx={2} cy={3} rx={18} ry={6} fill="#1c2428" stroke={INK} strokeWidth={0.5} />
      <ellipse cx={-8} cy={2} rx={8} ry={3.2} fill="#2a3438" />
      <path d="M 12 0 Q 18 -14 14 -30" fill="none" stroke="#1a2226" strokeWidth={3.2} strokeLinecap="round" />
      <circle cx={14} cy={-31} r={3.3} fill="#1c2428" stroke={INK} strokeWidth={0.4} />
      <path d="M 16 -31 L 26 -29.5 L 16 -28.2 Z" fill="#d2a24a" stroke={INK} strokeWidth={0.35} />
      <circle cx={13.2} cy={-32} r={0.55} fill="#f4e6a8" />
      <path d="M -14 2 Q -24 0 -22 4" fill="#1a2226" />
    </g>
  );
};

/** Kingfisher on a reed at the margin. Wings stay shut; the reed carries the sway. */
const Kingfisher: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
  const sway = swayDeg(f, 2.2, 1.3);
  return (
    <g transform={`rotate(${sway.toFixed(2)} ${x} ${y + 40})`}>
      <path d={`M ${x} ${y + 36} Q ${x + 4} ${y + 10} ${x} ${y}`} stroke="#5d7636" strokeWidth={1.6} fill="none" />
      <g transform={`translate(${x} ${y - 6})`}>
        <ellipse cx={0} cy={2} rx={7} ry={4} fill="#1f8a9a" stroke={INK} strokeWidth={0.4} />
        <ellipse cx={2} cy={3} rx={4} ry={2.2} fill="#e07a32" />
        <circle cx={6} cy={0} r={2.6} fill="#1f8a9a" stroke={INK} strokeWidth={0.35} />
        <path d="M 8 -0.4 L 16 -1.2 L 8 1.1 Z" fill="#1a140c" />
        <circle cx={6.6} cy={-0.6} r={0.45} fill="#f4fffc" />
      </g>
    </g>
  );
};

/** A fish breaking the surface: one silver arc and two rings. */
const FishRing: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => {
  const phase = (f * 0.04) % (Math.PI * 2);
  const show = phase < 1.1 ? phase / 1.1 : 0;
  if (show <= 0) return null;
  return (
    <g opacity={show}>
      <path d={`M ${x - 8} ${y} Q ${x} ${y - 10} ${x + 9} ${y - 1}`} fill="none" stroke="#d7e4ea" strokeWidth={1.4} />
      <ellipse cx={x} cy={y + 4} rx={10 + show * 8} ry={3} fill="none" stroke="#f4fffb" strokeWidth={0.9} opacity={1 - show * 0.4} />
      <ellipse cx={x} cy={y + 6} rx={18 + show * 10} ry={4.5} fill="none" stroke="#1a403c" strokeWidth={0.7} opacity={0.35} />
    </g>
  );
};

const PADS: ReadonlyArray<{ x: number; dy: number; r: number; rot: number; tone: string }> = [
  { x: -160, dy: 48, r: 15, rot: -18, tone: "#4f7a43" },
  { x: 160, dy: 92, r: 13, rot: 24, tone: "#5f8a4c" },
  { x: 520, dy: 58, r: 16, rot: 8, tone: "#6f9853" },
  { x: 900, dy: 120, r: 12, rot: -30, tone: "#4f7a43" },
  { x: 1760, dy: 70, r: 14, rot: 16, tone: "#5f8a4c" },
  { x: 2040, dy: 108, r: 11, rot: -12, tone: "#6a8a48" },
];

const REEDS: ReadonlyArray<{ x: number; dy: number; s: number; salt: number; amp: number }> = [
  { x: -280, dy: -8, s: 0.92, salt: 1, amp: 1.2 },
  { x: 80, dy: -4, s: 1.05, salt: 4, amp: 1.5 },
  { x: 400, dy: -14, s: 0.86, salt: 7, amp: 1.7 },
  { x: 860, dy: -6, s: 0.96, salt: 10, amp: 1.35 },
  { x: 1620, dy: -12, s: 0.9, salt: 13, amp: 1.6 },
  { x: 1900, dy: -4, s: 1.08, salt: 16, amp: 1.25 },
  { x: 2160, dy: -16, s: 0.74, salt: 19, amp: 1.8 },
];

export const VedicPondLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 71 }) => {
  const leftShiuli = Array.from({ length: 18 }, (_, i) => {
    const u = (i + 0.2) / 18;
    const jx = (hash(seed + i * 1.7) - 0.5) * 14;
    const depth = hash(seed * 1.3 + i * 2.2);
    const x = -200 + u * 1180 + jx;
    return {
      x,
      yy: y + 3 + depth * 15,
      rot: (hash(seed + i * 4.1) - 0.5) * 150,
      s: 0.52 + hash(seed + i * 6.3) * 0.5,
      crushed: hash(seed + i * 8.1) > 0.84,
      petal: hash(seed + i * 3.3) > 0.62,
    };
  }).filter((flower) => flower.x < 590 || flower.x > 860);
  const rightShiuli = Array.from({ length: 11 }, (_, i) => {
    const u = (i + 0.25) / 11;
    const jx = (hash(seed + 40 + i * 1.9) - 0.5) * 14;
    const depth = hash(seed + 50 + i * 2.4);
    return {
      x: 1540 + u * 620 + jx,
      yy: y + 4 + depth * 14,
      rot: (hash(seed + 60 + i * 5) - 0.5) * 140,
      s: 0.5 + hash(seed + 70 + i * 3) * 0.48,
      crushed: hash(seed + 80 + i) > 0.8,
      petal: hash(seed + 90 + i * 2) > 0.55,
    };
  });

  return (
    <g pointerEvents="none">
      {PADS.map((pad, i) => (
        <BarePad
          key={`pad-${pad.x}`}
          x={pad.x}
          y={y + pad.dy}
          r={pad.r}
          rot={pad.rot}
          f={f}
          phase={seed * 0.2 + i}
          tone={pad.tone}
        />
      ))}
      <LilyCluster x={-40} y={y + 78} s={0.74} kind="white" />
      <LilyCluster x={300} y={y + 124} s={1.02} kind="pink" />
      <LilyCluster x={1880} y={y + 96} s={0.9} kind="white" />
      <LilyCluster x={1760} y={y + 86} s={0.86} kind="white" />
      <LilyCluster x={2040} y={y + 132} s={0.7} kind="pink" />

      <HyacinthRaft x={80} y={y + 52} s={1.05} f={f} seed={seed + 3} />
      <HyacinthRaft x={360} y={y + 108} s={0.9} f={f} seed={seed + 6} />
      <HyacinthRaft x={200} y={y + 150} s={0.82} f={f} seed={seed + 9} />
      <HyacinthRaft x={1680} y={y + 118} s={1} f={f} seed={seed + 12} />
      <HyacinthRaft x={1980} y={y + 58} s={0.78} f={f} seed={seed + 15} />

      <Rajhans x={220} y={y + 86} f={f} />
      <Pankouri x={300} y={y + 128} f={f} />
      <Kingfisher x={1880} y={y + 8} f={f} />
      <FishRing x={160} y={y + 168} f={f} />

      <SkimDragonfly f={f} y={y} />

      {REEDS.map((reed) => (
        <ReedStation
          key={`reed-${reed.x}`}
          x={reed.x}
          y={y + reed.dy}
          s={reed.s}
          f={f}
          seed={seed + reed.salt}
          amp={reed.amp}
        />
      ))}

      <BankKolshi x={630} y={y + 2} />
      <FoldedGamchha x={760} y={y + 3} />

      {leftShiuli.map((flower, i) => (
        <g key={`shiuli-l-${i}`}>
          <FallenShiuli x={flower.x} y={flower.yy} s={flower.s} rot={flower.rot} crushed={flower.crushed} />
          {flower.petal && (
            <ellipse
              cx={flower.x + 8}
              cy={flower.yy + 2}
              rx={2.3 * flower.s}
              ry={1.05 * flower.s}
              fill="#fffaf2"
              stroke={INK}
              strokeWidth={0.3}
              opacity={0.9}
              transform={`rotate(${(flower.rot + 36).toFixed(1)} ${flower.x + 8} ${flower.yy + 2})`}
            />
          )}
        </g>
      ))}
      {rightShiuli.map((flower, i) => (
        <g key={`shiuli-r-${i}`}>
          <FallenShiuli x={flower.x} y={flower.yy} s={flower.s} rot={flower.rot} crushed={flower.crushed} />
          {flower.petal && (
            <ellipse
              cx={flower.x - 7}
              cy={flower.yy + 1.5}
              rx={2.1 * flower.s}
              ry={1}
              fill="#f3ebe0"
              stroke={INK}
              strokeWidth={0.3}
              opacity={0.88}
              transform={`rotate(${(flower.rot - 24).toFixed(1)} ${flower.x - 7} ${flower.yy + 1.5})`}
            />
          )}
        </g>
      ))}
    </g>
  );
};
