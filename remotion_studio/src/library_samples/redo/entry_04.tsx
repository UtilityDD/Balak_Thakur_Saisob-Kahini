import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample04_VedicPond } from "../Sample04_VedicPond";

ensureBanglaFont();

const Place04: React.FC = () => <Sample04_VedicPond localF={useCurrentFrame()} />;

const Root: React.FC = () => <Composition id="Place04" component={Place04} durationInFrames={96} fps={24} width={1920} height={1080} />;

registerRoot(Root);
