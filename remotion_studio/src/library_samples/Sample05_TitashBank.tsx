/**
 * Sample 5: Titash bank — SVG water, palms, room to stand a boy on the kūl.
 */
import React from "react";
import {
  EP05R_SCALE,
  Ep05StandingBalak,
} from "../ghibli_pipeline/episode05_rewrite/Ep05RewriteCast";
import {
  GhibliAtmosphericHaze,
  GhibliBirdFlock,
  GhibliGroundCover,
  GhibliLayer,
  GhibliWaterLight,
  GrassField,
  sampleCam,
  SampleShell,
} from "./DepthKit";
import { WaterHyacinth } from "./SampleLife";
import { SvgBanana, SvgCanopyTree, SvgFarCanopy, SvgPalm, SvgWater } from "./SvgNature";
import { ROOM_GROUND, ROOM_K } from "./SvgRooms";
import { VillageYardLife } from "./VillageYardLife";

const SAMPLE05_HOME = { x: 20, y: 30, zoom: 1.05 };

export const Sample05_TitashBank: React.FC<{ localF: number }> = ({ localF }) => {
  const cam = sampleCam(localF, SAMPLE05_HOME);
  const K = ROOM_K;
  return (
    <SampleShell index={4} cam={cam} lifeF={localF} skyKind="morning" bg="#b7d4c8" bloomAt={[80, 12]}>
      <GhibliLayer depth={0.22} extraBlur={1.7}>
        <SvgFarCanopy y={290} />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.85}>
        <SvgPalm x={520} y={620} h={360} f={localF} />
        <SvgPalm x={740} y={610} h={320} f={localF} flip />
        <SvgPalm x={1680} y={600} h={340} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={0.55}>
        <SvgWater y={500} h={420} f={localF} />
        <GhibliWaterLight region={{ x: -700, y: 500, w: 3400, h: 420 }} lifeF={localF} intensity={0.42} color="#e8fff4" fade="none" speed={1.12} />
        <g transform="translate(1180, 562)" opacity={0.55}>
          <path d="M -18 4 Q 0 -6 22 4 L 18 8 Q 0 12 -14 8 Z" fill="#5a4030" />
          <line x1={-2} y1={-8} x2={-2} y2={-22} stroke="#5a4030" strokeWidth={1.8} />
        </g>
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={localF} intensity={1.12} seed={29} />
        <GhibliBirdFlock f={localF} lifeF={localF} start={4} dur={92} from={{ x: -100, y: 175 }} to={{ x: 2180, y: 145 }} count={7} formation="loose" loop s={0.85} />
      </GhibliLayer>
      <GhibliLayer depth={0.82} groundLocked>
        <SvgPalm x={240} y={ROOM_GROUND} h={640} f={localF} flip />
        <SvgBanana x={520} y={ROOM_GROUND} h={300} f={localF} />
        <SvgCanopyTree x={1520} y={ROOM_GROUND} h={560} fruit="jamun" />
        <WaterHyacinth x={180} y={ROOM_GROUND - 40} s={1.1} f={localF} />
        <WaterHyacinth x={420} y={ROOM_GROUND - 28} s={0.9} f={localF} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={ROOM_GROUND + 2} h={200} f={localF} kind="bank" seed={51} />
        <Ep05StandingBalak x={780} y={ROOM_GROUND} s={EP05R_SCALE.standingBalak.s * K} f={localF} lifeF={localF} zoom={cam.zoom} />
        <GhibliGroundCover x={0} y={ROOM_GROUND + 8} w={1920} lifeF={localF} s={1.15} preset="pond" part="front" litter={false} />
        <VillageYardLife y={ROOM_GROUND} f={localF} seed={51} keepClear={[700, 860]} />
      </GhibliLayer>
    </SampleShell>
  );
};

export const Sample05World: React.FC<{ f: number }> = ({ f }) => <Sample05_TitashBank localF={f} />;
