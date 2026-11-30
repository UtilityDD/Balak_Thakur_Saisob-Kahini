/** Short uneven grass and pebbles where a plinth meets the yard, so a house never sits on a ruled line. */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../cinematic/core/anim";

export const YardEdge: React.FC<{ y: number; x0: number; x1: number; f?: number; gap?: [number, number] }> = ({ y, x0, x1, f = 0, gap }) => {
  const clumps = Math.round((x1 - x0) / 26);
  return (
    <g>
      {Array.from({ length: clumps }, (_, i) => {
        const x = x0 + (i + hash(i * 7) * 0.9) * 26;
        // keep the doorstep trodden bare
        if (gap && x > gap[0] && x < gap[1]) return null;
        if (hash(i * 11 + 3) < 0.18) return null;
        const tall = 7 + hash(i * 5) * 15;
        const base = y + (hash(i * 13) - 0.5) * 9;
        const lean = noise2D("yard-edge", f * 0.04, i * 0.37) * 1.6;
        return (
          <g key={i}>
            <ellipse cx={x} cy={base + 1} rx={13 + hash(i) * 8} ry={3.6} fill="#6f9a44" />
            {[-2, -1, 0, 1, 2].map((k) => (
              <path
                key={k}
                d={`M ${x + k * 3.4} ${base + 2} Q ${x + k * 4.6 + lean} ${base - tall * 0.55} ${x + k * 7 + lean * 2} ${base - tall * (1 - Math.abs(k) * 0.24)}`}
                stroke={(i + k) % 3 === 0 ? "#92bb5c" : (i + k) % 2 === 0 ? "#6f9a40" : "#587f32"}
                strokeWidth={2.1}
                strokeLinecap="round"
                fill="none"
              />
            ))}
            {hash(i * 17) > 0.8 && <ellipse cx={x + 17} cy={base + 3} rx={4.5} ry={2.8} fill="#a8926c" />}
          </g>
        );
      })}
    </g>
  );
};
