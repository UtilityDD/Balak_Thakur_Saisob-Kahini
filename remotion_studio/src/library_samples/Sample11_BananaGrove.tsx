/**
 * Sample 11: the banana grove by the Krishnanagar kachari, Episode 5's gentle cow (STO-20).
 * A dense grove in three rows (thick stems, torn paddle leaves, hanging bunches with the mocha), a mango closing
 * the right side, a soft earth track in front and flowers at the camera's feet. The gentle cow
 * (redo/BananaGroveCow, in the series cow colours) stands on the path; Balak stands clear of her. Same technique and palette as Sample 1. Afternoon light.
 * The layer stack is its own (a lighter version of redo/PlaceShell): no far canopy and no haze veil, so the sky
 * stays clear blue with white cumulus over a pale horizon.
 */
import React from "react";
import {
  EP05R_SCALE,
  Ep05StandingBalak,
} from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { GhibliCharFilterDefs } from "../ghibli_pipeline/GhibliStage";
import { GhibliBirdFlock, GhibliLayer, sampleCam, SampleShell } from "./DepthKit";
import {
  BananaGroveBack,
  BananaGroveFloor,
  BananaGroveForeground,
  BananaGroveSky,
  BananaGroveSmallLife,
  GROVE_BALAK,
  GROVE_COW,
} from "./redo/BananaGroveWorld";
import { GroveCow } from "./redo/BananaGroveCow";
import { GrassTuft } from "./SampleNature";
import { VillageDistance } from "./VillageDistance";
import { ROOM_K } from "./SvgRooms";

/** Wide on the grove and the track, then a gentle truck toward the boy and the cow. */
const SAMPLE11_HOME = { x: -16, y: 18, zoom: 0.93 };

export const Sample11_BananaGrove: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE11_HOME, { truck: 56, lift: 8, push: 1.14, lookUp: 16 });
  return (
    <SampleShell index={11} cam={cam} lifeF={localF} skyKind="morning" bg="#c5e3b8" bloomAt={[84, 8]}>
      <GhibliLayer depth={0.11} parallaxDrift={0.006}>
        <BananaGroveSky f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.32} parallaxDrift={0.04}>
        <GhibliBirdFlock f={localF} lifeF={localF} start={0} dur={96} from={{ x: -140, y: 196 }} to={{ x: 2220, y: 150 }} count={7} formation="loose" loop s={0.85} />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.7} parallaxDrift={0.02}>
        <VillageDistance f={localF} seed={393} />
      </GhibliLayer>
      <GhibliLayer depth={0.62} extraBlur={0.4} parallaxDrift={0.008}>
        <BananaGroveBack f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GhibliCharFilterDefs f={localF} rimDir={1} />
        <BananaGroveFloor f={localF} />
        <GroveCow x={GROVE_COW.x} y={GROVE_COW.y} s={GROVE_COW.s} f={localF} />
        <ellipse cx={GROVE_BALAK.x - 8} cy={GROVE_BALAK.y + 2} rx={58} ry={11} fill="#5a3c1c" opacity={0.3} />
        <Ep05StandingBalak
          x={GROVE_BALAK.x}
          y={GROVE_BALAK.y}
          s={EP05R_SCALE.standingBalak.s * ROOM_K}
          f={localF}
          lifeF={localF}
          zoom={cam.zoom}
        />
        <BananaGroveSmallLife f={localF} />
        <BananaGroveForeground f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={1.32} extraBlur={2.4} parallaxDrift={0.06}>
        <GrassTuft x={70} y={1088} s={1.85} f={localF} seed={131} />
        <GrassTuft x={1900} y={1084} s={1.9} f={localF} seed={134} />
      </GhibliLayer>
    </SampleShell>
  );
};
