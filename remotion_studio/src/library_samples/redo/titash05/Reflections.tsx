/**
 * Reflections on the Titash. Far palms and the far hut drop broken vertical
 * strokes from the far waterline. The country boat leaves a faint hull,
 * split in two, in the river above the real boat.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { shoreY, TITASH } from "./geometry";

const DASH = 16;
const GAP = 9;

export const TitashReflections: React.FC<{ f: number }> = ({ f }) => {
  const hutStrokes = 4;
  const hutY = shoreY(TITASH.farHutX) + 6;
  const boatX = TITASH.boat.x;
  const boatY = 760;

  return (
    <g>
      {TITASH.farPalms.map((palm) => {
        const y0 = shoreY(palm.x) + 6;
        return (
          <g key={palm.x}>
            {Array.from({ length: 6 }, (_, i) => {
              const y = y0 + i * (DASH + GAP);
              const x = palm.x + noise2D("refl-palm", f * 0.05, i) * 5;
              const opacity = 0.58 + (0.12 - 0.58) * (i / 5);
              return (
                <path
                  key={i}
                  d={`M ${x.toFixed(2)} ${y.toFixed(2)} L ${x.toFixed(2)} ${(y + DASH).toFixed(2)}`}
                  fill="none"
                  stroke="#e7fff8"
                  strokeWidth={22}
                  strokeLinecap="round"
                  opacity={opacity}
                />
              );
            })}
          </g>
        );
      })}
      {Array.from({ length: hutStrokes }, (_, i) => {
        const y = hutY + i * (DASH + GAP);
        const x = TITASH.farHutX + noise2D("refl-hut", f * 0.05, i) * 5;
        const opacity = 0.32 + (0.06 - 0.32) * (i / (hutStrokes - 1));
        return (
          <path
            key={`hut-${i}`}
            d={`M ${x.toFixed(2)} ${y.toFixed(2)} L ${x.toFixed(2)} ${(y + DASH).toFixed(2)}`}
            fill="none"
            stroke="#c4a06a"
            strokeWidth={16}
            strokeLinecap="round"
            opacity={opacity}
          />
        );
      })}
      <g fill="#c4a06a" opacity={0.18}>
        <path
          d={`M ${boatX - 60} ${boatY + 6} C ${boatX - 46} ${boatY - 14} ${boatX - 22} ${boatY - 18} ${boatX - 8} ${boatY - 2} C ${boatX - 18} ${boatY + 10} ${boatX - 40} ${boatY + 18} ${boatX - 60} ${boatY + 6} Z`}
        />
        <path
          d={`M ${boatX + 12} ${boatY} C ${boatX + 28} ${boatY - 16} ${boatX + 50} ${boatY - 12} ${boatX + 60} ${boatY + 8} C ${boatX + 44} ${boatY + 18} ${boatX + 22} ${boatY + 14} ${boatX + 12} ${boatY} Z`}
        />
      </g>
    </g>
  );
};
