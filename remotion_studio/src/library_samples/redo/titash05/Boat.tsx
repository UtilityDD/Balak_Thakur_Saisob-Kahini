/**
 * Gayali/dingi country nouka, broadside, afloat. Raised curved গলুই at both ends, planked hull,
 * woven-mat ছই over the middle, bamboo লগি leaning at the stern, an oar, a mooring rope to the
 * bank post. The waterline is y=0 in local space: nothing is drawn below it except the reflection
 * and ripple rings. It rocks a degree or two and bobs a pixel or two.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { nearLip, TITASH, uAt } from "./geometry";

export const BOAT_SCALE = 1.15;
export const boatWaterline = () => nearLip(uAt(TITASH.boatX)).y - 40;
/** world position of the bow rope eye */
export const bowEye = () => ({ x: TITASH.boatX - 262 * BOAT_SCALE, y: boatWaterline() - 69 * BOAT_SCALE });
export const mooringPost = () => ({ x: TITASH.landingX - 20, y: nearLip(uAt(TITASH.landingX - 20)).y + 6 });

const HULL =
  "M -292 -96 C -286 -62 -256 -36 -176 -31 C -70 -25 70 -25 176 -31 C 250 -36 280 -58 288 -84 " +
  "C 292 -44 262 -10 214 3 L -226 3 C -268 -10 -296 -50 -292 -96 Z";

export const TitashBoat: React.FC<{ f: number }> = ({ f }) => {
  const gid = `bt${React.useId().replace(/:/g, "")}`;
  const wl = boatWaterline();
  const lip = nearLip(uAt(TITASH.boatX));
  const rock = noise2D("boat", f * 0.03, 1) * 0.5;
  const bob = Math.sin(f * 0.13) * 1.3 + noise2D("boatb", f * 0.05, 3) * 1.1;
  const s = BOAT_SCALE;
  const eye = bowEye();
  const post = mooringPost();
  const postTop = { x: post.x, y: post.y - 58 };
  return (
    <g>
      <defs>
        <clipPath id={`${gid}-w`}>
          <rect x={TITASH.boatX - 420} y={wl + 1} width={840} height={lip.y - 26 - wl} />
        </clipPath>
        <filter id={`${gid}-b`} x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="2.2 1.4" />
        </filter>
        <pattern id={`${gid}-mat`} width="14" height="10" patternUnits="userSpaceOnUse">
          <rect width="14" height="10" fill="#c9a45e" />
          <path d="M0 5 H14 M7 0 V5 M0 10 V5" stroke="#8d6a30" strokeWidth="1.3" opacity={0.7} />
          <path d="M3 2 H10 M10 7 H14" stroke="#e8cf8c" strokeWidth="1" opacity={0.6} />
        </pattern>
      </defs>
      {/* reflection: dark hull and a pale smear of the mat roof, rippled */}
      <g clipPath={`url(#${gid}-w)`} opacity={0.42} filter={`url(#${gid}-b)`}>
        <g transform={`translate(${TITASH.boatX} ${wl}) scale(${s} ${-0.5 * s})`}>
          <path d={HULL} fill="#2a1a10" transform={`skewX(${(Math.sin(f * 0.2) * 3).toFixed(1)})`} />
          <path d="M -112 -32 C -108 -90 -60 -104 10 -104 C 80 -104 128 -88 132 -32 Z" fill="#8a7040" />
        </g>
      </g>
      {/* dark water shadow tight under the hull */}
      <ellipse cx={TITASH.boatX} cy={wl + 4} rx={300 * s} ry={7} fill="#0c2428" opacity={0.5} />
      <g transform={`translate(${TITASH.boatX} ${(wl + bob).toFixed(2)}) rotate(${rock.toFixed(2)}) scale(${s})`}>
        {/* lagi pole, behind the roof, leaning from the stern */}
        <path d="M 236 -30 L 322 -226" stroke="#a88a48" strokeWidth={6} strokeLinecap="round" />
        {[-190, -150, -112, -72].map((k) => (
          <path key={k} d={`M ${236 + ((k + 30) / -196) * 86 - 4} ${k} l 8 0`} stroke="#5a4020" strokeWidth={2} />
        ))}
        {/* hull */}
        <path d={HULL} fill="#4a2e1a" />
        <path d="M -288 -90 C -280 -60 -252 -40 -176 -35 C -70 -29 70 -29 176 -35 C 246 -40 274 -60 282 -80 C 276 -50 246 -32 176 -27 C 70 -21 -70 -21 -176 -27 C -250 -32 -282 -56 -288 -90 Z" fill="#8a5a30" />
        {/* planks */}
        {[-12, -2].map((o, i) => (
          <path key={i} d={`M -262 ${o - 22 + i * 2} C -150 ${o - 8} 150 ${o - 8} 258 ${o - 22 + i * 2}`} fill="none" stroke="#2a180c" strokeWidth={1.6} opacity={0.65} />
        ))}
        {[-210, -130, -50, 40, 120, 200].map((x) => (
          <path key={x} d={`M ${x} -26 l 1 26`} stroke="#2a180c" strokeWidth={1} opacity={0.35} />
        ))}
        {/* tarred waterline band */}
        <path d="M -226 3 L 214 3 L 210 -6 L -222 -6 Z" fill="#1c120a" opacity={0.7} />
        {/* gunwale rail */}
        <path d="M -290 -92 C -282 -58 -254 -38 -176 -33 C -70 -27 70 -27 176 -33 C 250 -38 280 -58 286 -82" fill="none" stroke="#d8bc86" strokeWidth={3.4} strokeLinecap="round" />
        {/* গলুই tips: carved knobs, a bit of lashing */}
        <path d="M -292 -96 q -6 -14 4 -24 q 6 12 -2 22 Z" fill="#6a4426" />
        <path d="M 288 -84 q 8 -14 -2 -24 q -8 12 0 22 Z" fill="#6a4426" />
        <path d="M -283 -78 l 8 6 M -280 -70 l 8 6" stroke="#d6b66a" strokeWidth={2} strokeLinecap="round" />
        <circle cx={-262} cy={-69} r={3.2} fill="#1a0e06" />
        {/* ছই: woven mat arch over the middle, bamboo hoops, dark open end */}
        <path d="M -116 -30 C -112 -92 -62 -108 12 -108 C 84 -108 134 -92 138 -30 Z" fill={`url(#${gid}-mat)`} />
        <path d="M -116 -30 C -112 -92 -62 -108 12 -108 C 84 -108 134 -92 138 -30" fill="none" stroke="#6a4a20" strokeWidth={3} />
        <path d="M -116 -30 C -112 -62 -90 -84 -62 -92 L -62 -30 Z" fill="#2a1a0c" opacity={0.78} />
        <path d="M 40 -106 C 90 -104 132 -88 136 -34" fill="none" stroke="#3a2610" strokeWidth={10} opacity={0.18} />
        {[-62, -16, 30, 76, 118].map((x) => (
          <path key={x} d={`M ${x} -31 Q ${x - 2} -72 ${x + 4} -104`} fill="none" stroke="#5a3e1a" strokeWidth={2.4} opacity={0.75} />
        ))}
        <path d="M -96 -88 C -40 -112 80 -112 128 -80" fill="none" stroke="#f0d890" strokeWidth={2} opacity={0.5} />
        <path d="M 12 -108 v 6 M 8 -108 l 8 6" stroke="#8a6a38" strokeWidth={2} />
        {/* oar over the stern quarter, blade in the water */}
        <path d="M 168 -48 L 262 8" stroke="#b8935a" strokeWidth={5} strokeLinecap="round" />
        <path d="M 252 2 q 18 -2 24 10 q -12 10 -28 -2 Z" fill="#a37a44" />
        <circle cx={168} cy={-48} r={5} fill="#3a2410" />
        {/* coiled rope and a small pot aboard */}
        <ellipse cx={-92} cy={-34} rx={13} ry={5} fill="none" stroke="#7a5230" strokeWidth={2.4} />
        <path d="M 152 -33 c -2 -14 20 -14 18 0 z" fill="#a85a32" />
      </g>
      {/* rope from the bow eye to the bank post, a little slack */}
      <path
        d={`M ${eye.x.toFixed(1)} ${(eye.y + bob).toFixed(1)} Q ${((eye.x + postTop.x) / 2).toFixed(1)} ${(Math.max(eye.y, postTop.y) + 30).toFixed(1)} ${postTop.x} ${postTop.y}`}
        fill="none"
        stroke="#5a3a1c"
        strokeWidth={5}
        strokeLinecap="round"
      />
      {/* ripple rings that spread from the hull, and a bow and stern wake */}
      {[0, 1, 2].map((k) => {
        const t = (f * 0.012 + k / 3) % 1;
        return (
          <ellipse
            key={k}
            cx={TITASH.boatX + (k - 1) * 18}
            cy={wl + 6}
            rx={(290 + t * 70) * s}
            ry={7 + t * 6}
            fill="none"
            stroke="#e8fbf6"
            strokeWidth={1.8}
            opacity={0.6 * (1 - t)}
          />
        );
      })}
      <path d={`M ${TITASH.boatX - 250 * s} ${wl + 2} q 14 6 40 2 M ${TITASH.boatX + 200 * s} ${wl + 3} q 30 6 60 0`} fill="none" stroke="#f4fffb" strokeWidth={2.2} opacity={0.65} strokeLinecap="round" />
    </g>
  );
};
