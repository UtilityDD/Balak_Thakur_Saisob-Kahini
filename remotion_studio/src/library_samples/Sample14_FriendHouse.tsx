/**
 * Sample 14: the friend's family home from the ten-rupees story.
 * Mud, round bamboo, do-chala thatch, a low mud plinth. Narrower than Sample 1.
 * Not Binoy's house, not the kachari, not the age-10 tin hut.
 *
 * FriendHouseArch origin is the yard at world (ARCH_X, ROOM_GROUND) = (80, 930).
 * Charu stands in the door, FRIEND_DOOR local (900, -36):
 * world feet (980, 894).
 * Balak stands on the yard, FRIEND_YARD local (1180, 0):
 * world feet (1260, 930).
 * Both sit inside keepClear 860–1360.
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
import { FRIEND_DOOR, FRIEND_YARD, FriendHouseArch } from "./batch3/FriendArch";
import { FriendHouseLife } from "./batch3/FriendLife";
import { FriendHouseDense, FriendHousePale, FriendHouseRidge } from "./batch3/FriendWorldFar";
import { FriendHouseMid } from "./batch3/FriendWorldMid";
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

/** Narrow house a little left of centre so the yard reads on the right, then a short truck toward the door. Far jungle lags. */
const SAMPLE14_HOME = { x: 100, y: 16, zoom: 0.92 };

/** Arch ground origin. The door and the yard spots are local to FriendHouseArch. */
const ARCH_X = 80;
/** First seed of this place (haze, grass, life). Far planes use 161, 162, 163. */
const SEED = 161;

export const Sample14_FriendHouse: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE14_HOME, {
    truck: 64,
    lift: 8,
    push: 1.14,
    lookUp: 16,
  });
  const K = ROOM_K;
  return (
    <SampleShell index={12} cam={cam} lifeF={localF} skyKind="afternoon" bg="#d6e4b6" bloomAt={[80, 18]}>
      <GhibliLayer depth={0.11} extraBlur={2.8} parallaxDrift={0.06}>
        <FriendHouseRidge f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.18} extraBlur={2.0} parallaxDrift={0.045}>
        <FriendHousePale f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.28} extraBlur={1.15} parallaxDrift={0.03}>
        <FriendHouseDense f={localF} />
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
        <VillageDistance f={localF} seed={526} />
        <FriendHouseMid y={ROOM_GROUND} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={localF} intensity={1.05} seed={SEED} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GhibliCharFilterDefs f={localF} rimDir={1} />
        <GrassField y={ROOM_GROUND - 6} h={208} f={localF} seed={SEED} />
        <FriendHouseArch x={ARCH_X} y={ROOM_GROUND} f={localF} />
        <FriendHouseLife y={ROOM_GROUND} f={localF} seed={SEED} />
        <VillageYardLife depthMix y={ROOM_GROUND} f={localF} seed={SEED} keepClear={[860, 1360]} />
        <Ep05Person
          cast={EP05R_CAST.charu}
          softSleeves
          x={ARCH_X + FRIEND_DOOR.x}
          y={ROOM_GROUND + FRIEND_DOOR.y}
          scale={K}
          f={localF}
          lifeF={localF}
          light={EP05R_LIGHT.afternoon}
          acting={() => ({ bodyTurn: 0.32, smile: 0.28 })}
        />
        <Ep05StandingBalak
          x={ARCH_X + FRIEND_YARD.x}
          y={ROOM_GROUND + FRIEND_YARD.y}
          s={EP05R_SCALE.standingBalak.s * K}
          f={localF}
          lifeF={localF}
          zoom={cam.zoom}
        />
        <GhibliGroundCover x={160} y={ROOM_GROUND + 8} w={1720} lifeF={localF} s={1.05} preset="garden" part="front" litter={false} />
      </GhibliLayer>
      <GhibliLayer depth={1.32} extraBlur={2.4} parallaxDrift={0.06}>
        <GrassTuft x={70} y={1048} s={1.85} f={localF} seed={161} />
        <GrassTuft x={220} y={1060} s={1.4} f={localF} seed={162} />
        <GrassTuft x={1760} y={1052} s={1.55} f={localF} seed={163} />
        <GrassTuft x={1900} y={1044} s={1.9} f={localF} seed={164} />
      </GhibliLayer>
    </SampleShell>
  );
};
