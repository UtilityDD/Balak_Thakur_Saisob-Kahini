/**
 * The Titash surface. Pale at the far shore, deep at the near lip.
 * The grass of the near bank is drawn later and covers the hard edge.
 */
import React from "react";
import { farX, nearLip, shoreY, waterPath } from "./geometry";

export const TitashWaterSheet: React.FC<{ f: number }> = () => {
  const gid = `tw${React.useId().replace(/:/g, "")}`;
  const d = waterPath();
  const mud: string[] = [];
  for (let x = farX(0); x <= farX(1); x += 70) mud.push(`${x.toFixed(1)} ${(shoreY(x) + 26).toFixed(1)}`);
  const mudBack: string[] = [];
  for (let x = farX(1); x >= farX(0); x -= 70) mudBack.push(`${x.toFixed(1)} ${shoreY(x).toFixed(1)}`);
  const mudBand = `M ${mud[0]} L ${mud.slice(1).join(" L ")} L ${mudBack.join(" L ")} Z`;

  const lipA = nearLip(0);
  const lipB = nearLip(1);

  return (
    <g>
      <defs>
        <linearGradient id={`${gid}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d5f3ec" />
          <stop offset="0.38" stopColor="#5eaaa4" />
          <stop offset="0.78" stopColor="#2a5a58" />
          <stop offset="1" stopColor="#3a4030" />
        </linearGradient>
        <linearGradient id={`${gid}-pank`} x1={lipA.x} y1={lipA.y - 40} x2={lipA.x} y2={lipA.y + 20} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#5a4830" stopOpacity="0" />
          <stop offset="0.55" stopColor="#6a5234" stopOpacity="0.35" />
          <stop offset="1" stopColor="#4a3824" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`${gid}-deep`} x1={lipA.x} y1={lipA.y - 80} x2={lipB.x} y2={lipB.y} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0e333c" stopOpacity="0" />
          <stop offset="1" stopColor="#0c2c34" stopOpacity="0.45" />
        </linearGradient>
        <clipPath id={`${gid}-clip`}>
          <path d={d} />
        </clipPath>
        <filter id={`${gid}-soft`} x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="8 3" />
        </filter>
      </defs>
      <path d={d} fill={`url(#${gid}-fill)`} />
      <g clipPath={`url(#${gid}-clip)`}>
        <path d={mudBand} fill="#3d4a32" opacity={0.28} filter={`url(#${gid}-soft)`} />
        <path d={d} fill={`url(#${gid}-deep)`} />
        {/* shallow muddy water against the pankori */}
        <path d={d} fill={`url(#${gid}-pank)`} />
      </g>
    </g>
  );
};
