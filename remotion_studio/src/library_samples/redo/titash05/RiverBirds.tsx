/**
 * পানকৌড়ি on the Titash: one swimming, one drying its wings on a bamboo
 * pole stuck in the pankori. Reuses the pond bird art.
 */
import React from "react";
import { Pankouri } from "../VedicPondBirds";
import { nearLip, uAt, waterPoint } from "./geometry";

export const TitashRiverBirds: React.FC<{ f: number }> = ({ f }) => {
  const swim = waterPoint(0.42, 0.22);
  const swim2 = waterPoint(0.55, 0.78);
  const poleX = 640;
  const lip = nearLip(uAt(poleX));
  const poleTop = lip.y - 70;
  const flap = 18 + Math.sin(f * 0.08) * 6;
  return (
    <g>
      <Pankouri x={swim.x} y={swim.y + 4} s={1.15} f={f} phase={0.2} />
      <Pankouri x={swim2.x} y={swim2.y + 2} s={0.9} f={f} phase={0.7} />
      {/* bamboo pole in the mud */}
      <g>
        <ellipse cx={poleX} cy={lip.y + 8} rx={10} ry={4} fill="#1a1410" opacity={0.35} />
        <path d={`M ${poleX - 2} ${lip.y + 10} L ${poleX} ${poleTop}`} stroke="#c2a15a" strokeWidth={5} strokeLinecap="round" />
        <path d={`M ${poleX + 1} ${lip.y + 6} L ${poleX + 2} ${poleTop + 8}`} stroke="#a88448" strokeWidth={2} opacity={0.7} />
        {/* perched পানকৌড়ি drying wings */}
        <g transform={`translate(${poleX}, ${poleTop + 6})`}>
          <ellipse cx={0} cy={4} rx={10} ry={5} fill="#1c2428" />
          <path d="M -2 0 L -4 -28" stroke="#1a2226" strokeWidth={3.2} strokeLinecap="round" />
          <ellipse cx={-5} cy={-32} rx={5} ry={3.6} fill="#1c2428" />
          <path d="M -9 -33 L -20 -31 L -9 -29 Z" fill="#c9a258" />
          <circle cx={-6} cy={-33} r={1} fill="#8fe0c0" />
          <path d={`M 2 0 C ${20 + flap * 0.2} ${-18} ${34 + flap * 0.3} ${-8} ${28} 6 Z`} fill="#2a3438" />
          <path d={`M -6 2 C ${-22 - flap * 0.15} ${-16} ${-36 - flap * 0.2} ${-4} ${-26} 8 Z`} fill="#202a2c" />
        </g>
      </g>
    </g>
  );
};
