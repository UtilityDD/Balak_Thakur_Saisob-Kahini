/**
 * The riverside hut: the Ujanchar mud, bamboo and khar do-chala house, humble. Fisher-village
 * details around it: a net hung on the veranda, khalui baskets drying against the wall, a short
 * bamboo fence of the little courtyard, a rack of pots and a rolled mat.
 */
import React from "react";
import { hash } from "../../../cinematic/core/anim";
import { LaneHut } from "../UjancharLaneBuild";
import { TITASH } from "./geometry";

const G = TITASH.ground;

const Fence: React.FC<{ x0: number; x1: number; y: number }> = ({ x0, x1, y }) => {
  const n = Math.round((x1 - x0) / 22);
  return (
    <g>
      <ellipse cx={(x0 + x1) / 2} cy={y + 3} rx={(x1 - x0) / 2} ry={4} fill="#241a10" opacity={0.28} />
      {[34, 18].map((h, k) => (
        <path key={k} d={`M ${x0} ${y - h} L ${x1} ${y - h - (k ? 0 : 2)}`} stroke="#9a7a3c" strokeWidth={3.2} strokeLinecap="round" />
      ))}
      {Array.from({ length: n + 1 }, (_, i) => {
        const x = x0 + ((x1 - x0) * i) / n;
        const h = 46 + hash(i * 3 + 1) * 12;
        return (
          <g key={i}>
            <path d={`M ${x - 2.4} ${y} L ${x - 1.8} ${y - h} L ${x + 1.8} ${y - h} L ${x + 2.6} ${y} Z`} fill={i % 2 ? "#b8944e" : "#a4803e"} />
            <path d={`M ${x - 2} ${y - h * 0.5} h 4`} stroke="#5a4020" strokeWidth={1.4} />
            <path d={`M ${x - 1.6} ${y - h} h 3.2`} stroke="#3a2610" strokeWidth={1.4} />
          </g>
        );
      })}
      {/* jute ties */}
      {Array.from({ length: n + 1 }, (_, i) => (
        <path key={i} d={`M ${x0 + ((x1 - x0) * i) / n - 3} ${y - 34} h 6 M ${x0 + ((x1 - x0) * i) / n - 3} ${y - 18} h 6`} stroke="#7a5a28" strokeWidth={1.4} />
      ))}
    </g>
  );
};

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
    {/* net hung from the veranda beam, left of the door */}
    <g>
      <path d="M 306 748 Q 346 792 392 752" fill="none" stroke="#6a5a3c" strokeWidth={2.4} />
      {Array.from({ length: 8 }, (_, i) => {
        const x = 308 + i * 11.5;
        const sag = 36 + Math.sin(i * 0.5) * 6;
        return <path key={i} d={`M ${x} ${750 + Math.sin(((i + 0.5) / 8) * Math.PI) * 24} L ${x + (i % 2 ? 1 : -1)} ${750 + sag + 30 - i * 1.2}`} stroke="#6a5a3c" strokeWidth={1} opacity={0.85} />;
      })}
      {[10, 22, 34, 46].map((o) => (
        <path key={o} d={`M 308 ${750 + o * 0.9} Q 348 ${770 + o * 1.1} 392 ${751 + o * 0.9}`} fill="none" stroke="#6a5a3c" strokeWidth={0.9} opacity={0.8} />
      ))}
      {[316, 336, 356, 376].map((x, i) => (
        <ellipse key={x} cx={x} cy={766 + (i === 1 || i === 2 ? 14 : 4)} rx={4} ry={2.4} fill={i % 2 ? "#e8e0c8" : "#c85a3a"} />
      ))}
    </g>
    {/* a rolled mat leaning against the wall and baskets set to dry beside the door */}
    <g transform={`translate(644, ${G})`}>
      <path d="M -6 0 L -4 -66 L 7 -66 L 9 0 Z" fill="#c9a45e" />
      <path d="M -5 -22 h 13 M -5 -44 h 12" stroke="#8d6a30" strokeWidth={1.6} />
      <ellipse cx={1} cy={-66} rx={5.6} ry={2} fill="#8d6a30" />
    </g>
    <g transform={`translate(262, ${G})`}>
      <path d="M -20 0 C -16 -26 -8 -44 0 -52 C 8 -44 16 -26 20 0 Z" fill="#b8944e" />
      {[-12, -4, 6, 14].map((dx) => (
        <path key={dx} d={`M ${dx * 0.2} -50 L ${dx * 1.6} 0`} stroke="#6a4a1c" strokeWidth={1} opacity={0.6} />
      ))}
      <ellipse cx={0} cy={0} rx={20} ry={4} fill="#3a2410" opacity={0.5} />
    </g>
    <Fence x0={676} x1={774} y={G + 6} />
    <g transform={`translate(560, ${G})`}>
      <ellipse cx={0} cy={2} rx={18} ry={6} fill="#2a1c10" opacity={0.28} />
      <path d="M -14 0 C -16 -22 -8 -28 0 -28 C 8 -28 16 -22 14 0 Z" fill="#a85a32" />
      <path d="M -8 -6 C -6 -16 6 -16 8 -6" fill="none" stroke="#6a3018" strokeWidth={2} />
      <ellipse cx={22} cy={4} rx={12} ry={5} fill="#2a1c10" opacity={0.22} />
      <path d="M 12 2 C 10 -14 18 -18 24 -16 C 30 -14 34 -6 32 2 Z" fill="#c46a38" />
    </g>
  </g>
);
