/**
 * Sample 7: ঠাকুরঘর, the shrine room off the andarmahal verandah of the Medinimandal vedic house.
 * Not a public temple, not a palace, not the Ujanchar mud house.
 *
 * A verandah with real depth: the brick arcade in front, the red-oxide floor running back in perspective, the
 * lime-washed house wall with the shrine door set in its thickness and lamplit inside. At the right the verandah
 * is open to the courtyard: old brick wall and gate, flowering shrubs, trees and sky. The sun is on that side.
 * The shrine's sacred things are the series' own (VedicHouseDay, Episode 4).
 *
 * Balak sits on the sill in the open door; Charu stands on the verandah floor to the left (redo/ShrineGeo).
 */
import React from "react";
import {
  EP05R_CAST,
  EP05R_LIGHT,
  EP05R_SCALE,
  Ep05Person,
  Ep05SeatedBalak,
} from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { Conch, DhoopDani, FlowerPlate, KoshaKushi, MangalGhot, BrassBell } from "../cinematic/sets/VedicHouseDay";
import { sampleCam } from "./DepthKit";
import { PlaceShell } from "./redo/PlaceShell";
import {
  ShrineBeyondWall,
  ShrineCourtyardPlants,
  ShrineFrontFlowers,
  ShrineYardGround,
  ShrineYardWall,
} from "./redo/ShrineCourtyard";
import { SHRINE_CHARU, SHRINE_SEAT } from "./redo/ShrineGeo";
import { ShrineDoorDressing, ShrineRoom } from "./redo/ShrineRoom";
import {
  ShrineBackWall,
  ShrineCeiling,
  ShrineFloor,
  ShrineFrontArcade,
  ShrinePlinth,
  ShrineShadows,
  ShrineSideArch,
} from "./redo/ShrineVerandah";
import { ROOM_K } from "./SvgRooms";

/** A little wide on the verandah, then a short push toward the child in the opening. Far jungle lags. */
const SAMPLE07_HOME = { x: -16, y: 18, zoom: 0.94 };

export const Sample07_VedicShrine: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE07_HOME, {
    truck: 56,
    lift: 8,
    push: 1.14,
    lookUp: 16,
  });
  const K = ROOM_K;
  return (
    <PlaceShell index={9} cam={cam} f={localF} seed={491} huts={false}>
      <ShrineYardGround f={localF} />
      <ShrineBeyondWall f={localF} />
      <ShrineYardWall />
      <ShrineCourtyardPlants f={localF} />

      <ShrineCeiling />
      <ShrineBackWall />
      <ShrineFloor />
      <ShrineRoom f={localF} />
      <ShrineDoorDressing f={localF} />
      {/* lamp light spilling out over the sill onto the floor */}
      <radialGradient id="shrine07-spill">
        <stop offset="0%" stopColor="#ffd080" stopOpacity={0.55} />
        <stop offset="55%" stopColor="#ffb458" stopOpacity={0.22} />
        <stop offset="100%" stopColor="#ffa040" stopOpacity={0} />
      </radialGradient>
      <ellipse cx={826} cy={888} rx={330} ry={72} fill="url(#shrine07-spill)" opacity={0.85 + 0.06 * Math.sin(localF * 0.23)} />
      <ShrineShadows />
      <ShrineSideArch />

      {/* things of the daily worship set down on the verandah */}
      <DhoopDani x={662} y={884} s={0.7} f={localF} smoke={0.85} />
      <path d="M 1068 892 L 1226 892 L 1292 958 L 1114 958 Z" fill="#c9a460" />
      <path d="M 1078 896 L 1222 896 L 1280 953 L 1120 953 Z" fill="none" stroke="#8a2c1c" strokeWidth={3} />
      {[904, 914, 925, 937, 948].map((y, i) => (
        <line key={y} x1={1090 + i * 10} y1={y} x2={1228 + i * 12} y2={y} stroke="#9a7838" strokeWidth={1.4} opacity={0.6} />
      ))}
      <MangalGhot x={1118} y={906} s={0.66} />
      <FlowerPlate x={1190} y={924} s={0.66} />
      <BrassBell x={1136} y={942} s={0.72} />
      <KoshaKushi x={1236} y={950} s={0.62} />
      <Conch x={1186} y={952} s={0.56} />

      {/* water pots by the left pillar */}
      {[
        [66, 934, 1],
        [128, 952, 0.74],
      ].map(([px, py, k]) => (
        <g key={px} transform={`translate(${px}, ${py}) scale(${k})`}>
          <ellipse cx={-8} cy={2} rx={50} ry={9} fill="#2a0c04" opacity={0.38} />
          <path d="M -18 -74 C -52 -62 -54 -8 -20 0 L 20 0 C 54 -8 52 -62 18 -74 L 16 -86 L 26 -94 L -26 -94 L -16 -86 Z" fill="#b8862e" />
          <path d="M -18 -74 C -52 -62 -54 -8 -20 0 L -6 0 C -34 -14 -34 -58 -10 -72 Z" fill="#7a5214" />
          <path d="M 18 -64 C 38 -48 38 -20 22 -8" fill="none" stroke="#f6d880" strokeWidth={7} strokeLinecap="round" />
          <ellipse cx={0} cy={-94} rx={26} ry={6} fill="#e8c060" />
          <ellipse cx={0} cy={-94} rx={17} ry={3.4} fill="#6a460e" />
        </g>
      ))}

      <Ep05SeatedBalak
        x={SHRINE_SEAT.x}
        y={SHRINE_SEAT.y}
        s={EP05R_SCALE.seatedBalak.s * K}
        f={localF}
        lifeF={localF}
        pose="sitCross"
        expression="serene"
        zoom={cam.zoom}
      />
      <Ep05Person
        cast={EP05R_CAST.charu}
        softSleeves
        x={SHRINE_CHARU.x}
        y={SHRINE_CHARU.y}
        scale={K}
        f={localF}
        lifeF={localF}
        light={EP05R_LIGHT.lateMorning}
        acting={() => ({ bodyTurn: 0.42, smile: 0.3 })}
      />

      <ShrinePlinth />
      <ShrineFrontArcade />
      <ShrineFrontFlowers f={localF} />
    </PlaceShell>
  );
};
