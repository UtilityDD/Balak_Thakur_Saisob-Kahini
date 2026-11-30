import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample08_LemonCourt } from "../Sample08_LemonCourt";

ensureBanglaFont();

const Place08: React.FC = () => <Sample08_LemonCourt localF={useCurrentFrame()} />;

const Root: React.FC = () => <Composition id="Place08" component={Place08} durationInFrames={96} fps={24} width={1920} height={1080} />;

registerRoot(Root);
