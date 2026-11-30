/**
 * Place 05, Titash bank. The river, the far shore, the lip, the steps and the boat
 * are each drawn in titash05/. The boy stands on the grass.
 */
import React from "react";
import { sampleCam } from "../DepthKit";
import { PlaceShell } from "./PlaceShell";
import { TitashFarShore } from "./titash05/FarShore";
import { TitashWaterSheet } from "./titash05/WaterSheet";
import { TitashReflections } from "./titash05/Reflections";
import { TitashRipples } from "./titash05/WaterRipples";
import { TitashNearGround } from "./titash05/NearGround";
import { TitashBankHut } from "./titash05/BankHut";
import { TitashDressing } from "./titash05/BankDressing";
import { TitashLanding } from "./titash05/Landing";
import { TitashReeds } from "./titash05/Reeds";
import { TitashBoat } from "./titash05/Boat";

const HOME = { x: -16, y: 28, zoom: 0.96 };

export const Place05Titash: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, HOME, { truck: 64, lift: 4, push: 1.1, lookUp: 16 });
  return (
    <PlaceShell
      index={4}
      cam={cam}
      f={localF}
      seed={81}
      sky="morning"
      huts={false}
      mid={
        <>
          <TitashFarShore f={localF} />
          <TitashWaterSheet f={localF} />
          <TitashReflections f={localF} />
          <TitashRipples f={localF} />
        </>
      }
    >
      <TitashNearGround />
      <TitashBankHut />
      <TitashDressing f={localF} zoom={cam.zoom} />
      <TitashLanding f={localF} />
      <TitashReeds f={localF} />
      <TitashBoat f={localF} />
    </PlaceShell>
  );
};
