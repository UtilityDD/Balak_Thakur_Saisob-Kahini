/**
 * Sample 8: লেবুতলা, the lemon courtyard of the Medinimandal vedic house.
 * Three lemon trees in fruit are the subject: bare swept earth and dappled shade under them, a low edge of
 * slanted bricks, flower plants. Behind the yard a low weathered brick wall with its open gateway, the village
 * over it. Of the house only the receding west wing shows, at the left. Balak stands in the shade.
 */
import React from "react";
import { EP05R_SCALE, Ep05StandingBalak } from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { sampleCam } from "./DepthKit";
import { LemonCourtWing, wingFoot } from "./redo/LemonCourtWing";
import { LemonTree } from "./redo/LemonCourtTree";
import {
  BrickEdge,
  DappledShade,
  FallenFruit,
  LEMON_STAND,
  LemonBackPlants,
  LemonBackWall,
  LemonBehindWing,
  LemonBeyondWall,
  LemonFront,
  LemonSmallLife,
  LemonYardGround,
} from "./redo/LemonCourtYard";
import { PlaceShell } from "./redo/PlaceShell";
import { ROOM_K } from "./SvgRooms";
import { YardEdge } from "./YardEdge";

/** Open on the whole lemon yard, then ease toward the child in the shade. */
const SAMPLE08_HOME = { x: -30, y: 16, zoom: 0.94 };

export const Sample08_LemonCourt: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE08_HOME, { truck: 64, lift: 8, push: 1.14, lookUp: 16 });
  return (
    <PlaceShell index={8} cam={cam} f={localF} seed={472}>
      <LemonYardGround f={localF} />
      <LemonBeyondWall f={localF} />
      <LemonBehindWing f={localF} />
      <LemonBackWall />
      <LemonBackPlants f={localF} />
      <LemonCourtWing />
      {/* grass where the plinth meets the yard, following its slant */}
      <g transform={`translate(0, ${wingFoot(0)}) skewY(-12) translate(0, ${-wingFoot(0)})`}>
        <YardEdge y={wingFoot(0) + 3} x0={-700} x1={452} f={localF} gap={[-120, 150]} />
      </g>

      {/* the farther lemon trees first */}
      <DappledShade x={600} y={858} rx={170} ry={24} f={localF} seed={81} />
      <LemonTree x={618} y={858} s={0.66} f={localF} seed={5} haze={0.12} wide={0.82} skip={[4, 14]} />
      <DappledShade x={1668} y={894} rx={250} ry={36} f={localF} seed={83} />
      <LemonTree x={1676} y={892} s={0.86} f={localF + 23} seed={9} flip haze={0.04} wide={1.08} skip={[1, 7]} />

      {/* the near lemon tree, whose shade the child stands in */}
      <DappledShade x={1030} y={924} rx={350} ry={56} f={localF} seed={87} />
      <LemonTree x={1128} y={910} s={1.04} f={localF + 11} seed={2} />

      <FallenFruit />
      <BrickEdge pts={[[300, 944], [440, 976], [660, 996], [850, 1002]]} seed={3} />
      <BrickEdge pts={[[1150, 1004], [1370, 996], [1620, 970], [1830, 940], [1930, 906]]} seed={5} />
      <LemonSmallLife f={localF} />

      <ellipse cx={LEMON_STAND.x + 4} cy={LEMON_STAND.y + 2} rx={58} ry={11} fill="#4a3012" opacity={0.36} />
      <Ep05StandingBalak
        x={LEMON_STAND.x}
        y={LEMON_STAND.y}
        s={EP05R_SCALE.standingBalak.s * ROOM_K}
        f={localF}
        lifeF={localF}
        zoom={cam.zoom}
      />
      <LemonFront f={localF} />
    </PlaceShell>
  );
};
