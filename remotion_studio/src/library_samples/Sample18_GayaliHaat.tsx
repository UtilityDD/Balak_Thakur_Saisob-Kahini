/**
 * Sample 18: Gayali haat, the riverbank market. Afternoon light.
 * A village haat on a green river bank: bamboo stalls of different sizes standing at different depths and turns
 * (straw, mat and patched cotton roofs), baskets of vegetables and fish, pots and sacks, earth worn only where
 * people walk, and one river in perspective with an earth bank and a country boat on the water.
 * No steel, no plastic, no brick, no tin. The far shoppers are plain, unnamed people.
 *
 * Everything that touches the ground or the river is in the ground-locked floor (pieces in redo/Haat*.tsx).
 * Balak stands on the trodden earth at (918, 940); the water is on his right only.
 */
import React from "react";
import {
  EP05R_SCALE,
  Ep05StandingBalak,
} from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { Sparrow } from "../cinematic/life/VillageLife";
import { FieldBanana } from "./batch2/FieldBanana";
import { FieldLeafMass } from "./batch2/FieldLeafMass";
import { FlowerPatch } from "./batch2/FieldLife";
import { FieldMangoTree } from "./batch2/FieldTree";
import { FarHut, HayStack } from "./batch2/FieldWorldMid";
import { GhibliAtmosphericHaze, GhibliBirdFlock, GhibliLayer, sampleCam, SampleShell } from "./DepthKit";
import { GhibliCharFilterDefs } from "../ghibli_pipeline/GhibliStage";
import { GrassTuft } from "./SampleNature";
import { VillageDistance } from "./VillageDistance";
import { Basket, FishBasket, FishTrap, HangingBananas, Pot, Sack } from "./redo/HaatGoods";
import { HaatMeadow, HaatRiver, Reeds, Tuft } from "./redo/HaatGround";
import { HaatNouka, HaatPlank } from "./redo/HaatBoat";
import { Cane, Stall, type StallSpec } from "./redo/HaatStall";
import { FarFolk, HaatButterfly } from "./redo/HaatFolk";
import { CoconutPalm, CumulusBanks } from "./Sample01Dressing";
import { SvgBambooClump } from "./SvgMidGround";
import { ROOM_K } from "./SvgRooms";
import { TagarBush } from "./VillageYardLife";

/** Wide on the stalls, then a small truck toward the boy. The yard must stay edge-free. */
const SAMPLE18_HOME = { x: -20, y: 16, zoom: 0.9 };
const BALAK = { x: 918, y: 940 };

/* the stalls: no two alike in width, turn, height or roof */
const VEG: StallSpec = { fr: [322, -40], back: [58, -62], hl: 338, hr: 306, hb: 388, roof: "khar", counter: 106, screen: true };
const CLOTH: StallSpec = { fr: [200, 18], back: [22, -28], hl: 188, hr: 208, hb: 232, roof: "cloth", tone: ["#c05a44", "#f0dcb0"], counter: 62 };
const GRAIN: StallSpec = { fr: [262, -6], back: [-44, -42], hl: 210, hr: 236, hb: 266, roof: "cloth", tone: ["#eadcb8", "#9c4434"], counter: 0 };
const FAR_MAT: StallSpec = { fr: [128, 8], back: [14, -15], hl: 118, hr: 110, hb: 136, roof: "mat", counter: 34, screen: true };
const FAR_KHAR: StallSpec = { fr: [112, -9], back: [-14, -12], hl: 98, hr: 106, hb: 124, roof: "khar", counter: 28 };
const FAR_BLUE: StallSpec = { fr: [94, 4], back: [8, -10], hl: 80, hr: 76, hb: 96, roof: "cloth", tone: ["#54708c", "#e8d8b0"], counter: 22 };

/** Parallax: palms, groves and two small thatch homes beyond the market. Bases run below the floor's far edge. */
const FarVillage: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FieldLeafMass x={120} y={668} w={520} h={150} f={f} seed={651} />
    <CoconutPalm x={640} y={670} h={250} f={f} seed={41} lean={22} />
    <FarHut x={812} y={654} s={0.34} seed={23} />
    <FieldBanana x={900} y={662} h={86} f={f} seed={27} />
    <FieldLeafMass x={978} y={666} w={230} h={74} f={f} seed={653} />
    <CoconutPalm x={1150} y={664} h={196} f={f} seed={43} lean={-24} />
    <FieldMangoTree x={1366} y={664} s={0.27} f={f} seed={12} density={0.7} haze={0.18} />
    <FarHut x={1478} y={656} s={0.3} seed={29} round />
    <FieldLeafMass x={1730} y={668} w={420} h={124} f={f} seed={659} />
    <CoconutPalm x={1660} y={668} h={300} f={f} seed={47} lean={30} />
  </g>
);

/** The village on the far side of the haat and across the river. */
const FarEdge: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FieldLeafMass x={-330} y={684} w={520} h={140} f={f} seed={611} />
    <CoconutPalm x={430} y={676} h={236} f={f} seed={31} lean={-28} />
    <FarHut x={396} y={686} s={0.42} seed={7} />
    <FieldBanana x={512} y={690} h={118} f={f} seed={12} />
    <FieldLeafMass x={650} y={668} w={330} h={70} f={f} seed={617} />
    <FieldLeafMass x={1130} y={662} w={260} h={64} f={f} seed={623} />
  </g>
);

/** Across the river: everything stands on the far bank, above its earth face. */
const FarShore: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FieldLeafMass x={1560} y={676} w={400} h={92} f={f} seed={631} />
    <CoconutPalm x={1512} y={680} h={250} f={f} seed={33} lean={34} />
    <FarHut x={1714} y={698} s={0.44} seed={19} round />
    <HayStack x={1836} y={716} s={0.42} />
    <SvgBambooClump x={2130} y={760} h={330} f={f} seed={9} />
    <FieldLeafMass x={2330} y={762} w={460} h={150} f={f} seed={641} />
    <FieldBanana x={1610} y={690} h={110} f={f} seed={23} />
    <CoconutPalm x={1950} y={736} h={430} f={f} seed={35} lean={-86} />
    <FieldMangoTree x={2040} y={750} s={0.5} f={f} seed={8} flip density={0.8} />
    <FieldBanana x={1912} y={740} h={150} f={f} seed={26} />
  </g>
);

/** On the vegetable stall's back mat: strings of onion and garlic and a folded gamcha over a peg rail. */
const HangingStrings: React.FC = () => (
  <g>
    <Cane a={[104, -318]} b={[340, -344]} w={6} seed={88} />
    {[
      { x: 128, y: -318, n: 7, c: "#b4606c", l: "#e0a0a4" },
      { x: 156, y: -321, n: 5, c: "#e8e0c8", l: "#fffaf0" },
      { x: 262, y: -334, n: 6, c: "#c08040", l: "#e8b878" },
    ].map((o) => (
      <g key={o.x}>
        <path d={`M ${o.x} ${o.y} l 1 ${o.n * 12 + 12}`} stroke="#6c4c20" strokeWidth={2.6} />
        {Array.from({ length: o.n }, (_, i) => (
          <g key={i} transform={`translate(${o.x + (i % 2 ? 7 : -6)}, ${o.y + 18 + i * 12})`}>
            <ellipse rx={9} ry={8} fill={o.c} stroke="#4c2c18" strokeWidth={0.9} />
            <ellipse cx={3} cy={-2.4} rx={3.4} ry={2.4} fill={o.l} />
          </g>
        ))}
      </g>
    ))}
    <path d="M 190 -328 L 234 -333 L 238 -254 Q 226 -246 216 -256 L 212 -296 L 206 -270 Q 196 -264 192 -272 Z" fill="#b4483a" stroke="#4c1c10" strokeWidth={1.2} />
    <path d="M 193 -292 L 236 -297 M 194 -282 L 237 -287 M 204 -328 L 206 -274" stroke="#f0d8a8" strokeWidth={2.4} opacity={0.75} />
  </g>
);

export const Sample18_GayaliHaat: React.FC<{ localF: number }> = ({ localF }) => {
  const f = localF;
  const cam = sampleCam(localF, SAMPLE18_HOME, {
    truck: 72,
    lift: 8,
    push: 1.16,
    lookUp: 16,
  });
  return (
    <SampleShell index={15} cam={cam} lifeF={f} skyKind="afternoon" bg="#cfe6f4" bloomAt={[80, 14]}>
      {/* own stack: the shared far-jungle planes would close the clear sky here */}
      <GhibliLayer depth={0.105} extraBlur={0.8} parallaxDrift={0.008}>
        <g transform="translate(150, 120) scale(0.78)" opacity={0.92}>
          <CumulusBanks f={f} />
        </g>
      </GhibliLayer>
      <GhibliLayer depth={0.32} parallaxDrift={0.04}>
        <GhibliBirdFlock f={f} lifeF={f} start={0} dur={96} from={{ x: -140, y: 170 }} to={{ x: 2220, y: 128 }} count={7} formation="loose" loop s={0.8} />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.7} parallaxDrift={0.02}>
        <VillageDistance f={f} seed={603} huts={false} />
      </GhibliLayer>
      <GhibliLayer depth={0.62} extraBlur={0.4} parallaxDrift={0.008}>
        <FarVillage f={f} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={f} intensity={0.35} seed={201} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
      <GhibliCharFilterDefs f={f} rimDir={1} />
      <HaatMeadow f={f} />
      <FarEdge f={f} />
      <HaatRiver f={f} />
      <FieldLeafMass x={1252} y={678} w={226} h={84} f={f} seed={629} />
      <FarShore f={f} />
      <HaatNouka x={1566} y={724} s={0.27} rot={4} f={f} seed={5} cargo={false} />

      {/* far stalls and the people at them */}
      <Stall x={676} y={724} spec={FAR_MAT} f={f} seed={41} haze={0.26}
        goods={<g><Basket x={34} y={-38} r={20} kind="pumpkin" seed={3} /><Basket x={84} y={-34} r={19} kind="shak" seed={5} /></g>} />
      <FarFolk x={836} y={736} h={134} f={f} seed={2} kind="woman" cloth="#b8584a" />
      <Stall x={1022} y={712} spec={FAR_KHAR} f={f} seed={47} haze={0.3}
        goods={<g><Pot x={30} y={-32} s={0.34} /><Pot x={52} y={-34} s={0.42} tone={1} /><Pot x={76} y={-36} s={0.3} tone={2} /></g>} />
      <Stall x={1184} y={700} spec={FAR_BLUE} f={f} seed={53} haze={0.34}
        goods={<g><Basket x={26} y={-24} r={13} kind="lemon" seed={8} /><Basket x={62} y={-22} r={14} kind="brinjal" seed={9} /></g>} />
      <FarFolk x={992} y={728} h={138} f={f} seed={5} kind="porter" cloth="#e4d8bc" flip />
      <FarFolk x={1172} y={718} h={126} f={f} seed={7} kind="buyer" cloth="#6c8470" />

      {/* behind the near stalls: the old mango and a bamboo clump */}
      <SvgBambooClump x={-420} y={868} h={420} f={f} seed={4} />
      <FieldMangoTree x={22} y={866} s={0.8} f={f} seed={5} />

      {/* the cloth seller, further back and turned the other way */}
      <Stall x={556} y={806} spec={CLOTH} f={f} seed={61} haze={0.1}
        goods={
          <g>
            {[
              { x: 34, c: "#e8e0c8", e: "#a83c30" }, { x: 70, c: "#d8a030", e: "#7c3820" },
              { x: 106, c: "#3c5c80", e: "#e8d8a8" }, { x: 146, c: "#a84050", e: "#f0d890" },
            ].map((b, i) => (
              <g key={i} transform={`translate(${b.x}, ${-66 + i * 5})`}>
                {[0, 1, 2].map((k) => (
                  <g key={k} transform={`translate(${k * 3 - 3}, ${-k * 9})`}>
                    <path d="M -19 -2 Q 0 -8 19 -1 L 19 8 Q 0 2 -19 7 Z" fill={k % 2 ? b.e : b.c} stroke="#4c2c14" strokeWidth={1} />
                    <ellipse cx={19} cy={3.4} rx={3.4} ry={4.6} fill={k % 2 ? b.c : b.e} />
                  </g>
                ))}
              </g>
            ))}
            <Cane a={[0, -128]} b={[196, -112]} w={5} seed={66} />
            {[
              { x: 112, c: "#e0a838" }, { x: 138, c: "#f0e6cc" }, { x: 164, c: "#8c3c48" },
            ].map((c, i) => (
              <g key={i} transform={`translate(${c.x}, ${-120 + i * 2})`}>
                <path d={`M -11 0 L 12 2 L 13 ${52 + i * 6} Q 2 ${58 + i * 6} -10 ${50 + i * 6} Z`} fill={c.c} stroke="#5c3420" strokeWidth={1} />
                <path d={`M -10 ${40 + i * 6} L 13 ${42 + i * 6} M -2 3 L -1 ${48 + i * 6}`} stroke="#6c2c20" strokeWidth={3} opacity={0.6} />
              </g>
            ))}
          </g>
        } />
      <FarFolk x={792} y={826} h={206} f={f} seed={11} kind="buyer" cloth="#8c6c48" flip />
      <g>
        <Pot x={606} y={838} s={0.7} tone={2} />
        <Pot x={650} y={842} s={0.82} />
        <Pot x={704} y={836} s={0.62} kind="hari" tone={1} />
        <Pot x={628} y={856} s={0.54} kind="hari" tone={3} />
      </g>

      {/* the grain seller on his mat under a patched sheet, toward the landing */}
      <Stall x={1112} y={858} spec={GRAIN} f={f} seed={71}
        behind={
          <g>
            <FarFolk x={150} y={-34} h={214} f={f} seed={13} kind="seller" cloth="#d8c8a0" />
          </g>
        }
        goods={
          <g>
            <path d="M -4 -4 L 232 -14 L 214 -52 L -20 -40 Z" fill="#c8a868" stroke="#6c4c20" strokeWidth={1.4} />
            {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-7 - i * 2.6} ${-10 - i * 6} L ${229 - i * 2.8} ${-20 - i * 6}`} stroke={i % 2 ? "#8e6c34" : "#e4c888"} strokeWidth={2} />)}
            <Sack x={22} y={-24} s={0.62} grain="rice" seed={3} />
            <Sack x={88} y={-12} s={0.66} grain="dal" seed={5} />
            <Sack x={200} y={-26} s={0.58} grain="haldi" seed={7} />
            <Basket x={150} y={-6} r={30} kind="chilli" seed={14} h={14} />
          </g>
        }
        front={<HangingBananas x={236} y={-216} s={0.74} />} />

      {/* the big vegetable stall at the front left */}
      <Stall x={196} y={978} spec={VEG} f={f} seed={81}
        behind={
          <g>
            <HangingStrings />
            <Sack x={96} y={-30} s={0.8} />
            <Sack x={270} y={-62} s={0.72} />
            <Basket x={190} y={-34} r={40} kind="lau" seed={21} />
          </g>
        }
        goods={
          <g>
            <Basket x={94} y={-148} r={42} kind="shak" seed={23} h={20} />
            <Basket x={184} y={-157} r={43} kind="potol" seed={25} h={22} />
            <Basket x={278} y={-168} r={40} kind="lemon" seed={27} h={20} />
            <Basket x={66} y={-111} r={50} kind="brinjal" seed={29} h={22} tilt={-5} />
            <Basket x={170} y={-125} r={53} kind="pumpkin" seed={31} h={20} tilt={-6} />
            <Basket x={274} y={-138} r={48} kind="radish" seed={33} h={22} tilt={-7} />
          </g>
        }
        front={
          <g>
            <HangingBananas x={34} y={-306} s={0.94} />
            <HangingBananas x={300} y={-278} s={0.8} ripe />
            <Basket x={44} y={30} r={62} kind="pumpkin" seed={35} />
            <Basket x={164} y={16} r={56} kind="brinjal" seed={37} />
            <Basket x={282} y={-4} r={50} kind="chilli" seed={39} />
            <Basket x={106} y={54} r={45} kind="potol" seed={41} />
          </g>
        } />
      <g>
        <Sack x={134} y={966} s={0.98} grain="rice" seed={43} />
        <Basket x={600} y={968} r={46} kind="lau" seed={45} />
        <Pot x={668} y={998} s={1.05} />
        <Pot x={724} y={990} s={0.82} tone={2} />
        <Pot x={712} y={1022} s={0.7} kind="hari" tone={1} />
      </g>

      {/* the landing, the boat and the reeds */}
      <Reeds x={1472} y={792} s={0.72} f={f} seed={91} />
      <HaatNouka x={1738} y={900} s={0.96} rot={7} f={f} seed={1} />
      <HaatPlank from={[1384, 874]} to={[1552, 864]} />
      <Cane a={[1480, 934]} b={[1474, 818]} w={9} seed={95} />
      <path d="M 1476 836 Q 1500 872 1516 838" fill="none" stroke="#d4b880" strokeWidth={3.4} strokeLinecap="round" />
      <path d="M 1456 935 q 24 8 50 -1" fill="none" stroke="#e0f6f0" strokeWidth={2.4} opacity={0.75} />
      <Reeds x={1558} y={1020} s={1.06} f={f} seed={97} />

      {/* the fish seller's spread, on a mat near the water where the boat unloads */}
      <path d="M 1050 976 L 1336 950 L 1392 1022 L 1090 1052 Z" fill="#b89a5c" stroke="#6c4c20" strokeWidth={1.5} />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${1055 + i * 5} ${985 + i * 9} L ${1343 + i * 6} ${959 + i * 8}`} stroke={i % 2 ? "#82642e" : "#dcc080"} strokeWidth={2.4} />)}
      <FishBasket x={1136} y={1000} r={72} seed={3} />
      <FishBasket x={1286} y={982} r={62} seed={9} rui />
      <FishBasket x={1228} y={1036} r={54} seed={15} />
      <FishTrap x={1386} y={956} s={0.78} />
      <Pot x={1058} y={968} s={0.78} kind="hari" tone={3} />

      {/* flowers and grass at the front, a few clusters only */}
      <TagarBush x={-60} y={1010} s={0.9} f={f} seed={4} />
      <FlowerPatch x={40} y={1076} s={0.9} f={f} seed={12} n={11} />
      <FlowerPatch x={470} y={1092} s={0.96} f={f} seed={30} n={10} />
      <FlowerPatch x={1010} y={1098} s={0.82} f={f} seed={18} n={8} />
      <FlowerPatch x={1420} y={1096} s={0.9} f={f} seed={44} n={11} />
      <FlowerPatch x={1060} y={760} s={0.3} f={f} seed={57} n={9} />
      {[
        [560, 1052], [650, 1070], [960, 1046], [1030, 1066], [350, 1058], [270, 1086], [1380, 1048], [1470, 1010],
      ].map(([x, y], i) => <Tuft key={i} x={x} y={y} f={f} seed={900 + i} />)}

      <HaatButterfly x={760} y={868} f={f} seed={3} wing="#f2b632" />
      <HaatButterfly x={1430} y={760} f={f} seed={9} wing="#e8703a" s={0.7} />
      <Sparrow x={800} y={1006} s={1.15} lifeF={f} seed={4} />
      <Sparrow x={1012} y={986} s={1.0} lifeF={f} seed={11} flip />

      <ellipse cx={BALAK.x + 4} cy={BALAK.y + 2} rx={56} ry={11} fill="#5a3c1c" opacity={0.3} />
      <Ep05StandingBalak
        x={BALAK.x}
        y={BALAK.y}
        s={EP05R_SCALE.standingBalak.s * ROOM_K}
        f={f}
        lifeF={f}
        zoom={cam.zoom}
      />
      </GhibliLayer>
      <GhibliLayer depth={1.32} extraBlur={2.4} parallaxDrift={0.06}>
        <GrassTuft x={70} y={1088} s={1.85} f={f} seed={201} />
        <GrassTuft x={250} y={1100} s={1.3} f={f} seed={207} />
      </GhibliLayer>
    </SampleShell>
  );
};
