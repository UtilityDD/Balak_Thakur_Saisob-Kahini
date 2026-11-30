/**
 * The riverside hut. Same mud and thatch house as the Ujanchar lane, at a humble size.
 */
import React from "react";
import { LaneHut } from "../UjancharLaneBuild";
import { TITASH } from "./geometry";

const G = TITASH.ground;

export const TitashBankHut: React.FC = () => (
  <g>
    <LaneHut
      x={390}
      y={G}
      w={280}
      wallH={200}
      doorH={156}
      door={-8}
      windows={[-72]}
      end="right"
      seed={5}
      roofKind="khar"
      wallKind="mud"
    />
    <g transform={`translate(560, ${G})`}>
      <ellipse cx={0} cy={2} rx={18} ry={6} fill="#2a1c10" opacity={0.28} />
      <path d="M -14 0 C -16 -22 -8 -28 0 -28 C 8 -28 16 -22 14 0 Z" fill="#a85a32" />
      <path d="M -8 -6 C -6 -16 6 -16 8 -6" fill="none" stroke="#6a3018" strokeWidth={2} />
      <ellipse cx={22} cy={4} rx={12} ry={5} fill="#2a1c10" opacity={0.22} />
      <path d="M 12 2 C 10 -14 18 -18 24 -16 C 30 -14 34 -6 32 2 Z" fill="#c46a38" />
    </g>
  </g>
);
