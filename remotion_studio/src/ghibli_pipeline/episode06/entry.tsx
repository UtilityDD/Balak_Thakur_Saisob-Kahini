// Standalone entry for Episode 6 (Ghibli and original), so it runs without the full Root.tsx.
//   npx remotion studio src/ghibli_pipeline/episode06/entry.tsx
import React from "react";
import { Composition, registerRoot } from "remotion";
import { Episode06 } from "../../episode06/Episode06";
import { EP06_TOTAL_FRAMES } from "../../episode06/timing";
import { Episode06Ghibli } from "./Episode06Ghibli";

const Root: React.FC = () => (
  <>
    <Composition id="Episode06GhibliTest" component={Episode06Ghibli} durationInFrames={EP06_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
    <Composition id="Episode06" component={Episode06} durationInFrames={EP06_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
  </>
);
registerRoot(Root);
