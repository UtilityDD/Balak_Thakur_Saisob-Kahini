/**
 * Ujanchar village gali: the homesteads, planting, animals and near flowers. Everything that touches the ground is
 * placed by its ground line (y) and sized by depthK(y), then painted from far to near. No people.
 */
import React from "react";
import { GentleCow } from "../../cinematic/animals/GentleCow";
import { hash, noise1 } from "../../cinematic/core/anim";
import { Goat, Hen, Sparrow } from "../../cinematic/life/VillageLife";
import { FieldBanana } from "../batch2/FieldBanana";
import { FieldLeafMass } from "../batch2/FieldLeafMass";
import { FlowerPatch } from "../batch2/FieldLife";
import { FieldMangoTree } from "../batch2/FieldTree";
import { FarHut } from "../batch2/FieldWorldMid";
import { CoconutPalm } from "../Sample01Dressing";
import { ClayPotRow } from "../SampleLife";
import { SvgBambooClump } from "../SvgMidGround";
import { HutProps, LaneFence, LaneHaystack, LaneHut } from "./UjancharLaneBuild";
import { PiedVillageDog, SandyVillageDog } from "./UjancharLaneDogs";
import { depthK, roadHalf, roadX } from "./UjancharLaneGround";

type Item = { y: number; el: React.ReactNode };

/** a house standing at ground line y, `s` its scale there */
const house = (y: number, x: number, s: number, p: Omit<HutProps, "x" | "y">): Item => ({
  y,
  el: (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <LaneHut x={0} y={0} {...p} />
    </g>
  ),
});
const hay = (y: number, x: number, s: number): Item => ({
  y,
  el: <g transform={`translate(${x}, ${y}) scale(${s})`}><LaneHaystack x={0} y={0} /></g>,
});

/** A flowering shrub rooted on the ground. */
const Shrub: React.FC<{ x: number; y: number; s?: number; f: number; seed: number; bloom?: string }> = ({ x, y, s = 1, f, seed, bloom = "#cf3a30" }) => (
  <g transform={`translate(${x}, ${y}) scale(${s})`}>
    <ellipse cx={-8} cy={3} rx={58} ry={9} fill="#2c3a14" opacity={0.3} />
    {[-18, -4, 14].map((sx) => <path key={sx} d={`M ${sx * 0.4} 2 Q ${sx} -30 ${sx * 1.7} -60`} fill="none" stroke="#6a4a28" strokeWidth={4} strokeLinecap="round" />)}
    <g transform={`rotate(${(noise1(f * 0.03, seed) * 1.2).toFixed(2)})`}>
      {Array.from({ length: 80 }, (_, i) => {
        const a = hash(seed + i * 3) * Math.PI * 2;
        const d = Math.sqrt(hash(seed + i * 7));
        const px = Math.cos(a) * 52 * d;
        const py = -52 + Math.sin(a) * 42 * d;
        const lit = py < -58 && px > -14;
        return <path key={i} d="M -11 0 Q 0 -8 11 0 Q 0 6 -11 0 Z" fill={lit ? "#6f9a43" : i % 2 ? "#3d672c" : "#2f5324"} transform={`translate(${px.toFixed(1)}, ${py.toFixed(1)}) rotate(${((hash(i + seed) - 0.5) * 100).toFixed(0)})`} />;
      })}
      {Array.from({ length: 8 }, (_, i) => (
        <g key={`b${i}`} transform={`translate(${(hash(seed + i * 11) - 0.5) * 82}, ${-52 + (hash(seed + i * 13) - 0.62) * 56})`}>
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-4.4} rx={3.6} ry={5} fill={bloom} transform={`rotate(${a})`} />)}
          <circle r={2} fill="#f4c430" />
        </g>
      ))}
    </g>
  </g>
);

const shadow = (x: number, y: number, rx: number) => <ellipse cx={x - rx * 0.12} cy={y + 2} rx={rx} ry={rx * 0.15} fill="#3a2a10" opacity={0.3} />;

/** The line where the earth meets the far fields: a tree belt, open where the road goes through. */
export const UjancharLaneHorizon: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {Array.from({ length: 24 }, (_, i) => {
      const x = -720 + i * 142 + (hash(i * 5 + 1) - 0.5) * 60;
      if (x > 930 && x < 1140) return null;
      return <FieldLeafMass key={i} far x={x} y={466 + hash(i * 8 + 2) * 10} w={170 + hash(i + 7) * 90} h={30 + Math.pow(hash(i * 3 + 5), 2) * 66} f={f} seed={1900 + i * 7} />;
    })}
    <CoconutPalm x={150} y={476} h={128} f={f} seed={79} lean={-14} />
    <CoconutPalm x={860} y={470} h={66} f={f} seed={83} lean={6} />
    <CoconutPalm x={1770} y={480} h={132} f={f} seed={89} lean={-12} />
    <CoconutPalm x={700} y={474} h={104} f={f} seed={61} lean={12} />
    <CoconutPalm x={1196} y={472} h={86} f={f} seed={67} lean={-10} />
    <CoconutPalm x={420} y={478} h={90} f={f} seed={71} lean={-8} />
    <CoconutPalm x={1530} y={476} h={110} f={f} seed={73} lean={14} />
  </g>
);

/** Homesteads and everything standing on or beside the road, painted far to near. */
export const UjancharLaneHomesteads: React.FC<{ f: number }> = ({ f }) => {
  const mango = (y: number, x: number, s: number, seed: number, flip = false, haze = 0.06): Item => ({
    y,
    el: <FieldMangoTree x={x} y={y} s={s} f={f} seed={seed} flip={flip} density={s < 0.4 ? 0.6 : 0.85} haze={haze} />,
  });
  const banana = (y: number, x: number, h: number, seed: number): Item => ({ y, el: <FieldBanana x={x} y={y} h={h} f={f + seed} seed={seed} /> });
  const palm = (y: number, x: number, h: number, lean: number, seed: number): Item => ({ y, el: <CoconutPalm x={x} y={y} h={h} f={f} seed={seed} lean={lean} /> });
  const bamboo = (y: number, x: number, h: number, seed: number): Item => ({ y, el: <SvgBambooClump x={x} y={y} h={h} f={f} seed={seed} /> });
  const grove = (y: number, x: number, w: number, h: number, seed: number): Item => ({ y, el: <FieldLeafMass x={x} y={y} w={w} h={h} f={f} seed={seed} far={y < 540} /> });
  const farHut = (y: number, x: number, s: number, seed: number, round = false): Item => ({ y, el: <FarHut x={x} y={y} s={s} seed={seed} round={round} /> });
  const shrub = (y: number, x: number, s: number, seed: number, bloom?: string): Item => ({ y, el: <Shrub x={x} y={y} s={s} f={f} seed={seed} bloom={bloom} /> });
  const fence = (y: number, a: [number, number, number], b: [number, number, number], n: number, seed: number): Item => ({
    y,
    el: <LaneFence a={{ x: a[0], y: a[1], h: a[2] }} b={{ x: b[0], y: b[1], h: b[2] }} n={n} seed={seed} />,
  });

  /* animals; each stands with a soft shadow at its own depth */
  const cow = (y: number, x: number, flip: boolean, action: "idle" | "graze", seed: number, turn = 0): Item => {
    const s = 1.02 * depthK(y);
    return {
      y,
      el: (
        <g>
          {shadow(x, y, 168 * s)}
          <GentleCow x={x} y={y} s={s} flip={flip} f={f} lifeF={f} action={action} turn={turn} seed={seed} target={action === "graze" ? { x: x + (flip ? -1 : 1) * 232 * s, y: y - 20 * s } : undefined} />
        </g>
      ),
    };
  };
  const dog = (Dog: typeof SandyVillageDog, y: number, x: number, k: number, flip: boolean): Item => ({
    y,
    el: <Dog x={x} y={y} s={k * depthK(y)} flip={flip} f={f} />,
  });
  const goat = (y: number, x: number, flip: boolean, coat: "black" | "brown" | "white", seed: number, graze = 0): Item => ({
    y,
    el: <Goat x={x} y={y} s={0.98 * depthK(y)} flip={flip} lifeF={f} seed={seed} coat={coat} peg={false} graze={graze} />,
  });
  const hen = (y: number, x: number, flip: boolean, variant: number, seed: number): Item => ({
    y,
    el: <Hen x={x} y={y} s={0.68 * depthK(y)}flip={flip} lifeF={f} seed={seed} variant={variant} autoPeck />,
  });

  const items: Item[] = [
    /* the far end: tiny thatch and groves closing round the road */
    farHut(478, 944, 0.1, 3),
    farHut(480, 1128, 0.11, 7, true),
    grove(486, 868, 120, 30, 1911),
    grove(488, 1190, 130, 34, 1913),
    farHut(500, 842, 0.15, 13, true),
    farHut(506, 1204, 0.16, 17),
    grove(508, 750, 170, 44, 1917),
    banana(512, 1262, 44, 5),
    grove(522, 1340, 190, 58, 1919),
    farHut(528, 760, 0.2, 23),
    farHut(512, 610, 0.15, 29),
    farHut(516, 1500, 0.16, 31, true),
    banana(536, 700, 62, 9),
    palm(540, 1268, 168, -18, 41),
    grove(548, 560, 220, 70, 1923),
    grove(566, 1530, 250, 84, 1929),

    /* far-middle homesteads */
    bamboo(570, 730, 168, 7),
    house(594, 826, 0.29, { w: 380, door: -40, windows: [100], end: "right", seed: 41 }),
    banana(598, 944, 76, 11),
    house(600, 1432, 0.3, { w: 400, door: 60, windows: [-96], end: "left", roofKind: "tin", wallKind: "bamboo", seed: 47 }),
    palm(602, 1446, 250, 22, 43),
    banana(606, 1232, 82, 13),
    goat(612, roadX(612) + 18, true, "white", 31),
    house(640, 1668, 0.37, { w: 390, door: -50, windows: [96], end: "left", wallKind: "bamboo", seed: 53 }),
    mango(646, 250, 0.34, 33, false, 0.18),
    hay(650, 1528, 0.34),
    banana(652, 1800, 112, 15),

    /* middle homesteads, both sides of the road */
    mango(668, 1488, 0.42, 21, true, 0.12),
    bamboo(672, 404, 270, 15),
    cow(668, roadX(668) - 18, false, "idle", 11),
    house(700, 512, 0.49, { w: 400, door: 56, windows: [-104], end: "right", wallKind: "bamboo", seed: 59 }),
    house(716, 1348, 0.5,{ w: 470, wallH: 304, door: -30, windows: [-166, 132], end: "left", seed: 61 }),
    hay(718, 330, 0.5),
    banana(724, 1506, 150, 19),
    banana(722, 662, 124, 23),
    hay(744, 1292, 0.3),
    fence(726, [250, 730, 82], [388, 716, 76], 10, 93),
    house(742, 1936, 0.6, { w: 420, door: 40, windows: [-110], end: "left", seed: 67 }),
    house(750, -110, 0.6, { w: 390, door: 50, windows: [-100], end: "right", roofKind: "tin", seed: 71 }),
    shrub(748, 1366, 0.48, 81, "#e8788a"),
    cow(752, 1535, true, "graze", 23),
    palm(762, 1742, 500, -40, 47),
    mango(764, -330, 0.72, 11),
    banana(770, 66, 196, 25),
    goat(760, roadX(760) - roadHalf(760) * 0.28, false, "brown", 17),
    goat(828, roadX(828) + roadHalf(828) * 0.12, true, "black", 23, 1),
    shrub(792, 645, 0.6, 83, "#f6f0e0"),
    mango(806, 2110, 0.7, 17, true),

    /* the two near homesteads that frame the view */
    palm(826, -78, 720, 66, 51),
    banana(838, 520, 224, 27),
    banana(836, 1424, 214, 29),
    house(866, 246, 0.77, { w: 520, wallH: 312, door: 52, windows: [-150, 188], end: "right", seed: 5 }),
    house(856, 1668, 0.76, { w: 440, wallH: 306, door: -82, windows: [100], end: "left", roofKind: "tin", wallKind: "bamboo", seed: 9 }),
    banana(884, -70, 240, 31),
    banana(878, 1914, 262, 33),
    { y: 886, el: <ClayPotRow x={450} y={886} s={0.76} seed={5} /> },
    shrub(890, 524, 0.86, 41),
    shrub(884, 1420, 0.84, 53, "#e8788a"),
    hen(902, 530, false, 0, 3),
    hen(918, 590, true, 2, 9),
    shrub(900, -30, 0.92, 47, "#f6f0e0"),
    dog(PiedVillageDog, 916, 1566, 0.84, true),
    dog(SandyVillageDog, 966, roadX(966) - roadHalf(966) * 0.55, 0.86, false),
    fence(936, [-760, 946, 148], [34, 934, 140], 28, 11),
    fence(932, [1818, 928, 138], [2640, 944, 150], 30, 43),
  ];
  return (
    <g>
      {[...items].sort((a, b) => a.y - b.y).map((it, i) => <React.Fragment key={i}>{it.el}</React.Fragment>)}
    </g>
  );
};

const Butterfly: React.FC<{ x: number; y: number; f: number; seed: number; wing: string }> = ({ x, y, f, seed, wing }) => {
  const dx = noise1(f * 0.022, seed) * 60;
  const dy = noise1(f * 0.029, seed + 7) * 30;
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

/** Sparrows, butterflies and the flowers at the camera's feet. */
export const UjancharLaneVerge: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sparrow x={1440} y={966} s={0.9} lifeF={f} seed={1707} auto />
    <Sparrow x={1502} y={982} s={0.82} lifeF={f} seed={1711} flip auto />
    <Butterfly x={560} y={800} f={f} seed={5} wing="#f2d23e" />
    <Butterfly x={1360} y={780} f={f} seed={9} wing="#e98f38" />
    <FlowerPatch x={-20} y={1096} s={1.7} f={f} seed={1781} />
    <FlowerPatch x={262} y={1108} s={1.35} f={f} seed={1783} n={12} />
    <FlowerPatch x={470} y={1030} s={0.9} f={f} seed={1787} n={9} />
    <FlowerPatch x={1600} y={1040} s={0.95} f={f} seed={1789} n={9} />
    <FlowerPatch x={1700} y={1112} s={1.35} f={f} seed={1801} n={11} />
    <FlowerPatch x={1915} y={1090} s={1.7} f={f} seed={1811} />
  </g>
);
