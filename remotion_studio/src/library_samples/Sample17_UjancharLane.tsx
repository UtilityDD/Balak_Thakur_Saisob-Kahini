/**
 * Sample 17: an Ujanchar village gali (উজানচরের গলি), director's notes of 2026-11-30. Seen from a little above, a
 * winding earth road goes away from the camera and meets in the distance. Small and bigger houses stand along it
 * (thatch, bamboo matting, some old tin); cows, goats, dogs and hens are about. The gaps are green; the road is the
 * only broad earth. Clear blue sky with a few white cumulus and a pale horizon.
 *
 * World coordinates. Balak stands on the road at UJAN_LANE_STAND. No second person.
 * PlaceShell is not used here: its tall jungle layers would cover this place's low horizon and clear sky.
 */
import React from "react";
import { GhibliCharFilterDefs } from "../ghibli_pipeline/GhibliStage";
import {
  EP05R_SCALE,
  Ep05StandingBalak,
} from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import {
  GhibliAtmosphericHaze,
  GhibliBirdFlock,
  GhibliLayer,
  sampleCam,
  SampleShell,
} from "./DepthKit";
import { UjancharLaneHomesteads, UjancharLaneHorizon, UjancharLaneVerge } from "./redo/UjancharLaneDressing";
import { UjancharLaneGround } from "./redo/UjancharLaneGround";
import { CumulusBanks } from "./Sample01Dressing";
import { GrassTuft } from "./SampleNature";
import { ROOM_K } from "./SvgRooms";
import { SvgFarCanopy } from "./SvgNature";

const SAMPLE17_HOME = { x: -32, y: 14, zoom: 0.93 };
const UJAN_LANE_STAND = { x: 1150, y: 945 };
const SEED = 191;
/** the gali is drawn a little smaller than the room places, so the doors fit the grown-ups at every depth */
const BALAK_DEPTH = 0.88;

export const Sample17_UjancharLane: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE17_HOME, { truck: 54, lift: 8, push: 1.1, lookUp: 12 });
  const f = localF;
  return (
    <SampleShell index={17}cam={cam} lifeF={f} skyKind="afternoon" bg="#cfe6f4" bloomAt={[80, 14]}>
      {/* a few low cumulus over the pale horizon */}
      <GhibliLayer depth={0.105} extraBlur={0.8} parallaxDrift={0.008}>
        <g transform="translate(288, 150) scale(0.7)" opacity={0.8}>
          <CumulusBanks f={f} />
        </g>
      </GhibliLayer>
      <GhibliLayer depth={0.11} extraBlur={2.6} parallaxDrift={0.03}>
        {/* SvgFarCanopy draws 82 px below its y; these two must still cover the shell's far grass lip at y 390 */}
        <SvgFarCanopy y={290} f={f} seed={SEED} ridgeOnly />
      </GhibliLayer>
      <GhibliLayer depth={0.2} extraBlur={1.6} parallaxDrift={0.02}>
        <SvgFarCanopy y={326} f={f} seed={SEED + 1} buryTrunks />
      </GhibliLayer>
      <GhibliLayer depth={0.32} parallaxDrift={0.04}>
        <GhibliBirdFlock f={f} lifeF={f} start={0} dur={96} from={{ x: -140, y: 170 }} to={{ x: 2220, y: 128 }} count={7} formation="loose" loop s={0.8} />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.5} parallaxDrift={0.004}>
        <GhibliAtmosphericHaze f={f} intensity={0.3} seed={SEED} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GhibliCharFilterDefs f={f} rimDir={1} />
        <UjancharLaneGround f={f} />
        <UjancharLaneHorizon f={f} />
        <UjancharLaneHomesteads f={f} />
        <ellipse cx={UJAN_LANE_STAND.x - 10} cy={UJAN_LANE_STAND.y + 3} rx={64} ry={12} fill="#5a3c1c" opacity={0.34} />
        <Ep05StandingBalak
          x={UJAN_LANE_STAND.x}
          y={UJAN_LANE_STAND.y}
          s={EP05R_SCALE.standingBalak.s * ROOM_K * BALAK_DEPTH}
          f={f}
          lifeF={f}
          zoom={cam.zoom}
        />
        <UjancharLaneVerge f={f} />
      </GhibliLayer>
      <GhibliLayer depth={1.32} extraBlur={2.4} parallaxDrift={0.06}>
        <GrassTuft x={70} y={1090} s={1.85} f={f} seed={SEED} />
        <GrassTuft x={1900} y={1086} s={1.9} f={f} seed={SEED + 3} />
      </GhibliLayer>
    </SampleShell>
  );
};
