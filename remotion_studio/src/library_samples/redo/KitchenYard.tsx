/**
 * The yard round the cook-room: continuous grass, the trodden patch and path at the door, trees behind and
 * beside the wing, the end of the brick house far left, and the cook's things outside.
 */
import React, { useId } from "react";
import { hash } from "../../cinematic/core/anim";
import { FieldBanana } from "../batch2/FieldBanana";
import { FieldLeafMass } from "../batch2/FieldLeafMass";
import { FlowerPatch } from "../batch2/FieldLife";
import { FieldMangoTree } from "../batch2/FieldTree";
import { GrassField } from "../DepthKit";
import { CoconutPalm } from "../Sample01Dressing";
import { GrassTuft } from "../SampleNature";
import { SvgBambooClump } from "../SvgMidGround";
import { ROOM_GROUND } from "../SvgRooms";
import { AparajitaVine } from "../VillageYardLife";
import { JabaBloom } from "../SampleNature";
import { LemonCourtWing } from "./LemonCourtWing";
import { COOK_DOOR, YARD } from "./KitchenGeo";
import { BrassKolshi, ClayPot, WoodStack } from "./KitchenProps";

export const KitchenGround: React.FC<{ f: number }> = ({ f }) => {
  const u = `kyg${useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <radialGradient id={`${u}-earth`}>
          <stop offset="0%" stopColor="#c8a470" />
          <stop offset="60%" stopColor="#bc9664" stopOpacity={0.95} />
          <stop offset="100%" stopColor="#97975a" stopOpacity={0} />
        </radialGradient>
      </defs>
      <GrassField y={800} h={420} f={f} seed={119} path={false} />
      {/* uneven lawn */}
      {Array.from({ length: 26 }, (_, i) => (
        <ellipse key={i} cx={-600 + hash(i * 5 + 2) * 3100} cy={850 + hash(i * 3) * 240} rx={70 + hash(i) * 140} ry={9 + hash(i * 7) * 14} fill={i % 3 === 0 ? "#c9d67c" : "#45642a"} opacity={0.14} />
      ))}
    </g>
  );
};

/** The trodden earth before the step and the path leading away to the front, narrow far and wide near. */
export const KitchenPath: React.FC<{ f: number }> = ({ f }) => {
  const u = `kyp${useId().replace(/:/g, "")}`;
  const y = YARD;
  const body = `M 420 ${y + 2} C 424 ${y + 34} 372 ${y + 58} 330 ${y + 92} C 288 ${y + 128} 262 ${y + 166} 232 ${y + 220}
    L 566 ${y + 220} C 540 ${y + 164} 524 ${y + 122} 556 ${y + 84} C 594 ${y + 48} 580 ${y + 24} 540 ${y + 2} Z`;
  return (
    <g>
      <defs>
        <radialGradient id={`${u}-e`}>
          <stop offset="0%" stopColor="#c6a06c" />
          <stop offset="62%" stopColor="#bc9664" stopOpacity={0.9} />
          <stop offset="100%" stopColor="#8f9c50" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={486} cy={y + 12} rx={170} ry={22} fill={`url(#${u}-e)`} />
      <path d={body} fill="none" stroke="#8f9c50" strokeWidth={24} opacity={0.4} strokeLinejoin="round" />
      <path d={body} fill="none" stroke="#ac9a60" strokeWidth={11} opacity={0.65} strokeLinejoin="round" />
      <path d={body} fill="#c6a06c" />
      <path d={`M 486 ${y + 10} C 484 ${y + 46} 436 ${y + 70} 420 ${y + 104} C 404 ${y + 140} 396 ${y + 172} 394 ${y + 214}`} fill="none" stroke="#dcbc8a" strokeWidth={36} opacity={0.4} strokeLinecap="round" />
      {Array.from({ length: 56 }, (_, i) => {
        const t = hash(i * 7 + 2);
        return <ellipse key={i} cx={482 - t * 90 + (hash(i * 11) - 0.5) * (60 + t * 170)} cy={y + 10 + t * 132} rx={1.6 + hash(i) * 3.4 * (0.4 + t)} ry={1 + hash(i + 3) * 1.8} fill={i % 3 === 0 ? "#e6cc9c" : "#8c6a40"} opacity={0.6} />;
      })}
      {Array.from({ length: 20 }, (_, i) => {
        const left = i % 2 === 0;
        const t = (Math.floor(i / 2) + hash(i)) / 10;
        const ex = left ? 414 - t * 178 : 548 + Math.sin(t * 5) * 12;
        return <GrassTuft key={`g${i}`} x={ex} y={y + 14 + t * 134} s={0.4 + t * 0.42} f={f} seed={i + 400} />;
      })}
    </g>
  );
};

/** Everything that stands behind the wing. */
export const KitchenBehind: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FieldLeafMass x={170} y={812} w={430} h={150} f={f} seed={901} />
    <CoconutPalm x={238} y={826} h={560} f={f} seed={31} lean={-52} />
    <FieldMangoTree x={1752} y={836} s={0.84} f={f} seed={61} haze={0.14} flip />
    <CoconutPalm x={1668} y={840} h={640} f={f} seed={37} lean={36} />
    <FieldLeafMass x={1880} y={846} w={520} h={170} f={f} seed={907} />
    <SvgBambooClump x={2190} y={858} h={480} f={f} seed={51} />
    {/* the last corner of the brick house, far left, the same range as the lemon courtyard's wing */}
    <g transform="translate(-352, 44)">
      <LemonCourtWing uid="kitchen-brick" />
    </g>
    <FieldLeafMass x={96} y={884} w={250} h={96} f={f} seed={911} />
    <FieldBanana x={176} y={886} h={290} f={f + 9} seed={21} />
    <FieldBanana x={250} y={868} h={206} f={f + 33} seed={27} />
  </g>
);

/** The cook's things outside, and plants beside the wing. */
export const KitchenOutside: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <FieldBanana x={1806} y={916} h={330} f={f + 17} seed={33} />
    <FieldBanana x={1912} y={896} h={236} f={f + 51} seed={39} />
    <FieldLeafMass x={1990} y={920} w={260} h={112} f={f} seed={917} />
    <WoodStack x={1712} y={934} s={1.08} seed={11} />
    {/* water pots by the door side */}
    <ellipse cx={612} cy={936} rx={74} ry={9} fill="#2a2406" opacity={0.3} />
    <BrassKolshi x={590} y={936} s={0.9} />
    <ClayPot x={650} y={934} s={0.72} />
  </g>
);

/** A flower bush drawn leaf by leaf, with its blossoms scattered unevenly on the sunny side. */
const Bush: React.FC<{ x: number; y: number; s?: number; f: number; seed: number; kind: "joba" | "tagar" | "marigold" }> = ({ x, y, s = 1, f, seed, kind }) => (
  <g>
    <ellipse cx={x} cy={y + 2} rx={54 * s} ry={9 * s} fill="#22300a" opacity={0.3} />
    <FieldLeafMass x={x} y={y} w={118 * s} h={90 * s} f={f} seed={seed} />
    {Array.from({ length: kind === "joba" ? 6 : 13 }, (_, i) => {
      const dx = (hash(seed + i * 3) - 0.46) * 92 * s;
      const dy = -(16 + hash(seed + i * 7) * 62) * s;
      if (kind === "joba") return <JabaBloom key={i} x={x + dx} y={y + dy} s={(0.62 + hash(seed + i) * 0.26) * s} rot={(hash(i * 5) - 0.5) * 80} />;
      const r = (3.6 + hash(seed + i * 11) * 2.2) * s;
      return (
        <g key={i} transform={`translate(${x + dx} ${y + dy}) rotate(${hash(i * 9) * 72})`}>
          {Array.from({ length: 5 }, (_, k) => (
            <ellipse key={k} cx={0} cy={-r} rx={r * 0.52} ry={r} fill={kind === "tagar" ? "#fbf8ee" : k % 2 ? "#f2b423" : "#e8891a"} transform={`rotate(${k * 72})`} />
          ))}
          <circle r={r * 0.42} fill={kind === "tagar" ? "#e6b434" : "#c4660c"} />
        </g>
      );
    })}
  </g>
);

export const KitchenEdgeGrass: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {Array.from({ length: 58 }, (_, i) => {
      const x = 240 + i * 25 + hash(i * 3) * 14;
      if (x > COOK_DOOR.x0 - 50 && x < COOK_DOOR.x1 + 50) return null;
      if (hash(i * 11) < 0.2) return null;
      return <GrassTuft key={i} x={x} y={YARD + 6 + hash(i * 5) * 7} s={0.4 + hash(i * 9) * 0.34} f={f} seed={i + 500} />;
    })}
    {/* flowering plants of different kinds, each at its own depth */}
    <Bush x={262} y={958} s={1.1} f={f} seed={931} kind="joba" />
    <Bush x={166} y={1000} s={0.94} f={f} seed={947} kind="tagar" />
    <Bush x={702} y={970} s={0.56} f={f} seed={953} kind="marigold" />
    <AparajitaVine x={1648} y={950} s={0.86} f={f} seed={47} />
    <Bush x={1800} y={978} s={0.96} f={f} seed={967} kind="joba" />
    <FlowerPatch x={760} y={ROOM_GROUND + 36} s={0.62} f={f} seed={611} n={8} />
    <FlowerPatch x={1370} y={ROOM_GROUND + 30} s={0.6} f={f} seed={619} n={8} />
    <FlowerPatch x={1096} y={ROOM_GROUND + 74} s={0.7} f={f} seed={631} n={6} />
    {/* short grass in the open lawn, small far and larger near */}
    {Array.from({ length: 90 }, (_, i) => {
      const t = hash(i * 7 + 1);
      const x = -420 + hash(i * 13 + 5) * 2800;
      const y = 966 + t * 150;
      if (x > 220 && x < 600) return null;
      return <GrassTuft key={`l${i}`} x={x} y={y} s={0.32 + t * 0.5} f={f} seed={i + 700} />;
    })}
  </g>
);
