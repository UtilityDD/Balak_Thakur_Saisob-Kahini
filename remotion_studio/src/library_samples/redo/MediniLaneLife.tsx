/**
 * Medinimandal lane: what grows and moves. Mango branches hanging over the wall, wild flowers along both edges
 * (small far off, big at the camera's feet), fallen old bricks at the wall foot, butterflies and sparrows.
 */
import React from "react";
import { noise1 } from "../../cinematic/core/anim";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";
import { Sparrow } from "../../cinematic/life/VillageLife";
import { FlowerPatch } from "../batch2/FieldLife";
import { GhibliJabaBlossom } from "../../ghibli_pipeline/GhibliStage";
import { AparajitaVine, JuiShrub, ShiuliShrub, TagarBush } from "../VillageYardLife";
import { Tuft } from "./MediniLaneGround";
import { wallPt } from "./MediniLaneGeo";

const LEAF = "M 0 0 C 8 -9 28 -9 44 0 C 28 8 8 8 0 0 Z";
const TONES = ["#2f5224", "#3f6a2c", "#528236", "#6a9a42", "#85b04e"];

/** one drooping mango branch: a woody stem with sprays of long leaves hanging from it */
export const HangingBough: React.FC<{ x: number; y: number; dx: number; dy: number; f: number; seed: number; s?: number; n?: number }> = ({ x, y, dx, dy, f, seed, s = 1, n = 9 }) => {
  const drift = noise2D(`bough-${seed}`, f * 0.028, 0.5) * 1.4;
  const at = (t: number) => [2 * (1 - t) * t * dx * 0.7 + t * t * dx, 2 * (1 - t) * t * -30 * s + t * t * dy];
  return (
    <g transform={`translate(${x}, ${y}) rotate(${drift.toFixed(2)})`}>
      <path d={`M 0 0 Q ${dx * 0.7} ${-30 * s} ${dx} ${dy}`} fill="none" stroke="#5c4024" strokeWidth={8 * s} strokeLinecap="round" />
      {Array.from({ length: n }, (_, k) => {
        const t = 0.18 + (k / (n - 1)) * 0.82;
        const [px, py] = at(t);
        const flutter = noise2D(`leaf-${seed}`, f * 0.04, k) * 2.4;
        return (
          <g key={k} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${flutter.toFixed(1)})`}>
            {Array.from({ length: 13 }, (_, i) => {
              const rot = -20 + hash(seed + k * 17 + i) * 220;
              const sc = (0.75 + hash(seed + k + i * 5) * 0.6) * s;
              const tone = TONES[Math.min(4, Math.floor(hash(seed * 3 + k * 7 + i * 11) * 3) + (i > 8 ? 2 : 0))];
              return <path key={i} d={LEAF} fill={tone} transform={`translate(${((hash(seed + i * 9 + k) - 0.5) * 44 * s).toFixed(1)}, ${((hash(seed + i * 13 + k) - 0.5) * 30 * s).toFixed(1)}) rotate(${rot.toFixed(0)}) scale(${sc.toFixed(2)})`} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

/** an old brick that has dropped out of the wall */
const Brick: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => (
  <g transform={`translate(${x}, ${y}) scale(${k})`}>
    <ellipse cx={3} cy={8} rx={25} ry={6} fill="#33260f" opacity={0.35} />
    <g transform={`rotate(${r})`}>
      <path d="M -20 -4 L -13 -11 L 23 -9 L 18 -2 Z" fill="#c48a62" />
      <path d="M -20 -4 L 18 -2 L 18 9 L -20 7 Z" fill="#a45e3e" />
      <path d="M 18 -2 L 23 -9 L 23 2 L 18 9 Z" fill="#7a3e28" />
    </g>
  </g>
);

const Butterfly: React.FC<{ x: number; y: number; f: number; seed: number; wing: string; s?: number }> = ({ x, y, f, seed, wing, s = 1 }) => {
  const dx = noise1(f * 0.022, seed) * 56;
  const dy = noise1(f * 0.029, seed + 7) * 30;
  const flap = 0.35 + Math.abs(Math.sin(f * 0.75 + seed)) * 0.65;
  return (
    <g transform={`translate(${x + dx}, ${y + dy}) rotate(${noise1(f * 0.04, seed + 3) * 18}) scale(${s})`}>
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side * flap}, 1)`}>
          <path d="M 0 -2 C 8 -18 22 -16 18 -4 C 16 2 6 2 0 0 Z" fill={wing} stroke="#3a2a12" strokeWidth={0.9} />
          <path d="M 0 1 C 10 2 16 10 9 13 C 4 14 1 8 0 3 Z" fill={wing} stroke="#3a2a12" strokeWidth={0.9} />
        </g>
      ))}
      <ellipse cx={0} cy={1} rx={1.8} ry={8} fill="#2a1c0e" />
    </g>
  );
};

/** a joba (hibiscus) bush: woody stems, toothed leaves, red blooms. It only breathes. */
const Joba: React.FC<{ x: number; y: number; s: number; f: number; seed: number }> = ({ x, y, s, f, seed }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={3} rx={52} ry={9} fill="#1e2a12" opacity={0.24} />
    <g transform={`rotate(${(Math.sin(f * 0.029 + seed) * 1.2).toFixed(2)})`}>
      {[-30, -8, 14, 32].map((a) => <path key={a} d={`M ${a * 0.15} 2 Q ${a * 0.5} -50 ${a * 1.2} -88`} fill="none" stroke="#5a4028" strokeWidth={4} strokeLinecap="round" />)}
      {Array.from({ length: 62 }, (_, i) => {
        const a = hash(seed + i * 3) * Math.PI * 2;
        const d = Math.sqrt(hash(seed + i * 7));
        return <path key={i} d="M 0 0 C 5 -9 17 -9 24 0 C 17 9 5 9 0 0 Z" fill={["#24501f", "#2f6228", "#3f7a33", "#578c3a"][i % 4]} transform={`translate(${(Math.cos(a) * d * 48 - 6).toFixed(1)}, ${(-78 + Math.sin(a) * d * 38).toFixed(1)}) rotate(${(hash(i + seed) * 360).toFixed(0)})`} />;
      })}
      {[[-30, -84], [8, -108], [32, -72], [-6, -62], [-40, -56], [22, -94]].map(([bx, by], i) => (
        <GhibliJabaBlossom key={i} x={bx} y={by} r={10 + (i % 3) * 1.5} rot={i * 47 + seed} />
      ))}
    </g>
  </g>
);

/** marigolds growing from the ground */
const Marigold: React.FC<{ x: number; y: number; s: number; f: number; seed: number }> = ({ x, y, s, f, seed }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={3} rx={44} ry={7} fill="#1e2a12" opacity={0.22} />
    <g transform={`rotate(${(Math.sin(f * 0.033 + seed) * 1.4).toFixed(2)})`}>
      {Array.from({ length: 34 }, (_, i) => {
        const lx = (hash(seed + i * 5) - 0.5) * 72;
        return <path key={i} d={`M ${lx * 0.4} 3 Q ${lx * 0.7} ${-14 - hash(i) * 12} ${lx} ${-22 - hash(seed + i) * 24}`} fill="none" stroke={i % 2 ? "#3c6a28" : "#5a8a34"} strokeWidth={4.4} strokeLinecap="round" />;
      })}
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} transform={`translate(${((hash(seed + i * 11) - 0.5) * 68).toFixed(1)}, ${(-24 - hash(seed + i * 13) * 32).toFixed(1)})`}>
          <circle r={9.5} fill={i % 2 ? "#e8901c" : "#f0b428"} />
          {Array.from({ length: 10 }, (_, k) => <ellipse key={k} cx={0} cy={-6.4} rx={2.8} ry={4.4} fill={i % 2 ? "#f4a830" : "#f8cc44"} transform={`rotate(${k * 36})`} />)}
          <circle r={3.6} fill="#c46a14" />
        </g>
      ))}
    </g>
  </g>
);

export const MediniLaneVerge: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* the fence side: tagar, joba, aparajita, marigold, small far off and larger near */}
    <TagarBush x={412} y={742} s={0.4} f={f} seed={3} />
    <Joba x={352} y={790} s={0.5} f={f} seed={5} />
    <AparajitaVine x={306} y={832} s={0.66} f={f} seed={7} />
    <JuiShrub x={196} y={912} s={0.9} f={f} seed={9} />
    <Joba x={62} y={966} s={1.0} f={f} seed={11} />
    <Marigold x={236} y={992} s={0.92} f={f} seed={13} />
    {/* the wall side */}
    <Marigold x={1000} y={774} s={0.36} f={f} seed={15} />
    <ShiuliShrub x={1102} y={826} s={0.6} f={f} seed={17} />
    <TagarBush x={1254} y={880} s={0.82} f={f} seed={19} />
    <Joba x={1704} y={1050} s={1.1} f={f} seed={21} />
    <Marigold x={1585} y={1008} s={0.9} f={f} seed={23} />
    <ShiuliShrub x={1860} y={1072} s={1.3} f={f} seed={25} />
    {/* grass and small flowers breaking the line where the wall meets the ground */}
    {Array.from({ length: 96 }, (_, i) => {
      const s = 9 / (4 + (i / 96) * 25 + hash(i) * 0.3);
      if (s > 0.85 && s < 1.19) return null;
      const [x, y] = wallPt(s);
      return <Tuft key={i} x={x - hash(i * 7) * 30 * s} y={y + 3 * s + hash(i * 3) * 8 * s} k={s * (0.75 + hash(i * 5) * 0.6)} f={f} seed={i + 900} />;
    })}
    {[0.4, 0.5, 0.63, 0.76, 1.28, 1.42].map((s, i) => {
      const [x, y] = wallPt(s);
      return <FlowerPatch key={s} x={x - 46 * s} y={y + 12 * s} s={s * 0.62} f={f} seed={311 + i * 13} n={8} />;
    })}
    <Brick x={1196} y={909} r={14} k={0.9} />
    <Brick x={1224} y={920} r={-22} k={0.8} />
    <Brick x={1640} y={1030} r={-9} k={1.4} />
    <Brick x={1598} y={1050} r={26} k={1.15} />
    {/* flowers along the fence side of the lane */}
    {Array.from({ length: 70 }, (_, i) => {
      const y = 730 + Math.pow(hash(i * 5 + 61), 1.2) * 340;
      const t = (y - 692) / 390;
      // between the fence foot and the lane's left edge
      const lo = 372 - t * 420;
      const hi = 500 - t * 60;
      const x = lo + hash(i * 9 + 7) * (hi - lo);
      const k = 0.24 + t * 0.9;
      if (i % 3 === 0) {
        return (
          <g key={`d${i}`} transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${k.toFixed(2)})`}>
            {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-4.4} rx={2.6} ry={4.4} fill={["#fbf6ea", "#f4c430", "#e8a0c0"][i % 9 === 0 ? 2 : i % 2]} transform={`rotate(${a})`} />)}
            <circle r={2.2} fill="#d98a1a" />
          </g>
        );
      }
      return <Tuft key={`d${i}`} x={x} y={y} k={k * 0.9} f={f} seed={i + 1700} />;
    })}
    <FlowerPatch x={452} y={752} s={0.28} f={f} seed={141} n={9} />
    <FlowerPatch x={382} y={806} s={0.42} f={f} seed={157} n={10} />
    <FlowerPatch x={286} y={884} s={0.62} f={f} seed={163} n={11} />
    <FlowerPatch x={138} y={984} s={0.95} f={f} seed={181} n={13} />
    <FlowerPatch x={826} y={742} s={0.24} f={f} seed={191} n={8} />
    <Butterfly x={640} y={800} f={f} seed={2} wing="#f2d23e" s={0.9} />
    <Butterfly x={1130} y={742} f={f} seed={5} wing="#e98f38" s={0.8} />
    <Sparrow x={914} y={958} s={0.95} lifeF={f} seed={19} auto />
    <Sparrow x={988} y={974} s={0.86} lifeF={f} seed={27} flip auto />
  </g>
);

export const MediniLaneForeground: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FlowerPatch x={-20} y={1082} s={1.8} f={f} seed={211} />
    <FlowerPatch x={190} y={1096} s={1.35} f={f} seed={223} n={11} />
    <FlowerPatch x={1700} y={1100} s={1.35} f={f} seed={227} n={11} />
    <FlowerPatch x={1905} y={1076} s={1.75} f={f} seed={229} />
    <FlowerPatch x={430} y={1110} s={1.0} f={f} seed={233} n={9} />
  </g>
);
