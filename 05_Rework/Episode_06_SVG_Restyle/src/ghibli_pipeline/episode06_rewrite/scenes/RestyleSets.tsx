import React, { useId } from "react";

export const MangoShade: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="#36432f" stopOpacity={0.36} />
          <stop offset="0.55" stopColor="#55613a" stopOpacity={0.24} />
          <stop offset="1" stopColor="#596743" stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={x - 355} cy={y + 52} rx={570} ry={118} fill={`url(#${id})`} transform={`rotate(-4 ${x - 355} ${y + 52})`} />
    </g>
  );
};
import { GhibliAtmosphericHaze, GhibliLayer } from "../../GhibliStage";
import { GrassField } from "../../../library_samples/DepthKit";
import { FamilyHouseRoom, SvgBambooFence } from "../../../library_samples/SvgRooms";
import { SvgFarCanopy, SvgPalm, SvgSky } from "../../../library_samples/SvgNature";
import { PlayingFieldArch } from "../../../library_samples/batch2/FieldArch";
import { FieldMangoTree } from "../../../library_samples/batch2/FieldTree";
import { FarHut, PlayingFieldMid } from "../../../library_samples/batch2/FieldWorldMid";
import { HomesteadBackGrove } from "../../../library_samples/SvgMidGround";
import { VillageYardLife } from "../../../library_samples/VillageYardLife";
import { PathshalaArch } from "../../../library_samples/batch1/PathshalaArch";

/** Set assets adapted to the existing Episode 6 stage coordinates and camera. */
export type Location = "lane" | "yard" | "field" | "dheki" | "friend";

const hideHutX = 2006;
export const HidingHut: React.FC = () => (
  <FarHut x={hideHutX + 203} y={1000} s={1.65} seed={37} />
);

const Earth: React.FC<{ lane?: boolean }> = ({ lane }) => {
  const id = useId().replace(/:/g, "");
  return (
    <g>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="#d4af7b" />
          <stop offset="0.73" stopColor="#bb9768" />
          <stop offset="1" stopColor="#a28455" stopOpacity={0} />
        </radialGradient>
      </defs>
      {lane ? (
        <path d="M 2520 892 C 1970 950 1690 953 1260 940 C 700 919 195 966 -650 1000 L -650 1250 C 480 1290 755 1170 1220 1163 C 1790 1165 2050 1040 2520 948 Z" fill={`url(#${id})`} />
      ) : (
        <ellipse cx={1310} cy={1010} rx={1350} ry={183} fill={`url(#${id})`} />
      )}
    </g>
  );
};

export const Landscape: React.FC<{ f: number; place: Location }> = ({ f, place }) => {
  const seed = { yard: 11, lane: 34, field: 141, dheki: 152, friend: 161 }[place];
  const field = place === "field";
  const ground = field ? 700 : place === "lane" ? 787 : 785;

  return (
    <>
      <GhibliLayer depth={0.08}><SvgSky f={f} kind="afternoon" /></GhibliLayer>
      <GhibliLayer depth={0.11} extraBlur={2.8} parallaxDrift={0.06}>
        <SvgFarCanopy y={480} f={f} seed={seed} ridgeOnly />
      </GhibliLayer>
      <GhibliLayer depth={0.18} extraBlur={2} parallaxDrift={0.045}>
        <SvgFarCanopy y={549} f={f} seed={seed + 1} buryTrunks />
      </GhibliLayer>
      <GhibliLayer depth={0.28} extraBlur={1.2} parallaxDrift={0.03}>
        <SvgFarCanopy y={646} f={f} seed={seed + 2} dense buryTrunks />
      </GhibliLayer>
      <GhibliLayer depth={0.4} extraBlur={0.7} parallaxDrift={0.02}>
        {field ? <g transform="translate(0 78)"><PlayingFieldMid y={850} f={f} /></g> : <g transform="translate(0 115)"><HomesteadBackGrove f={f} /></g>}
        {place === "lane" && (
          <>
            <FarHut x={690} y={830} s={1.06} seed={22} />
            <FarHut x={1850} y={852} s={0.8} seed={24} />
            <SvgPalm x={1550} y={813} h={360} f={f} />
          </>
        )}
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={f} intensity={0.63} seed={seed} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        {field ? (
          <path d="M -1100 697 Q -750 653 -420 677 T 170 661 T 720 686 T 1250 661 T 1790 686 T 2300 662 T 3100 684 V 1400 H -1100 Z" fill="#98a76b" />
        ) : (
          <path d={`M -1100 ${ground - 28} Q 960 ${ground - 59} 3100 ${ground - 28} V 1400 H -1100 Z`} fill="#a0ad67" />
        )}
        {field ? (
          <>
            <SvgFarCanopy y={592} f={0} seed={seed + 12} buryTrunks />
            <PlayingFieldArch f={f} />
          </>
        ) : (
          <>
            <GrassField y={ground} h={540} f={f} seed={seed} path={false} />
            <Earth lane={place === "lane"} />
          </>
        )}
        {place === "yard" && (
          <>
            <FamilyHouseRoom x={125} y={989} f={f} />
            <HidingHut />
          </>
        )}
        {place === "lane" && (
          <>
            <SvgBambooFence x={750} y={884} w={1010} h={122} seed={6} />
            <VillageYardLife y={958} f={f} seed={seed} keepClear={[670, 1730]} />
          </>
        )}
      </GhibliLayer>
    </>
  );
};

/** SVG foliage uses the same trunk origin through the last scene and outro. */
export const Mango: React.FC<{ x: number; y: number; height: number; f: number; seed?: number }> = ({
  x, y, height, f, seed = 27,
}) => <FieldMangoTree x={x} y={y} s={height / 760} f={f} seed={seed} />;

export const PathshalaGlimpse: React.FC<{ f: number }> = ({ f }) => (
  <>
    <SvgSky f={f} />
    <SvgFarCanopy y={555} f={f} seed={72} dense buryTrunks />
    <rect x={-240} y={680} width={2400} height={550} fill="#849658" />
    <GrassField y={680} h={460} f={f} seed={72} path={false} />
    <PathshalaArch x={40} y={940} f={f} />
  </>
);
