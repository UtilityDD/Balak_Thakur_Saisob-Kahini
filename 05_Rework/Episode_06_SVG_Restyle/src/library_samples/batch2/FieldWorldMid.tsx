/**
 * Playing field: the village edge behind the ground (STO-21): fields, thatched huts, haystack, palms, bananas,
 * groves and the far mango tree. Parallax layers, not ground-locked; every base stays above the field lip
 * (world y 712) and the fields run on below it, so no gap can open.
 */
import React from "react";
import { hash } from "../../cinematic/core/anim";
import { SvgBambooClump, SvgFarFields } from "../SvgMidGround";
import { SvgPalm } from "../SvgNature";
import { FieldBanana } from "./FieldBanana";
import { FieldLeafMass } from "./FieldLeafMass";
import { FieldMangoTree } from "./FieldTree";

/** A small mud hut with a thatch roof, seen across the field. Origin at its base, about 340 wide at s = 1. */
export const FarHut: React.FC<{ x: number; y: number; s?: number; seed?: number; round?: boolean }> = ({ x, y, s = 1, seed = 1, round }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={180} ry={12} fill="#2c3a14" opacity={0.25} />
    <path d="M -150 0 L -142 -16 L 142 -16 L 150 0 Z" fill="#9a7044" />
    <rect x={-122} y={-104} width={244} height={90} fill="#c09462" />
    <rect x={52} y={-104} width={70} height={90} fill="#d6aa76" />
    <rect x={-122} y={-104} width={244} height={30} fill="#4a2e14" opacity={0.42} />
    <rect x={-24} y={-82} width={40} height={68} fill="#2a1a0c" />
    {[-92, 64].map((wx) => (
      <g key={wx}>
        <rect x={wx} y={-66} width={30} height={24} fill="#33200f" />
        {[7, 15, 23].map((b) => <line key={b} x1={wx + b} y1={-66} x2={wx + b} y2={-42} stroke="#c6a056" strokeWidth={3} />)}
      </g>
    ))}
    {[-122, -52, 44, 118].map((px) => <line key={px} x1={px} y1={-100} x2={px} y2={-12} stroke="#b8944c" strokeWidth={7} />)}
    {round ? (
      <path d="M -172 -86 Q -70 -150 0 -226 Q 70 -150 172 -86 Q 0 -108 -172 -86 Z" fill="#c9a35a" />
    ) : (
      <path d="M -174 -88 Q 0 -112 174 -88 L 112 -178 Q 0 -202 -112 -178 Z" fill="#c9a35a" />
    )}
    {Array.from({ length: 46 }, (_, i) => {
      const t = i / 45;
      const bx = -166 + t * 332;
      const tx = round ? bx * 0.12 : bx * 0.66;
      const ty = round ? -214 + Math.abs(bx) * 0.12 : -184 - Math.sin(t * Math.PI) * 6;
      return <line key={i} x1={tx} y1={ty} x2={bx} y2={-94 - Math.sin(t * Math.PI) * 14 + hash(seed + i) * 6} stroke={i % 3 === 0 ? "#e8c878" : i % 3 === 1 ? "#96713a" : "#b89048"} strokeWidth={2.2} opacity={0.75} />;
    })}
    <path d={round ? "M -172 -86 Q 0 -108 172 -86 L 170 -74 Q 0 -96 -170 -74 Z" : "M -174 -88 Q 0 -112 174 -88 L 172 -76 Q 0 -100 -172 -76 Z"} fill="#6a4a1e" />
    {!round && <path d="M -112 -178 Q 0 -202 112 -178" fill="none" stroke="#7a5626" strokeWidth={9} strokeLinecap="round" />}
  </g>
);

/** Round haystack with a centre pole. */
export const HayStack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={0} cy={3} rx={96} ry={10} fill="#2c3a14" opacity={0.25} />
    <path d="M -78 0 C -96 -70 -62 -146 0 -176 C 62 -146 96 -70 78 0 Z" fill="#c8a252" />
    <path d="M 8 -170 C 62 -140 94 -70 78 0 L 26 0 C 56 -60 46 -124 8 -170 Z" fill="#e2c06c" opacity={0.75} />
    {Array.from({ length: 56 }, (_, i) => {
      const yy = -12 - hash(i * 7) * 138;
      const half = 80 * (1 - Math.pow(-yy / 180, 2));
      const xx = (hash(i * 3) - 0.5) * 2 * half;
      return <line key={i} x1={xx} y1={yy} x2={xx * 1.12 + (hash(i) - 0.5) * 8} y2={yy + 16} stroke={i % 2 ? "#8e6a2c" : "#f0d488"} strokeWidth={1.8} opacity={0.6} />;
    })}
    <line x1={0} y1={-170} x2={0} y2={-204} stroke="#6a4a24" strokeWidth={6} strokeLinecap="round" />
  </g>
);

export const PlayingFieldMid: React.FC<{ y: number; f: number }> = ({ f }) => (
  <g>
    <SvgFarFields top={404} seed={142} />
    {/* the farthest tree line, closing the pale strip under the far jungle */}
    {Array.from({ length: 15 }, (_, i) => (
      <FieldLeafMass key={`z${i}`} far x={-700 + i * 236 + (hash(i * 5 + 1) - 0.5) * 80} y={456 + hash(i * 8 + 2) * 12} w={250 + hash(i + 7) * 110} h={46 + hash(i * 3 + 5) * 32} f={f} seed={600 + i * 7} />
    ))}
    {/* far hedgerow halfway across the fields */}
    {Array.from({ length: 14 }, (_, i) => (
      <FieldLeafMass key={`h${i}`} far x={-640 + i * 250 + (hash(i * 9 + 3) - 0.5) * 90} y={502 + hash(i * 4 + 3) * 24} w={200 + hash(i + 3) * 130} h={56 + hash(i * 6 + 3) * 38} f={f} seed={320 + i * 5} />
    ))}
    {/* village trees that back the huts */}
    {[
      { x: -240, y: 640, w: 520, h: 200 }, { x: 640, y: 616, w: 400, h: 132 },
      { x: 1250, y: 610, w: 360, h: 124 }, { x: 2160, y: 642, w: 520, h: 206 },
    ].map((g, i) => <FieldLeafMass key={i} {...g} f={f} seed={350 + i * 11} />)}
    <SvgPalm x={968} y={640} h={318} f={f} />
    <SvgPalm x={1262} y={630} h={262} f={f + 31} flip />
    <SvgPalm x={1968} y={648} h={390} f={f + 57} />
    <FieldBanana x={628} y={668} h={188} f={f + 20} seed={3} />
    <FarHut x={790} y={648} s={0.56} seed={11} />
    <FieldBanana x={918} y={658} h={150} f={f} seed={5} />
    <HayStack x={1020} y={658} s={0.5} />
    <FarHut x={1175} y={632} s={0.38} seed={23} round />
    <FarHut x={1840} y={656} s={0.5} seed={37} />
    <FieldBanana x={1722} y={670} h={190} f={f + 44} seed={9} />
    {/* the far mango on the mid-field plane */}
    <FieldMangoTree x={1500} y={668} s={0.44} f={f} seed={7} flip density={0.6} haze={0.2} />
  </g>
);

/** The grove that closes the right-hand edge, just behind the playing ground. */
export const PlayingFieldSide: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <SvgBambooClump x={2110} y={724} h={500} f={f} seed={21} />
    <FieldLeafMass x={2080} y={730} w={440} h={236} f={f} seed={401} />
    <FieldBanana x={1962} y={740} h={210} f={f} seed={13} />
  </g>
);
