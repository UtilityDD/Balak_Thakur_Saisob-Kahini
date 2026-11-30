/**
 * Sample 1: Ujanchar family house as an SVG room — veranda + interior, character scale.
 * Humble mud / bamboo / do-chala (STO-10). Not a lime bungalow, not a steel frame.
 */
import React from "react";
import { UjancharTulsiMancha } from "../cinematic/sets/UjancharHouse";
import { GhibliCharFilterDefs } from "../ghibli_pipeline/GhibliStage";
import {
  EP05R_CAST,
  EP05R_LIGHT,
  EP05R_SCALE,
  Ep05Person,
  Ep05StandingBalak,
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
import { ClayPotRow, PalmMat } from "./SampleLife";
import { GrassTuft } from "./SampleNature";
import { SvgBanana, SvgFarCanopy, SvgPalm } from "./SvgNature";
import { FamilyHouseRoom, ROOM_GROUND, ROOM_K, SvgBambooFence } from "./SvgRooms";
import { VillageYardLife } from "./VillageYardLife";

/** Start a little wide, then truck right and push — far jungle lags, house mid, yard + tulsi near. */
const SAMPLE01_HOME = { x: -30, y: 12, zoom: 0.94 };

export const Sample01_UjancharHouse: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE01_HOME, {
    truck: 92,
    lift: 10,
    push: 1.24,
    rotFrom: -1.05,
    rotTo: 0.8,
    lookUp: 22,
  });
  const K = ROOM_K;
  return (
    <SampleShell index={0} cam={cam} lifeF={localF} skyKind="morning" bg="#c5e3b8" bloomAt={[76, 14]}>
      <GhibliLayer depth={0.11} extraBlur={2.8} parallaxDrift={0.06}>
        <SvgFarCanopy y={176} f={localF} seed={4} ridgeOnly />
      </GhibliLayer>
      <GhibliLayer depth={0.18} extraBlur={2.0} parallaxDrift={0.045}>
        <SvgFarCanopy y={236} f={localF} seed={8} />
      </GhibliLayer>
      <GhibliLayer depth={0.28} extraBlur={1.15} parallaxDrift={0.03}>
        <SvgFarCanopy y={318} dense f={localF} seed={21} />
      </GhibliLayer>
      <GhibliLayer depth={0.32} parallaxDrift={0.04}>
        <GhibliBirdFlock f={localF} lifeF={localF} start={0} dur={96} from={{ x: -120, y: 160 }} to={{ x: 2200, y: 120 }} count={7} formation="loose" loop s={0.85} />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.7} parallaxDrift={0.02}>
        <SvgPalm x={-40} y={ROOM_GROUND - 80} h={520} f={localF} />
        <SvgBanana x={120} y={ROOM_GROUND - 70} h={300} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.55} parallaxDrift={0.008}>
        <FamilyHouseRoom x={40} y={ROOM_GROUND} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={localF} intensity={1.05} seed={11} />
      </GhibliLayer>
      <GhibliLayer depth={0.82} parallaxDrift={0.012}>
        <SvgPalm x={1880} y={ROOM_GROUND} h={560} f={localF} />
        <SvgBambooFence x={1620} y={ROOM_GROUND} w={340} h={148} seed={7} />
        <ClayPotRow x={1080} y={ROOM_GROUND - 4} s={1.1} />
        <PalmMat x={1320} y={ROOM_GROUND - 10} w={200} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GhibliCharFilterDefs f={localF} rimDir={1} />
        <GrassField y={ROOM_GROUND + 2} h={200} f={localF} seed={11} />
        <UjancharTulsiMancha x={680} y={ROOM_GROUND} s={0.88} f={localF} lamp="unlit" seed={3} />
        <Ep05StandingBalak x={930} y={ROOM_GROUND} s={EP05R_SCALE.standingBalak.s * K} f={localF} lifeF={localF} zoom={cam.zoom} />
        <Ep05Person
          cast={EP05R_CAST.charu}
          sitStyle="kneel"
          softSleeves
          x={1340}
          y={ROOM_GROUND}
          scale={K}
          f={localF}
          lifeF={localF}
          light={EP05R_LIGHT.lateMorning}
          acting={() => ({ bodyTurn: 0.12, smile: 0.35 })}
        />
        <GhibliGroundCover x={200} y={ROOM_GROUND + 8} w={1600} lifeF={localF} s={1.05} preset="garden" part="front" litter={false} />
        <VillageYardLife y={ROOM_GROUND} f={localF} seed={11} keepClear={[600, 1420]} />
      </GhibliLayer>
      <GhibliLayer depth={1.32} extraBlur={2.4} parallaxDrift={0.06}>
        <GrassTuft x={70} y={1048} s={1.85} f={localF} seed={2} />
        <GrassTuft x={220} y={1060} s={1.4} f={localF} seed={4} />
        <GrassTuft x={1760} y={1052} s={1.55} f={localF} seed={6} />
        <GrassTuft x={1900} y={1044} s={1.9} f={localF} seed={8} />
      </GhibliLayer>
    </SampleShell>
  );
};

export const Sample01World: React.FC<{ f: number }> = ({ f }) => <Sample01_UjancharHouse localF={f} />;
