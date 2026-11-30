import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../cinematic/fonts";
import { SAMPLE_LEN } from "./DepthKit";
import { Sample01_UjancharHouse } from "./Sample01_UjancharHouse";
import { Sample02_Kachari } from "./Sample02_Kachari";
import { Sample03_Pathshala } from "./Sample03_Pathshala";
import { Sample04_VedicPond } from "./Sample04_VedicPond";
import { Sample05_TitashBank } from "./Sample05_TitashBank";

export { SAMPLE_LEN, SAMPLE_TOTAL } from "./DepthKit";

ensureBanglaFont();

export const LibrarySamples: React.FC = () => {
  const f = useCurrentFrame();
  const id = Math.min(4, Math.floor(f / SAMPLE_LEN));
  const localF = f % SAMPLE_LEN;
  return (
    <AbsoluteFill style={{ background: "#cfe8c4" }}>
      {id === 0 && <Sample01_UjancharHouse localF={localF} />}
      {id === 1 && <Sample02_Kachari localF={localF} />}
      {id === 2 && <Sample03_Pathshala localF={localF} />}
      {id === 3 && <Sample04_VedicPond localF={localF} />}
      {id === 4 && <Sample05_TitashBank localF={localF} />}
    </AbsoluteFill>
  );
};

export const LibrarySample01: React.FC = () => <Sample01_UjancharHouse localF={useCurrentFrame()} />;
export const LibrarySample02: React.FC = () => <Sample02_Kachari localF={useCurrentFrame()} />;
export const LibrarySample03: React.FC = () => <Sample03_Pathshala localF={useCurrentFrame()} />;
export const LibrarySample04: React.FC = () => <Sample04_VedicPond localF={useCurrentFrame()} />;
export const LibrarySample05: React.FC = () => <Sample05_TitashBank localF={useCurrentFrame()} />;