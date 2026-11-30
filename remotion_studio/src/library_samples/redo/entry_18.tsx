// Standalone entry for place 18 only (bash lib_one.sh 18 <tag> <frames...>).
import React from "react";
import { Composition, registerRoot, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../../cinematic/fonts";
import { Sample18_GayaliHaat } from "../Sample18_GayaliHaat";

ensureBanglaFont();

const Place18: React.FC = () => <Sample18_GayaliHaat localF={useCurrentFrame()} />;

const Root: React.FC = () => <Composition id="Place18" component={Place18} durationInFrames={96} fps={24} width={1920} height={1080} />;

registerRoot(Root);
