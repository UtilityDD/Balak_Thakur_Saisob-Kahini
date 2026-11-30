import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample09_Kitchen } from "../Sample09_Kitchen";

ensureBanglaFont();

const Place09: React.FC = () => <Sample09_Kitchen localF={useCurrentFrame()} />;

const Root: React.FC = () => <Composition id="Place09" component={Place09} durationInFrames={96} fps={24} width={1920} height={1080} />;

registerRoot(Root);
