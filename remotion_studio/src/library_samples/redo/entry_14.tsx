import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample14_FriendHouse } from "../Sample14_FriendHouse";

ensureBanglaFont();

const Place14: React.FC = () => <Sample14_FriendHouse localF={useCurrentFrame()} />;

registerRoot(() => (
  <Composition id="Place14" component={Place14} durationInFrames={96} fps={24} width={1920} height={1080} />
));
