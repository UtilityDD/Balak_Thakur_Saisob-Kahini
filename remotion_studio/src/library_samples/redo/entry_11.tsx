import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample11_BananaGrove } from "../Sample11_BananaGrove";

ensureBanglaFont();

const Place11: React.FC = () => <Sample11_BananaGrove localF={useCurrentFrame()} />;

registerRoot(() => <Composition id="Place11" component={Place11} durationInFrames={96} fps={24} width={1920} height={1080} />);
