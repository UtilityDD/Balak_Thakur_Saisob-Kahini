/**
 * Sample 4: the Vedic house pond (বৈদিক বাড়ির পুকুর), a Bengal village pukur behind Balak. Far bank with one old brick
 * wing of the house among trees, earth banks all round, and a weathered brick ghat whose steps go down to the left
 * into the water. Balak sits on the top landing. The water is behind him only; in front is the near bank.
 * Water, banks, ghat and child are one ground-locked world, so the reflections never slide.
 */
import React from "react";
import { EP05R_SCALE, Ep05SeatedBalak } from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import { sampleCam } from "./DepthKit";
import { PlaceShell } from "./redo/PlaceShell";
import { VedicPondFarBank } from "./redo/VedicPondFarBank";
import { GHAT_SEAT, VedicPondGhat } from "./redo/VedicPondGhat";
import {
  VedicPondBankLife,
  VedicPondFloating,
  VedicPondGhatFoot,
  VedicPondLeftTrees,
  VedicPondNearBank,
  VedicPondPerch,
  VedicPondRightBank,
  VedicPondRightTrees,
  VedicPondWater,
} from "./redo/VedicPondWorld";
import { ROOM_K } from "./SvgRooms";

/** Wide on the pond, then a small truck along the bank toward the child on the ghat. */
const POND_HOME = { x: -20, y: 14, zoom: 0.94 };

export const Sample04_VedicPond: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, POND_HOME, { truck: 66, lift: 8, push: 1.14, lookUp: 16 });
  return (
    <PlaceShell index={3} cam={cam} f={localF} seed={71} sky="pond" huts={false}>
      <VedicPondWater f={localF} />
      <VedicPondFarBank f={localF} />
      <VedicPondFloating f={localF} />
      <VedicPondRightBank f={localF} />
      <VedicPondRightTrees f={localF} />
      <VedicPondNearBank f={localF} />
      <VedicPondLeftTrees f={localF} />
      <VedicPondGhat f={localF} />
      <VedicPondGhatFoot f={localF} />
      <ellipse cx={GHAT_SEAT.x + 2} cy={GHAT_SEAT.y + 3} rx={74} ry={13} fill="#4a240e" opacity={0.34} />
      <Ep05SeatedBalak
        x={GHAT_SEAT.x}
        y={GHAT_SEAT.y}
        s={EP05R_SCALE.seatedBalak.s * ROOM_K}
        f={localF}
        lifeF={localF}
        zoom={cam.zoom}
      />
      <VedicPondPerch f={localF} />
      <VedicPondBankLife f={localF} />
    </PlaceShell>
  );
};

export const Sample04World: React.FC<{ f: number }> = ({ f }) => <Sample04_VedicPond localF={f} />;
