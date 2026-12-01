import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ensureBanglaFont } from "../cinematic/fonts";
import { SAMPLE_LEN } from "./DepthKit";
import { Sample01_UjancharHouse } from "./Sample01_UjancharHouse";
import { Sample02_Kachari } from "./Sample02_Kachari";
import { Sample03_Pathshala } from "./Sample03_Pathshala";
import { Sample04_VedicPond } from "./Sample04_VedicPond";
import { Sample05_TitashBank } from "./Sample05_TitashBank";
import { Sample06_VedicHouse } from "./Sample06_VedicHouse";
import { Sample07_VedicShrine } from "./Sample07_VedicShrine";
import { Sample08_LemonCourt } from "./Sample08_LemonCourt";
import { Sample09_Kitchen } from "./Sample09_Kitchen";
import { Sample10_BinoyHouse } from "./Sample10_BinoyHouse";
import { Sample11_BananaGrove } from "./Sample11_BananaGrove";
import { Sample13_DhekiShed } from "./Sample13_DhekiShed";
import { Sample14_FriendHouse } from "./Sample14_FriendHouse";
import { Sample15_BirthRoom } from "./Sample15_BirthRoom";
import { Sample16_MediniLane } from "./Sample16_MediniLane";
import { Sample17_UjancharLane } from "./Sample17_UjancharLane";
import { GAYALI_HAAT_CINEMATIC_FRAMES, HaatAerialDroneComp } from "./redo/HaatAerialDrone";
import { Sample12_PlayingField } from "./Sample12_PlayingField";

export { SAMPLE_LEN, SAMPLE_TOTAL } from "./DepthKit";
export { GAYALI_HAAT_CINEMATIC_FRAMES };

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
export const LibrarySample06: React.FC = () => <Sample06_VedicHouse localF={useCurrentFrame()} />;
export const LibrarySample07: React.FC = () => <Sample07_VedicShrine localF={useCurrentFrame()} />;
export const LibrarySample08: React.FC = () => <Sample08_LemonCourt localF={useCurrentFrame()} />;
export const LibrarySample09: React.FC = () => <Sample09_Kitchen localF={useCurrentFrame()} />;
export const LibrarySample10: React.FC = () => <Sample10_BinoyHouse localF={useCurrentFrame()} />;
export const LibrarySample11: React.FC = () => <Sample11_BananaGrove localF={useCurrentFrame()} />;
export const LibrarySample13: React.FC = () => <Sample13_DhekiShed localF={useCurrentFrame()} />;
export const LibrarySample14: React.FC = () => <Sample14_FriendHouse localF={useCurrentFrame()} />;
export const LibrarySample15: React.FC = () => <Sample15_BirthRoom localF={useCurrentFrame()} />;
export const LibrarySample16: React.FC = () => <Sample16_MediniLane localF={useCurrentFrame()} />;
export const LibrarySample17: React.FC = () => <Sample17_UjancharLane localF={useCurrentFrame()} />;
export const LibrarySample18: React.FC = () => <HaatAerialDroneComp />;
export const LibrarySample12: React.FC = () => <Sample12_PlayingField localF={useCurrentFrame()} />;