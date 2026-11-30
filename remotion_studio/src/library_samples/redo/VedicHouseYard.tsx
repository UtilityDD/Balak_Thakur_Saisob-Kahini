/**
 * Vedic house courtyard: the trees behind and beside the house, the worn earth path from the steps, and the
 * things of the yard (tulsi moncho, water pots, flower bushes). Everything here is ground-locked.
 */
import React from "react";
import { hash } from "../../cinematic/core/anim";
import { FieldBanana } from "../batch2/FieldBanana";
import { FieldLeafMass } from "../batch2/FieldLeafMass";
import { FlowerPatch } from "../batch2/FieldLife";
import { FieldMangoTree } from "../batch2/FieldTree";
import { CoconutPalm } from "../Sample01Dressing";
import { SvgBambooClump } from "../SvgMidGround";
import { AparajitaVine, JuiShrub, ShiuliShrub, TagarBush } from "../VillageYardLife";
import { GrassTuft, JabaBloom } from "../SampleNature";

/** behind the house and behind the compound wall */
export const VedicTreesBehind: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <CoconutPalm x={420} y={760} h={640} f={f} seed={61} lean={-84} />
    <CoconutPalm x={360} y={760} h={500} f={f} seed={63} lean={-150} />
    <FieldMangoTree x={236} y={800} s={0.74} f={f} seed={67} haze={0.14} flip />
    <FieldLeafMass x={1650} y={800} w={330} h={150} f={f} seed={611} />
    <CoconutPalm x={1566} y={780} h={650} f={f} seed={69} lean={74} />
    <FieldMangoTree x={1856} y={868} s={0.94} f={f} seed={71} />
    <SvgBambooClump x={2190} y={868} h={560} f={f} seed={73} />
    <FieldBanana x={1668} y={862} h={236} f={f} seed={75} />
    <FieldBanana x={1738} y={866} h={178} f={f + 19} seed={77} />
    <FieldBanana x={2050} y={866} h={214} f={f + 31} seed={79} />
    <FieldLeafMass x={2240} y={870} w={360} h={150} f={f} seed={613} />
    <FieldLeafMass x={1930} y={872} w={220} h={86} f={f} seed={615} />
  </g>
);

const pathD =
  "M 770 936 C 756 962 800 978 790 1000 C 770 1040 640 1064 590 1112 C 540 1160 520 1200 500 1260 L 960 1260 C 950 1200 960 1160 1004 1118 C 1062 1064 1170 1038 1162 996 C 1158 972 1130 962 1150 936 Z";

/** the beaten earth from the steps, winding out toward us; soft grassy edges, pebbles, worn centre */
export const VedicPath: React.FC = () => (
  <g>
    <path d={pathD} fill="none" stroke="#97a452" strokeWidth={30} opacity={0.34} strokeLinejoin="round" />
    <path d={pathD} fill="none" stroke="#ac9a60" strokeWidth={13} opacity={0.6} strokeLinejoin="round" />
    <path d={pathD} fill="#c6a06c" />
    <path d="M 962 944 C 958 976 1010 996 960 1030 C 890 1078 770 1110 738 1240" fill="none" stroke="#dcbc8a" strokeWidth={54} opacity={0.42} strokeLinecap="round" />
    <ellipse cx={962} cy={950} rx={196} ry={15} fill="#dcbc8a" opacity={0.6} />
    {Array.from({ length: 80 }, (_, i) => {
      const t = hash(i * 7 + 2);
      const cx = 962 - t * t * 230 + (hash(i * 11) - 0.5) * (230 + t * 150);
      const cy = 948 + t * 190;
      return <ellipse key={i} cx={cx} cy={cy} rx={1.6 + hash(i) * 3.6 * (0.4 + t)} ry={1 + hash(i + 3) * 1.8} fill={i % 3 === 0 ? "#e6cc9c" : "#8c6a40"} opacity={0.55} />;
    })}
    {Array.from({ length: 30 }, (_, i) => {
      const left = i % 2 === 0;
      const t = (Math.floor(i / 2) + hash(i)) / 15;
      const ex = left ? 782 - Math.pow(t, 1.3) * 268 : 1154 - Math.pow(t, 1.1) * 190 + Math.sin(t * 7) * 18;
      const ey = 946 + t * 200;
      return (
        <g key={`g${i}`} transform={`translate(${ex}, ${ey}) scale(${0.55 + t * 0.65})`}>
          {[-2, -1, 0, 1, 2].map((k) => (
            <path key={k} d={`M ${k * 3} 2 Q ${k * 4.4} -8 ${k * 7} ${-15 + Math.abs(k) * 3}`} fill="none" stroke={k % 2 ? "#7ea24a" : "#587f32"} strokeWidth={2} strokeLinecap="round" />
          ))}
        </g>
      );
    })}
  </g>
);

/** a red joba bush with dark leaves */
const Joba: React.FC<{ x: number; y: number; s?: number; f: number; seed: number }> = ({ x, y, s = 1, f, seed }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={52} ry={9} fill="#1e2a12" opacity={0.24} />
    <path d="M -4 0 Q -18 -40 -30 -66 M 2 0 Q 4 -44 -2 -86 M 5 0 Q 22 -34 32 -62" stroke="#5a4028" strokeWidth={4} fill="none" strokeLinecap="round" />
    <g transform={`rotate(${(Math.sin(f * 0.03 + seed) * 1.2).toFixed(2)})`}>
      {Array.from({ length: 110 }, (_, i) => {
        const a = hash(seed + i * 3) * Math.PI * 2;
        const rr = Math.sqrt(hash(seed + i * 7));
        const lx = Math.cos(a) * rr * 56;
        const ly = -70 + Math.sin(a) * rr * 40;
        return <ellipse key={i} cx={lx} cy={ly} rx={11} ry={6} fill={ly < -80 && lx > -10 ? "#4c8a38" : i % 3 ? "#2c5c26" : "#3a7430"} transform={`rotate(${(hash(i + seed) - 0.5) * 100} ${lx} ${ly})`} />;
      })}
      {[[-30, -80], [4, -100], [32, -74], [-8, -62], [38, -48], [-40, -52]].map(([bx, by], i) => (
        <JabaBloom key={i} x={bx} y={by} s={0.62} rot={i * 47} />
      ))}
    </g>
  </g>
);

/** the brick tulsi moncho of the courtyard, with its small lamp niche */
const Tulsi: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx={-16} cy={3} rx={96} ry={13} fill="#1e2a12" opacity={0.3} />
    <rect x={-62} y={-15} width={124} height={17} fill="#a8603e" />
    <rect x={-66} y={-20} width={132} height={7} fill="#eed3ac" />
    <path d="M -42 -20 L -36 -94 L 36 -94 L 42 -20 Z" fill="#cd8157" />
    <path d="M -42 -20 L -36 -94 L -20 -94 L -22 -20 Z" fill="#8a4a30" opacity={0.6} />
    <path d="M 28 -94 L 36 -94 L 42 -20 L 32 -20 Z" fill="#f0b07e" />
    {[-36, -52, -68, -82].map((ly) => <path key={ly} d={`M -39 ${ly} H 39`} stroke="#9c5532" strokeWidth={1.2} />)}
    <path d="M -13 -36 v -20 q 13 -20 26 0 v 20 Z" fill="#33190c" stroke="#eed3ac" strokeWidth={3} />
    <rect x={-48} y={-106} width={96} height={13} fill="#eed3ac" />
    <rect x={-48} y={-106} width={96} height={4} fill="#fbe8c8" />
    <path d="M -40 -106 L -46 -124 L 46 -124 L 40 -106 Z" fill="#b86c46" />
    <g transform={`rotate(${(Math.sin(f * 0.045) * 1.5).toFixed(2)} 0 -124)`}>
      <path d="M 0 -122 Q -4 -150 -22 -170 M 0 -122 Q 2 -154 4 -184 M 0 -122 Q 10 -148 26 -166" stroke="#4e6a2c" strokeWidth={3} fill="none" />
      {Array.from({ length: 90 }, (_, i) => {
        const a = hash(i * 3 + 5) * Math.PI * 2;
        const rr = Math.sqrt(hash(i * 7 + 1));
        const lx = Math.cos(a) * rr * 44;
        const ly = -160 + Math.sin(a) * rr * 32;
        return <ellipse key={i} cx={lx} cy={ly} rx={7.5} ry={4.4} fill={["#37682c", "#4e8a38", "#6ca446"][i % 3]} transform={`rotate(${(hash(i) - 0.5) * 100} ${lx} ${ly})`} />;
      })}
      {[-18, 4, 24].map((sx, i) => <path key={sx} d={`M ${sx} -184 l ${sx * 0.12} -20`} stroke="#9a6a9a" strokeWidth={4} strokeLinecap="round" strokeDasharray="3 3" transform={`translate(0 ${i === 1 ? -4 : 10})`} />)}
    </g>
  </g>
);

const Pot: React.FC<{ x: number; y: number; s?: number; brass?: boolean }> = ({ x, y, s = 1, brass }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={-6} cy={1} rx={34} ry={7} fill="#2a1a0a" opacity={0.3} />
    <path d="M -12 -44 C -36 -38 -34 -4 -12 0 L 12 0 C 34 -4 36 -38 12 -44 L 9 -52 L -9 -52 Z" fill={brass ? "#c79a3c" : "#b0552e"} />
    <path d="M -12 -44 C -36 -38 -34 -4 -12 0 L -4 0 C -22 -8 -24 -34 -6 -44 Z" fill="#3a1606" opacity={0.3} />
    <ellipse cx={13} cy={-30} rx={6} ry={11} fill={brass ? "#f6dc8c" : "#e0875a"} opacity={0.85} />
    <ellipse cx={0} cy={-53} rx={13} ry={4} fill={brass ? "#e2bc5a" : "#c96c40"} />
    <ellipse cx={0} cy={-53} rx={8} ry={2.2} fill="#3a1c0c" />
  </g>
);

/** plants against the plinth and wing, props, and flower clusters at two nearer depths */
export const VedicYardThings: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {/* along the foot of the house */}
    <Joba x={452} y={950} s={1.0} f={f} seed={3} />
    <TagarBush x={566} y={944} s={0.95} f={f} seed={5} />
    <GrassTuft x={626} y={944} s={1.1} f={f} seed={7} />
    <JuiShrub x={704} y={942} s={0.8} f={f} seed={9} />
    <FlowerPatch x={760} y={950} s={0.62} f={f} seed={401} n={11} />
    <FlowerPatch x={1190} y={948} s={0.66} f={f} seed={409} n={12} />
    <AparajitaVine x={1330} y={946} s={0.95} f={f} seed={11} />
    <ShiuliShrub x={1452} y={950} s={1.0} f={f} seed={13} />
    <GrassTuft x={1528} y={946} s={1.1} f={f} seed={15} />

    {/* a banana clump breaking the corner of the wing */}
    <ellipse cx={110} cy={1000} rx={150} ry={16} fill="#1e2a12" opacity={0.3} />
    <FieldBanana x={42} y={996} h={262} f={f} seed={91} />
    <FieldBanana x={146} y={990} h={176} f={f + 23} seed={93} />
    <FieldLeafMass x={96} y={1008} w={250} h={52} f={f} seed={617} />

    {/* beside the wing and by the compound wall */}
    <ShiuliShrub x={282} y={998} s={1.15} f={f} seed={17} />
    <Joba x={96} y={1026} s={1.2} f={f} seed={19} />
    <Joba x={1862} y={934} s={1.15} f={f} seed={23} />
    <TagarBush x={1760} y={920} s={1.0} f={f} seed={21} />
    <FlowerPatch x={1590} y={916} s={0.6} f={f} seed={417} n={12} />
    <FlowerPatch x={2010} y={920} s={0.8} f={f} seed={419} n={12} />

    <Tulsi x={1620} y={990} f={f} />
    <Pot x={1128} y={950} s={0.95} brass />
    <Pot x={326} y={1012} s={1.1} />
    <Pot x={374} y={1006} s={0.82} />

    {/* nearer clusters in the courtyard grass: marigold and mixed blooms */}
    <FlowerPatch x={420} y={1030} s={0.9} f={f} seed={431} n={12} />
    <FlowerPatch x={1370} y={1024} s={0.86} f={f} seed={433} n={11} />
    <FlowerPatch x={150} y={1092} s={1.6} f={f} seed={437} />
    <FlowerPatch x={420} y={1112} s={1.2} f={f} seed={439} n={10} />
    <FlowerPatch x={1480} y={1090} s={1.35} f={f} seed={443} n={12} />
    <FlowerPatch x={1792} y={1072} s={1.6} f={f} seed={449} />

    {/* fallen shiuli and petals */}
    {Array.from({ length: 26 }, (_, i) => (
      <ellipse key={i} cx={1400 + (hash(i * 5) - 0.5) * 170} cy={962 + hash(i * 9) * 22} rx={3.4} ry={1.8} fill={i % 4 === 0 ? "#e8892a" : "#fbf6ea"} transform={`rotate(${hash(i) * 180} ${1400 + (hash(i * 5) - 0.5) * 170} ${962 + hash(i * 9) * 22})`} />
    ))}
  </g>
);
