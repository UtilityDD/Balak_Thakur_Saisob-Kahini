/**
 * Sample 16: the Medinimandal lane, beside the old brick Vedic house. An earth lane runs away between the house's
 * weathered brick boundary wall (right) and a bamboo fence (left), under bamboo, banana and mango, toward the
 * village. The wooden gate in the wall stands open; Balak stands on its doorstep. Morning light.
 * Same layer technique and palette as Sample 1. No second person.
 *
 * Perspective lives in redo/MediniLaneGeo (eye line world y 596; scale 1 at ground y 930).
 */
import React from "react";
import { EP05R_SCALE, Ep05StandingBalak } from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { FieldBanana } from "./batch2/FieldBanana";
import { FieldLeafMass } from "./batch2/FieldLeafMass";
import { FieldMangoTree } from "./batch2/FieldTree";
import { FarHut, HayStack } from "./batch2/FieldWorldMid";
import { sampleCam } from "./DepthKit";
import { MediniLaneFence } from "./redo/MediniLaneFence";
import { MEDINI_LANE_STAND } from "./redo/MediniLaneGeo";
import { MediniLaneGround } from "./redo/MediniLaneGround";
import { HangingBough, MediniLaneForeground, MediniLaneVerge } from "./redo/MediniLaneLife";
import { MediniLaneHouse, MediniLaneWall } from "./redo/MediniLaneWall";
import { PlaceShell } from "./redo/PlaceShell";
import { CoconutPalm } from "./Sample01Dressing";
import { ROOM_K } from "./SvgRooms";
import { SvgBambooClump } from "./SvgMidGround";
import { YardEdge } from "./YardEdge";

/** Wide down the lane, then a small truck toward the boy at the gate. */
const SAMPLE16_HOME = { x: -36, y: 16, zoom: 0.94 };

export const Sample16_MediniLane: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE16_HOME, { truck: 72, lift: 8, push: 1.13, lookUp: 16 });
  const f = localF;
  return (
    <PlaceShell
      index={13}
      cam={cam}
      f={f}
      seed={181}
      huts={false}
      mid={
        <g>
          {/* the road carries on beyond the bend, winding and thinning through the fields to the village */}
          <path d="M 484 724 C 500 700 548 692 578 682 C 604 672 596 664 566 656 C 540 648 548 640 574 634 C 590 630 592 626 584 622 L 588 622 C 600 626 602 631 586 636 C 566 642 566 647 592 654 C 632 664 640 676 604 688 C 570 698 546 708 546 724 Z" fill="#c9b084" opacity={0.92} />
          <path d="M 515 718 C 528 700 566 692 596 683 C 620 673 610 664 582 656 C 556 648 558 641 580 635" fill="none" stroke="#ddc89c" strokeWidth={3} opacity={0.5} />
          <FieldLeafMass x={640} y={634} w={150} h={34} f={f} seed={197} far />
          <FieldLeafMass x={470} y={646} w={130} h={30} f={f} seed={199} far />
          {/* the village beyond the end of the lane */}
          <CoconutPalm x={392} y={668} h={282} f={f} seed={4} lean={34} />
          <CoconutPalm x={846} y={660} h={236} f={f} seed={9} lean={-28} />
          <FarHut x={236} y={674} s={0.46} seed={17} />
          <HayStack x={380} y={686} s={0.4} />
          <FieldBanana x={724} y={680} h={134} f={f} seed={6} />
          <FarHut x={840} y={668} s={0.34} seed={29} round />
        </g>
      }
    >
      <MediniLaneGround f={f} />

      {/* the far end of the lane: it winds on between trees to a hut */}
      <FarHut x={650} y={698} s={0.27} seed={41} />
      <FieldLeafMass x={374} y={712} w={230} h={80} f={f} seed={187} />
      <FieldLeafMass x={772} y={708} w={140} h={90} f={f} seed={191} />
      <YardEdge y={712} x0={262} x1={492} f={f} />
      <YardEdge y={709} x0={700} x1={800} f={f} />

      {/* behind the fence: a neighbour's thatch, bananas and the bamboo clump */}
      <FieldLeafMass x={-330} y={818} w={620} h={200} f={f} seed={61} />
      <FieldLeafMass x={262} y={736} w={230} h={96} f={f} seed={73} />
      <FieldBanana x={306} y={762} h={176} f={f} seed={31} />
      <FarHut x={150} y={774} s={0.96} seed={53} />
      <SvgBambooClump x={-2} y={868} h={760} f={f} seed={12} />
      <FieldBanana x={-140} y={896} h={380} f={f} seed={8} />
      <MediniLaneFence f={f} />

      {/* behind the wall: the old brick house and the trees of its yard */}
      <FieldMangoTree x={960} y={700} s={0.46} f={f} seed={5} flip density={0.7} haze={0.18} />
      <MediniLaneHouse />
      <CoconutPalm x={1070} y={668} h={470} f={f} seed={21} lean={-52} />
      <FieldBanana x={1128} y={660} h={252} f={f} seed={11} />
      <FieldBanana x={1262} y={668} h={196} f={f + 13} seed={25} />
      <FieldMangoTree x={1930} y={750} s={0.98} f={f} seed={9} />
      <FieldBanana x={1668} y={718} h={318} f={f + 41} seed={19} />
      <MediniLaneWall f={f} />

      {/* branches and banana leaves reaching over the coping into the lane */}
      <HangingBough x={1950} y={316} dx={-300} dy={196} f={f} seed={3} s={1.08} n={10} />
      <HangingBough x={2080} y={430} dx={-250} dy={190} f={f} seed={8} s={1.12} n={9} />
      <HangingBough x={1900} y={250} dx={-250} dy={40} f={f} seed={13} s={0.92} n={8} />
      <HangingBough x={1030} y={548} dx={-122} dy={60} f={f} seed={21} s={0.48} n={7} />

      <MediniLaneVerge f={f} />

      <ellipse cx={MEDINI_LANE_STAND.x + 4} cy={MEDINI_LANE_STAND.y + 2} rx={54} ry={10} fill="#3c260e" opacity={0.36} />
      <Ep05StandingBalak
        x={MEDINI_LANE_STAND.x}
        y={MEDINI_LANE_STAND.y}
        s={EP05R_SCALE.standingBalak.s * ROOM_K}
        f={f}
        lifeF={f}
        zoom={cam.zoom}
      />
      <MediniLaneForeground f={f} />
    </PlaceShell>
  );
};
