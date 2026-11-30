/**
 * Sample 10: Binoy's family home — a smaller village house than Sample 1.
 * Mud, round bamboo posts, do-chala thatch, a low mud plinth. Not the
 * Ujanchar family house, not the kachari, not the age-10 tin hut.
 *
 * BinoyHouseArch origin is the yard at world (ARCH_X, ROOM_GROUND), ARCH_X = 80.
 * Door clear opening: local x 960–1110 (DOOR_W), centre local x 1035.
 * Sill local y = -32 (32 px above the yard). Binoy stands in that opening,
 * feet on the sill: world x 1115, y = ROOM_GROUND - 32.
 * The step's front lip reaches about local x 1174 at the yard. Balak stands
 * clear of it: local (1220, 0) — world x 1300, y = ROOM_GROUND.
 * The door sits inside keepClear 880–1280.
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
import { BinoyHouseArch } from "./batch2/BinoyArch";
import { BinoyHouseLife } from "./batch2/BinoyLife";
import { BinoyHouseDense, BinoyHousePale, BinoyHouseRidge } from "./batch2/BinoyWorldFar";
import { BinoyHouseMid } from "./batch2/BinoyWorldMid";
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
import { DOOR_W, ROOM_GROUND, ROOM_K } from "./SvgRooms";
import { VillageYardLife } from "./VillageYardLife";

/**
 * Wide on the small mud house, then a short truck toward the door.
 * Home y sits below the old look-up so the shot looks slightly down:
 * the mud veranda floor (sill through the front lip) stays in frame.
 * Far jungle lags.
 */
const SAMPLE10_HOME = { x: -28, y: 42, zoom: 0.92 };

/** World x of the arch origin. The component's y is the yard. */
const ARCH_X = 80;
/** Left jamb of the clear door, local to the arch. Opening runs 960..1110. */
const DOOR_LOCAL_X = 960;
/** Mud sill, px above the yard. Local y of the sill is -SILL_H. Documented by BinoyHouseArch. */
const SILL_H = 32;
/** Yard clear of the step lip, local to the arch. Feet stay on the ground (local y 0). */
const YARD_LOCAL_X = 1220;

export const Sample10_BinoyHouse: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE10_HOME, {
    truck: 64,
    lift: 6,
    push: 1.1,
    lookUp: 0,
  });
  const K = ROOM_K;
  const sillY = ROOM_GROUND - SILL_H;
  return (
    <SampleShell index={7} cam={cam} lifeF={localF} skyKind="morning" bg="#c5e3b8" bloomAt={[76, 14]}>
      <GhibliLayer depth={0.11} extraBlur={2.8} parallaxDrift={0.06}>
        <BinoyHouseRidge f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.18} extraBlur={2.0} parallaxDrift={0.045}>
        <BinoyHousePale f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.28} extraBlur={1.15} parallaxDrift={0.03}>
        <BinoyHouseDense f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.32} parallaxDrift={0.04}>
        <GhibliBirdFlock
          f={localF}
          lifeF={localF}
          start={0}
          dur={96}
          from={{ x: -120, y: 156 }}
          to={{ x: 2200, y: 116 }}
          count={7}
          formation="loose"
          loop
          s={0.85}
        />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.7} parallaxDrift={0.02}>
        <VillageDistance f={localF} seed={490} />
        <BinoyHouseMid y={ROOM_GROUND} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={localF} intensity={1.05} seed={121} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GhibliCharFilterDefs f={localF} rimDir={1} />
        <GrassField y={ROOM_GROUND + 18} h={168} f={localF} seed={121} path={false} />
        <BinoyHouseArch x={ARCH_X} y={ROOM_GROUND} f={localF} />
        <BinoyHouseLife y={ROOM_GROUND} f={localF} seed={121} />
        <VillageYardLife depthMix y={ROOM_GROUND} f={localF} seed={121} keepClear={[880, 1420]} />
        <Ep05Person
          cast={EP05R_CAST.binoy}
          x={ARCH_X + DOOR_LOCAL_X + DOOR_W / 2}
          y={sillY}
          scale={K}
          f={localF}
          lifeF={localF}
          light={EP05R_LIGHT.lateMorning}
          acting={() => ({ bodyTurn: 0.36, smile: 0.3 })}
        />
        <Ep05StandingBalak
          x={ARCH_X + YARD_LOCAL_X}
          y={ROOM_GROUND}
          s={EP05R_SCALE.standingBalak.s * K}
          f={localF}
          lifeF={localF}
          zoom={cam.zoom}
        />
        <GhibliGroundCover x={200} y={ROOM_GROUND + 8} w={1600} lifeF={localF} s={1.05} preset="garden" part="front" litter={false} />
      </GhibliLayer>
      <GhibliLayer depth={1.32} extraBlur={2.4} parallaxDrift={0.06}>
        <GrassTuft x={70} y={1048} s={1.85} f={localF} seed={122} />
        <GrassTuft x={220} y={1060} s={1.4} f={localF} seed={124} />
        <GrassTuft x={1760} y={1052} s={1.55} f={localF} seed={126} />
        <GrassTuft x={1900} y={1044} s={1.9} f={localF} seed={128} />
      </GhibliLayer>
    </SampleShell>
  );
};
