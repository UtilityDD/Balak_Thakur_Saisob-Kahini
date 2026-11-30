/**
 * Krishnanagar kachari — far jungle and the banana grove beside the estate office.
 * Vegetation only. No building, no people, no photo grass.
 *
 * Far planes follow Sample 1's horizons: ridge y=176, pale y=236, dense y=318.
 * Seeds 41 / 42 / 43. The ridge is ridgeOnly; pale and dense bury their trunks.
 *
 * The office roof corners (arch at world x=80, ground y=930) are the left eave
 * near world (48, 382) and the right eave near (1716, 394). Palms and a shade
 * mango cross those corners at two depths: a smaller, hazier row in the dense
 * layer, and a taller row in the mid layer. Their feet stay behind the walls.
 * They stay clear of the doorway (world x about 840–990) and the keepClear
 * band 780–1240.
 *
 * The flanking grove uses mid `y` as its ground line and stands outside world
 * x 180–1580 so it does not fill the doorway. `f` is passed through so fronds breathe.
 */
import React from "react";
import { FieldMangoTree } from "../batch2/FieldTree";
import { CoconutPalm } from "../Sample01Dressing";
import { SvgBambooClump } from "../SvgMidGround";
import { SvgBanana, SvgCanopyTree, SvgFarCanopy, SvgPalm } from "../SvgNature";

/**
 * Further crowns behind the roof corners. Coordinates are for the dense layer
 * (depth 0.28), so the heads land on the eaves and the ridge.
 */
const KachariCornerFar: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <CoconutPalm x={105} y={671} h={490} f={f} seed={41} lean={44} />
    <CoconutPalm x={1514} y={611} h={430} f={f} seed={59} lean={-22} />
    <FieldMangoTree x={1573} y={567} s={0.5} f={f} seed={61} flip density={0.62} haze={0.2} />
  </g>
);

/**
 * Nearer crowns: two palms over the left corner, a palm and the shade mango
 * over the right. Coordinates are for the mid layer (depth 0.4).
 */
const KachariCornerNear: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <CoconutPalm x={90} y={818} h={640} f={f} seed={47} lean={72} />
    <CoconutPalm x={232} y={766} h={600} f={f} seed={53} lean={36} />
    <CoconutPalm x={1663} y={770} h={580} f={f} seed={67} lean={-64} />
    <FieldMangoTree x={1742} y={917} s={0.86} f={f} seed={71} flip density={0.85} haze={0.06} />
  </g>
);

/** Farthest haze: a ridge, almost no separate trees. */
export const KachariRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={41} ridgeOnly />
);

/** Pale skyline. Crowns poke a buried mass. */
export const KachariPale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={42} buryTrunks />
);

/** Nearer far jungle, still hazy, denser, with the far roof-corner trees in front of the band. */
export const KachariDense: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <SvgFarCanopy y={318} dense f={f} seed={43} buryTrunks />
    <KachariCornerFar f={f} />
  </g>
);

type GrovePlant = { x: number; h: number; lift: number };

/** Left of the office. Higher lift is further back and is drawn first. */
const LEFT_BANANAS: GrovePlant[] = [
  { x: -255, h: 410, lift: 62 },
  { x: -400, h: 360, lift: 54 },
  { x: -110, h: 340, lift: 48 },
  { x: -330, h: 300, lift: 26 },
  { x: -470, h: 260, lift: 20 },
  { x: -180, h: 280, lift: 18 },
];

/** The grove mass, past the right wall of the veranda. */
const RIGHT_BANANAS: GrovePlant[] = [
  { x: 1985, h: 420, lift: 66 },
  { x: 1835, h: 390, lift: 58 },
  { x: 2135, h: 360, lift: 50 },
  { x: 2280, h: 320, lift: 40 },
  { x: 2060, h: 310, lift: 28 },
  { x: 1760, h: 300, lift: 22 },
  { x: 1910, h: 270, lift: 16 },
  { x: 2210, h: 250, lift: 14 },
];

const BananaRow: React.FC<{ y: number; f: number; row: GrovePlant[]; back: boolean }> = ({ y, f, row, back }) => (
  <g>
    {row
      .filter((p) => (back ? p.lift >= 40 : p.lift < 40))
      .map((p) => (
        <SvgBanana key={`${back ? "back" : "front"}-${p.x}`} x={p.x} y={y - p.lift} h={p.h} f={f} />
      ))}
  </g>
);

/**
 * Nearer roof-corner palms and the shade mango, then the banana grove,
 * bamboo and flank trees. Grove bases use `y`; crowns take `f`.
 */
export const KachariMid: React.FC<{ y: number; f: number }> = ({ y, f }) => (
  <g>
    <KachariCornerNear f={f} />
    <SvgBambooClump x={-300} y={y - 48} h={500} f={f} seed={41} />
    <SvgBambooClump x={2080} y={y - 56} h={540} f={f} seed={43} />
    <SvgCanopyTree x={-440} y={y - 40} h={460} fruit="mango" f={f} />
    <SvgCanopyTree x={1920} y={y - 64} h={520} fruit="mango" f={f} />
    <BananaRow y={y} f={f} row={LEFT_BANANAS} back />
    <BananaRow y={y} f={f} row={RIGHT_BANANAS} back />
    <SvgPalm x={-520} y={y - 72} h={580} f={f} flip />
    <SvgPalm x={-16} y={y - 28} h={500} f={f} />
    <SvgPalm x={1660} y={y - 34} h={620} f={f} />
    <SvgPalm x={1980} y={y - 58} h={460} f={f} flip />
    <SvgPalm x={2210} y={y - 76} h={540} f={f} />
    <BananaRow y={y} f={f} row={LEFT_BANANAS} back={false} />
    <BananaRow y={y} f={f} row={RIGHT_BANANAS} back={false} />
  </g>
);
