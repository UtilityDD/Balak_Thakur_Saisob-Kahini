/**
 * Stage 1 (v3 Cinema-Grade): Natural painterly Earth in space with
 * fractal-displaced realistic coastlines, procedural volumetric cloud decks
 * casting subtle shadows on the ocean, golden sunrise limb flare, and smooth
 * exponential dive into the Bengal Delta (Bikrampur / Padma).
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";

const STARS = Array.from({ length: 170 }, (_, i) => {
  const s1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  const s2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
  const s3 = Math.sin(i * 419.2 + 71.9) * 43758.5453;
  const fx = s1 - Math.floor(s1);
  const fy = s2 - Math.floor(s2);
  const fr = s3 - Math.floor(s3);
  return {
    x: fx * 1920,
    y: fy * 1080,
    r: 0.45 + Math.pow(fr, 2.5) * 2.2,
    phase: fr * Math.PI * 2,
    tint: i % 5 === 0 ? "#ffe7ba" : i % 8 === 0 ? "#b8dcff" : "#ffffff",
  };
});

export const EarthZoomLayer: React.FC<{ f: number }> = ({ f }) => {
  if (f > 155) return null;

  // Stage 1a (f 0..52): Visible planetary rotation as India & Bengal rotate into center sunrise!
  // Stage 1b (f 48..145): Smooth exponential zoom into the Bengal Delta.
  const rotDrift = interpolate(f, [0, 62, 145], [-92, -6, 4], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const zoomT = interpolate(f, [46, 145], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const scale = 1 + Math.pow(zoomT, 2.35) * 12.6;

  const targetX = 960 + 54 + rotDrift * 0.25;
  const targetY = 540 - 20;
  const camShiftX = interpolate(zoomT, [0, 1], [0, 960 - targetX]);
  const camShiftY = interpolate(zoomT, [0, 1], [0, 540 - targetY]);

  const layerOpacity = interpolate(f, [112, 148], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Volumetric cloud deck rotates slightly faster than the continents for true orbital depth
  const cloudDrift = interpolate(f, [0, 62, 145], [-110, 6, 48], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  const pinOpacity = interpolate(f, [52, 74, 118, 138], [0, 0.96, 0.96, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulseR = 4.5 + ((f * 0.55) % 18);
  const pulseAlpha = Math.max(0, 1 - ((f * 0.55) % 18) / 18) * 0.78;

  const atmoWarmth = interpolate(f, [86, 142], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        opacity: layerOpacity,
        background:
          "radial-gradient(ellipse at 54% 48%, #0c1a32 0%, #050c1b 54%, #02040a 100%)",
        overflow: "hidden",
      }}
    >
      {/* Subtle Milky Way & twinkling starfield */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, opacity: 1 - atmoWarmth * 0.85 }}
      >
        <defs>
          <linearGradient id="nebula-v3" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1a3258" stopOpacity={0} />
            <stop offset="35%" stopColor="#264778" stopOpacity={0.2} />
            <stop offset="65%" stopColor="#3c3a66" stopOpacity={0.14} />
            <stop offset="100%" stopColor="#1a3258" stopOpacity={0} />
          </linearGradient>
          <filter id="nebula-blur-v3" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="46" />
          </filter>
        </defs>
        <ellipse
          cx={960}
          cy={540}
          rx={1160}
          ry={210}
          fill="url(#nebula-v3)"
          transform="rotate(-24 960 540)"
          filter="url(#nebula-blur-v3)"
        />
        {STARS.map((s, idx) => {
          const tw = 0.35 + 0.65 * Math.sin(f * 0.08 + s.phase);
          return <circle key={idx} cx={s.x} cy={s.y} r={s.r} fill={s.tint} opacity={tw * 0.9} />;
        })}
      </svg>

      {/* Zooming Earth */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${camShiftX * scale * 0.14}px, ${camShiftY * scale * 0.14}px) scale(${scale})`,
          transformOrigin: `${targetX}px ${targetY}px`,
          willChange: "transform",
        }}
      >
        <defs>
          <clipPath id="earth-clip-v3">
            <circle cx={960} cy={540} r={345} />
          </clipPath>

          {/* Natural coastline displacement filter — turns smooth vector shapes into organic jagged terrain */}
          <filter id="earth-coast-rough" x="-8%" y="-8%" width="116%" height="116%">
            <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="4" seed="14" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G" />
          </filter>

          {/* Volumetric fractal cloud deck filter (realistic satellite-like swirling clouds) */}
          <filter id="earth-fractal-clouds" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.011 0.019" numOctaves="5" seed="29" result="cloudNoise" />
            <feColorMatrix
              in="cloudNoise"
              type="matrix"
              values="
                0 0 0 0 1
                0 0 0 0 0.985
                0 0 0 0 0.95
                0 0 0 3.2 -1.78
              "
            />
          </filter>

          {/* Deep ocean bathymetry */}
          <radialGradient id="ocean-v3" cx="46%" cy="38%" r="64%">
            <stop offset="0%" stopColor="#267bb5" />
            <stop offset="44%" stopColor="#145086" />
            <stop offset="78%" stopColor="#092d54" />
            <stop offset="100%" stopColor="#041328" />
          </radialGradient>

          <radialGradient id="shelf-v3" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#42b6c2" stopOpacity={0.58} />
            <stop offset="58%" stopColor="#2484a6" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#145086" stopOpacity={0} />
          </radialGradient>

          <linearGradient id="india-v3" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#6c9446" />
            <stop offset="35%" stopColor="#4c7d38" />
            <stop offset="68%" stopColor="#7c964a" />
            <stop offset="100%" stopColor="#3e6c30" />
          </linearGradient>

          <radialGradient id="deccan-v3" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#b49a5c" stopOpacity={0.68} />
            <stop offset="100%" stopColor="#6c8642" stopOpacity={0} />
          </radialGradient>

          {/* Golden sunrise limb bloom on the eastern horizon */}
          <radialGradient id="sunrise-flare" cx="84%" cy="32%" r="42%">
            <stop offset="0%" stopColor="#fff7d4" stopOpacity={0.78} />
            <stop offset="28%" stopColor="#ffda88" stopOpacity={0.32} />
            <stop offset="65%" stopColor="#88c8ff" stopOpacity={0.08} />
            <stop offset="100%" stopColor="#000000" stopOpacity={0} />
          </radialGradient>

          <radialGradient id="shadow-v3" cx="32%" cy="44%" r="68%">
            <stop offset="48%" stopColor="#000000" stopOpacity={0} />
            <stop offset="78%" stopColor="#041022" stopOpacity={0.58} />
            <stop offset="100%" stopColor="#010610" stopOpacity={0.92} />
          </radialGradient>

          <radialGradient id="halo-v3" cx="50%" cy="50%" r="50%">
            <stop offset="75%" stopColor="#72c6ff" stopOpacity={0.58} />
            <stop offset="84%" stopColor="#56aaf0" stopOpacity={0.26} />
            <stop offset="93%" stopColor="#347ec8" stopOpacity={0.08} />
            <stop offset="100%" stopColor="#347ec8" stopOpacity={0} />
          </radialGradient>

          <radialGradient id="fresnel-v3" cx="50%" cy="50%" r="50%">
            <stop offset="81%" stopColor="#9ce0ff" stopOpacity={0} />
            <stop offset="94%" stopColor="#9ce0ff" stopOpacity={0.36} />
            <stop offset="100%" stopColor="#e2f7ff" stopOpacity={0.78} />
          </radialGradient>

          <filter id="snow-blur-v3" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="2.4" />
          </filter>
        </defs>

        {/* Outer Rayleigh atmosphere */}
        <circle cx={960} cy={540} r={432} fill="url(#halo-v3)" />

        {/* Ocean sphere */}
        <circle cx={960} cy={540} r={345} fill="url(#ocean-v3)" />

        {/* Clipped rotating planet */}
        <g clipPath="url(#earth-clip-v3)">
          <g transform={`translate(${rotDrift}, 0)`}>
            {/* Shallow turquoise coastal shelves */}
            <ellipse cx={1028} cy={574} rx={94} ry={82} fill="url(#shelf-v3)" />
            <ellipse cx={832} cy={574} rx={76} ry={68} fill="url(#shelf-v3)" opacity={0.68} />

            {/* Fractal-displaced realistic continents & mountain relief */}
            <g filter="url(#earth-coast-rough)">
              {/* Tibetan Plateau / Central Asia */}
              <path
                d="M 610 260 C 710 218, 865 212, 1025 246 C 1152 276, 1252 340, 1300 426 L 1242 482 C 1185 456, 1138 468, 1094 496 C 1068 478, 1044 468, 1012 464 C 958 456, 898 446, 845 456 C 804 452, 764 432, 724 408 C 674 378, 632 330, 610 260 Z"
                fill="#998f62"
              />
              {/* Northern Eurasian forests */}
              <path
                d="M 650 256 C 758 214, 922 210, 1074 250 C 1158 276, 1222 318, 1258 366 C 1188 338, 1098 318, 995 316 C 885 314, 765 326, 670 346 Z"
                fill="#4a723a"
                opacity={0.82}
              />
              {/* Indian Subcontinent */}
              <path
                d="M 820 462 L 856 446 L 912 442 L 974 454 L 1024 466 L 1060 474 L 1086 488 L 1076 508 L 1062 522 L 1048 538 L 1030 532 L 1018 542 L 998 546 L 982 574 L 962 604 L 946 636 L 928 666 L 912 682 L 898 674 L 884 644 L 866 602 L 852 558 L 836 534 L 818 524 L 804 508 L 818 492 L 804 476 Z"
                fill="url(#india-v3)"
              />
              {/* Deccan warm interior & Western Ghats */}
              <ellipse cx={912} cy={578} rx={44} ry={60} fill="url(#deccan-v3)" />
              <path d="M 858 548 C 868 584, 882 622, 898 656" fill="none" stroke="#305e28" strokeWidth={10} strokeLinecap="round" opacity={0.75} />
              {/* Sri Lanka */}
              <path d="M 936 680 C 944 684, 948 696, 942 706 C 934 712, 926 704, 927 694 Z" fill="#4c7d3a" />
              {/* Myanmar & SE Asia */}
              <path
                d="M 1068 486 L 1114 486 L 1154 512 L 1186 556 L 1198 614 L 1184 676 L 1164 690 L 1144 654 L 1126 604 L 1110 582 L 1094 592 L 1084 562 L 1066 530 Z"
                fill="#447234"
              />
              {/* Emerald Bengal Delta */}
              <path
                d="M 980 486 C 1006 478, 1046 484, 1066 500 C 1074 514, 1062 536, 1042 544 C 1024 546, 1004 544, 990 536 C 976 524, 972 502, 980 486 Z"
                fill="#347e34"
              />
              {/* Arabian Peninsula */}
              <path d="M 618 448 L 678 444 L 728 468 L 758 504 L 742 546 L 696 574 L 648 564 L 616 518 Z" fill="#b89d68" opacity={0.85} />
            </g>

            {/* Himalayan snow ridge */}
            <path
              d="M 840 454 C 888 434, 948 424, 1008 436 C 1052 444, 1090 460, 1128 480"
              fill="none"
              stroke="#5c4e3c"
              strokeWidth={13}
              strokeLinecap="round"
              opacity={0.62}
            />
            <path
              d="M 846 450 C 894 431, 950 422, 1008 434 C 1050 442, 1086 456, 1122 474"
              fill="none"
              stroke="#f6fafc"
              strokeWidth={6.5}
              strokeLinecap="round"
              opacity={0.88}
              filter="url(#snow-blur-v3)"
            />

            {/* Ganga - Padma - Jamuna - Sundarbans deltaic river veins */}
            <path d="M 886 472 C 926 482, 968 490, 1008 504 C 1024 510, 1038 522, 1046 538" fill="none" stroke="#7cdcf0" strokeWidth={2.2} strokeLinecap="round" opacity={0.88} />
            <path d="M 1046 468 C 1038 482, 1030 496, 1022 509 C 1028 520, 1036 530, 1042 540" fill="none" stroke="#92e6f5" strokeWidth={1.8} strokeLinecap="round" opacity={0.84} />
            <path d="M 1008 504 C 1004 518, 1002 530, 1004 542 M 1022 512 C 1018 524, 1016 534, 1018 543" fill="none" stroke="#6cc8dc" strokeWidth={1.2} opacity={0.72} />

            {/* Bikrampur / Medinimondal golden location beacon */}
            <g opacity={pinOpacity}>
              <circle cx={1022} cy={514} r={pulseR} fill="none" stroke="#ffe596" strokeWidth={1.5} opacity={pulseAlpha} />
              <circle cx={1022} cy={514} r={pulseR * 0.52} fill="none" stroke="#fff6d4" strokeWidth={0.9} opacity={pulseAlpha * 0.8} />
              <circle cx={1022} cy={514} r={2.8} fill="#fff7d6" />
              <circle cx={1022} cy={514} r={6.5} fill="#ffd56b" opacity={0.35} />
            </g>
          </g>

          {/* True fractal volumetric cloud deck rotating slowly over the globe */}
          <g transform={`translate(${cloudDrift - 30}, 0)`}>
            {/* Soft cloud shadow on ocean/land below */}
            <rect
              x={560}
              y={180}
              width={860}
              height={740}
              filter="url(#earth-fractal-clouds)"
              opacity={0.18}
              transform="translate(-6, 8)"
              style={{ mixBlendMode: "multiply" }}
            />
            {/* Sunlit volumetric white/cream cloud layer */}
            <rect
              x={560}
              y={180}
              width={860}
              height={740}
              filter="url(#earth-fractal-clouds)"
              opacity={0.72}
            />
          </g>

          {/* Sunrise flare, night shadow & Fresnel atmosphere */}
          <circle cx={960} cy={540} r={345} fill="url(#sunrise-flare)" />
          <circle cx={960} cy={540} r={345} fill="url(#shadow-v3)" />
          <circle cx={960} cy={540} r={345} fill="url(#fresnel-v3)" />
        </g>

        {/* Subtle golden sunrise specular flare on eastern limb */}
        <circle cx={1210} cy={302} r={92} fill="url(#sunrise-flare)" opacity={0.7} />
      </svg>

      {/* Atmospheric golden wash as we dive into the stratosphere */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 54% 46%, rgba(255, 242, 204, 0.88) 0%, rgba(176, 218, 242, 0.72) 55%, rgba(112, 174, 224, 0.52) 100%)",
          opacity: atmoWarmth * 0.92,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
