import React from "react";
import { GhibliAtmosphericHaze, GhibliBirdFlock } from "./DepthKit";

export const SampleBirds: React.FC<{ f: number; from?: { x: number; y: number }; to?: { x: number; y: number } }> = ({
  f,
  from = { x: -80, y: 220 },
  to = { x: 2100, y: 180 },
}) => <GhibliBirdFlock f={f} start={0} dur={96} from={from} to={to} count={7} formation="loose" loop s={0.85} lifeF={f} />;

export const SampleSunShafts: React.FC<{ f: number }> = ({ f }) => (
  <g opacity={0.55 + 0.08 * Math.sin(f * 0.04)}>
    <path d="M 1480 40 L 900 980 L 1040 980 Z" fill="#fff4c8" opacity={0.12} />
    <path d="M 1600 20 L 1180 980 L 1320 980 Z" fill="#ffe7a8" opacity={0.09} />
  </g>
);

export const SampleMotes: React.FC<{ f: number }> = ({ f }) => <GhibliAtmosphericHaze f={f} intensity={0.85} />;
