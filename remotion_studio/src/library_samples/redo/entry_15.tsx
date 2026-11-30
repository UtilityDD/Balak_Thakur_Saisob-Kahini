import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample15_BirthRoom } from "../Sample15_BirthRoom";

ensureBanglaFont();

const Place15: React.FC = () => <Sample15_BirthRoom localF={useCurrentFrame()} />;

registerRoot(() => (
  <Composition id="Place15" component={Place15} durationInFrames={96} fps={24} width={1920} height={1080} />
));
