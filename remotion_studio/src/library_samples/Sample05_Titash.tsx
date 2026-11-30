import React from "react";
import { KashReeds, WaterHyacinth, WildflowerPatch } from "./DepthKitAdditions";
import {
  A, F, FarJungle, GrassField, GhibliGroundCover, GhibliLayer, GhibliWaterLight, Prop, SampleShell, WaterBand, sampleCam,
} from "./DepthKit";
import { BankLip, SoftContact } from "./SampleGroundFx";
import { SampleBirds, SampleMotes } from "./SampleLifeKit";

export const SAMPLE05_HOME = { x: 24, y: 28, zoom: 1.04 };

export const Sample05World: React.FC<{ f: number }> = ({ f }) => {
  const cam = sampleCam(f, SAMPLE05_HOME);
  return (
    <SampleShell index={4} cam={cam} lifeF={f} sky={F.skyMorning} bg="#b7d4c8" bloomAt={[74, 10]}>
      <GhibliLayer depth={0.22} extraBlur={1.4}>
        <FarJungle y={280} />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.7}>
        <Prop file={F.palm} a={A.palm} x={160} y={700} h={500} f={f} seed={1} />
        <Prop file={F.palm} a={A.palm} x={380} y={690} h={440} f={f} seed={8} flip />
        <Prop file={F.palm} a={A.palm} x={1900} y={680} h={480} f={f} seed={4} />
      </GhibliLayer>
      <GhibliLayer depth={0.55}>
        <WaterBand y={430} h={480} file={F.water} />
        <GhibliWaterLight region={{ x: -500, y: 450, w: 3000, h: 420 }} lifeF={f} intensity={0.5} color="#e8fff4" fade="bottom" speed={1.15} />
        <WaterHyacinth x={240} y={720} w={360} f={f} />
        <WaterHyacinth x={1500} y={745} w={300} f={f} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <SampleMotes f={f} />
        <SampleBirds f={f} from={{ x: -120, y: 190 }} to={{ x: 2200, y: 150 }} />
      </GhibliLayer>
      <GhibliLayer depth={0.82} groundLocked parallaxDrift={-0.018}>
        <SoftContact x={1480} y={868} rx={130} />
        <Prop file={F.jamun} a={A.jamun} x={1500} y={880} h={720} f={f} seed={2} />
        <Prop file={F.banana} a={A.banana} x={200} y={900} h={360} f={f} seed={7} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={872} h={240} f={f} kind="bank" seed={51} />
        <BankLip x={-300} y={860} w={2600} />
        <KashReeds x={60} y={900} w={280} f={f} />
        <KashReeds x={1700} y={908} w={240} f={f} />
        <WildflowerPatch x={900} y={922} f={f} seed={11} />
        <GhibliGroundCover x={960} y={938} w={2100} lifeF={f} s={1.2} preset="pond" />
      </GhibliLayer>
    </SampleShell>
  );
};
