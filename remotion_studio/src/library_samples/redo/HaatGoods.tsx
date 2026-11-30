/**
 * Gayali haat goods: heaped cane baskets, flat fish baskets, clay pots, jute sacks, hanging bunches.
 * All SVG. Origins are on the ground (or the counter top) under the middle. Sun from the right.
 * Nothing here moves: market goods sit still.
 */
import React from "react";
import { hash } from "../../cinematic/core/anim";

export type Produce =
  | "brinjal" | "pumpkin" | "lau" | "potol" | "chilli" | "shak" | "lemon" | "radish" | "rice" | "dal" | "haldi";

const INK = "#3a2412";

const Item: React.FC<{ kind: Produce; seed: number }> = ({ kind, seed }) => {
  const rot = (hash(seed) - 0.5) * 80;
  const alt = hash(seed + 5) > 0.5;
  switch (kind) {
    case "brinjal":
      return (
        <g transform={`rotate(${rot})`}>
          <path d="M -13 0 C -13 -9 -2 -9 5 -6 C 11 -4 13 3 6 6 C -3 10 -13 8 -13 0 Z" fill={alt ? "#6a3474" : "#7e4286"} stroke={INK} strokeWidth={0.7} />
          <ellipse cx={-6} cy={-3.4} rx={4.4} ry={2} fill="#c592cc" opacity={0.6} />
          <path d="M 5 -6 L 13 -4 L 9 -1 L 13 3 L 6 3 Z" fill="#4e7a30" />
        </g>
      );
    case "pumpkin":
      return (
        <g>
          <ellipse rx={19} ry={14} fill={alt ? "#d8902c" : "#7e9440"} stroke={INK} strokeWidth={0.8} />
          {[-11, -4, 4, 11].map((k) => <path key={k} d={`M ${k * 0.5} -13 Q ${k * 1.7} 0 ${k * 0.5} 13`} fill="none" stroke={alt ? "#9a5a14" : "#4e6422"} strokeWidth={1.3} />)}
          <ellipse cx={7} cy={-6} rx={6} ry={3.4} fill={alt ? "#f6c862" : "#c4cc70"} opacity={0.7} />
          <path d="M 0 -13 q 1 -7 7 -8" fill="none" stroke="#5c6a28" strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    case "lau":
      return (
        <g transform={`rotate(${rot * 0.35})`}>
          <path d="M -24 2 C -24 -10 -8 -11 0 -5 C 6 -2 14 -6 21 -4 C 27 -1 24 5 18 5 C 10 4 6 4 0 8 C -10 14 -24 12 -24 2 Z" fill={alt ? "#bcd37a" : "#a9c56a"} stroke={INK} strokeWidth={0.7} />
          <ellipse cx={-12} cy={-3} rx={8} ry={3} fill="#e8f2b8" opacity={0.6} />
          <path d="M 23 -1 q 6 -3 6 -9" fill="none" stroke="#587a2c" strokeWidth={2.6} strokeLinecap="round" />
        </g>
      );
    case "potol":
      return (
        <g transform={`rotate(${rot})`}>
          <path d="M -11 0 C -6 -8 6 -8 11 0 C 6 7 -6 7 -11 0 Z" fill={alt ? "#7ea23c" : "#9cbc54"} stroke="#33501c" strokeWidth={0.8} />
          <path d="M -7 -1 Q 0 -4 8 -1 M -7 2 Q 0 4 7 2" stroke="#e4efb4" strokeWidth={1} fill="none" opacity={0.7} />
        </g>
      );
    case "chilli":
      return (
        <g transform={`rotate(${rot})`}>
          <path d="M -10 2 Q -2 -8 9 -3 Q 1 -1 -10 2 Z" fill={alt ? "#c8301e" : "#e04a24"} stroke={INK} strokeWidth={0.5} />
          <path d="M 9 -3 l 4 -3" stroke="#4e7a28" strokeWidth={2} strokeLinecap="round" />
        </g>
      );
    case "shak":
      return (
        <g transform={`rotate(${rot * 0.5})`}>
          {[-48, -18, 12, 42].map((a, i) => (
            <g key={a} transform={`rotate(${a})`}>
              <path d="M 0 6 C -9 -3 -7 -18 0 -23 C 7 -18 9 -3 0 6 Z" fill={["#3f7a2a", "#5a9636", "#74ac44", "#4c8630"][(i + seed) % 4]} stroke="#26461a" strokeWidth={0.6} />
              <path d="M 0 5 L 0 -17" stroke="#c4de8c" strokeWidth={0.9} />
            </g>
          ))}
        </g>
      );
    case "lemon":
      return (
        <g>
          <ellipse rx={8.5} ry={7} fill={alt ? "#e2c836" : "#aec23c"} stroke={INK} strokeWidth={0.6} />
          <ellipse cx={2.6} cy={-2.6} rx={3} ry={2} fill="#f8f2a8" opacity={0.75} />
        </g>
      );
    case "radish":
      return (
        <g transform={`rotate(${rot * 0.45})`}>
          <path d="M -18 4 C -6 -6 8 -9 13 -4 C 14 3 0 5 -18 4 Z" fill="#f2ead6" stroke={INK} strokeWidth={0.6} />
          <path d="M 11 -5 q 6 -12 14 -12 q -2 10 -10 13 q 9 -3 14 2 q -9 6 -17 0 Z" fill="#5a9034" />
        </g>
      );
    default:
      return null;
  }
};

const SIZE: Record<Produce, number> = {
  brinjal: 18, pumpkin: 25, lau: 27, potol: 14, chilli: 11, shak: 17, lemon: 12, radish: 20, rice: 0, dal: 0, haldi: 0,
};

const GRAIN: Record<string, [string, string, string]> = {
  rice: ["#e8dcb4", "#fdf8e2", "#bca874"],
  dal: ["#d87c34", "#f4a854", "#9a4c1c"],
  haldi: ["#e0a41c", "#f8d048", "#9c6c0c"],
};

/** A heap standing on a rim of half-width r whose centre is (0, 0). */
export const Heap: React.FC<{ r: number; kind: Produce; seed: number }> = ({ r, kind, seed }) => {
  const grain = GRAIN[kind];
  if (grain) {
    const d = `M ${-r * 0.92} 2 C ${-r * 0.6} ${-r * 0.22} ${-r * 0.24} ${-r * 0.74} 0 ${-r * 0.76} C ${r * 0.28} ${-r * 0.72} ${r * 0.62} ${-r * 0.2} ${r * 0.92} 2 Q 0 ${r * 0.3} ${-r * 0.92} 2 Z`;
    return (
      <g>
        <path d={d} fill={grain[0]} />
        <path d={`M 0 ${-r * 0.76} C ${r * 0.28} ${-r * 0.72} ${r * 0.62} ${-r * 0.2} ${r * 0.92} 2 Q ${r * 0.5} ${r * 0.1} ${r * 0.2} ${r * 0.12} Q ${r * 0.34} ${-r * 0.36} 0 ${-r * 0.76} Z`} fill={grain[1]} />
        <path d={`M ${-r * 0.92} 2 C ${-r * 0.6} ${-r * 0.22} ${-r * 0.3} ${-r * 0.66} ${-r * 0.06} ${-r * 0.75} Q ${-r * 0.4} ${-r * 0.2} ${-r * 0.4} ${r * 0.1} Z`} fill={grain[2]} opacity={0.45} />
        {Array.from({ length: 38 }, (_, i) => {
          const u = (hash(seed + i) - 0.5) * 1.6;
          const v = hash(seed + i * 3 + 1) * 0.62 * Math.max(0, 1 - Math.abs(u) * 1.1);
          return <ellipse key={i} cx={u * r} cy={-v * r} rx={Math.max(1, r * 0.035)} ry={Math.max(0.7, r * 0.022)} fill={i % 2 ? grain[1] : grain[2]} />;
        })}
      </g>
    );
  }
  const base = SIZE[kind];
  const k = Math.max(0.5, Math.min(1.25, r / 52));
  const step = base * k * 1.05;
  const rows = kind === "pumpkin" || kind === "lau" ? 2 : 3;
  const items: { x: number; y: number; s: number }[] = [];
  for (let row = 0; row < rows; row++) {
    const half = r * (0.86 - row * 0.24);
    const n = Math.max(1, Math.round((half * 2) / step));
    for (let i = 0; i < n; i++) {
      const u = n === 1 ? 0.5 : i / (n - 1);
      items.push({
        x: (u - 0.5) * 2 * (half - step * 0.3) + (hash(seed + row * 13 + i) - 0.5) * step * 0.4,
        y: -row * step * 0.52 + (row === 0 ? 1 : 0) - Math.sin(u * Math.PI) * 4 * k + (hash(seed + row * 7 + i * 5) - 0.5) * 4,
        s: k * (0.9 + hash(seed + row + i * 11) * 0.24),
      });
    }
  }
  return (
    <g>
      <ellipse cx={0} cy={-2} rx={r * 0.88} ry={r * 0.24} fill={kind === "chilli" ? "#7e2410" : kind === "brinjal" ? "#38183c" : "#33461a"} />
      {items.reverse().map((p, i) => (
        <g key={i} transform={`translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)}) scale(${p.s.toFixed(2)})`}>
          <Item kind={kind} seed={seed + i * 17} />
        </g>
      ))}
    </g>
  );
};

/** A deep woven dala with its heap. (x, y) is where it stands; r is the rim half-width. */
export const Basket: React.FC<{ x: number; y: number; r: number; kind?: Produce; seed: number; h?: number; tilt?: number }> = ({
  x, y, r, kind, seed, h, tilt = 0,
}) => {
  const hh = h ?? r * 0.62;
  const ry = r * 0.28;
  const body = `M ${-r} ${-hh} C ${-r * 1.02} ${-hh * 0.45} ${-r * 0.76} 0 ${-r * 0.46} ${r * 0.05} Q 0 ${r * 0.14} ${r * 0.46} ${r * 0.05} C ${r * 0.76} 0 ${r * 1.02} ${-hh * 0.45} ${r} ${-hh} Z`;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${tilt})`}>
      <ellipse cx={-r * 0.14} cy={r * 0.1} rx={r * 0.98} ry={r * 0.18} fill="#2a1606" opacity={0.3} />
      <path d={body} fill={hash(seed) > 0.5 ? "#c49a55" : "#b58a48"} stroke="#5c3c18" strokeWidth={1.1} />
      <path d={`M ${r} ${-hh} C ${r * 1.02} ${-hh * 0.45} ${r * 0.76} 0 ${r * 0.46} ${r * 0.05} C ${r * 0.62} ${-hh * 0.4} ${r * 0.66} ${-hh * 0.7} ${r * 0.6} ${-hh * 0.9} Z`} fill="#e4c17a" opacity={0.75} />
      <path d={`M ${-r} ${-hh} C ${-r * 1.02} ${-hh * 0.45} ${-r * 0.76} 0 ${-r * 0.46} ${r * 0.05} C ${-r * 0.56} ${-hh * 0.4} ${-r * 0.58} ${-hh * 0.7} ${-r * 0.55} ${-hh * 0.9} Z`} fill="#6a461e" opacity={0.35} />
      {Array.from({ length: 11 }, (_, i) => {
        const u = (i / 10) * 2 - 1;
        return <path key={i} d={`M ${u * r * 0.94} ${-hh + 3} Q ${u * r * 0.86} ${-hh * 0.4} ${u * r * 0.46} ${r * 0.05}`} fill="none" stroke="#765224" strokeWidth={Math.max(0.9, r * 0.028)} opacity={0.7} />;
      })}
      {[0.28, 0.54, 0.78].map((t) => {
        const w = r * (1 - t * t * 0.4);
        return <path key={t} d={`M ${-w} ${-hh * (1 - t)} Q 0 ${-hh * (1 - t) + ry * 1.5} ${w} ${-hh * (1 - t)}`} fill="none" stroke="#e8ca8c" strokeWidth={Math.max(1.2, r * 0.045)} strokeDasharray={`${r * 0.13} ${r * 0.08}`} />;
      })}
      <ellipse cx={0} cy={-hh} rx={r} ry={ry} fill="#d9b570" stroke="#5c3c18" strokeWidth={1.2} />
      <ellipse cx={0} cy={-hh + 1} rx={r * 0.88} ry={ry * 0.74} fill="#5a3a18" />
      {kind && (
        <g transform={`translate(0, ${-hh})`}>
          <Heap r={r * 0.94} kind={kind} seed={seed + 3} />
        </g>
      )}
      <path d={`M ${-r} ${-hh} Q ${-r * 0.8} ${-hh + ry * 1.12} 0 ${-hh + ry} Q ${r * 0.8} ${-hh + ry * 1.12} ${r} ${-hh}`} fill="none" stroke="#e6c588" strokeWidth={Math.max(2, r * 0.085)} strokeLinecap="round" />
      <path d={`M ${-r} ${-hh} Q ${-r * 0.8} ${-hh + ry * 1.12} 0 ${-hh + ry} Q ${r * 0.8} ${-hh + ry * 1.12} ${r} ${-hh}`} fill="none" stroke="#6a4418" strokeWidth={Math.max(1.4, r * 0.06)} strokeDasharray={`${r * 0.05} ${r * 0.11}`} />
    </g>
  );
};

/** One silver river fish, nose at the right. About 60 long at s = 1. */
export const Fish: React.FC<{ x: number; y: number; s?: number; rot?: number; rui?: boolean }> = ({ x, y, s = 1, rot = 0, rui }) => (
  <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -22 0 L -34 -9 Q -30 0 -34 9 Z" fill={rui ? "#b06a4c" : "#8296a0"} stroke="#33444c" strokeWidth={0.8} />
    <path d="M -24 0 C -12 -13 14 -13 28 -1 C 15 11 -10 11 -24 0 Z" fill="#cfdde2" stroke="#3c5058" strokeWidth={1} />
    <path d="M -24 0 C -12 -13 14 -13 28 -1 C 12 -5 -8 -5 -24 0 Z" fill={rui ? "#8a5c48" : "#587480"} />
    <path d="M -14 3 Q 4 8 18 2" fill="none" stroke="#ffffff" strokeWidth={1.8} opacity={0.85} />
    <path d="M -4 -9 L -10 -15 L 6 -11 Z" fill={rui ? "#9a5a40" : "#6c8894"} />
    <path d="M 15 -6 Q 10 0 15 6" fill="none" stroke="#4c626c" strokeWidth={1.2} />
    <circle cx={20} cy={-2.4} r={2.3} fill="#fff4c8" />
    <circle cx={20.4} cy={-2.4} r={1.2} fill="#14120c" />
  </g>
);

/** Wide shallow jhuri of fish on banana leaf. (x, y) is its base. */
export const FishBasket: React.FC<{ x: number; y: number; r: number; seed: number; rui?: boolean }> = ({ x, y, r, seed, rui }) => {
  const ry = r * 0.34;
  const hh = r * 0.28;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <ellipse cx={-r * 0.1} cy={r * 0.12} rx={r * 1.04} ry={ry * 0.8} fill="#2a1606" opacity={0.3} />
      <path d={`M ${-r} ${-hh} C ${-r} 0 ${-r * 0.6} ${ry * 0.7} 0 ${ry * 0.72} C ${r * 0.6} ${ry * 0.7} ${r} 0 ${r} ${-hh} Z`} fill="#b58a46" stroke="#5c3c18" strokeWidth={1.2} />
      {Array.from({ length: 17 }, (_, i) => {
        const u = (i / 16) * 2 - 1;
        return <path key={i} d={`M ${u * r * 0.97} ${-hh + 3} Q ${u * r * 0.9} ${ry * 0.1} ${u * r * 0.62} ${ry * 0.52}`} fill="none" stroke={i % 2 ? "#6e4a1e" : "#e2c284"} strokeWidth={2} />;
      })}
      <ellipse cx={0} cy={-hh} rx={r} ry={ry} fill="#dcb872" stroke="#5c3c18" strokeWidth={1.4} />
      <ellipse cx={0} cy={-hh + 1} rx={r * 0.88} ry={ry * 0.8} fill="#5c8a30" />
      <path d={`M ${-r * 0.8} ${-hh} Q 0 ${-hh - 5} ${r * 0.8} ${-hh + 2}`} fill="none" stroke="#c8dc84" strokeWidth={2} />
      {[
        { u: -0.3, v: -0.42, a: 8 }, { u: 0.34, v: -0.34, a: 168 }, { u: -0.45, v: 0.06, a: -6 },
        { u: 0.18, v: 0.02, a: 12 }, { u: 0.45, v: 0.28, a: 184 }, { u: -0.12, v: 0.4, a: 172 },
      ].map((p, i) => (
        <Fish key={i} x={p.u * r} y={-hh + p.v * ry} s={(r / 82) * (0.86 + hash(seed + i) * 0.3)} rot={p.a} rui={rui && i % 2 === 0} />
      ))}
    </g>
  );
};

/** Terracotta pot. kind "kolshi" has a narrow neck, "hari" is wide. (x, y) is the foot. */
export const Pot: React.FC<{ x: number; y: number; s?: number; kind?: "kolshi" | "hari"; tone?: number }> = ({ x, y, s = 1, kind = "kolshi", tone = 0 }) => {
  const body = ["#b8603a", "#a8502e", "#c47045", "#8e4a30"][tone % 4];
  const kol = kind === "kolshi";
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <ellipse cx={-5} cy={1} rx={32} ry={7} fill="#2a1606" opacity={0.3} />
      <path
        d={kol ? "M -9 -52 C -8 -44 -30 -42 -30 -22 C -30 -6 -18 2 0 2 C 18 2 30 -6 30 -22 C 30 -42 8 -44 9 -52 Z" : "M -22 -34 C -36 -28 -36 -8 -20 -1 Q 0 6 20 -1 C 36 -8 36 -28 22 -34 Z"}
        fill={body}
        stroke="#58260f"
        strokeWidth={1.1}
      />
      <path d={kol ? "M 10 -44 C 28 -36 32 -14 20 -3 C 25 -18 22 -34 10 -44 Z" : "M 22 -31 C 34 -22 31 -8 20 -2 C 27 -14 27 -24 22 -31 Z"} fill="#e8996a" opacity={0.8} />
      <path d={kol ? "M -24 -34 C -31 -20 -24 -5 -9 0 C -18 -10 -22 -22 -24 -34 Z" : "M -26 -29 C -34 -18 -28 -6 -15 -1 C -22 -10 -26 -18 -26 -29 Z"} fill="#5a240c" opacity={0.35} />
      <path d={kol ? "M -29 -24 Q 0 -14 29 -24 M -27 -17 Q 0 -8 27 -17" : "M -33 -18 Q 0 -8 33 -18"} fill="none" stroke="#6e2e14" strokeWidth={1.4} opacity={0.7} />
      <ellipse cx={0} cy={kol ? -53 : -34} rx={kol ? 14 : 24} ry={kol ? 4.4 : 7} fill="#c9764a" stroke="#58260f" strokeWidth={1.1} />
      <ellipse cx={0} cy={kol ? -53 : -34} rx={kol ? 8.5 : 17} ry={kol ? 2.4 : 4.4} fill="#3c180a" />
    </g>
  );
};

/** Jute sack, rolled mouth open on grain. (x, y) is the foot. */
export const Sack: React.FC<{ x: number; y: number; s?: number; grain?: "rice" | "dal" | "haldi"; seed?: number }> = ({ x, y, s = 1, grain, seed = 2 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={-6} cy={2} rx={56} ry={10} fill="#2a1606" opacity={0.3} />
    <path d="M -36 -72 C -48 -48 -54 -12 -40 0 Q 0 9 42 -1 C 55 -14 48 -50 36 -72 Z" fill="#b99a60" stroke="#6a4c22" strokeWidth={1.3} />
    <path d="M 20 -66 C 42 -48 48 -20 40 -2 C 54 -14 49 -50 36 -72 Z" fill="#dcc088" />
    <path d="M -36 -72 C -48 -48 -54 -12 -40 0 L -22 3 C -36 -20 -32 -48 -22 -66 Z" fill="#7a5a2c" opacity={0.4} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${-40 + i * 2} ${-60 + i * 8} Q 0 ${-52 + i * 8} ${40 - i} ${-61 + i * 8}`} fill="none" stroke={i % 2 ? "#8a6a38" : "#e4cc98"} strokeWidth={1} opacity={0.6} />)}
    <path d="M -8 -62 C -2 -42 -14 -30 -6 -14" fill="none" stroke="#7a5a2c" strokeWidth={1.6} opacity={0.7} />
    {grain ? (
      <g>
        <ellipse cx={0} cy={-72} rx={37} ry={11} fill="#7a5a2c" />
        <g transform="translate(0, -73)"><Heap r={35} kind={grain} seed={seed} /></g>
        <path d="M -39 -73 Q -20 -57 0 -61 Q 22 -57 39 -73" fill="none" stroke="#d4b67a" strokeWidth={9} strokeLinecap="round" />
        <path d="M -39 -70 Q -20 -54 0 -58 Q 22 -54 39 -70" fill="none" stroke="#7a5a2c" strokeWidth={1.6} />
      </g>
    ) : (
      <g>
        <path d="M -36 -72 Q -14 -90 -6 -80 L -16 -102 Q 0 -94 16 -104 L 8 -80 Q 22 -88 36 -72 Q 0 -64 -36 -72 Z" fill="#c8aa70" stroke="#6a4c22" strokeWidth={1.2} />
        <path d="M -13 -81 Q 0 -75 13 -81" fill="none" stroke="#5a3c18" strokeWidth={4} strokeLinecap="round" />
      </g>
    )}
  </g>
);

/** A bunch of bananas on its stalk, hanging from (x, y) on a jute cord. */
export const HangingBananas: React.FC<{ x: number; y: number; s?: number; ripe?: boolean }> = ({ x, y, s = 1, ripe }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <path d="M 0 0 L 0 22" stroke="#7a5a30" strokeWidth={3} />
    <path d="M 0 20 C 3 50 -2 84 1 108" fill="none" stroke="#5c7a2c" strokeWidth={7} strokeLinecap="round" />
    {[30, 48, 66, 82].map((yy, row) => (
      <g key={yy}>
        {[-3, 3, -2, 2, -1, 1, 0].map((k) => {
          const bx = k * (8.6 - row * 0.9);
          const tx = bx * 1.55 + (k === 0 ? 2 : Math.sign(k) * 3);
          const ty = yy + 1 + (3 - Math.abs(k)) * 3;
          const d = `M ${bx * 0.35} ${yy} C ${bx * 0.9} ${yy + 16} ${bx * 1.5} ${yy + 15} ${tx} ${ty}`;
          return (
            <g key={k}>
              <path d={d} fill="none" stroke={ripe ? "#7c5a0c" : "#3c541a"} strokeWidth={10 - row * 0.6} strokeLinecap="round" />
              <path d={d} fill="none" stroke={ripe ? (k > 0 ? "#f6d44a" : "#deae26") : k > 0 ? "#a6c248" : "#82a236"} strokeWidth={8 - row * 0.6} strokeLinecap="round" />
              <circle cx={tx} cy={ty} r={1.8} fill="#3c2a0c" />
            </g>
          );
        })}
        <path d={`M -9 ${yy} Q 0 ${yy + 4} 9 ${yy}`} fill="none" stroke="#5c7226" strokeWidth={5} strokeLinecap="round" />
      </g>
    ))}
    <path d="M 1 108 q -7 10 0 20 q 8 -10 0 -20 Z" fill="#6e2440" />
  </g>
);

/** Conical cane fish trap leaning (polo). (x, y) is the middle of its wide mouth on the ground. */
export const FishTrap: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={-6} cy={2} rx={52} ry={10} fill="#2a1606" opacity={0.28} />
    {Array.from({ length: 15 }, (_, i) => {
      const u = (i / 14) * 2 - 1;
      return <path key={i} d={`M ${u * 44} ${-Math.sqrt(Math.max(0, 1 - u * u)) * -8} C ${u * 40} -42 ${u * 17} -66 ${u * 8} -96`} fill="none" stroke={u > 0.2 ? "#d8b46a" : "#93682c"} strokeWidth={3.2} strokeLinecap="round" />;
    })}
    {[[0, 44, 9], [-30, 38, 8], [-62, 24, 6], [-95, 9, 3]].map(([yy, rx, ry]) => (
      <ellipse key={yy} cx={0} cy={yy} rx={rx} ry={ry} fill="none" stroke="#6a4418" strokeWidth={3} />
    ))}
  </g>
);
