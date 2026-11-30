import React from "react";
import { GESTURE_REEL_FRAMES, ThakurGestureReel, ThakurGestureSheet } from "./cinematic/thakur/qa/GestureQA";
import { Composition } from "remotion";
import { Episode01 } from "./Episode01";
import { EPISODE_01_TOTAL_FRAMES } from "./data/episode01Data";
import { CastCloseup, CastLineup } from "./cinematic/CastLineup";
import { HeadQA } from "./cinematic/HeadQA";
import { ToddlerQA } from "./cinematic/ToddlerQA";
import { EyeQA, EyeZoom } from "./cinematic/EyeQA";
import { GhomtaQA } from "./cinematic/GhomtaQA";
import { HandQA } from "./cinematic/HandQA";
import { ThakurDesignQA } from "./cinematic/ThakurDesignQA";
import { StandingChildQA } from "./episode05/qa/StandingChildQA";
import { TortoiseQA } from "./episode05/qa/TortoiseQA";
import { CowQA } from "./episode05/qa/CowQA";
import { KachariSetQA } from "./episode05/qa/KachariSetQA";
import { Cast05QA } from "./episode05/qa/Cast05QA";
import { VillageFieldQA } from "./episode06/qa/VillageFieldQA";
import { StandingChild6QA } from "./episode06/qa/StandingChild6QA";
import { SeatedChild6QA } from "./episode06/qa/SeatedChild6QA";
import { Cast06QA } from "./episode06/qa/Cast06QA";
import { Cast07QA } from "./ghibli_pipeline/episode07_rewrite/Cast07QA";
import { Props06QA } from "./episode06/qa/Props06QA";
import { VillageLifeQA } from "./episode06/qa/VillageLifeQA";
import { SCENE02, Scene02Demo } from "./cinematic/Scene02Demo";
import { SCENE03, Scene03Demo } from "./cinematic/scenes/Scene03Arrival";
import { SCENE04, Scene04Demo } from "./cinematic/scenes/Scene04Ulu";
import { SCENE00, Scene00Demo } from "./cinematic/scenes/Scene00Intro";
import { SCENE01, Scene01Demo } from "./cinematic/scenes/Scene01Village";
import { SCENE05, Scene05Demo } from "./cinematic/scenes/Scene05Rain";
import { SCENE06, Scene06Demo } from "./cinematic/scenes/Scene06Thakurma";
import { SCENE07, Scene07Demo } from "./cinematic/scenes/Scene07Flowers";
import { SCENE08, Scene08Demo } from "./cinematic/scenes/Scene08Closing";
import { Episode02 } from "./episode02/Episode02";
import { EP02_TOTAL_FRAMES } from "./episode02/timing";
import { Episode03 } from "./episode03/Episode03";
import { Episode03Ghibli } from "./ghibli_pipeline/episode03/Episode03Ghibli";
import { SourceAttributionQA } from "./episode/SourceAttributionQA";
import { EP03_TOTAL_FRAMES } from "./episode03/timing";
import { Episode04 } from "./episode04/Episode04";
import { Episode04Ghibli } from "./ghibli_pipeline/episode04/Episode04Ghibli";
import { GhibliLifeKitQA } from "./ghibli_pipeline/core/GhibliLifeKitQA";
import { EP04G_TOTAL_FRAMES } from "./ghibli_pipeline/episode04/timing";
import { Episode05 } from "./episode05/Episode05";
import { Episode05Ghibli } from "./ghibli_pipeline/episode05/Episode05Ghibli";
import { Episode05Rewrite } from "./ghibli_pipeline/episode05_rewrite/Episode05Rewrite";
import { Episode06Rewrite } from "./ghibli_pipeline/episode06_rewrite/Episode06Rewrite";
import { EP06R_TOTAL_FRAMES } from "./ghibli_pipeline/episode06_rewrite/timing";
import { Episode07Rewrite } from "./ghibli_pipeline/episode07_rewrite/Episode07Rewrite";
import { EP07R_TOTAL_FRAMES } from "./ghibli_pipeline/episode07_rewrite/timing";
import { Ep05RLayoutEditor } from "./ghibli_pipeline/episode05_rewrite/Ep05RLayoutEditor";
import { EP05R_TOTAL_FRAMES } from "./ghibli_pipeline/episode05_rewrite/timing";
import { Ep05RewriteCastQA } from "./ghibli_pipeline/episode05_rewrite/Ep05RewriteCastQA";
import { BalakRef2PoseQA } from "./ghibli_pipeline/core/BalakRef2PoseQA";
import { RigLabPOC, RIG_LAB_POC_FRAMES } from "./rig_lab/RigLabPOC";
import { RigPoseEditor, RIG_POSE_EDITOR_FRAMES } from "./rig_lab/RigPoseEditor";
import { Episode06Ghibli } from "./ghibli_pipeline/episode06/Episode06Ghibli";
import { EP05_TOTAL_FRAMES } from "./episode05/timing";
import { Episode06 } from "./episode06/Episode06";
import { EP06_TOTAL_FRAMES } from "./episode06/timing";
import { EP04_TOTAL_FRAMES } from "./episode04/timing";
import { ParamBismoyEp01 } from "./param_bismoy_ep01/ParamBismoyEp01";
import { S2_EP01_TOTAL_FRAMES } from "./param_bismoy_ep01/timing";
import { ParamBismoyPaintedDemo, PAINTED_DEMO_FRAMES } from "./param_bismoy_ep01/ParamBismoyPaintedDemo";
import { RefTracedQA } from "./cinematic/thakur/qa/RefTracedQA";
import { GhibliAnimeTest } from "./ghibli_demo/GhibliAnimeTest";
import { LibrarySample01, LibrarySample02, LibrarySample03, LibrarySample04, LibrarySample05, LibrarySample06, LibrarySamples, SAMPLE_LEN, SAMPLE_TOTAL } from "./library_samples/LibrarySamples";
import { LibrarySampleSheet } from "./library_samples/SampleSheet";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition id="LibrarySamples" component={LibrarySamples} durationInFrames={SAMPLE_TOTAL} fps={24} width={1920} height={1080} />
      <Composition id="Ujanchar-house" component={LibrarySample01} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
      <Composition id="Krishnanagar-kachari" component={LibrarySample02} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
      <Composition id="Lababus-pathshala" component={LibrarySample03} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
      <Composition id="Vedic-pond" component={LibrarySample04} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
      <Composition id="Titash-bank" component={LibrarySample05} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
      <Composition id="Vedic-house" component={LibrarySample06} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
      <Composition id="LibrarySampleSheet" component={LibrarySampleSheet} durationInFrames={1} fps={24} width={1920} height={1080} />
      <Composition id="GhibliAnimeTest" component={GhibliAnimeTest} durationInFrames={96} fps={24} width={1920} height={1080} />
      <Composition id="ThakurRefTracedQA" component={RefTracedQA} durationInFrames={96} fps={24} width={1920} height={1080} />
      <Composition id="ThakurGestureSheet" component={ThakurGestureSheet} durationInFrames={144} fps={24} width={1920} height={1080} />
      <Composition id="ThakurGestureReel" component={ThakurGestureReel} durationInFrames={GESTURE_REEL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="ParamBismoyPaintedDemo" component={ParamBismoyPaintedDemo} durationInFrames={PAINTED_DEMO_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="ParamBismoyEp01" component={ParamBismoyEp01} durationInFrames={S2_EP01_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition
        id="Episode01"
        component={Episode01}
        durationInFrames={EPISODE_01_TOTAL_FRAMES}
        fps={24}
        width={1920}
        height={1080}
      />
      <Composition id="SourceAttributionQA" component={SourceAttributionQA} durationInFrames={150} fps={24} width={1920} height={1080} />
      <Composition id="Episode04" component={Episode04} durationInFrames={EP04_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode04GhibliFull" component={Episode04Ghibli} durationInFrames={EP04G_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="GhibliLifeKitQA" component={GhibliLifeKitQA} durationInFrames={360} fps={24} width={1920} height={1080} />
      <Composition id="Episode05" component={Episode05} durationInFrames={EP05_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode05GhibliFull" component={Episode05Ghibli} durationInFrames={EP05_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode05Ghibli" component={Episode05Ghibli} durationInFrames={EP05_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode05GhibliTest" component={Episode05Ghibli} durationInFrames={EP05_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode05GhibliRewrite" component={Episode05Rewrite} durationInFrames={EP05R_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode06GhibliRewrite" component={Episode06Rewrite} durationInFrames={EP06R_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode07GhibliRewrite" component={Episode07Rewrite} durationInFrames={EP07R_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Ep05RLayoutEditor" component={Ep05RLayoutEditor} durationInFrames={1} fps={24} width={1920} height={1080} />
      <Composition id="Ep05RewriteCastQA" component={Ep05RewriteCastQA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="BalakRef2PoseQA" component={BalakRef2PoseQA} durationInFrames={480} fps={24} width={1920} height={1080} />
      <Composition id="RigLabPOC" component={RigLabPOC} durationInFrames={RIG_LAB_POC_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="RigPoseEditor" component={RigPoseEditor} durationInFrames={RIG_POSE_EDITOR_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode06" component={Episode06} durationInFrames={EP06_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode06GhibliTest" component={Episode06Ghibli} durationInFrames={EP06_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode03" component={Episode03} durationInFrames={EP03_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode03GhibliTest" component={Episode03Ghibli} durationInFrames={EP03_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      <Composition id="Episode02" component={Episode02} durationInFrames={EP02_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
      {/* Cinematic re-stage demo of Scene 02 (Diwali night) */}
      <Composition
        id="Scene02Demo"
        component={Scene02Demo}
        durationInFrames={SCENE02.durationFrames}
        fps={24}
        width={1920}
        height={1080}
      />
      {/* Scene 03 — first full use of the divine visual language */}
      <Composition id="Scene03Demo" component={Scene03Demo} durationInFrames={SCENE03.durationFrames} fps={24} width={1920} height={1080} />
      <Composition id="Scene04Demo" component={Scene04Demo} durationInFrames={SCENE04.durationFrames} fps={24} width={1920} height={1080} />
      <Composition id="Scene00Demo" component={Scene00Demo} durationInFrames={SCENE00.durationFrames} fps={24} width={1920} height={1080} />
      <Composition id="Scene01Demo" component={Scene01Demo} durationInFrames={SCENE01.durationFrames} fps={24} width={1920} height={1080} />
      <Composition id="Scene05Demo" component={Scene05Demo} durationInFrames={SCENE05.durationFrames} fps={24} width={1920} height={1080} />
      <Composition id="Scene06Demo" component={Scene06Demo} durationInFrames={SCENE06.durationFrames} fps={24} width={1920} height={1080} />
      <Composition id="Scene07Demo" component={Scene07Demo} durationInFrames={SCENE07.durationFrames} fps={24} width={1920} height={1080} />
      <Composition id="Scene08Demo" component={Scene08Demo} durationInFrames={SCENE08.durationFrames} fps={24} width={1920} height={1080} />
      {/* Rig QA sheets */}
      <Composition id="GhomtaQA" component={GhomtaQA} durationInFrames={120} fps={24} width={1920} height={1080} />
      <Composition id="EyeZoom" component={EyeZoom} durationInFrames={120} fps={24} width={1920} height={1080} />
      <Composition id="EyeQA" component={EyeQA} durationInFrames={120} fps={24} width={1920} height={1080} />
      <Composition id="HeadQA" component={HeadQA} durationInFrames={120} fps={24} width={1920} height={1080} />
      <Composition id="ToddlerQA" component={ToddlerQA} durationInFrames={120} fps={24} width={1920} height={1080} />
      <Composition id="HandQA" component={HandQA} durationInFrames={1} fps={24} width={1920} height={1080} />
      <Composition id="ThakurDesignQA" component={ThakurDesignQA} durationInFrames={96} fps={24} width={1920} height={1080} defaultProps={{ sheet: "design" as const }} />
      <Composition id="StandingChildQA" component={StandingChildQA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="TortoiseQA" component={TortoiseQA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="CowQA" component={CowQA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="KachariSetQA" component={KachariSetQA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="Cast05QA" component={Cast05QA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="VillageFieldQA" component={VillageFieldQA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="StandingChild6QA" component={StandingChild6QA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="SeatedChild6QA" component={SeatedChild6QA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="Cast06QA" component={Cast06QA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="Cast07QA" component={Cast07QA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="Props06QA" component={Props06QA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="VillageLifeQA" component={VillageLifeQA} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="CastLineup" component={CastLineup} durationInFrames={240} fps={24} width={1920} height={1080} />
      <Composition id="CastCloseup" component={CastCloseup} durationInFrames={240} fps={24} width={1920} height={1080} />
    </>
  );
};
