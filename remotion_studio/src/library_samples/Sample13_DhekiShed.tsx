/**
 * Sample 13: the dheki shed (ঢেঁকিঘর) under a mango. An open work shed: real posts on a low plastered earth floor,
 * a thick do-chala straw roof, one Bengali dheki (long log, axle between two short forked posts, pestle over a
 * mortar sunk in the floor, treadle at the short end), paddy, baskets and kula. Not the family veranda, no house
 * front, no mud walls.
 *
 * World coordinates, ground ROOM_GROUND = 930. Charu stands at the treadle end with one foot on the treadle and
 * one hand on the bamboo rail; her foot follows the same beam angle that lifts the pestle (redo/DhekiPounder).
 * Balak stands beyond the mortar, well clear of the pestle.
 */
import React, { useId } from "react";
import {
  EP05R_CAST,
  EP05R_LIGHT,
  EP05R_SCALE,
  Ep05Person,
  Ep05StandingBalak,
} from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { ContactShadow } from "../ghibli_pipeline/GhibliStage";
import { Sparrow } from "../cinematic/life/VillageLife";
import { sampleCam } from "./DepthKit";
import { GrassField } from "./DepthKit";
import { FlowerPatch } from "./batch2/FieldLife";
import { DhekiBack, DhekiFront, DhekiRail, RAIL_Y, beamAngle, dhekiLift, treadlePoint } from "./redo/DhekiPounder";
import { KulaFlat, KulaStanding, PaddyJhuri, PaddySack, PaddySheaf, ShedBroom, ShedPot } from "./redo/DhekiProps";
import { DhekiFloor, DhekiShedFront, DhekiShedRear } from "./redo/DhekiShed";
import { DhekiGardenBehind, DhekiMangoBough, DhekiYardBeyond } from "./redo/DhekiTree";
import { PlaceShell } from "./redo/PlaceShell";
import { ROOM_GROUND, ROOM_K } from "./SvgRooms";
import { VillageYardLife } from "./VillageYardLife";
import { YardEdge } from "./YardEdge";

/** Wide on the open shed, then a small truck and push toward the dheki. */
const SAMPLE13_HOME = { x: -16, y: 16, zoom: 0.92 };

const CHARU_X = 640;
const BALAK_X = 1318;

export const Sample13_DhekiShed: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE13_HOME, { truck: 36, lift: 8, push: 1.13, lookUp: 14 });
  const f = localF;
  const lift = dhekiLift(f);
  return (
    <PlaceShell index={14} cam={cam} f={f} seed={151}>
      <GrassField y={ROOM_GROUND - 100} h={330} f={f} seed={151} path={false} />
      <DhekiYardBeyond f={f} />
      <DhekiGardenBehind f={f} />
      <YardEdge y={866} x0={-300} x1={420} f={f} />
      <YardEdge y={868} x0={1560} x1={2300} f={f} />
      <DhekiFloor />
      <DhekiShedRear />

      {/* stores along the back of the floor */}
      <PaddySheaf x={470} y={866} h={170} lean={-5} seed={11} f={f} />
      <PaddySheaf x={524} y={874} h={142} lean={7} seed={19} f={f} />
      <PaddySack x={1432} y={868} s={0.98} seed={5} />
      <PaddySack x={1506} y={884} s={0.84} open seed={9} />
      <PaddyJhuri x={1228} y={868} s={0.74} seed={4} />
      <ShedPot x={1160} y={856} s={0.66} />
      <ShedPot x={868} y={848} s={0.5} />

      <DhekiRail />
      <DhekiBack />
      <Treader f={f} lift={lift} />
      <DhekiFront f={f} />
      <TreadLeg lift={lift} />

      <Ep05StandingBalak
        x={BALAK_X}
        y={ROOM_GROUND + 8}
        s={EP05R_SCALE.standingBalak.s * ROOM_K}
        flip
        f={f}
        lifeF={f}
        face={{ lookX: 0.6, lookY: 0.5, smile: 0.45 }}
        zoom={cam.zoom}
      />

      <DhekiShedFront f={f} />
      <DhekiMangoBough f={f} />

      {/* the near edge of the floor: tools of the work */}
      <KulaStanding x={1624} y={968} s={0.92} lean={-13} />
      <PaddyJhuri x={1486} y={962} s={1.06} seed={8} />
      <PaddyJhuri x={450} y={958} s={0.98} seed={12} />
      <KulaFlat x={920} y={974} s={0.96} seed={3} turn={-4} />
      <ShedBroom x={322} y={966} lean={11} />
      <ShedPot x={268} y={968} s={0.92} />

      <YardEdge y={992} x0={290} x1={760} f={f} />
      <YardEdge y={998} x0={1130} x1={1690} f={f} />
      <VillageYardLife depthMix y={ROOM_GROUND + 24} f={f} seed={151} keepClear={[250, 1650]} />
      <FlowerPatch x={640} y={1062} s={0.9} f={f} seed={611} n={9} />
      <FlowerPatch x={1290} y={1070} s={0.95} f={f} seed={617} n={9} />
      <Sparrow x={1196} y={978} s={1.15} lifeF={f} seed={21} flip auto />
      <Sparrow x={1236} y={992} s={1.0} lifeF={f} seed={33} auto />
    </PlaceShell>
  );
};

/** Charu at the treadle: one hand on the rail; her pressing leg is drawn by TreadLeg, so that foot is cut here. */
const Treader: React.FC<{ f: number; lift: number }> = ({ f, lift }) => {
  const uid = `tr${useId().replace(/:/g, "")}`;
  return (
    <g>
      <ContactShadow x={CHARU_X - 6} y={ROOM_GROUND + 2} rx={52} ry={9} opacity={0.34} />
      <clipPath id={uid}>
        <path d="M 400 300 L 900 300 L 900 815 L 676 815 C 662 850 650 880 649 906 L 652 960 L 400 960 Z" />
      </clipPath>
      <g clipPath={`url(#${uid})`}>
        <Ep05Person
          cast={EP05R_CAST.charu}
          softSleeves
          shadow={false}
          x={CHARU_X}
          y={ROOM_GROUND}
          scale={ROOM_K}
          f={f}
          lifeF={f}
          light={EP05R_LIGHT.lateMorning}
          reachExact
          reachAt={() => ({ x: 712, y: RAIL_Y - 4 })}
          acting={() => ({ bodyTurn: 0.42, smile: 0.24, headNod: 3 + lift * 1.5, eyeY: 0.35, eyeX: 0.5, lean: 2.5 + lift * 2, reach: 1, rHand: "hold" })}
        />
      </g>
    </g>
  );
};

/**
 * Her pressing leg: the knee comes forward under the white sari, the red-bordered hem lifts, and the bare sole
 * lies along the treadle. The sole is the treadle point of the same beam angle, so it never leaves the wood.
 */
const TreadLeg: React.FC<{ lift: number }> = ({ lift }) => {
  const uid = `tl${useId().replace(/:/g, "")}`;
  const p = treadlePoint(lift);
  const ang = beamAngle(lift);
  const c = EP05R_CAST.charu;
  const top = { x: CHARU_X - 4, y: 790 };
  const knee = { x: p.x + 17, y: Math.min(852, (top.y + p.y) / 2 + 6) };
  const hemF = { x: p.x + 9, y: p.y - 17 };
  const hemB = { x: p.x - 17, y: p.y - 9 };
  const drape = `M ${top.x - 8} ${top.y} L ${top.x + 24} ${top.y - 2} C ${top.x + 34} ${top.y + 22} ${knee.x + 1} ${knee.y - 24} ${knee.x} ${knee.y} C ${knee.x - 2} ${knee.y + 12} ${hemF.x + 5} ${hemF.y - 10} ${hemF.x} ${hemF.y} Q ${(hemF.x + hemB.x) / 2} ${hemB.y + 5} ${hemB.x} ${hemB.y} C ${hemB.x - 9} ${hemB.y - 16} ${CHARU_X + 6} ${top.y + 66} ${CHARU_X - 6} ${top.y + 50} C ${CHARU_X - 14} ${top.y + 36} ${top.x - 12} ${top.y + 18} ${top.x - 8} ${top.y} Z`;
  return (
    <g>
      <defs>
        <linearGradient id={uid} gradientUnits="userSpaceOnUse" x1={CHARU_X - 20} y1={0} x2={knee.x} y2={0}>
          <stop offset="0%" stopColor="#e9e2d6" />
          <stop offset="55%" stopColor={c.lowerColor} />
          <stop offset="100%" stopColor="#fffaf0" />
        </linearGradient>
      </defs>
      <ellipse cx={p.x + 7} cy={p.y + 1} rx={22} ry={4} fill="#1e0e02" opacity={0.35} transform={`rotate(${-ang} ${p.x + 7} ${p.y + 1})`} />
      {/* ankle and bare foot, flat on the treadle */}
      <g transform={`translate(${p.x}, ${p.y}) rotate(${(-ang).toFixed(2)})`} filter="url(#ghibli-char-ink)">
        <path d="M -9 -24 L 3 -24 L 4 -11 C 10 -9 19 -8 26 -5.5 Q 31 -2 27 0 L -7 0 Q -13 -1 -11 -7 Z" fill={c.skin} />
        <path d="M -10 -1.5 L 27 -1.5" stroke="#c8172c" strokeWidth={2} strokeLinecap="round" />
        <path d="M 20 -4.5 q 2 2 1 4 M 24.5 -3.5 q 2 1.5 1 3" stroke={c.skinShade} strokeWidth={0.9} fill="none" />
      </g>
      <path d={drape} fill={`url(#${uid})`} />
      {/* the outer line of the knee and the folds that fall from the waist to it */}
      <path d={`M ${top.x + 24} ${top.y - 2} C ${top.x + 34} ${top.y + 22} ${knee.x + 1} ${knee.y - 24} ${knee.x} ${knee.y} C ${knee.x - 2} ${knee.y + 12} ${hemF.x + 5} ${hemF.y - 10} ${hemF.x} ${hemF.y}`} fill="none" stroke="#8a6a52" strokeWidth={1.4} opacity={0.75} />
      <path d={`M ${hemB.x} ${hemB.y} C ${hemB.x - 9} ${hemB.y - 16} ${CHARU_X + 6} ${top.y + 66} ${CHARU_X - 6} ${top.y + 50}`} fill="none" stroke="#8a6a52" strokeWidth={1.2} opacity={0.6} />
      <path d={`M ${top.x + 6} ${top.y + 10} Q ${knee.x - 20} ${knee.y - 17} ${knee.x - 4} ${knee.y + 1}`} stroke={c.lowerShade} strokeWidth={3} fill="none" opacity={0.8} strokeLinecap="round" />
      <path d={`M ${top.x - 1} ${top.y + 22} Q ${CHARU_X + 18} ${knee.y + 6} ${hemB.x + 8} ${hemB.y - 6}`} stroke={c.lowerShade} strokeWidth={2.2} fill="none" opacity={0.7} strokeLinecap="round" />
      <path d={`M ${hemF.x} ${hemF.y} Q ${(hemF.x + hemB.x) / 2} ${hemB.y + 5} ${hemB.x} ${hemB.y}`} stroke={c.lowerTrim ?? "#b8292f"} strokeWidth={5.5} fill="none" strokeLinecap="round" />
    </g>
  );
};
