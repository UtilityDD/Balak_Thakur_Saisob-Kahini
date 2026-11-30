/**
 * Sample 2: Krishnanagar kachari — kept lime-washed estate office at character scale.
 * Deep veranda, plastered columns, desk visible through the door. Not the family mud hut.
 *
 * KachariArch origin is the ground. The doorway is local x 760–910, 400 px tall.
 * The chair, the seated clerk, Balak and Surendra are placed by KachariLife,
 * spaced along the veranda. This file does not draw them again.
 */
import { VillageDistance } from "./VillageDistance";
import React from "react";
import { GhibliCharFilterDefs } from "../ghibli_pipeline/GhibliStage";
import { KachariArch } from "./batch1/KachariArch";
import { KachariLife } from "./batch1/KachariLife";
import { KachariDense, KachariMid, KachariPale, KachariRidge } from "./batch1/KachariWorld";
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
import { ROOM_GROUND } from "./SvgRooms";
import { VillageYardLife } from "./VillageYardLife";

/**
 * Open with a slight look down onto the veranda floor (home.y − lookUp stays positive),
 * then truck toward the door and push — far jungle lags, the office holds.
 */
const SAMPLE02_HOME = { x: -24, y: 22, zoom: 0.95 };

/** Arch ground origin. */
const ARCH_X = 80;

export const Sample02_Kachari: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE02_HOME, {
    truck: 96,
    lift: 8,
    push: 1.22,
    lookUp: 4,
  });
  return (
    <SampleShell index={1} cam={cam} lifeF={localF} skyKind="afternoon" bg="#d6e4b6" bloomAt={[80, 18]}>
      <GhibliLayer depth={0.11} extraBlur={2.8} parallaxDrift={0.06}>
        <KachariRidge f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.18} extraBlur={2.0} parallaxDrift={0.045}>
        <KachariPale f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.28} extraBlur={1.15} parallaxDrift={0.03}>
        <KachariDense f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.32} parallaxDrift={0.04}>
        <GhibliBirdFlock f={localF} lifeF={localF} start={0} dur={96} from={{ x: -120, y: 168 }} to={{ x: 2200, y: 124 }} count={7} formation="loose" loop s={0.85} />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.7} parallaxDrift={0.02}>
        <VillageDistance f={localF} seed={418} />
        <KachariMid y={ROOM_GROUND} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={localF} intensity={1.05} seed={41} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GhibliCharFilterDefs f={localF} rimDir={1} />
        {/* Green yard only — no earth path. The lip crosses the plinth so the floor is not a stage. */}
        <GrassField y={ROOM_GROUND - 28} h={236} f={localF} seed={41} path={false} />
        <KachariArch x={ARCH_X} y={ROOM_GROUND} f={localF} />
        <KachariLife y={ROOM_GROUND} f={localF} seed={41} />
        <VillageYardLife depthMix y={ROOM_GROUND} f={localF} seed={41} keepClear={[640, 1600]} />
        {/* Blades overlap the step and the brick skirt, in the gaps between the three bodies. */}
        <GrassTuft x={120} y={ROOM_GROUND - 16} s={1.45} f={localF} seed={21} />
        <GrassTuft x={300} y={ROOM_GROUND + 6} s={1.15} f={localF} seed={24} />
        <GrassTuft x={500} y={ROOM_GROUND - 8} s={1.28} f={localF} seed={27} />
        <GrassTuft x={1388} y={ROOM_GROUND - 4} s={1.22} f={localF} seed={33} />
        <GrassTuft x={1688} y={ROOM_GROUND + 8} s={1.36} f={localF} seed={36} />
        <GrassTuft x={1760} y={ROOM_GROUND - 12} s={1.18} f={localF} seed={39} />
        <GhibliGroundCover x={960} y={ROOM_GROUND - 10} w={1500} lifeF={localF} s={1.08} preset="garden" part="front" litter={false} />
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

export const Sample02World: React.FC<{ f: number }> = ({ f }) => <Sample02_Kachari localF={f} />;
