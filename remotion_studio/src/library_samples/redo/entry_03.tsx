import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample03_Pathshala } from "../Sample03_Pathshala";

ensureBanglaFont();

const Place03: React.FC = () => <Sample03_Pathshala localF={useCurrentFrame()} />;

registerRoot(() => (
  <Composition id="Place03" component={Place03} durationInFrames={96} fps={24} width={1920} height={1080} />
));
