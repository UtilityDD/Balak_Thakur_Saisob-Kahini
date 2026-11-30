import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample02_Kachari } from "../Sample02_Kachari";

ensureBanglaFont();

const Place02: React.FC = () => <Sample02_Kachari localF={useCurrentFrame()} />;

registerRoot(() => (
  <Composition id="Place02" component={Place02} durationInFrames={96} fps={24} width={1920} height={1080} />
));
