/**
 * Sample 4: Vedic pond — SVG ghat a child can sit on, far house on the bank.
 */
import React from "react";
import {
  EP05R_SCALE,
  Ep05SeatedBalak,
} from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import {
  GhibliAtmosphericHaze,
  GhibliGroundCover,
  GhibliLayer,
  GhibliWaterLight,
  GrassField,
  sampleCam,
  SampleShell,
} from "./DepthKit";
import { LilyCluster } from "./SampleLife";
import { SvgBanana, SvgCanopyTree, SvgFarCanopy, SvgWater } from "./SvgNature";
import { ROOM_GROUND, ROOM_K, SvgGhat, SvgVedicFar } from "./SvgRooms";
import { VillageYardLife } from "./VillageYardLife";

export const SAMPLE04_HOME = { x: 16, y: 28, zoom: 1.06 };

export const Sample04_VedicPond: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE04_HOME);
  const K = ROOM_K;
  return (
    <SampleShell index={3} cam={cam} lifeF={localF} skyKind="pond" bg="#c5ddd4" bloomAt={[74, 20]}>
      <GhibliLayer depth={0.22} extraBlur={1.7}>
        <SvgFarCanopy y={300} />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.9}>
        <path d="M -200 470 C 400 450, 1000 488, 1800 460 L 2200 560 L -200 560 Z" fill="#6e8c4a" />
        <SvgVedicFar x={780} y={510} s={0.55} />
        <SvgVedicFar x={1080} y={524} s={0.4} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={localF} intensity={1.1} seed={44} />
      </GhibliLayer>
      <GhibliLayer depth={0.82} groundLocked>
        <SvgWater y={560} h={370} f={localF} pond />
        <GhibliWaterLight region={{ x: -700, y: 560, w: 3400, h: 370 }} lifeF={localF} intensity={0.34} color="#e8fff4" fade="none" />
        <LilyCluster x={520} y={640} kind="white" />
        <LilyCluster x={980} y={700} kind="pink" s={0.9} />
        <SvgCanopyTree x={280} y={ROOM_GROUND} h={420} fruit="none" />
        <SvgBanana x={1760} y={ROOM_GROUND} h={300} f={localF} />
        <SvgGhat x={1180} y={ROOM_GROUND} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={ROOM_GROUND + 2} h={200} f={localF} kind="bank" seed={41} />
        <Ep05SeatedBalak x={1280} y={ROOM_GROUND - 84} s={EP05R_SCALE.seatedBalak.s * K} f={localF} lifeF={localF} zoom={cam.zoom} />
        <GhibliGroundCover x={80} y={ROOM_GROUND + 10} w={1760} lifeF={localF} s={0.95} preset="pond" part="front" litter={false} />
        <VillageYardLife y={ROOM_GROUND} f={localF} seed={41} keepClear={[1180, 1380]} />
      </GhibliLayer>
    </SampleShell>
  );
};

export const Sample04World: React.FC<{ f: number }> = ({ f }) => <Sample04_VedicPond localF={f} />;
