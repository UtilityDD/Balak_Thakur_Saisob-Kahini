/**
 * Full-frame animated SVG scenes for the 39 missing nature pieces.
 * Same multiplane grammar as Sample 1 — not a contact-sheet of icons.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BN_FONT } from "../../cinematic/fonts";
import {
  GhibliAtmosphericHaze,
  GhibliBirdFlock,
  GhibliLayer,
  GrassField,
  PRELOAD,
  sampleCam,
} from "../DepthKit";
import {
  GhibliForegroundBokeh,
  GhibliGrade,
  GhibliPreload,
  GhibliStage,
} from "../../ghibli_pipeline/GhibliStage";
import { SvgSky, SvgFarCanopy } from "../SvgNature";
import { DoorPath } from "../Sample01Dressing";
import { BambooFence } from "../SvgBuildings";
import { ClayPotRow } from "../SampleLife";
import {
  AngryBull,
  BetelBaraj,
  Calf,
  Cobra,
  CookingSmoke,
  CowDungPats,
  CowPathMud,
  CowPathVerge,
  Datura,
  DatePalm,
  DhaleshwariWater,
  DobaMud,
  DobaPool,
  DurbaGrass,
  FallingShiuli,
  GayaliCanal,
  ShiuliCarpet,
  ShiuliPlant,
  HijalTree,
  JackfruitTree,
  Koel,
  KoiFish,
  Madhabilata,
  MothAtLamp,
  MosquitoSpecks,
  PalashTree,
  PariahKite,
  PeepalTree,
  PlinthMoss,
  PloughedField,
  PomeloTree,
  Porcupine,
  PuntiFish,
  SapodillaTree,
  ShimulTree,
  Snake,
  Sthalapadma,
  TengraFish,
  ThornThicket,
  TitashWater,
  TurmericPatch,
} from "./SvgNatureMissing";

const FLOOR = 780;

/** Local shell — SampleShell's SampleLabel is place-list only; nature needs its own titles. */
const NatureShell: React.FC<{
  cam: ReturnType<typeof sampleCam>;
  lifeF: number;
  skyKind?: "morning" | "pond" | "afternoon";
  bg?: string;
  bn: string;
  en: string;
  children: React.ReactNode;
}> = ({ cam, lifeF, skyKind = "morning", bg = "#cfe8c4", bn, en, children }) => (
  <GhibliStage cam={cam} background={bg} stable>
    <GhibliPreload files={PRELOAD} />
    <GhibliLayer depth={0.1} parallaxDrift={0.006} extraBlur={0.4}>
      <SvgSky kind={skyKind} f={lifeF} />
    </GhibliLayer>
    <GhibliLayer depth={0.105} extraBlur={1.1} parallaxDrift={0.012}>
      <GrassField y={390} h={620} f={lifeF} seed={3} kind="yard" />
    </GhibliLayer>
    {children}
    <GhibliLayer depth={1.22} extraBlur={3.1}>
      <GhibliForegroundBokeh f={lifeF} zoom={cam.zoom} />
    </GhibliLayer>
    <GhibliGrade warmth={0.32} vignette={0.36} bloomAt={[78, 18]} paperOpacity={0.28} />
    <div
      style={{
        position: "absolute",
        left: 22,
        top: 16,
        zIndex: 40,
        maxWidth: 900,
        pointerEvents: "none",
        textShadow: "0 1px 0 rgba(255,250,240,0.7)",
      }}
    >
      <div style={{ fontFamily: BN_FONT, fontSize: 28, fontWeight: 700, color: "#2a1f14", lineHeight: 1.15 }}>{bn}</div>
      <div style={{ fontFamily: BN_FONT, fontSize: 16, color: "#4a3828" }}>{en}</div>
    </div>
  </GhibliStage>
);

/** 1 — Lived village yard: peepal hero + jackfruit companion, other trees recessed. */
export const NatureSceneTrees: React.FC<{ localF?: number }> = ({ localF }) => {
  const frame = useCurrentFrame();
  const f = localF ?? frame;
  const cam = sampleCam(f, { x: 20, y: 12, zoom: 0.98 }, { truck: 85, lift: 10, push: 1.14, lookUp: 18 });
  return (
    <NatureShell cam={cam} lifeF={f} skyKind="morning" bg="#c5e3b8" bn="অশ্বত্থের উঠোন" en="Peepal courtyard · jackfruit companion · village trees beyond">
      <GhibliLayer depth={0.12} extraBlur={2.6} parallaxDrift={0.055}>
        <SvgFarCanopy y={170} f={f} seed={3} ridgeOnly />
      </GhibliLayer>
      <GhibliLayer depth={0.2} extraBlur={1.8} parallaxDrift={0.04}>
        <SvgFarCanopy y={250} f={f} seed={9} buryTrunks />
      </GhibliLayer>
      <GhibliLayer depth={0.28} extraBlur={1.2} parallaxDrift={0.03}>
        <SvgFarCanopy y={320} dense f={f} seed={17} buryTrunks />
        <DatePalm x={1680} y={FLOOR - 80} s={0.55} f={f} seed={15} />
        <HijalTree x={80} y={FLOOR - 70} s={0.48} f={f} seed={11} />
      </GhibliLayer>
      <GhibliLayer depth={0.34} parallaxDrift={0.04}>
        <GhibliBirdFlock f={f} lifeF={f} start={0} dur={96} from={{ x: -80, y: 140 }} to={{ x: 2100, y: 110 }} count={6} formation="loose" loop s={0.8} />
        <PariahKite x={1480} y={150} s={1.35} f={f} />
      </GhibliLayer>
      <GhibliLayer depth={0.5} extraBlur={0.45} parallaxDrift={0.015}>
        <ShimulTree x={150} y={FLOOR - 28} s={0.58} f={f} seed={12} />
        <PalashTree x={1780} y={FLOOR - 22} s={0.62} f={f} seed={13} />
        <PomeloTree x={1560} y={FLOOR - 18} s={0.72} f={f} seed={21} />
        <SapodillaTree x={320} y={FLOOR - 16} s={0.65} f={f} seed={22} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={f} intensity={0.85} seed={5} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={FLOOR - 8} h={220} f={f} seed={21} path={false} />
        <DoorPath y={FLOOR - 40} />
        <BambooFence x0={1180} x1={1580} y={FLOOR + 6} f={f} />
        {/* jackfruit companion — mid-right of yard */}
        <JackfruitTree x={1180} y={FLOOR} s={0.92} f={f} seed={14} />
        {/* peepal hero — long limbs + dense ঝুরি over the path */}
        <PeepalTree x={720} y={FLOOR} s={0.72} f={f} seed={10} />
        <ClayPotRow x={980} y={FLOOR - 4} s={0.95} seed={3} />
        <ShiuliPlant x={1040} y={FLOOR} s={1.05} f={f} seed={7} />
        <ShiuliPlant x={460} y={FLOOR + 2} s={0.9} f={f} seed={8} />
        <FallingShiuli x={700} y={FLOOR - 200} s={1.2} f={f} seed={2} />
        <ShiuliCarpet x={640} y={FLOOR + 8} s={1.1} f={f} seed={4} />
        <Koel x={780} y={FLOOR - 360} s={1.2} f={f} />
        <DurbaGrass x={200} y={FLOOR + 18} s={1.35} f={f} seed={1} count={16} />
        <DurbaGrass x={1400} y={FLOOR + 22} s={1.4} f={f} seed={5} count={14} />
      </GhibliLayer>
      <GhibliLayer depth={1.28} extraBlur={2.2} parallaxDrift={0.05}>
        <DurbaGrass x={40} y={920} s={1.7} f={f} seed={2} count={22} />
        <DurbaGrass x={1720} y={940} s={1.9} f={f} seed={6} count={20} />
      </GhibliLayer>
    </NatureShell>
  );
};

/** 2 — Homestead plants, flowers, kitchen garden. */
export const NatureScenePlants: React.FC<{ localF?: number }> = ({ localF }) => {
  const frame = useCurrentFrame();
  const f = localF ?? frame;
  const cam = sampleCam(f, { x: 20, y: 20, zoom: 1.02 }, { truck: 70, lift: 6, push: 1.2, lookUp: 12 });
  return (
    <NatureShell cam={cam} lifeF={f} skyKind="morning" bg="#c8e0b4" bn="গাছপালা ও ফুল" en="Shiuli plant + falling blooms, madhabilata, baraj, turmeric, sthalapadma, datura, durba">
      <GhibliLayer depth={0.14} extraBlur={2.4} parallaxDrift={0.05}>
        <SvgFarCanopy y={190} f={f} seed={6} ridgeOnly />
      </GhibliLayer>
      <GhibliLayer depth={0.24} extraBlur={1.5} parallaxDrift={0.035}>
        <SvgFarCanopy y={280} f={f} seed={12} buryTrunks />
      </GhibliLayer>
      <GhibliLayer depth={0.55} extraBlur={0.3} parallaxDrift={0.01}>
        <ThornThicket x={1600} y={FLOOR - 10} s={1.35} f={f} seed={10} />
        <PeepalTree x={200} y={FLOOR - 20} s={0.85} f={f} seed={31} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={f} intensity={0.85} seed={8} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={FLOOR - 6} h={210} f={f} seed={33} path={false} />
        {/* mud plinth strip with moss */}
        <rect x={520} y={FLOOR - 36} width={420} height={28} rx={4} fill="#a88860" />
        <PlinthMoss x={540} y={FLOOR - 28} s={1.4} w={160} />
        <PlinthMoss x={760} y={FLOOR - 26} s={1.2} w={140} />
        <BetelBaraj x={640} y={FLOOR} s={1.35} f={f} seed={4} />
        <Madhabilata x={880} y={FLOOR} s={1.4} f={f} seed={3} />
        <TurmericPatch x={1180} y={FLOOR} s={1.4} f={f} seed={16} />
        <ShiuliPlant x={1020} y={FLOOR} s={1.45} f={f} seed={2} />
        <ShiuliPlant x={1180} y={FLOOR + 4} s={1.15} f={f} seed={5} />
        <Sthalapadma x={1320} y={FLOOR} s={1.5} f={f} seed={5} />
        <Datura x={1400} y={FLOOR} s={1.4} f={f} seed={6} />
        <Datura x={1460} y={FLOOR + 2} s={1.2} f={f} seed={8} />
        <DurbaGrass x={900} y={FLOOR} s={1.7} f={f} seed={1} count={18} />
        <DurbaGrass x={960} y={FLOOR + 2} s={1.4} f={f} seed={2} count={14} />
        <FallingShiuli x={1020} y={FLOOR - 240} s={1.25} f={f} seed={3} count={14} span={160} fallH={200} />
        <CookingSmoke x={700} y={FLOOR - 80} s={1.3} f={f} seed={10} />
      </GhibliLayer>
      <GhibliLayer depth={1.3} extraBlur={2.0} parallaxDrift={0.045}>
        <DurbaGrass x={60} y={930} s={2} f={f} seed={9} count={24} />
        <CowPathVerge x={1400} y={910} s={1.1} f={f} seed={11} w={200} />
      </GhibliLayer>
    </NatureShell>
  );
};

/** 3 — Rivers, canal, doba, plough, cow path. */
export const NatureSceneWater: React.FC<{ localF?: number }> = ({ localF }) => {
  const frame = useCurrentFrame();
  const f = localF ?? frame;
  const cam = sampleCam(f, { x: -20, y: 0, zoom: 0.95 }, { truck: 90, lift: 14, push: 1.15, lookUp: 20 });
  return (
    <NatureShell cam={cam} lifeF={f} skyKind="afternoon" bg="#b8d4c0" bn="নদী · খাল · ডোবা · মাঠ" en="Titash, Dhaleshwari + kash, Gayali canal, doba, ploughed field, cow-path mud">
      <GhibliLayer depth={0.12} extraBlur={2.5} parallaxDrift={0.05}>
        <SvgFarCanopy y={160} f={f} seed={4} ridgeOnly />
      </GhibliLayer>
      <GhibliLayer depth={0.22} extraBlur={1.6} parallaxDrift={0.038}>
        <SvgFarCanopy y={260} f={f} seed={14} buryTrunks />
        <HijalTree x={200} y={520} s={0.55} f={f} seed={41} />
        <ShimulTree x={1700} y={500} s={0.5} f={f} seed={42} />
      </GhibliLayer>
      <GhibliLayer depth={0.45} extraBlur={0.5} parallaxDrift={0.015}>
        <TitashWater x={200} y={560} s={1.35} f={f} w={520} h={90} />
        <DhaleshwariWater x={900} y={540} s={1.3} f={f} w={480} h={85} />
        <GayaliCanal x={1480} y={580} s={1.15} f={f} w={360} h={70} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={f} intensity={1.0} seed={2} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={FLOOR - 10} h={230} f={f} seed={44} path={false} />
        <CowPathMud x={420} y={FLOOR - 4} s={1.3} w={280} />
        <CowPathVerge x={400} y={FLOOR - 8} s={1.2} f={f} seed={11} w={300} />
        <PloughedField x={1100} y={FLOOR - 20} s={1.15} w={340} rows={6} />
        <DobaMud x={280} y={FLOOR} s={1.3} />
        <DobaPool x={300} y={FLOOR - 18} s={1.35} f={f} />
        <CowDungPats x={820} y={FLOOR} s={1.3} seed={20} />
        <KoiFish x={320} y={FLOOR - 28} s={1.1} />
        <PuntiFish x={350} y={FLOOR - 22} s={1.0} />
        <TengraFish x={290} y={FLOOR - 20} s={1.05} />
        <PariahKite x={1100} y={200} s={1.5} f={f} />
      </GhibliLayer>
      <GhibliLayer depth={1.28} extraBlur={2.1} parallaxDrift={0.05}>
        <CowPathVerge x={40} y={940} s={1.3} f={f} seed={19} w={220} />
      </GhibliLayer>
    </NatureShell>
  );
};

/** 4 — Creatures of yard, jungle edge, path. */
export const NatureSceneCreatures: React.FC<{ localF?: number }> = ({ localF }) => {
  const frame = useCurrentFrame();
  const f = localF ?? frame;
  const cam = sampleCam(f, { x: 10, y: 24, zoom: 1.05 }, { truck: 60, lift: 4, push: 1.22, lookUp: 10 });
  return (
    <NatureShell cam={cam} lifeF={f} skyKind="morning" bg="#c2dcb0" bn="প্রাণী · পাখি · পোকা" en="Calf, angry bull, porcupine, snake, cobra, koel, kite, moth, mosquitoes">
      <GhibliLayer depth={0.14} extraBlur={2.3} parallaxDrift={0.048}>
        <SvgFarCanopy y={180} f={f} seed={7} ridgeOnly />
      </GhibliLayer>
      <GhibliLayer depth={0.26} extraBlur={1.4} parallaxDrift={0.032}>
        <SvgFarCanopy y={300} dense f={f} seed={18} buryTrunks />
      </GhibliLayer>
      <GhibliLayer depth={0.5} extraBlur={0.4} parallaxDrift={0.012}>
        <ThornThicket x={200} y={FLOOR - 30} s={1.1} f={f} seed={51} />
        <PeepalTree x={1550} y={FLOOR - 40} s={0.95} f={f} seed={52} />
      </GhibliLayer>
      <GhibliLayer depth={0.36} parallaxDrift={0.035}>
        <PariahKite x={900} y={150} s={1.6} f={f} />
        <GhibliBirdFlock f={f} lifeF={f} start={8} dur={80} from={{ x: 2000, y: 180 }} to={{ x: -100, y: 130 }} count={5} formation="loose" loop s={0.75} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={f} intensity={0.8} seed={11} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={FLOOR - 6} h={210} f={f} seed={55} path={false} />
        <CowPathMud x={700} y={FLOOR} s={1.2} w={240} />
        <AngryBull x={500} y={FLOOR} s={1.45} f={f} />
        <Calf x={720} y={FLOOR} s={1.5} f={f} />
        <Porcupine x={1100} y={FLOOR} s={1.55} f={f} />
        <Snake x={1280} y={FLOOR - 4} s={1.4} f={f} seed={12} />
        <Cobra x={1450} y={FLOOR} s={1.35} f={f} />
        <Koel x={1580} y={FLOOR - 260} s={1.25} f={f} />
        {/* clay lamp shelf cue for moth */}
        <rect x={980} y={FLOOR - 160} width={36} height={10} rx={2} fill="#6a4a28" />
        <circle cx={998} cy={FLOOR - 172} r={8} fill="#f0c060" opacity={0.85} />
        <MothAtLamp x={1010} y={FLOOR - 190} s={1.6} f={f} />
        <MosquitoSpecks x={760} y={FLOOR - 80} s={1.4} f={f} seed={2} count={7} />
        <CowDungPats x={900} y={FLOOR + 2} s={1.15} seed={21} />
      </GhibliLayer>
      <GhibliLayer depth={1.28} extraBlur={2.0} parallaxDrift={0.045}>
        <DurbaGrass x={40} y={925} s={1.9} f={f} seed={14} count={20} />
        <DurbaGrass x={1750} y={935} s={1.7} f={f} seed={15} count={16} />
      </GhibliLayer>
    </NatureShell>
  );
};

/** 5 — Night-ish courtyard life: falling shiuli, smoke, moth, mosquitoes (particles). */
export const NatureSceneParticles: React.FC<{ localF?: number }> = ({ localF }) => {
  const frame = useCurrentFrame();
  const f = localF ?? frame;
  const cam = sampleCam(f, { x: 0, y: 30, zoom: 1.08 }, { truck: 40, lift: 5, push: 1.16, lookUp: 8 });
  return (
    <NatureShell cam={cam} lifeF={f} skyKind="pond" bg="#9ab090" bn="ঝরে শিউলি · ধোঁয়া · প্রদীপ" en="Falling shiuli, cooking smoke, moth at lamp, mosquitoes — courtyard dusk life">
      <GhibliLayer depth={0.16} extraBlur={2.2} parallaxDrift={0.04}>
        <SvgFarCanopy y={200} f={f} seed={8} ridgeOnly />
      </GhibliLayer>
      <GhibliLayer depth={0.5} extraBlur={0.35} parallaxDrift={0.01}>
        <PeepalTree x={400} y={FLOOR - 20} s={1.1} f={f} seed={61} />
        <JackfruitTree x={1500} y={FLOOR - 10} s={1.0} f={f} seed={62} />
      </GhibliLayer>
      <GhibliLayer depth={0.68}>
        <GhibliAtmosphericHaze f={f} intensity={1.15} seed={3} />
      </GhibliLayer>
      <GhibliLayer depth={1} groundLocked>
        <GrassField y={FLOOR - 6} h={210} f={f} seed={66} path={false} />
        <rect x={820} y={FLOOR - 40} width={280} height={32} rx={4} fill="#9a7850" />
        <PlinthMoss x={840} y={FLOOR - 30} s={1.3} w={120} />
        {/* mud stove */}
        <ellipse cx={700} cy={FLOOR - 8} rx={40} ry={14} fill="#5a4030" />
        <rect x={675} y={FLOOR - 48} width={50} height={40} rx={6} fill="#6a4a34" />
        <CookingSmoke x={700} y={FLOOR - 50} s={1.6} f={f} seed={10} />
        {/* hanging lamp */}
        <line x1={1100} y1={FLOOR - 280} x2={1100} y2={FLOOR - 200} stroke="#4a3020" strokeWidth={2} />
        <circle cx={1100} cy={FLOOR - 190} r={14} fill="#f4c860" opacity={0.9} />
        <ellipse cx={1100} cy={FLOOR - 170} rx={50} ry={28} fill="#f0d080" opacity={0.18} />
        <MothAtLamp x={1120} y={FLOOR - 210} s={1.8} f={f} />
        <MothAtLamp x={1085} y={FLOOR - 225} s={1.3} f={f} />
        <ShiuliPlant x={980} y={FLOOR} s={1.55} f={f} seed={2} />
        <ShiuliPlant x={1240} y={FLOOR + 2} s={1.2} f={f} seed={8} />
        <FallingShiuli x={1000} y={FLOOR - 320} s={1.45} f={f} seed={3} count={16} span={180} fallH={240} />
        <FallingShiuli x={620} y={FLOOR - 280} s={1.25} f={f} seed={5} count={12} span={120} fallH={200} />
        <ShiuliCarpet x={860} y={FLOOR + 8} s={1.2} f={f} seed={9} w={200} n={16} />
        <MosquitoSpecks x={720} y={FLOOR - 70} s={1.5} f={f} seed={2} count={8} />
        <DurbaGrass x={860} y={FLOOR} s={1.6} f={f} seed={1} count={16} />
        <Sthalapadma x={1380} y={FLOOR} s={1.35} f={f} seed={5} />
        <Datura x={1460} y={FLOOR} s={1.3} f={f} seed={6} />
        <Koel x={480} y={FLOOR - 300} s={1.2} f={f} />
      </GhibliLayer>
      <GhibliLayer depth={1.28} extraBlur={2.2} parallaxDrift={0.05}>
        <DurbaGrass x={50} y={930} s={2} f={f} seed={20} count={22} />
        <DurbaGrass x={1720} y={940} s={1.8} f={f} seed={21} count={18} />
      </GhibliLayer>
    </NatureShell>
  );
};

export const NatureTreesComp: React.FC = () => <NatureSceneTrees />;
export const NaturePlantsComp: React.FC = () => <NatureScenePlants />;
export const NatureWaterComp: React.FC = () => <NatureSceneWater />;
export const NatureCreaturesComp: React.FC = () => <NatureSceneCreatures />;
export const NatureParticlesComp: React.FC = () => <NatureSceneParticles />;

/** Keep a thin index card only as a menu — not the main review. */
export const NatureMissingQA: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#1a2818", fontFamily: BN_FONT, color: "#e8dcc4", padding: 48 }}>
      <div style={{ fontSize: 36, fontWeight: 700, marginBottom: 12 }}>Missing nature — open the scene compositions</div>
      <div style={{ fontSize: 20, opacity: 0.85, marginBottom: 28 }}>
        Do not review the old icon sheet. Play these five animated SVG scenes (same camera grammar as the places):
      </div>
      {[
        "Nature-trees — ৮টি গাছ",
        "Nature-plants — লতা · বরজ · ফুল · দূর্বা",
        "Nature-water — তিতাস · ধলেশ্বরী · খাল · ডোবা · চাষ",
        "Nature-creatures — বাছুর · শাঁড় · সাপ · কোকিল",
        "Nature-particles — শিউলি · ধোঁয়া · মথ",
      ].map((line) => (
        <div key={line} style={{ fontSize: 26, marginBottom: 14 }}>
          → {line}
        </div>
      ))}
      <div style={{ position: "absolute", bottom: 40, left: 48, fontSize: 16, opacity: 0.5 }}>frame {f}</div>
    </AbsoluteFill>
  );
};
