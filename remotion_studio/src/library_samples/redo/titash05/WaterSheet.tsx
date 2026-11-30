/**
 * Titash place 05 — the river surface only.
 * Far bank, reflections and ripples belong to other files. The top edge is shoreY.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../../cinematic/core/anim";
import { farX, nearLip, shoreY, waterPoint } from "./geometry";

/** Same wavy far waterline the bank stands on, walked from the right lip back to the left. */
const FAR_STEP = 80;

const farShoreBack = () => {
  const x1 = farX(1);
  const x0 = farX(0);
  const pts: string[] = [];
  for (let x = x1; x > x0 + 0.5; x -= FAR_STEP) {
    pts.push(`${x.toFixed(1)} ${shoreY(x).toFixed(1)}`);
  }
  pts.push(`${x0.toFixed(1)} ${shoreY(x0).toFixed(1)}`);
  return pts.join(" L ");
};

const sheetPath = () => {
  const a = nearLip(0);
  const b = nearLip(1);
  return `M ${a.x} ${a.y} L ${b.x} ${b.y} L ${farShoreBack()} Z`;
};

/** Darker stains between the lips. t = 0 is the near lip, t = 1 the far shore. */
const POOLS = [
  { t: 0.28, u: 0.34, rx: 168, ry: 26, seed: 2 },
  { t: 0.58, u: 0.48, rx: 96, ry: 15, seed: 6 },
  { t: 0.2, u: 0.74, rx: 124, ry: 20, seed: 9 },
] as const;

export const TitashWaterSheet: React.FC<{ f: number }> = ({ f }) => {
  const gid = `tw${React.useId().replace(/:/g, "")}`;
  const d = sheetPath();

  const sheenNear = nearLip(0.35);
  const sheenFarX = farX(0.62);
  const sheenFar = { x: sheenFarX, y: shoreY(sheenFarX) };
  const dx = sheenFar.x - sheenNear.x;
  const dy = sheenFar.y - sheenNear.y;
  const len = Math.hypot(dx, dy) || 1;
  // A small bow, breathing a little, so the gleam is a path and not a ruled stripe.
  const bow = 34 + noise2D("titash-sheen", f * 0.012, 0.4) * 6;
  const qx = (sheenNear.x + sheenFar.x) / 2 + (-dy / len) * bow;
  const qy = (sheenNear.y + sheenFar.y) / 2 + (dx / len) * bow;
  const sheen = `M ${sheenNear.x.toFixed(1)} ${sheenNear.y.toFixed(1)} Q ${qx.toFixed(1)} ${qy.toFixed(1)} ${sheenFar.x.toFixed(1)} ${sheenFar.y.toFixed(1)}`;

  return (
    <g>
      <defs>
        <linearGradient id={`${gid}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d7f4ee" />
          <stop offset="0.5" stopColor="#5eaea8" />
          <stop offset="1" stopColor="#1a5862" />
        </linearGradient>
        <clipPath id={`${gid}-clip`}>
          <path d={d} />
        </clipPath>
        <filter id={`${gid}-sheen`} x="-40%" y="-30%" width="180%" height="160%">
          <feGaussianBlur stdDeviation="7 2.5" />
        </filter>
        <filter id={`${gid}-pool`} x="-30%" y="-80%" width="160%" height="260%">
          <feGaussianBlur stdDeviation="10 4" />
        </filter>
      </defs>
      <path d={d} fill={`url(#${gid}-fill)`} />
      <g clipPath={`url(#${gid}-clip)`}>
        <g filter={`url(#${gid}-pool)`}>
          {POOLS.map((p) => {
            const c = waterPoint(p.t, p.u);
            const jx = (hash(p.seed) - 0.5) * 18 + noise2D("titash-pool", f * 0.01, p.seed) * 4;
            const jy = (hash(p.seed + 1) - 0.5) * 5;
            return <ellipse key={p.seed} cx={c.x + jx} cy={c.y + jy} rx={p.rx} ry={p.ry} fill="#164e56" opacity={0.12} />;
          })}
        </g>
        <path
          d={sheen}
          fill="none"
          stroke="#f4fffc"
          strokeWidth={36}
          opacity={0.16}
          strokeLinecap="round"
          filter={`url(#${gid}-sheen)`}
        />
      </g>
    </g>
  );
};
