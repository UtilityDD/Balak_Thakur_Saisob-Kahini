/**
 * Sample 6: the Medinimandal Vedic house (মেদিনীমণ্ডলের বৈদিক বাড়ি), the series house of BaidikBariDay
 * (cinematic/sets/S01_DaySets): two storeys of warm brick with cream cornices, terrace railing, green louvred
 * windows, a ground arcade, the central gate with pediment, name and red flag, and the compound wall. Given
 * depth here: deep arches, a lower wing coming forward on the left, the shaded end and open wall on the right,
 * a courtyard with steps and a worn path, trees behind and beside. Balak stands in the main arch, Surendra on
 * the veranda. Morning sun from the right. Same layer technique and palette as Sample 1.
 */
import React from "react";
import {
  EP05R_CAST,
  EP05R_LIGHT,
  EP05R_SCALE,
  Ep05Person,
  Ep05StandingBalak,
} from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { GrassField, sampleCam } from "./DepthKit";
import { PlaceShell } from "./redo/PlaceShell";
import { BAY, HOUSE, SIDE_ARCHES, VedicHouseFront } from "./redo/VedicHouseFront";
import { VedicCompoundWall, VedicHouseWing } from "./redo/VedicHouseSides";
import { VedicPath, VedicTreesBehind, VedicYardThings } from "./redo/VedicHouseYard";
import { ROOM_K } from "./SvgRooms";
import { VillageYardLife } from "./VillageYardLife";
import { YardEdge } from "./YardEdge";

/** Wide on the house and its courtyard, then a small push toward the gate. */
const SAMPLE06_HOME = { x: -36, y: 10, zoom: 0.92 };

export const Sample06_VedicHouse: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE06_HOME, { truck: 60, lift: 6, push: 1.1, lookUp: 12 });
  const f = localF;
  const K = ROOM_K;
  const balak = { x: BAY.cx - 4, y: HOUSE.floor };
  const surendra = { x: SIDE_ARCHES[2] + 2, y: HOUSE.floor };
  return (
    <PlaceShell index={5} cam={cam} f={f} seed={454}>
      <GrassField y={848} h={300} f={f} seed={61} path={false} />
      <VedicTreesBehind f={f} />
      <VedicCompoundWall f={f} />
      <YardEdge y={892} x0={1590} x1={2700} f={f} />
      <VedicHouseFront f={f} />
      <VedicHouseWing f={f} />
      <YardEdge y={HOUSE.foot + 2} x0={400} x1={1604} f={f} gap={[752, 1170]} />
      <YardEdge y={1000} x0={-640} x1={200} f={f} />
      {/* the house and the wing stand on the ground: soft shade at their foot */}
      <path d="M -700 1010 L 214 1004 L 416 928 L 1600 926 L 1650 940 L 420 944 L 224 1026 L -700 1034 Z" fill="#1c2c0c" opacity={0.22} />
      <VedicPath />

      <ellipse cx={balak.x + 2} cy={balak.y + 1} rx={46} ry={7} fill="#2a1206" opacity={0.42} />
      <Ep05StandingBalak x={balak.x} y={balak.y} s={EP05R_SCALE.standingBalak.s * K} f={f} lifeF={f} zoom={cam.zoom} />
      <ellipse cx={surendra.x} cy={surendra.y + 1} rx={64} ry={8} fill="#2a1206" opacity={0.42} />
      <Ep05Person
        cast={EP05R_CAST.surendra}
        x={surendra.x}
        y={surendra.y}
        scale={K}
        f={f}
        lifeF={f}
        light={EP05R_LIGHT.lateMorning}
        acting={() => ({ bodyTurn: -0.4, smile: 0.3 })}
      />

      <VedicYardThings f={f} />
      <VillageYardLife y={1040} f={f} seed={61} keepClear={[-400, 2400]} />
    </PlaceShell>
  );
};
