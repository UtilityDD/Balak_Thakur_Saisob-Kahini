import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample10_BinoyHouse } from "../Sample10_BinoyHouse";

ensureBanglaFont();

const Place10: React.FC = () => <Sample10_BinoyHouse localF={useCurrentFrame()} />;

registerRoot(() => (
  <Composition id="Place10" component={Place10} durationInFrames={96} fps={24} width={1920} height={1080} />
));
