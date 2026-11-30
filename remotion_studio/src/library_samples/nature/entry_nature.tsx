/** Standalone entry for the missing-nature QA sheet.
 *   npx remotion studio src/library_samples/nature/entry_nature.tsx --port 3101
 */
import React from "react";
import { Composition, registerRoot } from "remotion";
import { NatureMissingQA } from "./NatureMissingQA";

const Root: React.FC = () => (
  <Composition
    id="NatureMissingQA"
    component={NatureMissingQA}
    durationInFrames={96}
    fps={24}
    width={1920}
    height={1080}
  />
);

registerRoot(Root);
