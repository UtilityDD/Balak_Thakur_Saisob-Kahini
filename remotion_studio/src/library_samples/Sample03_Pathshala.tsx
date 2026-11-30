/**
 * Sample 3: Lababu's pathshala — looking in at three seating tiers, character scale.
 */
import React from "react";
import {
  EP05R_SCALE,
  Ep05SeatedBalak,
} from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import {
  GhibliAtmosphericHaze,
  GhibliBirdFlock,
  GhibliGroundCover,
  GhibliLayer,
  GrassField,
  sampleCam,
  SampleShell,
} from "./DepthKit";
import { Slate } from "./SampleLife";
import { SvgBanana, SvgCanopyTree, SvgFarCanopy } from "./SvgNature";
import { PathshalaRoom, ROOM_GROUND, ROOM_K } from "./SvgRooms";
import { VillageYardLife } from "./VillageYardLife";

export const SAMPLE03_HOME = { x: 10, y: 18, zoom: 1.06 };

export const Sample03_Pathshala: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE03_HOME);
  const K = ROOM_K;
  return (
    <SampleShell index={2} cam={cam} lifeF={localF} skyKind="morning" bg="#cfe8c4" bloomAt={[70, 18]}>
      <GhibliLayer depth={0.22} extraBlur={1.6}>
        <SvgFarCanopy y={320} />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.8}>
        <SvgCanopyTree x={220} y={ROOM_GROUND} h={460} fruit="mango" />
        <SvgBanana x={1760} y={ROOM_GROUND} h={280} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.55}>
        <PathshalaRoom x={0} y={ROOM_GROUND} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={localF} intensity={1.02} seed={33} />
        <GhibliBirdFlock f={localF} start={0} dur={96} from={{ x: -60, y: 200 }} to={{ x: 2040, y: 165 }} count={5} formation="loose" loop s={0.75} lifeF={localF} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={ROOM_GROUND + 2} h={200} f={localF} seed={31} />
        <Ep05SeatedBalak x={960} y={ROOM_GROUND - 70} s={EP05R_SCALE.seatedBalak.s * K} f={localF} lifeF={localF} zoom={cam.zoom} />
        <Slate x={1080} y={ROOM_GROUND - 8} s={1.15} />
        <Slate x={840} y={ROOM_GROUND - 6} s={1.05} />
        <GhibliGroundCover x={200} y={ROOM_GROUND + 10} w={1520} lifeF={localF} s={1.0} preset="garden" part="front" litter={false} />
        <VillageYardLife y={ROOM_GROUND} f={localF} seed={31} keepClear={[840, 1120]} />
      </GhibliLayer>
    </SampleShell>
  );
};

export const Sample03World: React.FC<{ f: number }> = ({ f }) => <Sample03_Pathshala localF={f} />;
