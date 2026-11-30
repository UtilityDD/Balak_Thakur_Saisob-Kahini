/**
 * Two ordinary Bengal village dogs for the Ujanchar gali: a sandy-brown one standing and a black-and-white one
 * sitting. Origin on the ground under the body, facing +x (`flip` turns them). About 135 units tall at s = 1.
 * Short natural muzzle, jointed legs, paws flat on the ground, sun from the right. Subtle life only.
 * (Not Bagha, the Episode 2 character.)
 */
import React, { useId } from "react";
import { noise1 } from "../../cinematic/core/anim";

type DogProps = { x: number; y: number; s?: number; flip?: boolean; f: number };

/** a short ear flick now and then */
const flick = (f: number, offset: number) => {
  const t = (f + offset) % 71;
  return t < 7 ? Math.sin((t / 7) * Math.PI) : 0;
};

const Paw: React.FC<{ x: number; fill: string; w?: number }> = ({ x, fill, w = 1 }) => (
  <g transform={`translate(${x}, 0) scale(${w}, 1)`}>
    <path d="M -7 -8 C -2 -11 7 -9 11 -4 Q 13 1 7 1 L -6 1 Q -10 -3 -7 -8 Z" fill={fill} />
    <path d="M 4 -3 L 5 0.5 M 8 -3 L 9.5 0" stroke="#3a2412" strokeWidth={0.9} opacity={0.55} fill="none" strokeLinecap="round" />
  </g>
);

export const SandyVillageDog: React.FC<DogProps> = ({ x, y, s = 1, flip, f }) => {
  const uid = `sd${useId().replace(/:/g, "")}`;
  const breath = 1 + Math.sin(f * 0.21) * 0.012;
  const wag = Math.sin(f * 0.34) * 5 + noise1(f * 0.05, 3) * 4;
  const nod = noise1(f * 0.03, 11) * 2.2;
  /* front leg: elbow, straight forearm, slight bend at the wrist */
  const fore = "M -9 -66 C -9 -52 -8 -46 -6 -40 C -5 -28 -5 -18 -4 -9 L -5 -3 L 6 -3 C 5 -10 4 -14 5 -20 C 6 -30 7 -40 10 -48 C 13 -56 13 -62 11 -68 Z";
  /* hind leg: thigh, stifle forward, hock back, upright lower leg */
  const hind = "M -14 -80 C 8 -78 18 -66 14 -54 C 11 -46 2 -40 -8 -32 C -12 -28 -12 -24 -10 -18 L -8 -3 L -18 -3 C -20 -12 -22 -20 -24 -26 C -24 -32 -18 -38 -14 -44 C -22 -50 -26 -58 -26 -66 C -26 -74 -22 -79 -14 -80 Z";
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -s : s}, ${s})`}>
      <defs>
        <linearGradient id={`${uid}-coat`} gradientUnits="userSpaceOnUse" x1={-20} y1={-104} x2={4} y2={-40}>
          <stop offset="0%" stopColor="#d6a766" />
          <stop offset="55%" stopColor="#c08c4e" />
          <stop offset="100%" stopColor="#9a6a36" />
        </linearGradient>
      </defs>
      <ellipse cx={-10} cy={1} rx={76} ry={9} fill="#3a2a10" opacity={0.32} />
      {/* far legs */}
      <g transform="translate(18, -1)"><path d={fore} fill="#8a5e30" /><Paw x={0} fill="#a87c4a" w={0.9} /></g>
      <g transform="translate(-24, -1)"><path d={hind} fill="#8a5e30" /><Paw x={-12} fill="#a87c4a" w={0.9} /></g>
      {/* sickle tail carried up over the back */}
      <g transform={`rotate(${wag.toFixed(2)}, -56, -76)`}>
        <path d="M -55 -70 C -70 -76 -80 -92 -76 -108 C -73 -120 -62 -124 -53 -118 C -62 -117 -68 -110 -68 -101 C -67 -90 -60 -83 -48 -80 Z" fill="#b68246" />
        <path d="M -74 -108 C -71 -119 -62 -123 -53 -118 C -61 -117 -66 -113 -69 -105 Z" fill="#ecd6ac" />
      </g>
      {/* trunk: deep chest, tucked belly, rounded rump, neck rising to the head */}
      <g transform={`translate(0, -66) scale(1, ${breath.toFixed(4)}) translate(0, 66)`}>
        <path d="M -58 -74 C -52 -86 -36 -87 -18 -83 C -2 -80 12 -85 24 -89 C 32 -96 36 -108 46 -116 L 66 -104 C 62 -92 60 -82 56 -72 C 56 -58 46 -46 30 -44 C 14 -42 4 -48 -10 -54 C -22 -58 -30 -56 -40 -52 C -54 -48 -64 -60 -58 -74 Z" fill={`url(#${uid}-coat)`} />
        {/* pale throat, chest and belly */}
        <path d="M 64 -103 C 60 -92 59 -82 56 -72 C 56 -59 47 -48 33 -45 C 44 -54 46 -66 47 -76 C 50 -88 55 -97 59 -106 Z" fill="#ead2a6" />
        <path d="M 30 -45 C 14 -43 4 -49 -10 -55 C -20 -58 -28 -57 -36 -54 C -22 -62 -8 -60 4 -56 C 14 -52 22 -48 30 -45 Z" fill="#e2c492" opacity={0.85} />
        <path d="M -50 -81 C -36 -86 -22 -82 -8 -80 C 6 -80 16 -85 26 -89" fill="none" stroke="#efca8c" strokeWidth={3.4} strokeLinecap="round" opacity={0.75} />
        <path d="M 22 -82 C 30 -72 30 -62 22 -54" fill="none" stroke="#8a5c2c" strokeWidth={2} strokeLinecap="round" opacity={0.4} />
      </g>
      {/* near legs */}
      <g transform="translate(36, 0)"><path d={fore} fill="#c08c4e" /><path d="M 7 -60 C 8 -48 3 -36 3 -12" fill="none" stroke="#e4bc80" strokeWidth={2.6} strokeLinecap="round" opacity={0.8} /><Paw x={0} fill="#e6caa0" /></g>
      <g transform="translate(-36, 0)"><path d={hind} fill="#bc884a" /><path d="M -2 -75 C 11 -70 14 -60 8 -51" fill="none" stroke="#e4bc80" strokeWidth={2.6} strokeLinecap="round" opacity={0.7} /><path d="M -22 -58 C -18 -48 -10 -44 -2 -45" fill="none" stroke="#8a5c2c" strokeWidth={2} strokeLinecap="round" opacity={0.45} /><Paw x={-12} fill="#e6caa0" /></g>
      {/* head: broad skull, short wedge muzzle, pointed ears */}
      <g transform={`rotate(${nod.toFixed(2)}, 50, -108)`}>
        <path d="M 44 -130 L 41 -151 Q 52 -145 58 -132 Z" fill="#8a5e30" />
        <path d="M 40 -116 C 40 -132 52 -139 64 -135 C 72 -132 74 -126 78 -123 C 84 -121 90 -119 93 -115 C 95 -110 92 -106 87 -105 C 80 -102 72 -99 64 -99 C 50 -100 40 -105 40 -116 Z" fill="#c89456" />
        <path d="M 70 -112 C 77 -115 86 -116 93 -114 C 95 -109 91 -106 86 -105 C 80 -102 72 -99 64 -99 C 66 -104 67 -109 70 -112 Z" fill="#ecd8b2" />
        <path d="M 88 -118 Q 96 -118 95 -112 Q 93 -108 89 -110 Q 86 -114 88 -118 Z" fill="#24160c" />
        <path d="M 91 -107 Q 82 -103 74 -104" fill="none" stroke="#4a2a14" strokeWidth={1.4} strokeLinecap="round" />
        <ellipse cx={68} cy={-122} rx={3.2} ry={2.7} fill="#2a1608" />
        <circle cx={69.2} cy={-123} r={0.9} fill="#fff6e4" />
        <path d="M 62 -127 Q 68 -130 73 -126" fill="none" stroke="#8a5c2c" strokeWidth={1.4} strokeLinecap="round" />
        <g transform={`rotate(${(-flick(f, 17) * 12).toFixed(2)}, 54, -131)`}>
          <path d="M 47 -128 L 51 -155 Q 63 -144 63 -131 Q 55 -127 47 -128 Z" fill="#a8743c" />
          <path d="M 51 -132 L 53 -148 Q 59 -141 59 -133 Z" fill="#d8a888" />
        </g>
      </g>
    </g>
  );
};

export const PiedVillageDog: React.FC<DogProps> = ({ x, y, s = 1, flip, f }) => {
  const breath = 1 + Math.sin(f * 0.19 + 2) * 0.014;
  const sweep = Math.max(0, Math.sin(f * 0.11)) * Math.sin(f * 0.55) * 4;
  const tilt = noise1(f * 0.028, 23) * 3.2;
  const black = "#2e2825";
  const white = "#efe7d8";
  return (
    <g transform={`translate(${x}, ${y}) scale(${flip ? -s : s}, ${s})`}>
      <ellipse cx={-14} cy={1} rx={70} ry={9} fill="#2c2a10" opacity={0.34} />
      {/* tail lying along the ground behind the haunch */}
      <g transform={`rotate(${sweep.toFixed(2)}, -50, -10)`}>
        <path d="M -46 -20 C -64 -16 -80 -12 -90 -4 C -93 1 -86 3 -78 1 C -66 -2 -54 -2 -42 -4 Z" fill={black} />
        <path d="M -78 -10 C -85 -8 -90 -5 -90 -3 C -92 1 -86 3 -79 1 C -76 -2 -76 -6 -78 -10 Z" fill={white} />
      </g>
      {/* far front leg */}
      <g transform="translate(30, -2)">
        <path d="M -8 -62 C -8 -44 -5 -24 -4 -4 L 5 -4 C 5 -24 8 -44 9 -62 Z" fill="#bdb4a4" />
        <Paw x={0} fill="#c8bfae" w={0.9} />
      </g>
      {/* back sloping from the nape down to the seat; upright chest */}
      <g transform={`translate(0, -40) scale(${breath.toFixed(4)}, 1) translate(0, 40)`}>
        <path d="M 6 -110 C -8 -92 -30 -78 -46 -56 C -62 -34 -62 -10 -42 -3 L -8 -4 C 4 -16 12 -34 24 -44 C 36 -54 40 -70 36 -84 C 34 -94 34 -102 36 -110 Z" fill={black} />
        <path d="M 35 -106 C 33 -96 35 -88 37 -80 C 40 -66 34 -52 22 -43 C 16 -38 12 -32 8 -26 C 10 -44 16 -58 18 -70 C 20 -84 20 -96 24 -106 Z" fill={white} />
        <path d="M 4 -106 C -10 -91 -30 -77 -45 -55 C -52 -45 -56 -33 -55 -22" fill="none" stroke="#75685c" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
        {/* white saddle patch */}
        <path d="M -20 -78 C -10 -84 -2 -80 -4 -70 C -8 -60 -20 -62 -28 -58 C -34 -64 -28 -72 -20 -78 Z" fill={white} />
      </g>
      {/* folded hind leg: round thigh on the ground, foot flat in front of it */}
      <path d="M -40 -50 C -20 -58 2 -44 4 -28 C 5 -16 -4 -10 -14 -9 L -30 -3 C -48 -2 -58 -14 -56 -28 C -55 -40 -50 -46 -40 -50 Z" fill="#37302c" />
      <path d="M -40 -50 C -20 -58 2 -44 4 -28" fill="none" stroke="#7c6e62" strokeWidth={2.6} strokeLinecap="round" opacity={0.8} />
      <path d="M -30 -4 C -16 -14 -2 -14 12 -9 L 12 -1 L -28 0 Z" fill="#37302c" />
      <Paw x={12} fill={white} w={1.1} />
      {/* near front leg, straight, with the elbow against the chest */}
      <g transform="translate(18, 0)">
        <path d="M -12 -70 C -14 -58 -12 -50 -7 -44 C -5 -28 -5 -16 -4 -4 L 6 -4 C 5 -18 6 -30 9 -44 C 13 -54 14 -64 10 -72 Z" fill={white} />
        <path d="M -12 -70 C -14 -58 -12 -50 -7 -45 C 0 -48 8 -56 10 -72 Z" fill={black} />
        <path d="M -3 -40 C -2 -28 -2 -16 -1 -8" fill="none" stroke="#c2b7a2" strokeWidth={2} strokeLinecap="round" />
        <Paw x={0} fill={white} />
      </g>
      {/* head */}
      <g transform={`rotate(${tilt.toFixed(2)}, 22, -108)`}>
        <path d="M 14 -131 L 10 -150 Q 22 -145 28 -134 Z" fill="#1c1715" />
        <path d="M 8 -116 C 8 -132 20 -140 33 -136 C 41 -133 43 -127 47 -124 C 53 -122 59 -120 62 -116 C 64 -111 61 -107 56 -106 C 49 -102 41 -99 32 -99 C 18 -100 8 -105 8 -116 Z" fill={black} />
        {/* white blaze and muzzle */}
        <path d="M 30 -136 C 36 -132 38 -126 44 -124 C 52 -122 59 -120 62 -115 C 64 -110 60 -107 55 -106 C 48 -102 40 -99 32 -99 C 36 -106 36 -114 36 -120 C 34 -126 30 -130 30 -136 Z" fill={white} />
        <path d="M 57 -119 Q 65 -119 64 -113 Q 62 -109 58 -111 Q 55 -115 57 -119 Z" fill="#140e0a" />
        <path d="M 60 -108 Q 51 -104 43 -105" fill="none" stroke="#5a4638" strokeWidth={1.4} strokeLinecap="round" />
        <ellipse cx={32} cy={-122} rx={3.4} ry={2.9} fill="#7a4a1c" />
        <circle cx={32.6} cy={-122} r={1.7} fill="#120c06" />
        <circle cx={33.6} cy={-123.2} r={0.9} fill="#fff6e4" />
        <g transform={`rotate(${(-flick(f, 49) * 12).toFixed(2)}, 20, -132)`}>
          <path d="M 12 -128 C 12 -140 15 -149 20 -154 Q 31 -143 30 -131 Q 20 -126 12 -128 Z" fill="#221c19" />
          <path d="M 18 -133 L 20 -146 Q 26 -140 26 -134 Z" fill="#a87868" />
        </g>
        <path d="M 12 -122 C 14 -132 22 -137 30 -136" fill="none" stroke="#75685c" strokeWidth={2} strokeLinecap="round" opacity={0.7} />
      </g>
    </g>
  );
};
