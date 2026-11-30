import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Place05Titash } from "./Place05Titash";

ensureBanglaFont();

const Place05: React.FC = () => <Place05Titash localF={useCurrentFrame()} />;

registerRoot(() => (
  <Composition id="Place05" component={Place05} durationInFrames={96} fps={24} width={1920} height={1080} />
));
