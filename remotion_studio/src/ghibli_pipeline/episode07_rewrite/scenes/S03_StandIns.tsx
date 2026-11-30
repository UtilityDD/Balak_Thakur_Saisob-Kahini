import React from "react";
import { CAST, FACE_LOOKS, type CastEntry } from "../../../cinematic/rig/cast";
import type { Lighting, PuppetProps } from "../../../cinematic/rig/Puppet";
import { Ep07Inspector, Ep07Person, EP07_CAST } from "../Ep07Cast";

/**
 * S03_StandIns: Scene 03's people. Labababu, the Inspector (with shoes), the pandits and Students 1 to 3 are the REAL
 * Ep07Cast.tsx entries. Only the messenger who brings the notice is a stand-in (listenerA re-tinted; there is no Ep07 cast
 * entry for him). Every use goes through `S03StandIn`, so a real messenger swaps in one place.
 */

const RUNNER: CastEntry = {
  ...CAST.listenerA,
  id: "s03Runner",
  top: "#c8b890",
  topLight: "#e0d3ae",
  topShade: "#a09068",
  seed: 357,
  look: FACE_LOOKS.listenerA,
};

export const S03_CAST = {
  labababu: EP07_CAST.labababu,
  inspector: EP07_CAST.inspector,
  pandit1: EP07_CAST.panditB,
  pandit2: EP07_CAST.panditA,
  runner: RUNNER,
  s1: EP07_CAST.student1,
  s2: EP07_CAST.student2,
  s3: EP07_CAST.student3,
} satisfies Record<string, CastEntry>;

export type S03CastId = keyof typeof S03_CAST;

export const S03StandIn: React.FC<Omit<PuppetProps, "cast"> & { who: S03CastId; shadow?: boolean; shoes?: boolean }> = ({ who, shoes = true, ...rest }) =>
  who === "inspector" ? <Ep07Inspector {...rest} shoes={shoes} /> : <Ep07Person cast={S03_CAST[who]} {...rest} />;

/** The shed is lit from the upper left through the banyan canopy: soft, slightly dim and warm. */
export const S03_LIGHT: Lighting = { keySide: -1, rim: "#ffe2a6", rimStrength: 0.4, rimSide: -1, brightness: 0.99 };
export const S03_LIGHT_NIGHT: Lighting = { keySide: 1, rim: "#ffb860", rimStrength: 0.75, rimSide: 1, brightness: 0.82 };
