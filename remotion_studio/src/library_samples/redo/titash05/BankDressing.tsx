/**
 * Near-bank dressing for the Titash landing. Palm, mango, flowers, the grass edge, and Balak.
 * The hut, landing path, boat, water and reeds are drawn by other files.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { Goat, Hen } from "../../../cinematic/life/VillageLife";
import { EP05R_SCALE, Ep05StandingBalak } from "../../../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { FieldBanana } from "../../batch2/FieldBanana";
import { FlowerPatch } from "../../batch2/FieldLife";
import { FieldMangoTree } from "../../batch2/FieldTree";
import { CoconutPalm } from "../../Sample01Dressing";
import { GrassTuft } from "../../SampleNature";
import { YardEdge } from "../../YardEdge";
import { TITASH } from "./geometry";

const Wing: React.FC<{ x: number; y: number; f: number; seed: number }> = ({ x, y, f, seed }) => {
  const flap = Math.sin(f * 0.35 + seed) * 18;
  return (
    <g transform={`translate(${x}, ${y - ((f * 0.4 + seed * 8) % 40)})`}>
      <ellipse cx={-12} cy={0} rx={14} ry={5} fill="#e8a030" transform={`rotate(${-32 + flap})`} opacity={0.95} />
      <ellipse cx={12} cy={0} rx={14} ry={5} fill="#f2c14a" transform={`rotate(${32 - flap})`} opacity={0.95} />
      <ellipse cx={0} cy={0} rx={2.2} ry={4} fill="#3a2414" />
    </g>
  );
};

/** Balak stands on the grass, left of the steps. Water stays behind him. */
export const TitashDressing: React.FC<{ f: number; zoom: number }> = ({ f, zoom }) => {
  const palm = TITASH.nearPalm;
  const mango = TITASH.mango;
  const boy = TITASH.boy;
  return (
    <g>
      <CoconutPalm x={palm.x} y={palm.y} h={palm.h} lean={palm.lean} seed={palm.seed} f={f} />
      <FieldBanana x={120} y={TITASH.ground - 4} h={230} f={f} seed={6} />
      <FieldMangoTree x={mango.x} y={mango.y} s={mango.s} seed={4} f={f} />
      <FlowerPatch x={200} y={1040} s={0.9} seed={12} n={8} f={f} />
      <FlowerPatch x={280} y={990} s={0.5} seed={21} n={6} f={f} />
      <FlowerPatch x={640} y={1076} s={1} seed={30} n={9} f={f} />
      <FlowerPatch x={1320} y={1070} s={0.85} seed={44} n={8} f={f} />
      <FlowerPatch x={2100} y={1032} s={0.8} seed={18} n={8} f={f} />
      {[
        [120, 1002], [430, 1016], [700, 1044], [1680, 1052], [2040, 1010],
      ].map(([x, y], i) => (
        <GrassTuft key={x} x={x} y={y} s={0.7 + (i % 3) * 0.15} f={f} seed={60 + i * 4} />
      ))}
      <Hen x={640} y={TITASH.ground + 8} s={0.9} lifeF={f} seed={3} variant={0} autoPeck />
      <Goat x={150} y={TITASH.ground + 8} s={0.72} lifeF={f} seed={8} coat="brown" graze={0.8} peg={false} />
      <Wing x={520 + noise2D("bf", f * 0.02, 1) * 36} y={780} f={f} seed={1} />
      <Wing x={1090 + noise2D("bf2", f * 0.02, 2) * 28} y={760} f={f} seed={4} />
      <YardEdge y={TITASH.ground + 40} x0={-200} x1={2300} f={f} gap={[760, 1000]} />
      <Ep05StandingBalak
        x={boy.x}
        y={boy.y}
        s={EP05R_SCALE.standingBalak.s * 0.85}
        f={f}
        lifeF={f}
        zoom={zoom}
      />
    </g>
  );
};
