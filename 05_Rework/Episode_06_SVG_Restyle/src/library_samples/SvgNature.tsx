/**
 * SVG-only sky, water, trees for library samples (STO-25). No photo plates.
 */
import { FieldBanana } from "./batch2/FieldBanana";
import { FieldMangoTree } from "./batch2/FieldTree";
import { CoconutPalm } from "./Sample01Dressing";
import React, { useId } from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../cinematic/core/anim";

/**
 * Village breeze (@remotion/noise). Fast enough to read in a 4 s loop.
 * A gust travels along x so the skyline does not rock as one piece.
 */
const breeze = (f: number, seed: number, x = 0) =>
  noise2D(`w-${seed}`, f * 0.055, 0.2) + noise2D(`g-${seed}`, f * 0.09 + x * 0.0024, 0) * 0.7;

type FarKind = "palm" | "mango" | "banana" | "bush";

function farKind(seed: number, pale?: boolean): FarKind {
  const h = hash(seed);
  if (pale) {
    if (h < 0.2) return "palm";
    if (h < 0.7) return "mango";
    if (h < 0.84) return "banana";
    return "bush";
  }
  if (h < 0.3) return "palm";
  if (h < 0.58) return "mango";
  if (h < 0.8) return "banana";
  return "bush";
}

/** One distant plant — unique geometry per seed. Trunk planted; crown on the wind. */
const FarPlant: React.FC<{
  x: number; y: number; f: number; seed: number; s: number; pale?: boolean; amp?: number;
}> = ({
  x, y, f, seed, s, pale, amp = 1,
}) => {
  const kind = farKind(seed, pale);
  const w = breeze(f, seed, x) * amp;
  const lean = (hash(seed + 2) - 0.5) * 18;
  const greens = pale
    ? ["#8aa898", "#7a9a88", "#96b0a0", "#6e8e7e"]
    : ["#5a7a58", "#4e6e4c", "#6a8a62", "#3e5e44"];
  if (kind === "palm") {
    const n = 3 + Math.floor(hash(seed + 3) * 4);
    const trunkH = 160 + hash(seed + 4) * 150;
    const crownY = -trunkH;
    const facing = (hash(seed + 13) - 0.42) * 70;
    const sweep = 72 + hash(seed + 12) * 78;
    const bow = w * 14 + lean * 0.3;
    return (
      <g transform={`translate(${x}, ${y}) scale(${s})`}>
        <path
          d={`M ${-5 + lean * 0.08} 8 Q ${lean * 0.55} ${crownY * 0.55} ${lean * 0.2} ${crownY}`}
          stroke={pale ? "#7a6248" : "#5a3f28"}
          strokeWidth={7 + hash(seed) * 5}
          fill="none"
          strokeLinecap="round"
        />
        {Array.from({ length: n }, (_, j) => {
          const t = n === 1 ? 0.5 : j / (n - 1);
          const base = facing - sweep / 2 + t * sweep + (hash(seed + j * 9) - 0.5) * 18;
          const len = 88 + hash(seed + j * 3) * 110;
          const droop = 18 + hash(seed + j) * 46;
          const fat = 9 + hash(seed + j * 7) * 14;
          const flap = w * (12 + j * 2.2) + noise2D(`p${seed}-${j}`, f * 0.08, j) * 8;
          const col = greens[j % greens.length];
          return (
            <path
              key={j}
              d={`M 0 0 Q ${len * 0.32} ${-fat * 0.4} ${len} ${droop} Q ${len * 0.38} ${fat} 0 6 Z`}
              fill={col}
              transform={`translate(${lean * 0.2}, ${crownY}) rotate(${(base + bow + flap).toFixed(1)})`}
            />
          );
        })}
        {hash(seed + 8) > 0.58 &&
          [0, 1].map((k) => (
            <ellipse
              key={k}
              cx={lean * 0.2 + (k - 0.5) * 8}
              cy={crownY + 12 + k * 4}
              rx={4.2}
              ry={5.2}
              fill="#6a8a40"
            />
          ))}
      </g>
    );
  }
  if (kind === "banana") {
    const n = 3 + Math.floor(hash(seed + 5) * 3);
    return (
      <g transform={`translate(${x}, ${y}) scale(${s})`}>
        <rect x={-5} y={-70} width={10} height={74} rx={3} fill={pale ? "#7a8a58" : "#5a7040"} />
        {Array.from({ length: n }, (_, j) => {
          const side = j % 2 ? 1 : -1;
          const flap = w * 16 * side + noise2D(`b${seed}-${j}`, f * 0.08, j) * 9;
          const len = 70 + hash(seed + j) * 50;
          return (
            <path
              key={j}
              d={`M 0 0 C ${-16 * side} ${len * 0.2} ${-10 * side} ${len * 0.7} 0 ${len} C ${14 * side} ${len * 0.65} ${12 * side} ${len * 0.15} 0 0 Z`}
              fill={greens[j % greens.length]}
              transform={`translate(0, -68) rotate(${(side * (28 + j * 10) + flap).toFixed(1)})`}
            />
          );
        })}
      </g>
    );
  }
  if (kind === "bush") {
    const blobs = 3 + Math.floor(hash(seed) * 3);
    return (
      <g transform={`translate(${x}, ${y}) scale(${s}) rotate(${(lean * 0.3 + w * 4).toFixed(1)})`}>
        {Array.from({ length: blobs }, (_, j) => (
          <ellipse
            key={j}
            cx={(hash(seed + j) - 0.5) * 50}
            cy={-28 - hash(seed + j * 2) * 22}
            rx={16 + hash(seed + j * 3) * 22}
            ry={12 + hash(seed + j * 4) * 14}
            fill={greens[j % greens.length]}
          />
        ))}
      </g>
    );
  }
  const blobs = 5 + Math.floor(hash(seed + 6) * 4);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <path d={`M -6 4 L ${-2 + lean * 0.1} ${-90} L ${6 + lean * 0.1} ${-90} L 8 4 Z`} fill={pale ? "#6a5840" : "#5a3a1c"} />
      <g transform={`rotate(${(w * 9 + lean * 0.4).toFixed(1)} 0 -90)`}>
        {Array.from({ length: blobs }, (_, j) => (
          <ellipse
            key={j}
            cx={(hash(seed + j * 2) - 0.55) * 120 + w * 6}
            cy={-100 - hash(seed + j * 5) * 72}
            rx={18 + hash(seed + j) * 48}
            ry={14 + hash(seed + j * 3) * 36}
            fill={greens[j % greens.length]}
          />
        ))}
      </g>
    </g>
  );
};

function scatterFar(n: number, seed: number, x0: number, x1: number) {
  const pts: number[] = [];
  let x = x0 + hash(seed) * 40;
  let i = 0;
  while (x < x1 && pts.length < n) {
    const cluster = hash(seed + i * 5) > 0.7;
    pts.push(x);
    if (cluster) {
      pts.push(x + 22 + hash(seed + i) * 36);
      if (hash(seed + i + 1) > 0.5) pts.push(x + 48 + hash(seed + i * 2) * 28);
    }
    x += 70 + hash(seed + i * 3.1) * 210;
    i += 1;
  }
  return pts;
}

/**
 * A few cartoon cumulus clouds, as in the village plates: white lobes on top,
 * a soft blue-grey belly. They sit in the blue, not down on the land.
 */
const Cumulus: React.FC<{ x: number; y: number; s: number; f: number; seed: number }> = ({ x, y, s, f, seed }) => {
  const drift = Math.sin(f * 0.012 + seed) * 10;
  const lobes = [
    { cx: -70, cy: 8, rx: 58, ry: 36 },
    { cx: -24, cy: -18, rx: 72, ry: 48 },
    { cx: 36, cy: -8, rx: 64, ry: 42 },
    { cx: 78, cy: 10, rx: 46, ry: 30 },
    { cx: 8, cy: 16, rx: 90, ry: 28 },
  ];
  return (
    <g transform={`translate(${(x + drift).toFixed(1)} ${y}) scale(${s})`}>
      <ellipse cx={6} cy={22} rx={108} ry={22} fill="#c5d7ea" opacity={0.55} />
      {lobes.map((l, i) => (
        <ellipse key={i} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} fill={i % 2 ? "#ffffff" : "#f7fbff"} />
      ))}
      <ellipse cx={-16} cy={-28} rx={36} ry={18} fill="#ffffff" opacity={0.9} />
    </g>
  );
};

export const SvgSky: React.FC<{ kind?: "morning" | "pond" | "afternoon"; f?: number }> = ({ kind = "morning", f = 0 }) => {
  const uid = `sky${useId().replace(/:/g, "")}`;
  /* Clear blue down to a pale horizon. Not a gold or green wash — that was reading as land. */
  const top = kind === "pond" ? "#4f9ec4" : kind === "afternoon" ? "#4e96d6" : "#3d8ed4";
  const mid = kind === "pond" ? "#7ec4dc" : kind === "afternoon" ? "#7eb6ea" : "#6aade6";
  const bot = kind === "pond" ? "#d7f0f6" : "#e7f5ff";
  const sunX = kind === "afternoon" ? 1620 : 320;
  const sunY = kind === "afternoon" ? 70 : 90;
  const clouds =
    kind === "afternoon"
      ? [
          { x: 180, y: -20, s: 1.15, seed: 1 },
          { x: 980, y: 30, s: 0.72, seed: 2 },
          { x: 1680, y: -10, s: 0.95, seed: 3 },
          { x: 2280, y: 60, s: 0.42, seed: 4 },
        ]
      : [
          { x: 260, y: -30, s: 1.05, seed: 1 },
          { x: 1100, y: 16, s: 0.62, seed: 2 },
          { x: 1760, y: -16, s: 0.88, seed: 3 },
          { x: 520, y: 70, s: 0.38, seed: 5 },
        ];
  return (
    <g>
      <defs>
        <linearGradient id={uid} gradientUnits="userSpaceOnUse" x1={0} y1={-360} x2={0} y2={520}>
          <stop offset="0%" stopColor={top} />
          <stop offset="58%" stopColor={mid} />
          <stop offset="100%" stopColor={bot} />
        </linearGradient>
        <radialGradient id={`${uid}-sun`}>
          <stop offset="0%" stopColor="#fffef8" />
          <stop offset="22%" stopColor="#fff4c8" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#fff4c8" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-800} y={-360} width={3600} height={1400} fill={`url(#${uid})`} />
      <circle cx={sunX} cy={sunY} r={160} fill={`url(#${uid}-sun)`} />
      <circle cx={sunX} cy={sunY} r={28} fill="#fffdf6" />
      {clouds.map((c) => (
        <Cumulus key={c.seed} x={c.x} y={c.y} s={c.s} f={f} seed={c.seed} />
      ))}
    </g>
  );
};

function FarRidge({ y, f, seed, pale }: { y: number; f: number; seed: number; pale: boolean }) {
  const uid = `ridge${seed}`;
  const fill = pale ? "#8aa898" : "#5a7a58";
  const fill2 = pale ? "#96b0a0" : "#4e6e4c";
  let d = `M -480 ${y + 96}`;
  let x = -480;
  let i = 0;
  while (x < 2480) {
    const step = 52 + hash(seed + i * 1.7) * 88;
    const peak =
      y -
      (pale ? 14 : 22) -
      hash(seed + i * 3.1) * (pale ? 38 : 52) +
      breeze(f, seed + i, x) * (pale ? 2.2 : 4.5);
    const mid = x + step * (0.35 + hash(seed + i * 5) * 0.3);
    d += ` Q ${mid.toFixed(1)} ${peak.toFixed(1)} ${(x + step).toFixed(1)} ${(y + 6 + hash(seed + i * 2) * 16).toFixed(1)}`;
    x += step;
    i += 1;
  }
  d += ` L 2480 ${y + 110} L -480 ${y + 110} Z`;
  const blobs: React.ReactNode[] = [];
  let bx = -400;
  let bi = 0;
  while (bx < 2400 && bi < 40) {
    const ww = breeze(f, seed + bi + 20, bx);
    const rx = 36 + hash(seed + bi * 2) * (pale ? 54 : 70);
    const ry = 16 + hash(seed + bi * 3) * (pale ? 22 : 30);
    blobs.push(
      <ellipse
        key={bi}
        cx={bx + ww * (pale ? 2 : 4)}
        cy={y - 6 - hash(seed + bi * 7) * (pale ? 28 : 40)}
        rx={rx}
        ry={ry}
        fill={bi % 2 ? fill : fill2}
        opacity={0.55 + hash(bi) * 0.3}
      />,
    );
    bx += 38 + hash(seed + bi * 4.2) * 62;
    bi += 1;
  }
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-air`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8e8ee" stopOpacity={pale ? 0.14 : 0.07} />
          <stop offset="100%" stopColor="#d8e8ee" stopOpacity={0} />
        </linearGradient>
        <filter id={`${uid}-soft`} x="-8%" y="-30%" width="116%" height="170%">
          <feGaussianBlur stdDeviation={pale ? 3.6 : 1.8} />
        </filter>
      </defs>
      <g filter={`url(#${uid}-soft)`} opacity={pale ? 0.62 : 0.82}>
        <path d={d} fill={fill} />
        {blobs}
      </g>
      <rect x={-500} y={y - 56} width={3100} height={96} fill={`url(#${uid}-air)`} />
    </g>
  );
}

export const SvgFarCanopy: React.FC<{
  y?: number; dense?: boolean; f?: number; seed?: number; ridgeOnly?: boolean;
  /** a second foliage mass in front of the plants, so only crowns poke out (no lone lollipop trees) */
  buryTrunks?: boolean;
}> = ({
  y = 280, dense = false, f = 0, seed = 1, ridgeOnly = false, buryTrunks = false,
}) => {
  const pale = !dense;
  const amp = pale ? 0.38 : 0.9;
  /* the treeline sits low so the clear blue sky and its clouds stay open (director, 2026-11-30) */
  const drop = 82;
  const xs = ridgeOnly ? [] : scatterFar(dense ? 11 : 7, seed * 17 + (dense ? 9 : 2), -180, 2140);
  return (
    <g transform={`translate(0, ${drop})`}>
      <FarRidge y={y + 18} f={f} seed={seed} pale={pale} />
      {xs.map((px, i) => {
        const s = (dense ? 0.26 : 0.15) + hash(seed + i * 4) * (dense ? 0.2 : 0.14);
        const yOff = (hash(seed + i * 7) - 0.5) * (dense ? 16 : 12);
        return (
          <g key={`${seed}-${i}`} opacity={pale ? 0.7 : 0.88}>
            <FarPlant
              x={px}
              y={y + 4 + yOff}
              f={f}
              seed={seed * 31 + i * 13}
              s={s}
              pale={pale}
              amp={amp}
            />
          </g>
        );
      })}
      {buryTrunks && !ridgeOnly && <FarRidge y={y + 2} f={f} seed={seed + 1000} pale={pale} />}
      {Array.from({ length: dense ? 8 : 5 }, (_, i) => {
        const drift = ((f * (0.35 + hash(seed + i) * 0.45) + i * 210) % 2500) - 200;
        const my = y - 70 + hash(seed + i * 5) * 110 + noise2D(`mote-${seed}`, f * 0.04, i) * 6;
        return (
          <circle
            key={`m${i}`}
            cx={drift}
            cy={my}
            r={1.1 + hash(i) * 1.4}
            fill="#fff8e8"
            opacity={0.18 + hash(i * 2) * 0.22}
          />
        );
      })}
    </g>
  );
};

export const SvgWater: React.FC<{ y: number; h: number; f?: number; pond?: boolean }> = ({ y, h, f = 0, pond }) => {
  const uid = `w${useId().replace(/:/g, "")}`;
  const deep = pond ? "#3a7a6a" : "#4a8a88";
  const lite = pond ? "#8ec8b4" : "#9ed0c8";
  return (
    <g>
      <defs>
        <linearGradient id={uid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lite} />
          <stop offset="55%" stopColor={deep} />
          <stop offset="100%" stopColor="#2a5a58" />
        </linearGradient>
      </defs>
      <rect x={-700} y={y} width={3400} height={h} fill={`url(#${uid})`} />
      {Array.from({ length: 11 }, (_, i) => {
        const yy = y + 16 + i * (h / 12);
        const d = Array.from({ length: 16 }, (__, k) => {
          const px = -700 + k * 220;
          const py = yy + Math.sin(f * 0.04 + i + k * 0.6) * (4 + (i % 3));
          return `${k === 0 ? "M" : "L"} ${px} ${py.toFixed(1)}`;
        }).join(" ");
        return <path key={i} d={d} fill="none" stroke="#e8fff8" strokeWidth={1.2} opacity={0.18 + (i % 2) * 0.08} />;
      })}
      <rect x={-700} y={y} width={3400} height={28} fill="#d8f0e4" opacity={0.28} />
    </g>
  );
};

/** Palm: the detailed coconut palm. `h` keeps its old meaning of overall height. */
export const SvgPalm: React.FC<{ x: number; y: number; h?: number; f?: number; flip?: boolean }> = ({
  x, y, h = 520, f = 0, flip,
}) => (
  <CoconutPalm x={x} y={y} h={h * 0.76} f={f} seed={Math.round(Math.abs(x)) % 97} lean={(flip ? -1 : 1) * h * (0.05 + hash(x * 0.07) * 0.06)} />
);

/** Banana: thick stem and broad torn leaves. */
export const SvgBanana: React.FC<{ x: number; y: number; h?: number; f?: number }> = ({ x, y, h = 320, f = 0 }) => (
  <FieldBanana x={x} y={y} h={h * 0.9} f={f} seed={Math.round(Math.abs(x)) % 89} />
);

/** Shade tree: the leaf-by-leaf mango. `fruit` is kept for callers; fruit dots no longer float on the crown. */
export const SvgCanopyTree: React.FC<{ x: number; y: number; h?: number; fruit?: "mango" | "jamun" | "none"; f?: number }> = ({
  x, y, h = 480, f = 0,
}) => (
  <FieldMangoTree x={x} y={y} s={h / 1040} f={f} seed={Math.round(Math.abs(x)) % 83} density={0.55} flip={x > 960} />
);

export const SvgTulsi: React.FC<{ x: number; y: number; h?: number; f?: number }> = ({ x, y, h = 220, f = 0 }) => {
  const s = h / 220;
  const sway = 1.3 * Math.sin(f * 0.03);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={28} ry={6} fill="#1e2a12" opacity={0.2} />
      <rect x={-22} y={-28} width={44} height={28} fill="#d8c4a0" />
      <rect x={-22} y={-28} width={44} height={6} fill="#f0e4cc" />
      {Array.from({ length: 3 }, (_, r) =>
        Array.from({ length: 5 }, (_, c) => (
          <rect key={`${r}${c}`} x={-20 + c * 8} y={-24 + r * 8} width={7} height={6} fill="#c4a070" stroke="#8a6238" strokeWidth={0.4} />
        )),
      )}
      <g transform={`rotate(${sway.toFixed(2)} 0 -28)`}>
        {Array.from({ length: 12 }, (_, i) => {
          const a = -70 + i * 13;
          return (
            <ellipse
              key={i}
              cx={Math.sin((a * Math.PI) / 180) * 16}
              cy={-70 + Math.cos((a * Math.PI) / 180) * 10}
              rx={7}
              ry={12}
              fill={i % 2 ? "#4a8a3c" : "#5a9a48"}
              transform={`rotate(${a} 0 -55)`}
            />
          );
        })}
        <ellipse cx={0} cy={-78} rx={18} ry={14} fill="#3a7a30" />
      </g>
    </g>
  );
};
