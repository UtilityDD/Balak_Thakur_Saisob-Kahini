/**
 * Sample 15: the quiet inner room of the Ujanchar house.
 * Mud, one small barred window, a wooden charpai, a clay lamp, a water kolshi.
 * Not a hospital, not graphic. The lamp is a small warm glow inside BirthRoomArch.
 *
 * BirthRoomArch origin is the yard at world (ARCH_X, ROOM_GROUND) = (240, 930).
 * Balak stands in the doorway, BIRTH_DOOR local (420, -28):
 * world feet (660, 902).
 * Charu stands on the same floor beside the bed, BIRTH_FLOOR local (760, -28):
 * world feet (1000, 902). Feet are on the floor, not on the bed.
 * Both sit inside keepClear 540–1240.
 */
import { VillageDistance } from "./VillageDistance";
import React from "react";
import { GhibliCharFilterDefs } from "../ghibli_pipeline/GhibliStage";
import {
  EP05R_CAST,
  EP05R_LIGHT,
  EP05R_SCALE,
  Ep05Person,
  Ep05StandingBalak,
} from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { BIRTH_DOOR, BIRTH_FLOOR, BirthRoomArch } from "./batch3/BirthArch";
import { BirthRoomLife } from "./batch3/BirthLife";
import { BirthRoomDense, BirthRoomPale, BirthRoomRidge } from "./batch3/BirthWorldFar";
import { BirthRoomMid } from "./batch3/BirthWorldMid";
import {
  GhibliAtmosphericHaze,
  GhibliBirdFlock,
  GhibliGroundCover,
  GhibliLayer,
  GrassField,
  sampleCam,
  SampleShell,
} from "./DepthKit";
import { GrassTuft } from "./SampleNature";
import { ROOM_GROUND, ROOM_K } from "./SvgRooms";
import { VillageYardLife } from "./VillageYardLife";

/**
 * Closer on the charpai and the clay lamp. The yard in front is cropped.
 * Feet stay on the floor; faces stay above the caption line. Far jungle lags.
 */
const SAMPLE15_HOME = { x: 118, y: 116, zoom: 1.8 };

/** Arch ground origin. The door and the floor spots are local to BirthRoomArch. */
const ARCH_X = 240;
/** First seed of this place (haze, grass, life). Far planes use 171, 172, 173. */
const SEED = 171;

export const Sample15_BirthRoom: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE15_HOME, {
    truck: 8,
    lift: 8,
    push: 1.06,
    lookUp: 0,
  });
  const K = ROOM_K;
  return (
    <SampleShell index={16} cam={cam} lifeF={localF} skyKind="morning" bg="#c5e3b8" bloomAt={[76, 14]}>
      <GhibliLayer depth={0.11} extraBlur={2.8} parallaxDrift={0.06}>
        <BirthRoomRidge f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.18} extraBlur={2.0} parallaxDrift={0.045}>
        <BirthRoomPale f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.28} extraBlur={1.15} parallaxDrift={0.03}>
        <BirthRoomDense f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.32} parallaxDrift={0.04}>
        <GhibliBirdFlock
          f={localF}
          lifeF={localF}
          start={0}
          dur={96}
          from={{ x: -140, y: 156 }}
          to={{ x: 2220, y: 116 }}
          count={7}
          formation="loose"
          loop
          s={0.85}
        />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.7} parallaxDrift={0.02}>
        <VillageDistance f={localF} seed={535} />
        <BirthRoomMid y={ROOM_GROUND} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={localF} intensity={1.05} seed={SEED} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GhibliCharFilterDefs f={localF} rimDir={1} />
        <GrassField y={ROOM_GROUND - 6} h={208} f={localF} seed={SEED} />
        <BirthRoomArch x={ARCH_X} y={ROOM_GROUND} f={localF} />
        <BirthRoomLife y={ROOM_GROUND} f={localF} seed={SEED} />
        <VillageYardLife depthMix y={ROOM_GROUND} f={localF} seed={SEED} keepClear={[540, 1240]} />
        <Ep05StandingBalak
          x={ARCH_X + BIRTH_DOOR.x}
          y={ROOM_GROUND + BIRTH_DOOR.y}
          s={EP05R_SCALE.standingBalak.s * K}
          f={localF}
          lifeF={localF}
          zoom={cam.zoom}
        />
        <Ep05Person
          cast={EP05R_CAST.charu}
          softSleeves
          x={ARCH_X + BIRTH_FLOOR.x}
          y={ROOM_GROUND + BIRTH_FLOOR.y}
          scale={K}
          f={localF}
          lifeF={localF}
          light={EP05R_LIGHT.lateMorning}
          acting={() => ({ bodyTurn: -0.28, smile: 0.22 })}
        />
        <GhibliGroundCover x={160} y={ROOM_GROUND + 8} w={1720} lifeF={localF} s={1.05} preset="garden" part="front" litter={false} />
      </GhibliLayer>
      <GhibliLayer depth={1.32} extraBlur={2.4} parallaxDrift={0.06}>
        <GrassTuft x={70} y={1048} s={1.85} f={localF} seed={171} />
        <GrassTuft x={220} y={1060} s={1.4} f={localF} seed={172} />
        <GrassTuft x={1760} y={1052} s={1.55} f={localF} seed={173} />
        <GrassTuft x={1900} y={1044} s={1.9} f={localF} seed={174} />
      </GhibliLayer>
    </SampleShell>
  );
};
