import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample06_VedicHouse } from "../Sample06_VedicHouse";

ensureBanglaFont();

const Place06: React.FC = () => <Sample06_VedicHouse localF={useCurrentFrame()} />;

const Root: React.FC = () => <Composition id="Place06" component={Place06} durationInFrames={96} fps={24} width={1920} height={1080} />;

registerRoot(Root);
