// Standalone entry for the library samples only, so they can be previewed without the full Root.tsx.
//   npx remotion studio src/library_samples/entry.tsx
import React from "react";
import { Composition, registerRoot } from "remotion";
import {
  LibrarySample01,
  LibrarySample02,
  LibrarySample03,
  LibrarySample04,
  LibrarySample05,
  LibrarySample06,
  LibrarySample07,
  LibrarySample08,
  LibrarySample09,
  LibrarySample10,
  LibrarySample11,
  LibrarySample12,
  LibrarySample13,
  LibrarySample14,
  LibrarySample15,
  LibrarySample16,
  LibrarySample17,
  LibrarySample18,
  GAYALI_HAAT_CINEMATIC_FRAMES,
  SAMPLE_LEN,
} from "./LibrarySamples";
import {
  NatureCreaturesComp,
  NatureMissingQA,
  NatureParticlesComp,
  NaturePlantsComp,
  NatureTreesComp,
  NatureWaterComp,
} from "./nature/NatureMissingQA";
import { NaturePeepalComp } from "./nature/NaturePeepal";
import {
  GESTURE_SEATED_TALK_FRAMES,
  GestureSeatedDetailComp,
  GestureSeatedTalkComp,
  GestureSeatedTalkSheetComp,
} from "./gestures/GestureSeatedTalk";
import {
  MEDINIMONDAL_DRONE_FRAMES,
  MedinimondalDroneComp,
} from "./medinimondal_drone/MedinimondalDroneScene";
import {
  MONSOON_BIKRAMPUR_FRAMES,
  MonsoonBikrampurComp,
} from "./monsoon_bikrampur/MonsoonBikrampurScene";
import {
  UJANCHAR_TOUR_FRAMES,
  UjancharKrishnanagarDroneComp,
} from "./ujanchar_tour/UjancharKrishnanagarDrone";

const Root: React.FC = () => (
  <>
    <Composition
      id="Ujanchar-krishnanagar-drone"
      component={UjancharKrishnanagarDroneComp}
      durationInFrames={UJANCHAR_TOUR_FRAMES}
      fps={24}
      width={1920}
      height={1080}
    />
    <Composition
      id="Monsoon-bikrampur"
      component={MonsoonBikrampurComp}
      durationInFrames={MONSOON_BIKRAMPUR_FRAMES}
      fps={24}
      width={1920}
      height={1080}
    />
    <Composition
      id="Medinimondal-drone"
      component={MedinimondalDroneComp}
      durationInFrames={MEDINIMONDAL_DRONE_FRAMES}
      fps={24}
      width={1920}
      height={1080}
    />
    <Composition
      id="Gesture-seated-talk"
      component={GestureSeatedTalkComp}
      durationInFrames={GESTURE_SEATED_TALK_FRAMES}
      fps={24}
      width={1920}
      height={1080}
    />
    <Composition
      id="Gesture-seated-detail"
      component={GestureSeatedDetailComp}
      durationInFrames={96}
      fps={24}
      width={1920}
      height={1080}
    />
    <Composition
      id="Gesture-seated-sheet"
      component={GestureSeatedTalkSheetComp}
      durationInFrames={96}
      fps={24}
      width={1920}
      height={1080}
    />
    <Composition id="Nature-peepal" component={NaturePeepalComp} durationInFrames={96} fps={24} width={1920} height={1080} />
    <Composition id="Nature-trees" component={NatureTreesComp} durationInFrames={96} fps={24} width={1920} height={1080} />
    <Composition id="Nature-plants" component={NaturePlantsComp} durationInFrames={96} fps={24} width={1920} height={1080} />
    <Composition id="Nature-water" component={NatureWaterComp} durationInFrames={96} fps={24} width={1920} height={1080} />
    <Composition id="Nature-creatures" component={NatureCreaturesComp} durationInFrames={96} fps={24} width={1920} height={1080} />
    <Composition id="Nature-particles" component={NatureParticlesComp} durationInFrames={96} fps={24} width={1920} height={1080} />
    <Composition id="Nature-missing-39" component={NatureMissingQA} durationInFrames={96} fps={24} width={1920} height={1080} />
    <Composition id="Ujanchar-house" component={LibrarySample01} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Krishnanagar-kachari" component={LibrarySample02} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Lababus-pathshala" component={LibrarySample03} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Vedic-pond" component={LibrarySample04} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Titash-bank" component={LibrarySample05} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Vedic-house" component={LibrarySample06} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Thakurghar" component={LibrarySample07} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Lebutola" component={LibrarySample08} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Vedic-kitchen" component={LibrarySample09} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Binoys-house" component={LibrarySample10} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Banana-grove" component={LibrarySample11} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Dheki-shed" component={LibrarySample13} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Friends-house" component={LibrarySample14} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Birth-room" component={LibrarySample15} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Medini-lane" component={LibrarySample16} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Ujanchar-lane" component={LibrarySample17} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="Gayali-haat" component={LibrarySample18} durationInFrames={GAYALI_HAAT_CINEMATIC_FRAMES} fps={24} width={1920} height={1080} />
    <Composition id="Ujanchar-field" component={LibrarySample12} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
  </>
);

registerRoot(Root);
