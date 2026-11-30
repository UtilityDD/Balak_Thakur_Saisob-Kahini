/**
 * Sample 9: the vedic-house cook-room (রান্নার ঘর), a mud and thatch service wing cut open toward the yard:
 * side walls, floor in perspective, a shaded back wall sooted above the clay chulha, firewood and a low fire,
 * thin smoke, pots, water kolshi, the grinding stone, baskets and banana leaves. Trees beside the wing; of the
 * brick house only its last corner, far left. Balak stands in the door; Charu kneels by the stove.
 * Not a steel kitchen, not the Ujanchar family house, not the shrine. Layout numbers: redo/KitchenGeo.
 */
import React from "react";
import {
  EP05R_CAST,
  EP05R_LIGHT,
  EP05R_SCALE,
  Ep05Person,
  Ep05StandingBalak,
} from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { sampleCam } from "./DepthKit";
import { COOK_BALAK, COOK_CHARU, CHULHA } from "./redo/KitchenGeo";
import { Chulha, FireLight, KitchenBackThings, KitchenFloorThings, TendStick, Wisp } from "./redo/KitchenProps";
import { KitchenPlinth, KitchenPosts, KitchenRoof, KitchenWalls } from "./redo/KitchenRoom";
import { KitchenBehind, KitchenEdgeGrass, KitchenGround, KitchenOutside, KitchenPath } from "./redo/KitchenYard";
import { PlaceShell } from "./redo/PlaceShell";
import { ROOM_GROUND, ROOM_K } from "./SvgRooms";
import { VillageYardLife } from "./VillageYardLife";

/** Wide on the cook-room and the yard, then a small push toward the doorway and the stove. */
const SAMPLE09_HOME = { x: -18, y: 16, zoom: 0.96 };

export const Sample09_Kitchen: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE09_HOME, { truck: 54, lift: 8, push: 1.14, lookUp: 16 });
  return (
    <PlaceShell index={10} cam={cam} f={localF} seed={111}>
      <KitchenGround f={localF} />
      <KitchenBehind f={localF} />
      <KitchenWalls />
      <KitchenBackThings f={localF} />
      <FireLight f={localF} />
      <ellipse cx={COOK_CHARU.x + 6} cy={COOK_CHARU.y + 3} rx={82} ry={12} fill="#2a1406" opacity={0.36} />
      <Ep05Person
        cast={EP05R_CAST.charu}
        softSleeves
        shadow={false}
        sitStyle="kneel"
        x={COOK_CHARU.x}
        y={COOK_CHARU.y}
        scale={ROOM_K}
        f={localF}
        lifeF={localF}
        light={EP05R_LIGHT.afternoon}
        reachExact
        reachAt={() => ({ x: COOK_CHARU.x + 122, y: COOK_CHARU.y - 30 })}
        acting={() => ({ kneel: 1, bodyTurn: 0.55, lean: 12, headNod: 5, headTurn: 0.2, eyeX: 0.4, smile: 0.26, eyeY: 0.45, reach: 1, rHand: "hold" })}
      />
      <Chulha f={localF} />
      {/* the stick of firewood in her hand, its far end in the fire */}
      <TendStick />
      <Wisp x={CHULHA.x - 24} y={CHULHA.y - 180} h={188} drift={34} f={localF} seed={1} o={0.62} w={13} />
      <Wisp x={CHULHA.x - 4} y={CHULHA.y - 166} h={150} drift={-30} f={localF} seed={4} o={0.44} w={9} />
      <Wisp x={CHULHA.x + 68} y={CHULHA.y - 104} h={176} drift={40} f={localF} seed={9} o={0.4} w={8} />
      <KitchenFloorThings />
      <KitchenPlinth />
      <KitchenPosts />
      <KitchenPath f={localF} />
      <KitchenRoof f={localF} />
      {/* smoke finding its way out at the gable */}
      <Wisp x={1602} y={410} h={270} drift={150} f={localF} seed={15} o={0.72} w={20} color="#d4d0c8" />
      <Wisp x={1626} y={440} h={230} drift={190} f={localF} seed={22} o={0.5} w={14} color="#c8c4bc" />
      <Ep05StandingBalak
        x={COOK_BALAK.x}
        y={COOK_BALAK.y}
        s={EP05R_SCALE.standingBalak.s * ROOM_K}
        f={localF}
        lifeF={localF}
        zoom={cam.zoom}
      />
      <KitchenOutside f={localF} />
      <KitchenEdgeGrass f={localF} />
      <VillageYardLife depthMix y={ROOM_GROUND + 14} f={localF} seed={114} keepClear={[240, 1690]} />
    </PlaceShell>
  );
};
