import React from "react";
import { GhibliWaterLight } from "./DepthKit";

export const SoftContact: React.FC<{ x: number; y: number; rx?: number; ry?: number }> = ({ x, y, rx = 70, ry = 14 }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#1e2a12" opacity={0.22} />
);

export const BankLip: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <path d={`M ${x} ${y} C ${x + w * 0.3} ${y - 8}, ${x + w * 0.7} ${y + 6}, ${x + w} ${y}`} stroke="#4a6a32" strokeWidth={6} fill="none" opacity={0.45} />
);

export const DappleFloor: React.FC<{ x: number; y: number; w: number; h: number; f: number }> = ({ x, y, w, h, f }) => (
  <GhibliWaterLight region={{ x, y, w, h }} lifeF={f} intensity={0.2} color="#fff6d0" fade="none" />
);
