import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample16_MediniLane } from "../Sample16_MediniLane";

ensureBanglaFont();

const Place16: React.FC = () => <Sample16_MediniLane localF={useCurrentFrame()} />;

const Root: React.FC = () => <Composition id="Place16" component={Place16} durationInFrames={96} fps={24} width={1920} height={1080} />;

registerRoot(Root);
