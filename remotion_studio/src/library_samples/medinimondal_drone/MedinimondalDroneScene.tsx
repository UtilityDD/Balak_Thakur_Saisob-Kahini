/**
 * Medinimondal-drone: Cinematic 24s (576f @ 24fps) Earth-to-Baidik-Bari drone intro
 * faithful to Chapter 2 of Sri Sri Balak Brahmachari's Saisob Kahini:
 *
 *   1. Rotating painterly Earth in space -> zoom into Bengal / Bikrampur (0–145f)
 *   2. Sunlit morning cloud-break descent (92–182f)
 *   3. Aerial Padma River (ভয়ঙ্করী পদ্মা) + mixed/cargo steamer -> Medinimondal Station (118–305f)
 *   4. Northward drone glide along shallow canal -> Bazaar -> Kalirkhil (285–430f)
 *   5. Smooth descent & golden-mist handoff into canonical Sample06_VedicHouse (418–576f)
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { BN_FONT } from "../../cinematic/fonts";
import { GhibliBirdFlock } from "../../ghibli_pipeline/core/GhibliLifeKit";
import { GhibliGrade } from "../../ghibli_pipeline/GhibliStage";
import { Sample06_VedicHouse } from "../Sample06_VedicHouse";
import { AerialPadmaStationLayer } from "./AerialPadmaStationLayer";
import { CloudTransitionLayer } from "./CloudTransitionLayer";
import { EarthZoomLayer } from "./EarthZoomLayer";

export const MEDINIMONDAL_DRONE_FRAMES = 576; // 24.0s @ 24fps

type LandmarkSpec = {
  bn: string;
  sub: string;
  start: number;
  end: number;
  align?: "left" | "right" | "center";
  dark?: boolean;
};

const LANDMARKS: LandmarkSpec[] = [
  {
    bn: "পূর্ববঙ্গ · বিক্রমপুর",
    sub: "পৃথিবী থেকে মেদিনীমণ্ডলের পথে",
    start: 38,
    end: 122,
    align: "center",
    dark: true,
  },
  {
    bn: "ভয়ঙ্করী পদ্মা",
    sub: "গ্রামের দক্ষিণ প্রান্ত দিয়ে বয়ে গেছে পদ্মা নদী",
    start: 145,
    end: 218,
    align: "left",
  },
  {
    bn: "মেদিনীমণ্ডল ষ্টেশন",
    sub: "মিক্সড্ ও মাল জাহাজের ঘাট · স্বল্পগভীর খালের পাড়",
    start: 212,
    end: 282,
    align: "right",
  },
  {
    bn: "মেদিনীমণ্ডল বাজার",
    sub: "উত্তর দিকের রাস্তা · পোষ্টঅফিস, টোল ও মক্তব",
    start: 276,
    end: 334,
    align: "left",
  },
  {
    bn: "কালিরখিল",
    sub: "বাজার ছাড়িয়ে আরো একটু উত্তরে",
    start: 328,
    end: 386,
    align: "right",
  },
  {
    bn: "মেদিনীমণ্ডলের বৈদিক বাড়ী",
    sub: "বারো ভাইয়ের পণ্ডিত-আবাস",
    start: 446,
    end: 566,
    align: "center",
  },
];

/** Subtle Ghibli-warm Bengali landmark pill that fades in and drifts gently */
const LandmarkCallout: React.FC<{ spec: LandmarkSpec; f: number }> = ({ spec, f }) => {
  if (f < spec.start || f > spec.end) return null;

  const fadeIn = interpolate(f, [spec.start, spec.start + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const fadeOut = interpolate(f, [spec.end - 18, spec.end], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const opacity = Math.min(fadeIn, fadeOut);
  const riseY = interpolate(f, [spec.start, spec.start + 20], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const isCenter = spec.align === "center";
  const isRight = spec.align === "right";

  return (
    <div
      style={{
        position: "absolute",
        bottom: isCenter ? 62 : 76,
        left: isCenter ? "50%" : isRight ? undefined : 64,
        right: isRight ? 64 : undefined,
        transform: isCenter
          ? `translate(-50%, ${riseY}px)`
          : `translateY(${riseY}px)`,
        opacity,
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: isCenter ? "center" : isRight ? "flex-end" : "flex-start",
          padding: "12px 26px",
          borderRadius: 12,
          background: spec.dark
            ? "rgba(8, 18, 36, 0.62)"
            : "rgba(38, 28, 16, 0.54)",
          border: spec.dark
            ? "1px solid rgba(255, 228, 145, 0.35)"
            : "1px solid rgba(255, 232, 178, 0.42)",
          backdropFilter: "blur(6px)",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#ffd978",
              boxShadow: "0 0 10px rgba(255, 217, 120, 0.9)",
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontFamily: BN_FONT,
              fontSize: isCenter ? 34 : 30,
              fontWeight: 600,
              color: "#fff8e6",
              letterSpacing: "0.02em",
              textShadow: "0 2px 10px rgba(0,0,0,0.45)",
            }}
          >
            {spec.bn}
          </span>
        </div>
        <span
          style={{
            fontFamily: BN_FONT,
            fontSize: 17,
            color: "#f2dfba",
            marginTop: 4,
            opacity: 0.92,
            textShadow: "0 1px 6px rgba(0,0,0,0.4)",
          }}
        >
          {spec.sub}
        </span>
      </div>
    </div>
  );
};

export const MedinimondalDroneComp: React.FC = () => {
  const f = useCurrentFrame();

  // Stage 5: Canonical Sample06_VedicHouse fades in seamlessly as drone descends over the gate
  const vedicVisible = f >= 418;
  const vedicOpacity = interpolate(f, [422, 462], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  // Gentle aerial-to-eye-level settle on the canonical Sample06_VedicHouse
  const vedicSettleT = interpolate(f, [422, 500], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const vedicScale = interpolate(vedicSettleT, [0, 1], [1.1, 1]);
  const vedicOffsetY = interpolate(vedicSettleT, [0, 1], [-32, 0]);
  const vedicLocalF = Math.max(0, Math.min(95, (f - 422) * 0.62));

  // Warm golden-morning mist veil during the aerial-to-ground handoff (f 415..475)
  const handoffMist = interpolate(f, [416, 444, 476], [0, 0.72, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Gentle fade-in from black at start and soft hold at end
  const introFade = interpolate(f, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Aerial bird flocks gliding across the sunlit landscape during Stages 2–4
  const showAerialBirds = f >= 140 && f <= 450;

  return (
    <AbsoluteFill style={{ background: "#030711", opacity: introFade }}>
      {/* Stages 2–4: Aerial Padma -> Station -> Canal -> Bazaar -> Kalirkhil -> Baidik Bari */}
      <AerialPadmaStationLayer f={f} />

      {/* Stage 1: Orbital Earth zooming into Bengal */}
      <EarthZoomLayer f={f} />

      {/* Stage 1->2 Cloud-Break Transition */}
      <CloudTransitionLayer f={f} />

      {/* Foreground soaring birds + volumetric morning sunbeams + drifting low cloud wisps */}
      {showAerialBirds && (
        <svg
          width={1920}
          height={1080}
          viewBox="0 0 1920 1080"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: interpolate(f, [140, 165, 425, 450], [0, 0.92, 0.92, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <defs>
            <linearGradient id="drone-sunbeam" x1="100%" y1="0%" x2="10%" y2="100%">
              <stop offset="0%" stopColor="#fff7d4" stopOpacity={0.28} />
              <stop offset="55%" stopColor="#ffe7a6" stopOpacity={0.09} />
              <stop offset="100%" stopColor="#ffe7a6" stopOpacity={0} />
            </linearGradient>
            <filter id="wisp-blur" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="28" />
            </filter>
          </defs>

          {/* Soft crepuscular golden morning sunbeams slanting from upper-right */}
          <g style={{ mixBlendMode: "screen" }}>
            <polygon points="1540,-40 1760,-40 1120,1120 760,1120" fill="url(#drone-sunbeam)" opacity={0.34} />
            <polygon points="1780,-40 1960,-40 1480,1120 1220,1120" fill="url(#drone-sunbeam)" opacity={0.27} />
            <polygon points="1320,-40 1460,-40 680,1120 440,1120" fill="url(#drone-sunbeam)" opacity={0.2} />
          </g>

          {/* Foreground low-altitude cloud wisps brushing past the drone lens */}
          <g filter="url(#wisp-blur)" opacity={0.28}>
            <ellipse
              cx={1980 - ((f - 140) * 6.5) % 2400}
              cy={190}
              rx={280}
              ry={64}
              fill="#fffdf5"
            />
            <ellipse
              cx={2320 - ((f - 140) * 5.2) % 2600}
              cy={860}
              rx={320}
              ry={72}
              fill="#fff9ea"
            />
          </g>

          {/* Soaring river/village birds */}
          <GhibliBirdFlock
            f={f}
            lifeF={f}
            start={140}
            dur={170}
            from={{ x: -160, y: 340 }}
            to={{ x: 2120, y: 180 }}
            count={6}
            formation="loose"
            loop
            s={1.15}
          />
        </svg>
      )}

      {/* Stage 5: Seamless descent into canonical Baidik Bari (Sample06_VedicHouse), hiding top-left debug SampleLabel */}
      {vedicVisible && (
        <AbsoluteFill
          className="medinimondal-drone-vedic-hero"
          style={{
            opacity: vedicOpacity,
            transform: `translateY(${vedicOffsetY}px) scale(${vedicScale})`,
            transformOrigin: "50% 48%",
            overflow: "hidden",
          }}
        >
          <style>{`.medinimondal-drone-vedic-hero div[style*="z-index: 40"][style*="top: 16px"] { display: none !important; }`}</style>
          <Sample06_VedicHouse localF={vedicLocalF} />
        </AbsoluteFill>
      )}

      {/* Golden-morning mist bloom masking the aerial -> ground camera tilt */}
      {handoffMist > 0.005 && (
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 65% 28%, rgba(255, 246, 214, 0.92) 0%, rgba(244, 232, 198, 0.72) 55%, rgba(220, 232, 206, 0.5) 100%)",
            opacity: handoffMist,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Consistent Ghibli warm morning grade across the aerial sequence (Sample06 has its own grade) */}
      {f > 110 && f < 418 && (
        <GhibliGrade warmth={0.2} vignette={0.24} bloomAt={[82, 13]} paperOpacity={0.1} />
      )}

      {/* Subtle Bengali Landmark Callouts */}
      {LANDMARKS.map((spec, idx) => (
        <LandmarkCallout key={idx} spec={spec} f={f} />
      ))}
    </AbsoluteFill>
  );
};
