/**
 * SVG-only sky, water, trees for library samples (STO-25). No photo plates.
 */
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

export const SvgSky: React.FC<{ kind?: "morning" | "pond" | "afternoon"; f?: number }> = ({ kind = "morning", f = 0 }) => {
  const uid = `sky${useId().replace(/:/g, "")}`;
  const top = kind === "afternoon" ? "#8eb4d0" : kind === "pond" ? "#8ec4c8" : "#7fb6d8";
  const mid = kind === "afternoon" ? "#f3d4a4" : kind === "pond" ? "#d7ebe8" : "#cfe0d8";
  const bot = kind === "afternoon" ? "#ffe2a8" : kind === "pond" ? "#c8e0d4" : "#e8f0dc";
  const sunX = kind === "afternoon" ? 1560 : 1480;
  const sunY = kind === "afternoon" ? 210 : 200;
  return (
    <g>
      <defs>
        <linearGradient id={uid} gradientUnits="userSpaceOnUse" x1={0} y1={-280} x2={0} y2={720}>
          <stop offset="0%" stopColor={top} />
          <stop offset="48%" stopColor={mid} />
          <stop offset="100%" stopColor={bot} />
        </linearGradient>
        <radialGradient id={`${uid}-sun`}>
          <stop offset="0%" stopColor="#fffbe8" />
          <stop offset="18%" stopColor="#fff0b8" stopOpacity={0.9} />
          <stop offset="52%" stopColor="#ffd98a" stopOpacity={0.28} />
          <stop offset="100%" stopColor="#ffd98a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-800} y={-360} width={3600} height={1200} fill={`url(#${uid})`} />
      <circle cx={sunX} cy={sunY} r={340} fill={`url(#${uid}-sun)`} />
      <circle cx={sunX} cy={sunY} r={48} fill="#fffaf0" opacity={0.85} />
      {Array.from({ length: 9 }, (_, i) => {
        const span = 3400;
        const drift = f * (0.22 + hash(i) * 0.28);
        const cx = (((-500 + i * 390 + drift) % span) + span) % span - 500;
        const cy = 40 + hash(i * 3) * 210;
        const s = 0.72 + hash(i * 5) * 0.85;
        const warm = kind === "afternoon";
        const puff = warm ? "#fff6e8" : "#fffaf0";
        const hi = warm ? "#ffffff" : "#ffffff";
        const shade = warm ? "#e9dccb" : "#d4e0ea";
        return (
          <g key={i} transform={`translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) scale(${s.toFixed(3)})`} opacity={0.88}>
            <ellipse cx={0} cy={6} rx={132} ry={28} fill={puff} />
            <ellipse cx={-58} cy={-14} rx={64} ry={30} fill={puff} />
            <ellipse cx={46} cy={-22} rx={78} ry={38} fill={hi} />
            <ellipse cx={-18} cy={-28} rx={50} ry={22} fill={hi} opacity={0.85} />
            <ellipse cx={90} cy={2} rx={54} ry={22} fill={puff} />
            <ellipse cx={0} cy={16} rx={140} ry={14} fill={shade} opacity={0.55} />
          </g>
        );
      })}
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
          <stop offset="0%" stopColor="#d8e8ee" stopOpacity={pale ? 0.55 : 0.28} />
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
      <rect x={-500} y={y - 130} width={3100} height={170} fill={`url(#${uid}-air)`} />
    </g>
  );
}

export const SvgFarCanopy: React.FC<{
  y?: number; dense?: boolean; f?: number; seed?: number; ridgeOnly?: boolean;
}> = ({
  y = 280, dense = false, f = 0, seed = 1, ridgeOnly = false,
}) => {
  const pale = !dense;
  const amp = pale ? 0.38 : 0.9;
  const xs = ridgeOnly ? [] : scatterFar(dense ? 11 : 7, seed * 17 + (dense ? 9 : 2), -180, 2140);
  return (
    <g>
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

export const SvgPalm: React.FC<{ x: number; y: number; h?: number; f?: number; flip?: boolean }> = ({
  x, y, h = 520, f = 0, flip,
}) => {
  const s = h / 520;
  const w = breeze(f, x * 0.01, x);
  const n = 5 + Math.floor(hash(x * 0.07) * 4);
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -s : s}, ${s})`}>
      <ellipse cx={0} cy={6} rx={28} ry={8} fill="#1e2a12" opacity={0.22} />
      <path d="M -10 0 Q -6 -220 0 -360 Q 6 -220 10 0 Z" fill="#8a6238" />
      <path d="M -4 0 Q -2 -220 1 -360" stroke="#d4a060" strokeWidth={3} fill="none" opacity={0.35} />
      {Array.from({ length: n }, (_, i) => {
        const rot = -95 + (i / Math.max(1, n - 1)) * 190 + (hash(x + i * 11) - 0.5) * 22;
        const len = 95 + hash(x + i * 3) * 50;
        const flap = w * (4.5 + i * 0.8) + noise2D(`palm-${x}-${i}`, f * 0.06, i) * 3.2;
        return (
          <g key={i} transform={`translate(0, ${-350 + w * 3}) rotate(${(rot + flap).toFixed(1)})`}>
            <path d={`M 0 0 Q ${len * 0.38} -14 ${len} 10 Q ${len * 0.42} 8 0 0 Z`} fill={i % 2 ? "#4a7a32" : "#5a8a3c"} />
            <path d={`M 0 0 Q ${len * 0.34} -4 ${len * 0.96} 8`} stroke="#2a4a18" strokeWidth={1} fill="none" opacity={0.35} />
          </g>
        );
      })}
      <ellipse cx={-8} cy={-300} rx={7} ry={9} fill="#3a7a28" />
      <ellipse cx={10} cy={-292} rx={6} ry={8} fill="#6a9a3c" />
    </g>
  );
};

export const SvgBanana: React.FC<{ x: number; y: number; h?: number; f?: number }> = ({ x, y, h = 320, f = 0 }) => {
  const s = h / 320;
  const sway = Math.sin(f * 0.025) * 1.8;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={36} ry={8} fill="#1e2a12" opacity={0.2} />
      <rect x={-8} y={-90} width={16} height={94} fill="#6a8448" rx={4} />
      {[-48, -22, 18, 48, -8].map((rot, i) => (
        <g key={i} transform={`translate(0, -88) rotate(${rot + sway * (i % 2 ? 1 : -1)})`}>
          <path d="M 0 0 C -18 -10 -28 70 0 150 C 28 70 18 -10 0 0 Z" fill={["#5e8a3a", "#6c9744", "#7aa24e", "#4e7a32", "#6a9a40"][i]} />
          <path d="M 0 0 Q 0 80 0 148" stroke="#3a5a22" strokeWidth={1.2} fill="none" opacity={0.4} />
        </g>
      ))}
    </g>
  );
};

export const SvgCanopyTree: React.FC<{ x: number; y: number; h?: number; fruit?: "mango" | "jamun" | "none"; f?: number }> = ({
  x, y, h = 480, fruit = "none", f = 0,
}) => {
  const s = h / 480;
  const col = fruit === "jamun" ? "#4a6a38" : "#5a8a3c";
  const w = breeze(f, x * 0.008);
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={42} ry={10} fill="#1e2a12" opacity={0.22} />
      <path d="M -18 0 L -8 -220 L 10 -220 L 16 0 Z" fill="#6a4a28" />
      <path d="M -8 -80 L -70 -140 L -40 -90 Z" fill="#5a3a1c" />
      <path d="M 6 -100 L 64 -150 L 28 -88 Z" fill="#5a3a1c" />
      <g transform={`rotate(${(w * 1.1).toFixed(2)} 0 0)`}>
      <ellipse cx={-10 + w * 2} cy={-280} rx={120} ry={90} fill={col} />
      <ellipse cx={50 + w * 3} cy={-250} rx={90} ry={70} fill="#6a9a48" />
      <ellipse cx={-70 + w * 1.6} cy={-240} rx={80} ry={64} fill="#4e7a32" />
      <ellipse cx={20 + w * 2.4} cy={-310} rx={70} ry={50} fill="#7aaa52" opacity={0.85} />
      {fruit !== "none" &&
        Array.from({ length: 14 }, (_, i) => {
          const hx = hash(i * 2.2);
          const hy = hash(i * 4.1);
          return (
            <ellipse
              key={i}
              cx={-80 + hx * 160}
              cy={-320 + hy * 90}
              rx={fruit === "jamun" ? 5 : 7}
              ry={fruit === "jamun" ? 7 : 9}
              fill={fruit === "jamun" ? "#5a2870" : "#e0a030"}
            />
          );
        })}
      </g>
    </g>
  );
};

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
