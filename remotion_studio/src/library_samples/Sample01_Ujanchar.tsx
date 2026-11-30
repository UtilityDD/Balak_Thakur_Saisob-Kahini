import React from "react";
import { ClayPots, WildflowerPatch } from "./DepthKitAdditions";
import {
  A, BambooFence, F, FamilyThatchHouse, FarJungle, GrassField, GhibliGroundCover, GhibliLayer, Prop,
  SampleShell, sampleCam,
} from "./DepthKit";
import { SoftContact } from "./SampleGroundFx";
import { SampleBirds, SampleMotes, SampleSunShafts } from "./SampleLifeKit";

export const SAMPLE01_HOME = { x: 48, y: 22, zoom: 1.06 };

export const Sample01World: React.FC<{ f: number }> = ({ f }) => {
  const cam = sampleCam(f, SAMPLE01_HOME);
  return (
    <SampleShell index={0} cam={cam} lifeF={f} sky={F.skyMorning} bg="#cfe6b8" bloomAt={[82, 14]}>
      <GhibliLayer depth={0.22} extraBlur={1.25}>
        <FarJungle y={340} />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.8}>
        <Prop file={F.palm} a={A.palm} x={-40} y={820} h={620} f={f} seed={2} />
        <Prop file={F.palm} a={A.palm} x={1980} y={810} h={560} f={f} seed={5} flip />
      </GhibliLayer>
      <GhibliLayer depth={0.55}>
        <FamilyThatchHouse x={1180} y={900} s={1.12} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <SampleMotes f={f} />
        <SampleSunShafts f={f} />
        <SampleBirds f={f} />
      </GhibliLayer>
      <GhibliLayer depth={0.82} groundLocked parallaxDrift={-0.02}>
        <SoftContact x={430} y={888} rx={90} />
        <Prop file={F.banana} a={A.banana} x={420} y={900} h={420} f={f} seed={8} />
        <SoftContact x={1680} y={900} rx={50} />
        <Prop file={F.tulsi} a={A.tulsi} x={1680} y={910} h={280} f={f} seed={1} />
        <Prop file={F.jaba} a={A.jaba} x={1860} y={905} h={300} f={f} seed={4} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={888} h={230} f={f} seed={11} />
        <BambooFence x0={-200} x1={720} y={900} f={f} />
        <ClayPots x={980} y={906} s={1.1} />
        <WildflowerPatch x={260} y={920} s={1.2} f={f} seed={9} />
        <GhibliGroundCover x={960} y={930} w={1800} lifeF={f} s={1.1} preset="garden" />
      </GhibliLayer>
    </SampleShell>
  );
};
