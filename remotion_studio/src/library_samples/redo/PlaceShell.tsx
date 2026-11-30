/**
 * The layer stack every redone library place shares (Sample 1 technique): hazy far jungle, birds, the village
 * distance, the place's own parallax dressing, haze, the ground-locked floor with its figures, and near tufts.
 */
import React from "react";
import { GhibliCharFilterDefs } from "../../ghibli_pipeline/GhibliStage";
import type { Cam } from "../../cinematic/core/Stage";
import { GhibliAtmosphericHaze, GhibliBirdFlock, GhibliLayer, SampleShell } from "../DepthKit";
import { GrassTuft } from "../SampleNature";
import { SvgFarCanopy } from "../SvgNature";
import { VillageDistance } from "../VillageDistance";

export const PlaceShell: React.FC<{
  index: number;
  cam: Cam;
  f: number;
  seed: number;
  sky?: "morning" | "pond" | "afternoon";
  huts?: boolean;
  /** parallax dressing between the village distance and the floor */
  mid?: React.ReactNode;
  /** ground-locked floor, buildings, props and figures, in paint order */
  children: React.ReactNode;
}> = ({ index, cam, f, seed, sky = "morning", huts = true, mid, children }) => (
  <SampleShell index={index} cam={cam} lifeF={f} skyKind={sky} bg="#c5e3b8" bloomAt={[76, 14]}>
    <GhibliLayer depth={0.11} extraBlur={2.8} parallaxDrift={0.06}>
      <SvgFarCanopy y={176} f={f} seed={seed} ridgeOnly />
    </GhibliLayer>
    <GhibliLayer depth={0.18} extraBlur={2.0} parallaxDrift={0.045}>
      <SvgFarCanopy y={236} f={f} seed={seed + 1} buryTrunks />
    </GhibliLayer>
    <GhibliLayer depth={0.28} extraBlur={1.15} parallaxDrift={0.03}>
      <SvgFarCanopy y={318} dense f={f} seed={seed + 2} buryTrunks />
    </GhibliLayer>
    <GhibliLayer depth={0.32} parallaxDrift={0.04}>
      <GhibliBirdFlock f={f} lifeF={f} start={0} dur={96} from={{ x: -140, y: 156 }} to={{ x: 2220, y: 116 }} count={7} formation="loose" loop s={0.85} />
    </GhibliLayer>
    <GhibliLayer depth={0.4} extraBlur={0.7} parallaxDrift={0.02}>
      <VillageDistance f={f} seed={seed * 3} huts={huts} />
    </GhibliLayer>
    {mid && (
      <GhibliLayer depth={0.62} extraBlur={0.4} parallaxDrift={0.008}>
        {mid}
      </GhibliLayer>
    )}
    <GhibliLayer depth={0.68}>
      <GhibliAtmosphericHaze f={f} intensity={0.75} seed={seed} />
    </GhibliLayer>
    <GhibliLayer depth={1} groundLocked>
      <GhibliCharFilterDefs f={f} rimDir={1} />
      {children}
    </GhibliLayer>
    <GhibliLayer depth={1.32} extraBlur={2.4} parallaxDrift={0.06}>
      <GrassTuft x={70} y={1088} s={1.85} f={f} seed={seed} />
      <GrassTuft x={1900} y={1084} s={1.9} f={f} seed={seed + 3} />
    </GhibliLayer>
  </SampleShell>
);
