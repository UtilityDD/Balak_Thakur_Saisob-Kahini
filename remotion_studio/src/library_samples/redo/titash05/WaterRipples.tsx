/**
 * Titash ripples. Eighteen short arcs on the shared water grid.
 * Length, stroke and crest shrink toward the far shore (t → 1).
 * Each arc covers a fraction of one depth line. None crosses the river.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../../cinematic/core/anim";
import { waterPoint } from "./geometry";

const n1 = (v: number) => Math.round(v * 10) / 10;

/** One quadratic crest. The middle sits `amp` px above the chord (screen up). */
const arc = (x0: number, y0: number, x1: number, y1: number, amp: number) =>
  `M ${n1(x0)} ${n1(y0)} Q ${n1((x0 + x1) / 2)} ${n1((y0 + y1) / 2 - amp)} ${n1(x1)} ${n1(y1)}`;

export const TitashRipples: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {Array.from({ length: 18 }, (_, i) => {
      const t = 1 - Math.pow(1 - (i + 1) / 18, 1.55);
      const u0 = hash(i * 5 + 2) * 0.72;
      const span = Math.min(0.98 - u0, 0.1 + hash(i * 3 + 1) * (0.22 * (1 - t) + 0.05));
      const p0 = waterPoint(t, u0);
      const p1 = waterPoint(t, u0 + span);
      const drift = noise2D("titash-rip", f * 0.045, i) * (7 * (1 - t) + 1);
      const amp = (1 - t) * 5 + 0.6;
      const near = 1 - t;
      const crest = arc(p0.x, p0.y + drift, p1.x, p1.y + drift, amp);
      const trough = arc(p0.x, p0.y + drift + 4, p1.x, p1.y + drift + 4, amp);
      return (
        <g key={i}>
          <path
            d={trough}
            fill="none"
            stroke="#143e44"
            strokeWidth={near * 1.6 + 0.6}
            opacity={0.22 + near * 0.2}
            strokeLinecap="round"
          />
          <path
            d={crest}
            fill="none"
            stroke="#f4fffc"
            strokeWidth={near * 2.8 + 0.9}
            opacity={0.35 + near * 0.4}
            strokeLinecap="round"
          />
        </g>
      );
    })}
  </g>
);
