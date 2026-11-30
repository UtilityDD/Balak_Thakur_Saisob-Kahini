import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample13_DhekiShed } from "../Sample13_DhekiShed";

ensureBanglaFont();

const Place13: React.FC = () => <Sample13_DhekiShed localF={useCurrentFrame()} />;

registerRoot(() => <Composition id="Place13" component={Place13} durationInFrames={96} fps={24} width={1920} height={1080} />);
