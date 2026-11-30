import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample07_VedicShrine } from "../Sample07_VedicShrine";

ensureBanglaFont();

const Place07: React.FC = () => <Sample07_VedicShrine localF={useCurrentFrame()} />;

const Root: React.FC = () => <Composition id="Place07" component={Place07} durationInFrames={96} fps={24} width={1920} height={1080} />;

registerRoot(Root);
