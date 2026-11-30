/**
 * Place 13: the trees. The big mango stands behind the right end of the shed and spreads over its roof; one low
 * bough with hanging green mangoes comes across the front of the straw so a child sees whose shade it is.
 * Bananas, bamboo, palms and bushes close the left side; all bases are on or behind the ground.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";
import { FieldBanana } from "../batch2/FieldBanana";
import { FieldLeafMass } from "../batch2/FieldLeafMass";
import { FlowerPatch } from "../batch2/FieldLife";
import { FieldMangoTree } from "../batch2/FieldTree";
import { FarHut, HayStack } from "../batch2/FieldWorldMid";
import { CoconutPalm } from "../Sample01Dressing";
import { SvgBambooClump } from "../SvgMidGround";

/** What is seen through the open back of the shed: a neighbour's thatch, a haystack, a footpath and greenery. */
export const DhekiYardBeyond: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FieldLeafMass x={820} y={792} w={420} h={96} f={f} seed={951} far />
    <FieldLeafMass x={1180} y={796} w={380} h={80} f={f} seed={953} far />
    <g style={{ filter: "saturate(0.8) brightness(1.07) contrast(0.86)" }}>
      <FarHut x={905} y={798} s={0.54} seed={31} />
      <HayStack x={1060} y={806} s={0.48} />
    </g>
    <FieldBanana x={742} y={810} h={128} f={f + 14} seed={93} />
    <path d="M 1010 838 C 960 818 1030 806 980 792 C 950 782 990 770 975 760" stroke="#c6a471" strokeWidth={17} fill="none" strokeLinecap="round" opacity={0.85} />
    <FlowerPatch x={760} y={832} s={0.55} f={f} seed={961} n={11} />
    <FlowerPatch x={1170} y={830} s={0.5} f={f} seed={967} n={10} />
  </g>
);

export const DhekiGardenBehind: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <CoconutPalm x={20} y={848} h={640} f={f} seed={61} lean={44} />
    <SvgBambooClump x={-150} y={852} h={500} f={f} seed={67} />
    <CoconutPalm x={2200} y={846} h={560} f={f} seed={63} lean={-50} />
    <FieldMangoTree x={-250} y={866} s={0.82} f={f} seed={71} haze={0.14} />
    <FieldLeafMass x={-120} y={862} w={520} h={170} f={f} seed={911} />
    <FieldBanana x={150} y={862} h={290} f={f} seed={73} />
    <FieldBanana x={292} y={850} h={214} f={f + 21} seed={79} />
    <FieldLeafMass x={330} y={856} w={250} h={86} f={f} seed={919} />
    {/* low garden hedge seen through the open back of the shed */}
    <FieldLeafMass x={610} y={842} w={230} h={58} f={f} seed={929} />
    <FieldBanana x={1250} y={838} h={190} f={f + 9} seed={83} />
    <FieldLeafMass x={1150} y={846} w={200} h={40} f={f} seed={937} />
    <FieldLeafMass x={1440} y={846} w={330} h={92} f={f} seed={941} />
    <FieldMangoTree x={1668} y={872} s={1.24} f={f} seed={13} />
    <FieldLeafMass x={1940} y={868} w={460} h={150} f={f} seed={947} />
    <FieldBanana x={1830} y={874} h={230} f={f + 33} seed={89} />
  </g>
);

const LEAF = "M 0 0 C 12 -11 40 -11 62 0 C 40 10 12 10 0 0 Z";

const Mango: React.FC<{ x: number; y: number; len: number; f: number; seed: number }> = ({ x, y, len, f, seed }) => (
  <g transform={`translate(${x}, ${y}) rotate(${(noise2D("dheki-mango", f * 0.028, seed) * 3).toFixed(2)})`}>
    <path d={`M 0 0 q 3 ${len * 0.5} 0 ${len}`} stroke="#5a6a24" strokeWidth={2.4} fill="none" />
    <path d={`M 0 ${len - 2} C 17 ${len} 20 ${len + 24} 7 ${len + 34} C -6 ${len + 42} -17 ${len + 28} -13 ${len + 15} C -11 ${len + 6} -6 ${len - 1} 0 ${len - 2} Z`} fill={seed % 3 === 0 ? "#c9c040" : "#8fb038"} stroke="#4a6418" strokeWidth={1.2} />
    <ellipse cx={5} cy={len + 12} rx={3.6} ry={8} fill="#e8ee9a" opacity={0.65} transform={`rotate(-18 5 ${len + 12})`} />
  </g>
);

/** The near bough over the right end of the roof. */
export const DhekiMangoBough: React.FC<{ f: number }> = ({ f }) => {
  const tufts = [
    { x: 1700, y: 318 }, { x: 1610, y: 352 }, { x: 1530, y: 396 }, { x: 1462, y: 372 }, { x: 1392, y: 420 },
    { x: 1580, y: 304 }, { x: 1650, y: 408 }, { x: 1770, y: 380 }, { x: 1506, y: 322 }, { x: 1330, y: 396 },
  ];
  return (
    <g>
      <path d="M 1830 372 C 1740 352 1640 340 1540 374 C 1470 398 1420 386 1352 404" stroke="#5c3e22" strokeWidth={15} fill="none" strokeLinecap="round" />
      <path d="M 1640 346 C 1610 380 1640 396 1668 420 M 1540 374 C 1510 340 1520 326 1496 310" stroke="#5c3e22" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d="M 1826 368 C 1740 348 1640 336 1540 370" stroke="#94704a" strokeWidth={4} fill="none" opacity={0.7} />
      {[
        { x: 1452, y: 392, len: 44 }, { x: 1478, y: 394, len: 62 }, { x: 1594, y: 366, len: 38 },
        { x: 1618, y: 368, len: 58 }, { x: 1374, y: 408, len: 34 },
      ].map((m, i) => (
        <Mango key={i} {...m} f={f} seed={i + 1} />
      ))}
      {tufts.map((t, i) => {
        const dx = noise2D("dheki-bough", f * 0.03, i * 0.7) * 2.4;
        const dy = noise2D("dheki-bough-y", f * 0.026, i * 0.9) * 1.6;
        return (
          <g key={i} transform={`translate(${(t.x + dx).toFixed(1)}, ${(t.y + dy).toFixed(1)})`}>
            {Array.from({ length: 40 }, (_, k) => {
              // long mango leaves hung along the twig, mostly drooping
              const px = (hash(i * 7 + k) - 0.5) * 104;
              const py = (hash(i * 11 + k * 3) - 0.62) * 46;
              const a = 90 + (hash(i * 13 + k * 5) - 0.5) * 150 + px * -0.5;
              const sc = 0.6 + hash(i * 17 + k * 7) * 0.42;
              const tone = k < 14 ? "#2f5226" : k < 29 ? ["#44702f", "#4e7d36"][k % 2] : ["#6a9a40", "#86b24c"][k % 2];
              return (
                <g key={k} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${sc.toFixed(2)})`}>
                  <path d={LEAF} fill={tone} />
                  {k >= 29 && <path d="M 3 0 L 54 0" stroke="#b4d06c" strokeWidth={1.2} opacity={0.55} />}
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};
