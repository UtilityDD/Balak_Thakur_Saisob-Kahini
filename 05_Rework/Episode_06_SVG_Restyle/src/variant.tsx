import React from "react";
import { Composition, registerRoot } from "remotion";
import { Episode06Rewrite } from "./ghibli_pipeline/episode06_rewrite/Episode06Rewrite";
import { EP06R_TOTAL_FRAMES } from "./ghibli_pipeline/episode06_rewrite/timing";

const Root: React.FC = () => (
  <Composition id="Episode06SVGRestyle" component={Episode06Rewrite}
    defaultProps={{ masteredAudio: "audio/ep06_svg_master_outro_v2.m4a" }}
    durationInFrames={EP06R_TOTAL_FRAMES} fps={24} width={1920} height={1080} />
);

registerRoot(Root);
