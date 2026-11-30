/**
 * Sample 3: Lababu's pathshala — new tin chouchala, three seating tiers, character scale.
 * Not broken thatch, not the later poor tin hut.
 * Camera trucks and pushes into the open school; far jungle lags, the room stays with the child.
 */
import { VillageDistance } from "./VillageDistance";
import React from "react";
import { GhibliCharFilterDefs } from "../ghibli_pipeline/GhibliStage";
import { EP05R_SCALE, Ep05SeatedBalak } from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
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
import { PATHSHALA_FRONT_TIER_Y, PathshalaArch } from "./batch1/PathshalaArch";
import { PathshalaLife } from "./batch1/PathshalaLife";
import { PathshalaDense, PathshalaMid, PathshalaPale, PathshalaRidge, PathshalaStepPath } from "./batch1/PathshalaWorld";

/** Start wide with the door a little right of frame centre, then truck right and push toward the front tier. */
const SAMPLE03_HOME = { x: -112, y: 26, zoom: 0.98 };

export const Sample03_Pathshala: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE03_HOME, {
    truck: 60,
    lift: 8,
    push: 1.16,
    lookUp: 18,
  });
  const K = ROOM_K;
  return (
    <SampleShell index={2} cam={cam} lifeF={localF} skyKind="morning" bg="#c8e4bc" bloomAt={[74, 16]}>
      <GhibliLayer depth={0.11} extraBlur={2.8} parallaxDrift={0.06}>
        <PathshalaRidge f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.18} extraBlur={2.0} parallaxDrift={0.045}>
        <PathshalaPale f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.28} extraBlur={1.15} parallaxDrift={0.03}>
        <PathshalaDense f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.32} parallaxDrift={0.04}>
        <GhibliBirdFlock
          f={localF}
          lifeF={localF}
          start={0}
          dur={96}
          from={{ x: -80, y: 148 }}
          to={{ x: 2140, y: 116 }}
          count={6}
          formation="loose"
          loop
          s={0.8}
        />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.7} parallaxDrift={0.02}>
        <VillageDistance f={localF} seed={427} />
        <PathshalaMid y={ROOM_GROUND} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={localF} intensity={1.02} seed={51} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GhibliCharFilterDefs f={localF} rimDir={1} />
        <GrassField y={ROOM_GROUND - 6} h={208} f={localF} seed={51} />
        <PathshalaStepPath y={ROOM_GROUND} f={localF} />
        <PathshalaArch x={40} y={ROOM_GROUND} f={localF} />
        <PathshalaLife y={ROOM_GROUND} f={localF} seed={51} />
        <VillageYardLife depthMix y={ROOM_GROUND} f={localF} seed={51} keepClear={[820, 1160]} />
        {/* Front-tier mat. Arch origin (40, ROOM_GROUND); seat is local (940, PATHSHALA_FRONT_TIER_Y). */}
        <Ep05SeatedBalak
          x={980}
          y={ROOM_GROUND + PATHSHALA_FRONT_TIER_Y}
          s={EP05R_SCALE.seatedBalak.s * K}
          f={localF}
          lifeF={localF}
          zoom={cam.zoom}
        />
        <GhibliGroundCover x={200} y={ROOM_GROUND + 8} w={1600} lifeF={localF} s={1.02} preset="garden" part="front" litter={false} />
      </GhibliLayer>
      <GhibliLayer depth={1.32} extraBlur={2.4} parallaxDrift={0.06}>
        <GrassTuft x={70} y={1048} s={1.85} f={localF} seed={52} />
        <GrassTuft x={220} y={1060} s={1.4} f={localF} seed={54} />
        <GrassTuft x={1760} y={1052} s={1.55} f={localF} seed={56} />
        <GrassTuft x={1900} y={1044} s={1.9} f={localF} seed={58} />
      </GhibliLayer>
    </SampleShell>
  );
};

export const Sample03World: React.FC<{ f: number }> = ({ f }) => <Sample03_Pathshala localF={f} />;
