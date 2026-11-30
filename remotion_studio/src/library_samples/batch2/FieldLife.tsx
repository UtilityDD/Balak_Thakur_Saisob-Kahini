/**
 * Playing field life: the boys' things on the earth (the stitched cloth ball, a few marbles, a ডাং-গুলি stick),
 * field flowers at the far edge and in the near corners, two butterflies, two sparrows. No people.
 * The standing spot stays clear. Flowers keep to the edges, never in the playing space.
 */
import React from "react";
import { hash, noise1 } from "../../cinematic/core/anim";
import { Sparrow } from "../../cinematic/life/VillageLife";

export const FlowerPatch: React.FC<{ x: number; y: number; s?: number; f: number; seed: number; n?: number }> = ({ x, y, s = 1, f, seed, n = 16 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    {Array.from({ length: n + 8 }, (_, i) => {
      const lx = (hash(seed + i) - 0.5) * 150;
      const h = 14 + hash(seed + i * 3) * 30;
      const lean = noise1(f * 0.03 + i, seed) * 2.4 + (hash(seed + i * 5) - 0.5) * 10;
      return <path key={`l${i}`} d={`M ${lx} 4 Q ${lx + lean * 0.4} ${-h * 0.6} ${lx + lean} ${-h}`} fill="none" stroke={i % 2 ? "#4c7230" : "#6c9440"} strokeWidth={3.4} strokeLinecap="round" />;
    })}
    {Array.from({ length: n }, (_, i) => {
      const lx = (hash(seed + i * 7) - 0.5) * 138;
      const h = 18 + hash(seed + i * 11) * 28;
      const sway = noise1(f * 0.03 + i, seed + 2) * 2.2;
      const col = ["#fbf6ea", "#f4c430", "#e8788a", "#fbf6ea", "#b88ad8"][(seed + i) % 5];
      return (
        <g key={i} transform={`translate(${lx + sway}, ${-h})`}>
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-5} rx={3.1} ry={5.4} fill={col} transform={`rotate(${a})`} />)}
          <circle r={2.4} fill="#d98a1a" />
        </g>
      );
    })}
  </g>
);

const Butterfly: React.FC<{ x: number; y: number; f: number; seed: number; wing: string }> = ({ x, y, f, seed, wing }) => {
  const dx = noise1(f * 0.022, seed) * 70;
  const dy = noise1(f * 0.029, seed + 7) * 34;
  const flap = 0.35 + Math.abs(Math.sin(f * 0.75 + seed)) * 0.65;
  return (
    <g transform={`translate(${x + dx}, ${y + dy}) rotate(${noise1(f * 0.04, seed + 3) * 18})`}>
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side * flap}, 1)`}>
          <path d="M 0 -2 C 8 -18 22 -16 18 -4 C 16 2 6 2 0 0 Z" fill={wing} stroke="#3a2a12" strokeWidth={0.9} />
          <path d="M 0 1 C 10 2 16 10 9 13 C 4 14 1 8 0 3 Z" fill={wing} stroke="#3a2a12" strokeWidth={0.9} opacity={0.9} />
        </g>
      ))}
      <ellipse cx={0} cy={1} rx={1.8} ry={8} fill="#2a1c0e" />
    </g>
  );
};

export const PlayingFieldLife: React.FC<{ y: number; f: number; seed?: number }> = ({ y, f, seed = 141 }) => (
  <g>
    {/* wild flowers along the far edge, small with distance */}
    {[-80, 210, 640, 1420, 1660, 1930].map((px, i) => (
      <FlowerPatch key={px} x={px} y={724 + hash(i * 3) * 18} s={0.42} f={f} seed={seed + i * 13} n={12} />
    ))}
    <FlowerPatch x={1720} y={866} s={0.74} f={f} seed={seed + 91} />
    <FlowerPatch x={1884} y={912} s={0.9} f={f} seed={seed + 97} />
    {/* the stitched cloth ball resting on the earth */}
    <g transform={`translate(1000, ${y + 6})`}>
      <ellipse cx={4} cy={1} rx={22} ry={5} fill="#5a3c1c" opacity={0.36} />
      <circle cx={0} cy={-18} r={19} fill="#b4533a" />
      <path d="M -17 -26 C -4 -20 6 -20 17 -27" fill="none" stroke="#e8d3a8" strokeWidth={6} />
      <path d="M -14 -7 C -2 -14 10 -13 16 -9" fill="none" stroke="#6a8a9a" strokeWidth={5} />
      <path d="M -2 -37 C 6 -26 6 -10 -2 1" fill="none" stroke="#f4e6c4" strokeWidth={1.8} strokeDasharray="3 3" />
      <ellipse cx={-6} cy={-26} rx={5} ry={3.4} fill="#e8906a" opacity={0.7} />
    </g>
    {/* marbles left mid-game */}
    {[{ x: 1112, dy: 20, c: "#4a7aa0" }, { x: 1136, dy: 12, c: "#6a9a5a" }, { x: 1170, dy: 26, c: "#c08a3a" }, { x: 1230, dy: 8, c: "#8a5a8a" }].map((m) => (
      <g key={m.x}>
        <ellipse cx={m.x + 3} cy={y + m.dy + 5} rx={7} ry={2.6} fill="#5a3c1c" opacity={0.35} />
        <circle cx={m.x} cy={y + m.dy} r={6} fill={m.c} />
        <circle cx={m.x - 2} cy={y + m.dy - 2} r={1.8} fill="#ffffff" opacity={0.85} />
      </g>
    ))}
    {/* dang and guli: the long stick and the small pointed peg */}
    <line x1={1300} y1={y + 28} x2={1420} y2={y + 8} stroke="#5a3c1c" strokeWidth={10} strokeLinecap="round" />
    <line x1={1302} y1={y + 25} x2={1418} y2={y + 5} stroke="#b88a54" strokeWidth={3.4} strokeLinecap="round" />
    <path d={`M 1436 ${y + 26} l 12 -6 l 22 -2 l -12 7 Z`} fill="#8a6234" stroke="#4a3018" strokeWidth={1.4} />
    <Butterfly x={520} y={742} f={f} seed={seed + 1} wing="#f2d23e" />
    <Butterfly x={1700} y={800} f={f} seed={seed + 2} wing="#e98f38" />
    <Sparrow x={1360} y={868} s={0.9} lifeF={f} seed={seed + 4} auto />
    <Sparrow x={1415} y={880} s={0.8} lifeF={f} seed={seed + 9} flip auto />
  </g>
);

/** Near corners at the camera's feet: field flowers and long grass, below the standing space. */
export const PlayingFieldForeground: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FlowerPatch x={60} y={1066} s={1.7} f={f} seed={211} />
    <FlowerPatch x={300} y={1088} s={1.35} f={f} seed={223} n={11} />
    <FlowerPatch x={1650} y={1086} s={1.4} f={f} seed={227} n={11} />
    <FlowerPatch x={1880} y={1062} s={1.75} f={f} seed={229} />
  </g>
);
