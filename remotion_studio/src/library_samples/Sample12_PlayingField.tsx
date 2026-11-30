/**
 * Sample 12: the Ujanchar playing field (STO-21). A deep village-edge ground: the big mango tree at the left
 * (Balak's seat under it), beaten earth where the boys play, and behind it fields, huts, haystack, palms,
 * the far mango and the hazy jungle. Same technique and palette as Sample 1. Afternoon light.
 */
import React from "react";
import { GhibliCharFilterDefs } from "../ghibli_pipeline/GhibliStage";
import { EP05R_SCALE, Ep05StandingBalak } from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { PLAYING_FIELD_STAND, PlayingFieldArch } from "./batch2/FieldArch";
import { PlayingFieldForeground, PlayingFieldLife } from "./batch2/FieldLife";
import { FieldMangoTree } from "./batch2/FieldTree";
import { PlayingFieldDense, PlayingFieldPale, PlayingFieldRidge } from "./batch2/FieldWorldFar";
import { PlayingFieldMid, PlayingFieldSide } from "./batch2/FieldWorldMid";
import { GhibliAtmosphericHaze, GhibliBirdFlock, GhibliLayer, sampleCam, SampleShell } from "./DepthKit";
import { GrassTuft } from "./SampleNature";
import { ROOM_GROUND, ROOM_K } from "./SvgRooms";

/** Wide on the open field, then a small truck toward the boy. */
const SAMPLE12_HOME = { x: -36, y: 16, zoom: 0.94 };

/** dappled shade under the near mango */
const SHADE = [
  { x: 150, y: 884, rx: 300, ry: 40, o: 0.3 }, { x: 330, y: 912, rx: 190, ry: 24, o: 0.2 },
  { x: 40, y: 940, rx: 210, ry: 30, o: 0.22 }, { x: 470, y: 872, rx: 110, ry: 14, o: 0.18 },
];

export const Sample12_PlayingField: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE12_HOME, { truck: 72, lift: 8, push: 1.14, lookUp: 16 });
  return (
    <SampleShell index={6} cam={cam} lifeF={localF} skyKind="afternoon" bg="#d6e4b6" bloomAt={[80, 18]}>
      <GhibliLayer depth={0.11} extraBlur={2.8} parallaxDrift={0.06}>
        <PlayingFieldRidge f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.18} extraBlur={2.0} parallaxDrift={0.045}>
        <PlayingFieldPale f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.28} extraBlur={1.15} parallaxDrift={0.03}>
        <PlayingFieldDense f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.32} parallaxDrift={0.04}>
        <GhibliBirdFlock f={localF} lifeF={localF} start={0} dur={96} from={{ x: -140, y: 156 }} to={{ x: 2220, y: 116 }} count={7} formation="loose" loop s={0.85} />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.7} parallaxDrift={0.02}>
        <PlayingFieldMid y={ROOM_GROUND} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.62} extraBlur={0.4} parallaxDrift={0.008}>
        <PlayingFieldSide f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={localF} intensity={0.7} seed={141} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GhibliCharFilterDefs f={localF} rimDir={1} />
        <PlayingFieldArch f={localF} />
        {SHADE.map((e, i) => (
          <ellipse key={i} cx={e.x} cy={e.y} rx={e.rx} ry={e.ry} fill="#233410" opacity={e.o} />
        ))}
        <FieldMangoTree x={150} y={878} s={1.02} f={localF} seed={3} />
        <PlayingFieldLife y={ROOM_GROUND} f={localF} seed={141} />
        <ellipse cx={PLAYING_FIELD_STAND.x + 4} cy={PLAYING_FIELD_STAND.y + 2} rx={58} ry={11} fill="#5a3c1c" opacity={0.3} />
        <Ep05StandingBalak
          x={PLAYING_FIELD_STAND.x}
          y={PLAYING_FIELD_STAND.y}
          s={EP05R_SCALE.standingBalak.s * ROOM_K}
          f={localF}
          lifeF={localF}
          zoom={cam.zoom}
        />
        <PlayingFieldForeground f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={1.32} extraBlur={2.4} parallaxDrift={0.06}>
        <GrassTuft x={70} y={1088} s={1.85} f={localF} seed={141} />
        <GrassTuft x={1900} y={1084} s={1.9} f={localF} seed={144} />
      </GhibliLayer>
    </SampleShell>
  );
};
