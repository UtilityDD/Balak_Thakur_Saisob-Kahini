/**
 * Sample 2: Krishnanagar kachari — SVG veranda and office at character scale.
 */
import React from "react";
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
import { SvgBanana, SvgCanopyTree, SvgFarCanopy } from "./SvgNature";
import { KachariOffice, ROOM_GROUND, ROOM_K } from "./SvgRooms";
import { VillageYardLife } from "./VillageYardLife";

const SAMPLE02_HOME = { x: 20, y: 22, zoom: 1.06 };

export const Sample02_Kachari: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE02_HOME);
  const K = ROOM_K;
  return (
    <SampleShell index={1} cam={cam} lifeF={localF} skyKind="afternoon" bg="#d5e8c4" bloomAt={[82, 16]}>
      <GhibliLayer depth={0.22} extraBlur={1.6}>
        <SvgFarCanopy y={330} />
      </GhibliLayer>
      <GhibliLayer depth={0.28} parallaxDrift={0.01}>
        <GhibliBirdFlock f={localF} lifeF={localF} start={0} dur={96} from={{ x: -80, y: 210 }} to={{ x: 2180, y: 170 }} count={6} formation="loose" loop s={0.8} />
      </GhibliLayer>
      <GhibliLayer depth={0.55}>
        <KachariOffice x={20} y={ROOM_GROUND} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={localF} intensity={1.08} seed={22} />
      </GhibliLayer>
      <GhibliLayer depth={0.82} groundLocked>
        <SvgCanopyTree x={1680} y={ROOM_GROUND} h={520} fruit="mango" />
        <SvgBanana x={1860} y={ROOM_GROUND} h={260} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GhibliCharFilterDefs f={localF} rimDir={1} />
        <GrassField y={ROOM_GROUND + 2} h={200} f={localF} seed={21} />
        <Ep05Person
          cast={EP05R_CAST.surendra}
          x={1120}
          y={ROOM_GROUND}
          scale={K}
          f={localF}
          lifeF={localF}
          light={EP05R_LIGHT.lateMorning}
          acting={() => ({ bodyTurn: -0.1, smile: 0.2 })}
        />
        <Ep05StandingBalak x={980} y={ROOM_GROUND} s={EP05R_SCALE.standingBalak.s * K} f={localF} lifeF={localF} zoom={cam.zoom} />
        <GhibliGroundCover x={0} y={ROOM_GROUND + 8} w={1920} lifeF={localF} s={1.05} preset="courtyard" part="front" litter={false} />
        <VillageYardLife y={ROOM_GROUND} f={localF} seed={21} keepClear={[920, 1180]} />
      </GhibliLayer>
    </SampleShell>
  );
};

export const Sample02World: React.FC<{ f: number }> = ({ f }) => <Sample02_Kachari localF={f} />;
