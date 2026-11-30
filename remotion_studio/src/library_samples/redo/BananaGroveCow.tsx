/**
 * The grove's gentle Bengali cow, standing: the same fawn hide with brown and white patches as the series cow,
 * redrawn with one flowing back-hump-neck line, a long dewlap, jointed legs on cloven hooves, a small udder,
 * leaf ears, short curved horns and a soft lashed eye. (x, y) is the ground under the barrel; she faces +x.
 * Hooves never move: only breathing, cud chewing, a slow head drift, blinks, ear flicks and the tail. No bell.
 */
import React, { useId } from "react";
import { blink, hash, noise1 } from "../../cinematic/core/anim";

const BODY =
  "M -124 -160 C -116 -176 -96 -181 -78 -175 C -48 -165 -12 -163 20 -171 C 34 -176 40 -197 60 -201 C 77 -203 82 -188 94 -187 C 112 -189 130 -210 152 -222 L 180 -196 C 166 -182 154 -164 145 -145 C 137 -126 128 -108 112 -96 C 100 -86 80 -81 58 -80 C 26 -66 -26 -66 -58 -82 C -72 -89 -86 -95 -100 -93 C -118 -100 -132 -130 -124 -160 Z";

const DEWLAP =
  "M 180 -194 C 172 -172 167 -150 157 -128 C 150 -108 140 -86 124 -75 C 112 -68 103 -77 105 -90 C 118 -104 132 -124 140 -147 C 150 -168 160 -186 170 -198 Z";

const FORE =
  "M 48 -116 C 52 -94 61 -74 63 -56 C 62 -50 61 -47 63 -43 L 66 -16 C 64 -12 63 -10 64 -7 L 79 -7 C 78 -11 77 -13 77 -16 L 78 -43 C 82 -48 82 -54 80 -59 C 84 -80 96 -96 100 -118 Z";

const HIND =
  "M -120 -138 C -130 -112 -121 -90 -110 -69 C -113 -61 -117 -54 -111 -47 L -104 -16 C -106 -12 -106 -10 -105 -7 L -89 -7 C -91 -11 -92 -13 -92 -16 L -94 -45 C -90 -56 -83 -62 -77 -70 C -63 -86 -52 -104 -56 -130 Z";

/** head in its own frame: poll at (0, 0), the face running along +x */
const HEAD =
  "M -12 -8 C -2 -20 20 -21 38 -15 C 52 -11 68 -12 80 -9 C 94 -6 101 4 99 15 C 97 26 86 30 76 27 C 70 26 66 23 62 22 C 48 21 40 28 24 32 C 6 35 -12 26 -17 12 Z";

const HoofShape: React.FC<{ x: number }> = ({ x }) => (
  <g transform={`translate(${x}, 0)`}>
    <path d="M -8 -8.5 L 8 -8.5 C 11 -5 13 -2 13 0 L -9 0 C -9 -3 -9 -6 -8 -8.5 Z" fill="#33251a" />
    <path d="M 4 -8 L 6 0" stroke="#15100a" strokeWidth={1.6} />
    <path d="M -7 -8 L 7 -8" stroke="#8a745c" strokeWidth={1.4} opacity={0.8} />
  </g>
);

const LegPair: React.FC<{ far?: boolean; uid: string }> = ({ far, uid }) => (
  <g>
    <path d={HIND} fill={far ? "#6c5441" : `url(#${uid}-leg)`} />
    <HoofShape x={-98} />
    <path d={FORE} fill={far ? "#6c5441" : `url(#${uid}-leg)`} />
    <HoofShape x={71} />
    {!far && (
      <g fill="none" strokeLinecap="round">
        <path d="M 72 -100 C 74 -80 75 -66 74 -56 M 73 -42 L 73 -18" stroke="#d6c0a0" strokeWidth={3.2} opacity={0.55} />
        <path d="M -84 -108 C -84 -92 -90 -76 -101 -66 M -102 -44 L -98 -18" stroke="#d6c0a0" strokeWidth={3.2} opacity={0.5} />
        <path d="M 63 -52 Q 71 -47 80 -53 M -112 -54 Q -104 -56 -97 -50" stroke="#4a3527" strokeWidth={1.4} opacity={0.6} />
      </g>
    )}
  </g>
);

export const GroveCow: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 7 }) => {
  const uid = `gc${useId().replace(/:/g, "")}`;
  const breath = Math.sin((2 * Math.PI * f) / 104 + 0.9 * noise1(f / 90, seed));
  const nod = noise1(f * 0.018, seed + 3) * 1.8;
  const chew = (0.5 - 0.5 * Math.cos((2 * Math.PI * f) / 20)) * 2.2;
  const lid = blink(f, seed + 4);
  const tail = Math.sin(f * 0.06) * 2.6 + noise1(f * 0.025, seed + 9) * 2.4;
  const flickAt = (f + 11) % 64;
  const flick = flickAt < 9 ? Math.sin((Math.PI * flickAt) / 9) * 16 : 0;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${uid}-hide`} gradientUnits="userSpaceOnUse" x1={0} y1={-205} x2={0} y2={-66}>
          <stop offset="0%" stopColor="#e2ceac" />
          <stop offset="46%" stopColor="#c3a47f" />
          <stop offset="100%" stopColor="#80634a" />
        </linearGradient>
        <linearGradient id={`${uid}-leg`} gradientUnits="userSpaceOnUse" x1={0} y1={-120} x2={0} y2={0}>
          <stop offset="0%" stopColor="#a98a69" />
          <stop offset="55%" stopColor="#a48667" />
          <stop offset="100%" stopColor="#cbb597" />
        </linearGradient>
        <radialGradient id={`${uid}-soft`}>
          <stop offset="0%" stopColor="#8a5c38" stopOpacity={0.95} />
          <stop offset="66%" stopColor="#8a5c38" stopOpacity={0.88} />
          <stop offset="100%" stopColor="#8a5c38" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-lit`}>
          <stop offset="0%" stopColor="#fff1d2" stopOpacity={0.55} />
          <stop offset="100%" stopColor="#fff1d2" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-dark`}>
          <stop offset="0%" stopColor="#3a2415" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#3a2415" stopOpacity={0} />
        </radialGradient>
        <clipPath id={`${uid}-body`}>
          <path d={BODY} />
        </clipPath>
        <clipPath id={`${uid}-head`}>
          <path d={HEAD} />
        </clipPath>
      </defs>

      {/* contact shadow, and a darker spot under each hoof */}
      <ellipse cx={-12} cy={1} rx={158} ry={13} fill="#4a2c10" opacity={0.26} />
      {[-98, -66, 71, 98].map((hx) => <ellipse key={hx} cx={hx + 1} cy={0} rx={17} ry={4} fill="#2c1806" opacity={0.42} />)}

      {/* the two far legs, set a little inward */}
      <g>
        <g transform="translate(32, 0)">
          <path d={HIND} fill="#6c5441" />
          <HoofShape x={-98} />
        </g>
        <g transform="translate(27, 0)">
          <path d={FORE} fill="#6c5441" />
          <HoofShape x={71} />
        </g>
      </g>

      {/* tail close against the rump, with its dark tuft */}
      <g transform={`rotate(${tail.toFixed(2)}, -121, -162)`}>
        <path d="M -118 -168 C -136 -156 -140 -128 -137 -100 C -135 -82 -137 -68 -139 -56" fill="none" stroke="#8a6c50" strokeWidth={6.5} strokeLinecap="round" />
        <path d="M -140 -64 C -152 -50 -152 -30 -141 -16 C -141 -28 -137 -30 -133 -22 C -128 -38 -131 -54 -138 -64 Z" fill="#3c2a1c" />
      </g>

      {/* small udder */}
      <path d="M -68 -90 C -72 -66 -52 -60 -38 -66 C -28 -70 -28 -80 -32 -88 Z" fill="#c99a84" />
      {[-57, -45].map((tx) => <path key={tx} d={`M ${tx - 3} -66 q 0 11 3 11 q 3 0 3 -11 Z`} fill="#b07e6c" />)}

      <LegPair uid={uid} />

      {/* barrel, hump and neck in one hide; only the belly breathes */}
      <g transform={`translate(0 ${(-120 - breath * 0.5).toFixed(2)}) scale(1 ${(1 + breath * 0.008).toFixed(4)}) translate(0 120)`}>
        <path d={BODY} fill={`url(#${uid}-hide)`} />
        <g clipPath={`url(#${uid}-body)`}>
          {/* irregular patches: brown saddle and haunch, white belly */}
          <path d="M -70 -184 C -40 -178 -6 -182 14 -168 C 20 -150 0 -142 -8 -130 C -18 -114 -40 -128 -52 -124 C -68 -122 -62 -142 -76 -150 C -90 -160 -86 -180 -70 -184 Z" fill="#8c603c" opacity={0.9} />
          <path d="M -140 -150 C -118 -150 -98 -144 -100 -126 C -102 -110 -118 -112 -120 -96 L -146 -100 Z" fill="#8c603c" opacity={0.86} />
          <path d="M 108 -196 C 124 -190 136 -176 126 -164 C 114 -156 104 -168 96 -160 C 88 -172 94 -188 108 -196 Z" fill="#9a6e48" opacity={0.7} />
          <path d="M -62 -86 C -48 -94 -38 -88 -28 -99 C -16 -108 -6 -92 8 -97 C 22 -106 34 -90 46 -94 C 60 -90 62 -72 52 -56 L -58 -56 Z" fill="#eadcc0" opacity={0.7} />
          <path d="M 28 -140 C 40 -146 50 -138 46 -128 C 40 -120 30 -126 24 -130 Z" fill="#efe4ce" opacity={0.6} />
          {/* form: sunlit back, shaded belly, shoulder and haunch masses */}
          <ellipse cx={-10} cy={-176} rx={130} ry={20} fill={`url(#${uid}-lit)`} />
          <ellipse cx={64} cy={-196} rx={30} ry={13} fill={`url(#${uid}-lit)`} />
          <ellipse cx={0} cy={-68} rx={140} ry={24} fill={`url(#${uid}-dark)`} opacity={0.9} />
          <ellipse cx={46} cy={-112} rx={20} ry={44} fill={`url(#${uid}-dark)`} opacity={0.55} />
          <ellipse cx={-52} cy={-108} rx={18} ry={38} fill={`url(#${uid}-dark)`} opacity={0.45} />
          <ellipse cx={-94} cy={-148} rx={28} ry={22} fill={`url(#${uid}-lit)`} opacity={0.6} />
          <ellipse cx={76} cy={-142} rx={26} ry={32} fill={`url(#${uid}-lit)`} opacity={0.6} />
        </g>
        <g fill="none" strokeLinecap="round" stroke="#6e5038">
          <path d="M 50 -160 C 38 -138 40 -112 52 -94" strokeWidth={1.8} opacity={0.4} />
          <path d="M -86 -168 C -96 -164 -104 -152 -102 -140 M -98 -140 C -78 -132 -64 -112 -66 -94" strokeWidth={1.6} opacity={0.35} />
          <path d="M 34 -180 C 52 -176 76 -174 90 -180" strokeWidth={1.4} opacity={0.35} />
        </g>
        <path d={DEWLAP} fill="#c9ad8a" />
        <g fill="none" stroke="#7a5a40" strokeWidth={1.3} strokeLinecap="round" opacity={0.55}>
          <path d="M 170 -184 C 162 -156 148 -116 118 -84" />
          <path d="M 159 -176 C 150 -150 134 -118 112 -98" />
        </g>
      </g>

      {/* head: turned along the track, easy, chewing */}
      <g transform={`rotate(${nod.toFixed(2)}, 156, -206)`}>
        {/* far horn and far ear */}
        <path d="M 171 -214 C 184 -226 189 -240 182 -252 C 180 -240 172 -233 163 -224 Z" fill="#b8a478" />
        <path d="M 176 -208 C 188 -224 204 -228 214 -222 C 208 -210 192 -204 180 -200 Z" fill="#7a5c44" />
        <g transform="translate(163, -207) rotate(48)">
          <path d={`M 56 21 C 66 ${25 + chew} 82 ${30 + chew} 92 ${23 + chew * 0.5} L 78 18 Z`} fill="#8c6c52" />
          <path d={HEAD} fill={`url(#${uid}-leg)`} />
          <g clipPath={`url(#${uid}-head)`}>
            <ellipse cx={30} cy={-12} rx={46} ry={14} fill={`url(#${uid}-lit)`} />
            <ellipse cx={20} cy={32} rx={46} ry={13} fill={`url(#${uid}-dark)`} />
            <path d="M 4 -20 C 18 -12 34 -16 46 -10 C 62 -8 72 -6 76 -2 C 56 -2 36 0 22 -4 C 12 -6 6 -10 4 -20 Z" fill="#efe4ce" opacity={0.72} />
            {/* soft muzzle */}
            <path d="M 78 -14 C 70 0 70 16 78 32 L 110 32 L 110 -14 Z" fill="#bd9282" />
            <ellipse cx={90} cy={0} rx={14} ry={9} fill={`url(#${uid}-lit)`} />
          </g>
          <path d="M 88 1 C 94 0 97 5 94 9 C 90 8 87 5 88 1 Z" fill="#4a2e24" />
          <path d={`M 70 ${20 + chew * 0.3} Q 82 ${24 + chew * 0.4} 94 ${19 + chew * 0.2}`} fill="none" stroke="#6a463a" strokeWidth={1.5} strokeLinecap="round" />
          <path d="M 28 20 C 40 14 52 16 62 21" fill="none" stroke="#6e5038" strokeWidth={1.3} opacity={0.4} strokeLinecap="round" />
        </g>
        {/* eye: large, dark, kind, with a lid and lashes */}
        <g transform="translate(184, -188)">
          <ellipse cx={0} cy={0} rx={8.6} ry={6.8} fill="#e9d8ba" opacity={0.8} />
          <ellipse cx={0.4} cy={0.4} rx={5.8} ry={5} fill="#241509" />
          <circle cx={2.3} cy={-1.4} r={1.6} fill="#ffffff" opacity={0.9 * (1 - lid)} />
          {lid > 0.05 && <ellipse cx={0.4} cy={-5 + 5.4 * lid} rx={6.6} ry={5.4 * lid} fill="#b99a78" />}
          <path d={`M -8 -2 Q 0 ${-9 + 8 * lid} 8 -1`} fill="none" stroke="#4a3220" strokeWidth={2.2} strokeLinecap="round" />
          <path d={`M 5 ${-4 + 4 * lid} l 6 -1 M 3 ${-5 + 5 * lid} l 4 -4`} stroke="#3a2616" strokeWidth={1.3} strokeLinecap="round" />
          <path d="M -9 -9 Q 0 -15 10 -8" fill="none" stroke="#8a6a4c" strokeWidth={1.6} opacity={0.6} strokeLinecap="round" />
        </g>
        {/* near horn, forelock */}
        <path d="M 150 -218 C 140 -234 143 -250 158 -258 C 154 -247 156 -236 166 -224 Z" fill="#e6d6a8" />
        <path d="M 147 -241 C 148 -250 152 -255 158 -258 C 154 -251 153 -246 153 -241 Z" fill="#7a6240" />
        <path d="M 150 -220 q 5 -8 9 -1 q 4 -6 8 0 q -2 6 -8 5 q -7 1 -9 -4 Z" fill="#9a7350" />
        {/* near ear, hanging out to the side */}
        <g transform={`translate(158, -205) rotate(${(flick + noise1(f * 0.03, seed + 21) * 2).toFixed(2)})`}>
          <path d="M 2 -6 C -14 -14 -36 -8 -50 12 C -34 18 -12 12 2 6 Z" fill="#96714f" />
          <path d="M -4 -2 C -17 -7 -32 -2 -43 11 C -30 13 -14 8 -4 3 Z" fill="#cf9d88" />
          <path d="M -8 0 C -20 -1 -29 3 -36 9" fill="none" stroke="#a8766a" strokeWidth={1.4} strokeLinecap="round" />
        </g>
      </g>
      {/* a few short hair strokes so the hide is not flat */}
      <g stroke="#6e5038" strokeWidth={1} strokeLinecap="round" opacity={0.28}>
        {Array.from({ length: 36 }, (_, i) => {
          const hx = -96 + hash(seed + i * 3) * 180;
          const hy = -158 + hash(seed + i * 5) * 62;
          return <line key={i} x1={hx} y1={hy} x2={hx - 5} y2={hy + 3} />;
        })}
      </g>
    </g>
  );
};
