import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { SAMPLE_LEN } from "./DepthKit";
import { Sample03_Pathshala } from "./Sample03_Pathshala";
import { Sample05_TitashBank } from "./Sample05_TitashBank";
import { Sample06_VedicHouse } from "./Sample06_VedicHouse";

const LibrarySample03: React.FC = () => <Sample03_Pathshala localF={useCurrentFrame()} />;
const LibrarySample05: React.FC = () => <Sample05_TitashBank localF={useCurrentFrame()} />;
const LibrarySample06: React.FC = () => <Sample06_VedicHouse localF={useCurrentFrame()} />;

const PreviewRoot: React.FC = () => (
  <>
    <Composition id="LibrarySample03" component={LibrarySample03} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="LibrarySample05" component={LibrarySample05} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
    <Composition id="LibrarySample06" component={LibrarySample06} durationInFrames={SAMPLE_LEN} fps={24} width={1920} height={1080} />
  </>
);

registerRoot(PreviewRoot);
