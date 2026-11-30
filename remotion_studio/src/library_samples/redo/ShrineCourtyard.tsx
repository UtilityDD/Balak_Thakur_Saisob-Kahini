/**
 * The open side of the shrine verandah: the inner courtyard of the Medinimandal house, with its old brick wall and
 * open gate, trees beyond and beside it, flowering shrubs, and the flower yard below the plinth.
 */
import React, { useId } from "react";
import { hash, noise1 } from "../../cinematic/core/anim";
import { Sparrow } from "../../cinematic/life/VillageLife";
import { FieldBanana } from "../batch2/FieldBanana";
import { FieldLeafMass } from "../batch2/FieldLeafMass";
import { FlowerPatch } from "../batch2/FieldLife";
import { FieldMangoTree } from "../batch2/FieldTree";
import { CoconutPalm } from "../Sample01Dressing";
import { JabaBloom } from "../SampleNature";
import { SvgBambooClump } from "../SvgMidGround";

const WALL_FOOT = 806;
const WALL_H = 118;
const GATE: [number, number] = [1728, 1846];

/** trees standing behind the yard wall: their feet are hidden by it */
export const ShrineBeyondWall: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FieldLeafMass x={1330} y={788} w={300} h={150} f={f} seed={711} />
    <CoconutPalm x={1590} y={790} h={500} f={f} seed={43} lean={36} />
    <FieldBanana x={1520} y={794} h={218} f={f + 18} seed={6} />
    <FieldLeafMass x={1680} y={786} w={250} h={104} f={f} seed={719} />
    <FieldBanana x={1880} y={794} h={236} f={f + 40} seed={12} />
    <SvgBambooClump x={2260} y={790} h={440} f={f} seed={31} />
    <FieldLeafMass x={2120} y={788} w={430} h={196} f={f} seed={727} />
    <FieldLeafMass x={1790} y={800} w={150} h={56} f={f} seed={733} />
  </g>
);

const WallRun: React.FC<{ x0: number; x1: number; seed: number }> = ({ x0, x1, seed }) => {
  const top = WALL_FOOT - WALL_H;
  const rows = 7;
  const rh = (WALL_H - 14) / rows;
  return (
    <g>
      <rect x={x0} y={top + 6} width={x1 - x0} height={WALL_H - 6} fill="#ae6a49" />
      {Array.from({ length: rows }, (_, r) => {
        const y = top + 14 + r * rh;
        return (
          <g key={r}>
            <line x1={x0} y1={y} x2={x1} y2={y} stroke="#e3c8a8" strokeWidth={1.5} opacity={0.44} />
            {Array.from({ length: Math.ceil((x1 - x0) / 36) + 1 }, (_, i) => {
              const bx = x0 + i * 36 - (r % 2) * 18;
              if (bx < x0 || bx > x1 - 4) return null;
              const t = hash(seed + r * 41 + i);
              return (
                <g key={i}>
                  {t > 0.74 && <rect x={bx + 1} y={y + 1.4} width={Math.min(33, x1 - bx - 2)} height={rh - 2.4} fill={t > 0.88 ? "#d59a70" : "#8a4c34"} opacity={0.6} />}
                  <line x1={bx} y1={y} x2={bx} y2={y + rh} stroke="#e3c8a8" strokeWidth={1.3} opacity={0.34} />
                </g>
              );
            })}
          </g>
        );
      })}
      <rect x={x0 - 5} y={top - 6} width={x1 - x0 + 10} height={15} rx={5} fill="#b9714e" />
      <rect x={x0 - 3} y={top - 8} width={x1 - x0 + 6} height={5} rx={2.5} fill="#e7d6b6" />
      <rect x={x0} y={top + 9} width={x1 - x0} height={7} fill="#3a1a0c" opacity={0.3} />
      {Array.from({ length: Math.ceil((x1 - x0) / 150) }, (_, i) => {
        const cx = x0 + 34 + i * 150 + hash(seed + i * 3) * 60;
        if (cx > x1 - 40) return null;
        return (
          <g key={i}>
            <ellipse cx={cx} cy={top + 1 + hash(i + 2) * 4} rx={16 + hash(seed + i * 5) * 20} ry={4.6} fill="#5f7c30" opacity={0.82} />
            <path d={`M ${cx - 4} ${top + 6} q 4 22 -2 ${30 + hash(seed + i * 7) * 36}`} fill="none" stroke="#4a3a1e" strokeWidth={5} opacity={0.24} strokeLinecap="round" />
          </g>
        );
      })}
      <rect x={x0} y={WALL_FOOT - 20} width={x1 - x0} height={20} fill="#4a5222" opacity={0.32} />
    </g>
  );
};

const GatePier: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x}, ${WALL_FOOT + 4})`}>
    <ellipse cx={-6} cy={2} rx={34} ry={6} fill="#2c2408" opacity={0.3} />
    <rect x={-20} y={-156} width={40} height={156} fill="#b26a48" />
    <rect x={6} y={-156} width={14} height={156} fill="#d28c62" />
    <rect x={-20} y={-156} width={9} height={156} fill="#86452e" />
    {Array.from({ length: 11 }, (_, i) => <line key={i} x1={-20} y1={-143 + i * 13} x2={20} y2={-143 + i * 13} stroke="#e3c8a8" strokeWidth={1.4} opacity={0.4} />)}
    <rect x={-26} y={-167} width={52} height={13} rx={2} fill="#e7d6b6" />
    <path d="M -18 -167 Q 0 -193 18 -167 Z" fill="#b9714e" />
    <circle cx={0} cy={-185} r={5} fill="#e7d6b6" />
  </g>
);

export const ShrineYardWall: React.FC = () => (
  <g>
    <WallRun x0={1080} x1={GATE[0]} seed={33} />
    <WallRun x0={GATE[1]} x1={2700} seed={61} />
    <GatePier x={GATE[0]} />
    <GatePier x={GATE[1]} />
  </g>
);

const Tuft: React.FC<{ x: number; y: number; k: number; f: number; seed: number }> = ({ x, y, k, f, seed }) => {
  const lean = noise1(f * 0.035 + x * 0.004, seed) * 2.2;
  const tones = ["#4f7430", "#64893a", "#7ea24a", "#93b455"];
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${k.toFixed(2)})`}>
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => {
        const h = 10 + hash(seed + i * 7) * 15;
        return <path key={i} d={`M ${i * 2.6} 2 Q ${i * 4 + lean} ${-h * 0.6} ${i * 6 + lean * 1.8} ${-h * (1 - Math.abs(i) * 0.13)}`} fill="none" stroke={tones[(seed + i + 8) % 4]} strokeWidth={2} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** green yard under everything, a brick-edged path to the gate, grass thinning into the distance */
export const ShrineYardGround: React.FC<{ f: number }> = ({ f }) => {
  const uid = `syg${useId().replace(/:/g, "")}`;
  const path = "M 1756 806 C 1752 846 1700 866 1690 900 C 1678 948 1790 1000 1812 1160 L 2010 1160 C 1950 1010 1766 948 1768 902 C 1772 868 1816 848 1818 806 Z";
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-grass`} gradientUnits="userSpaceOnUse" x1={0} y1={780} x2={0} y2={1140}>
          <stop offset="0%" stopColor="#92b05e" />
          <stop offset="45%" stopColor="#7ea44c" />
          <stop offset="100%" stopColor="#55802f" />
        </linearGradient>
      </defs>
      <path d="M -1100 790 L 3100 790 L 3100 1400 L -1100 1400 Z" fill={`url(#${uid}-grass)`} />
      <rect x={1080} y={WALL_FOOT} width={1620} height={16} fill="#31440f" opacity={0.28} />
      <path d={path} fill="#c4a06c" />
      <path d={path} fill="none" stroke="#8c9c50" strokeWidth={9} opacity={0.65} />
      {Array.from({ length: 40 }, (_, i) => {
        const t = hash(i * 3 + 5);
        const y = 830 + t * 280;
        const cx = y < 900 ? 1786 - ((y - 806) / 94) * 56 : 1728 + ((y - 900) / 220) * 160;
        return <ellipse key={i} cx={cx + (hash(i * 7) - 0.5) * (30 + t * 90)} cy={y} rx={2 + t * 4} ry={1.2 + t * 2} fill={i % 2 ? "#9a784a" : "#e6cc9c"} opacity={0.75} />;
      })}
      {Array.from({ length: 26 }, (_, i) => (
        <ellipse key={`p${i}`} cx={-500 + hash(i * 5 + 2) * 2900} cy={880 + hash(i * 3 + 1) * 220} rx={70 + hash(i) * 120} ry={9 + hash(i * 7) * 12} fill={i % 3 === 0 ? "#b6d06c" : "#45642a"} opacity={0.15} />
      ))}
      {Array.from({ length: 230 }, (_, i) => {
        const y = 828 + hash(i * 2 + 9) * 268;
        const x = 1270 + ((i * 97.3 + hash(i * 17) * 60) % 1250);
        const onPath = x > 1670 + Math.max(0, y - 900) * 0.5 && x < 1830 + Math.max(0, y - 900) * 0.8;
        if (onPath) return null;
        return <Tuft key={i} x={x} y={y} k={0.4 + ((y - 800) / 300) * 0.9} f={f} seed={i} />;
      })}
      {Array.from({ length: 48 }, (_, i) => {
        const x = 1280 + i * 26 + hash(i * 3) * 14;
        if (x > GATE[0] - 8 && x < GATE[1] + 8) return null;
        return <Tuft key={`w${i}`} x={x} y={WALL_FOOT + 6 + hash(i * 5) * 6} k={0.46 + hash(i * 9) * 0.32} f={f} seed={i + 300} />;
      })}
    </g>
  );
};

type Kind = "jaba" | "marigold" | "jasmine" | "tagar" | "shiuli";

/** A flowering shrub: a rounded bush of leaves with its blooms over it. */
export const ShrineShrub: React.FC<{ x: number; y: number; s: number; f: number; seed: number; kind: Kind }> = ({ x, y, s, f, seed, kind }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={-8} cy={3} rx={70} ry={11} fill="#2c340c" opacity={0.3} />
    {[-22, -4, 16].map((sx, i) => <path key={sx} d={`M ${sx * 0.3} 0 Q ${sx * 0.6} -30 ${sx * 1.6} ${-58 - i * 8}`} fill="none" stroke="#6a4a28" strokeWidth={5} strokeLinecap="round" />)}
    <g transform={`rotate(${noise1(f * 0.03, seed) * 1.2})`}>
      {Array.from({ length: 110 }, (_, i) => {
        const a = hash(seed + i * 3) * Math.PI * 2;
        const d = Math.sqrt(hash(seed + i * 5));
        const px = Math.cos(a) * 62 * d;
        const py = -62 + Math.sin(a) * 48 * d;
        const lit = px - py - 62 > 14;
        return <ellipse key={i} cx={px} cy={py} rx={13} ry={6.5} fill={lit ? (i % 2 ? "#6f9a3c" : "#5c8a34") : i % 2 ? "#2f5224" : "#40682c"} transform={`rotate(${hash(seed + i) * 180 - 90} ${px} ${py})`} />;
      })}
      {Array.from({ length: kind === "jasmine" || kind === "shiuli" ? 22 : kind === "tagar" ? 15 : 10 }, (_, i) => {
        const a = hash(seed + i * 13 + 1) * Math.PI * 2;
        const d = Math.sqrt(hash(seed + i * 17 + 2));
        const px = Math.cos(a) * 56 * d;
        const py = -68 + Math.sin(a) * 40 * d;
        if (kind === "jaba") return <JabaBloom key={i} x={px} y={py} s={0.5 + hash(i + seed) * 0.2} rot={hash(i) * 80 - 40} />;
        if (kind === "marigold") {
          return (
            <g key={i}>
              <circle cx={px} cy={py} r={9} fill={i % 2 ? "#f0a018" : "#f6c428"} />
              <circle cx={px} cy={py} r={5.4} fill="none" stroke="#c46a0c" strokeWidth={2} strokeDasharray="2.5 2" />
            </g>
          );
        }
        const six = kind === "shiuli";
        return (
          <g key={i} transform={`translate(${px}, ${py}) rotate(${hash(i + seed) * 72})`}>
            {Array.from({ length: six ? 6 : 5 }, (_, k) => (
              <ellipse key={k} cx={0} cy={-5} rx={kind === "tagar" ? 3.4 : 2.2} ry={kind === "tagar" ? 5.8 : 4.6} fill="#fffaf0" stroke="#c8c4b0" strokeWidth={0.5} transform={`rotate(${(k * 360) / (six ? 6 : 5)})`} />
            ))}
            <circle r={2.4} fill={six ? "#ee7a1c" : "#e0bc30"} />
          </g>
        );
      })}
    </g>
  </g>
);

const Butterfly: React.FC<{ x: number; y: number; f: number; seed: number; wing: string }> = ({ x, y, f, seed, wing }) => {
  const flap = 0.35 + Math.abs(Math.sin(f * 0.75 + seed)) * 0.65;
  return (
    <g transform={`translate(${x + noise1(f * 0.022, seed) * 70}, ${y + noise1(f * 0.029, seed + 7) * 34}) rotate(${noise1(f * 0.04, seed + 3) * 18})`}>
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

/** the things standing in the courtyard in front of its wall */
export const ShrineCourtyardPlants: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <ShrineShrub x={1494} y={842} s={0.62} f={f} seed={741} kind="jasmine" />
    <ShrineShrub x={1668} y={834} s={0.48} f={f} seed={743} kind="jaba" />
    {[1400, 1560, 1700, 1884].map((x, i) => <FlowerPatch key={x} x={x} y={826 + (i % 2) * 6} s={0.44} f={f} seed={751 + i * 7} n={11} />)}
    <FieldMangoTree x={1928} y={884} s={0.8} f={f} seed={37} density={1} />
    <ShrineShrub x={1562} y={912} s={0.78} f={f} seed={745} kind="jaba" />
    <ShrineShrub x={1890} y={942} s={0.58} f={f} seed={747} kind="tagar" />
    <FlowerPatch x={1500} y={952} s={0.8} f={f} seed={769} n={10} />
    <Butterfly x={1560} y={690} f={f} seed={712} wing="#f2d23e" />
    <Sparrow x={1500} y={990} s={0.95} lifeF={f} seed={719} auto />
    <Sparrow x={1566} y={1006} s={0.84} lifeF={f} seed={724} flip auto />
  </g>
);

/** flower plants in front of the plinth */
export const ShrineFrontFlowers: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* the worn earth where feet come off the lowest step */}
    <radialGradient id="shrine07-step-earth">
      <stop offset="55%" stopColor="#bd9a66" stopOpacity={0.92} />
      <stop offset="100%" stopColor="#97985a" stopOpacity={0} />
    </radialGradient>
    <ellipse cx={848} cy={1090} rx={228} ry={26} fill="url(#shrine07-step-earth)" />
    <path d="M 764 1090 C 790 1120 760 1150 746 1180 L 960 1180 C 944 1146 922 1118 936 1090 Z" fill="#bd9a66" opacity={0.7} />
    {Array.from({ length: 34 }, (_, i) => (
      <Tuft key={`s${i}`} x={640 + i * 12.4 + (i > 16 ? 12 : -12)} y={1094 + hash(i * 17) * 16 + (i % 2) * 6} k={0.7 + hash(i * 19) * 0.4} f={f} seed={i + 700} />
    )).filter((_, i) => i < 9 || i > 24)}
    <ShrineShrub x={44} y={1074} s={1.06} f={f} seed={761} kind="jaba" />
    <ShrineShrub x={246} y={1086} s={0.7} f={f} seed={763} kind="shiuli" />
    <ShrineShrub x={1340} y={1088} s={0.66} f={f} seed={765} kind="marigold" />
    <ShrineShrub x={1892} y={1072} s={1.04} f={f} seed={767} kind="jasmine" />
    {Array.from({ length: 70 }, (_, i) => {
      const x = -620 + i * 44 + hash(i * 7) * 24;
      if (x > 616 && x < 1084) return null;
      return <Tuft key={i} x={x} y={1042 + hash(i * 3) * 10} k={0.8 + hash(i * 5) * 0.5} f={f} seed={i + 500} />;
    })}
    {Array.from({ length: 66 }, (_, i) => {
      const x = -520 + ((i * 131.7) % 2800);
      const y = 1058 + hash(i * 11) * 90;
      if (x > 560 && x < 1140) return null;
      return <Tuft key={`n${i}`} x={x} y={y} k={1.2 + hash(i * 13) * 0.6} f={f} seed={i + 600} />;
    })}
    <FlowerPatch x={150} y={1100} s={1.35} f={f} seed={771} />
    <FlowerPatch x={430} y={1086} s={1.0} f={f} seed={773} n={10} />
    <FlowerPatch x={1220} y={1092} s={1.05} f={f} seed={779} n={10} />
    <FlowerPatch x={1720} y={1098} s={1.35} f={f} seed={781} n={13} />
    <FlowerPatch x={-60} y={1072} s={1.5} f={f} seed={787} />
    <FlowerPatch x={2030} y={1068} s={1.5} f={f} seed={789} />
    <Butterfly x={330} y={1010} f={f} seed={733} wing="#e98f38" />
  </g>
);
