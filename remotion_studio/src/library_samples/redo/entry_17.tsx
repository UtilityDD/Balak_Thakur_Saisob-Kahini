// Standalone entry for place 17 only (bash lib_one.sh 17 <tag> <frames...>).
import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample17_UjancharLane } from "../Sample17_UjancharLane";

ensureBanglaFont();

const Place17: React.FC = () => <Sample17_UjancharLane localF={useCurrentFrame()} />;

const Root: React.FC = () => <Composition id="Place17" component={Place17} durationInFrames={96} fps={24} width={1920} height={1080} />;

registerRoot(Root);
