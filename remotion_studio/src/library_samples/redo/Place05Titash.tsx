/**
 * Place 05, Titash bank. Far shore, water, landing path and boat are one
 * ground-locked picture so a camera move cannot pull the boat onto the grass.
 * The boy stands on the near bank. The river is behind him.
 */
import React from "react";
import { sampleCam } from "../DepthKit";
import { PlaceShell } from "./PlaceShell";
import { TitashFarShore } from "./titash05/FarShore";
import { TitashWaterSheet } from "./titash05/WaterSheet";
import { TitashReflections } from "./titash05/Reflections";
import { TitashRipples } from "./titash05/WaterRipples";
import { TitashBoat } from "./titash05/Boat";
import { TitashLanding } from "./titash05/Landing";
import { TitashNearGround } from "./titash05/NearGround";
import { TitashRiverBirds } from "./titash05/RiverBirds";
import { TitashReeds } from "./titash05/Reeds";
import { TitashBankHut } from "./titash05/BankHut";
import { TitashWaterLife } from "./titash05/WaterLife";
import { TitashFarVillage } from "./titash05/FarVillage";
import { TitashBankProps } from "./titash05/BankProps";
import { TitashDressing } from "./titash05/BankDressing";

const HOME = { x: -8, y: 18, zoom: 0.94 };

export const Place05Titash: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, HOME, { truck: 48, lift: 6, push: 1.08, lookUp: 10 });
  return (
    <PlaceShell index={4} cam={cam} f={localF} seed={81} sky="morning" huts={false}>
      <TitashFarShore f={localF} />
      <TitashFarVillage f={localF} />
      <TitashWaterSheet f={localF} />
      <TitashReflections f={localF} />
      <TitashRipples f={localF} />
      <TitashWaterLife f={localF} />
      <TitashRiverBirds f={localF} />
      <TitashLanding f={localF} part="water" />
      <TitashNearGround />
      <TitashBoat f={localF} />
      <TitashLanding f={localF} part="bank" />
      <TitashReeds f={localF} />
      <TitashBankProps f={localF} />
      <TitashBankHut />
      <TitashDressing f={localF} zoom={cam.zoom} />
    </PlaceShell>
  );
};
