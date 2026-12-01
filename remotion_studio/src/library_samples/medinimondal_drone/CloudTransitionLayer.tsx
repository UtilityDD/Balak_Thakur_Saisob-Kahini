/**
 * Multi-layered sunlit morning clouds that rush outward past the camera during the
 * orbital-to-aerial dive (f 92..178), plus soft high-altitude wisps during the flyover.
 */
import React from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";

type CloudPuff = {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  dirX: number;
  dirY: number;
  speed: number;
  warm: boolean;
};

const BREAK_CLOUDS: CloudPuff[] = [
  { cx: 960, cy: 540, rx: 460, ry: 220, dirX: -1.1, dirY: -0.6, speed: 1.0, warm: true },
  { cx: 980, cy: 560, rx: 480, ry: 240, dirX: 1.15, dirY: 0.45, speed: 1.05, warm: true },
  { cx: 640, cy: 360, rx: 390, ry: 185, dirX: -1.35, dirY: -0.8, speed: 1.2, warm: false },
  { cx: 1320, cy: 340, rx: 410, ry: 190, dirX: 1.4, dirY: -0.75, speed: 1.18, warm: true },
  { cx: 560, cy: 760, rx: 430, ry: 200, dirX: -1.25, dirY: 0.85, speed: 1.25, warm: false },
  { cx: 1380, cy: 740, rx: 440, ry: 210, dirX: 1.3, dirY: 0.9, speed: 1.22, warm: true },
  { cx: 940, cy: 260, rx: 460, ry: 170, dirX: -0.2, dirY: -1.25, speed: 1.15, warm: true },
  { cx: 980, cy: 830, rx: 480, ry: 195, dirX: 0.25, dirY: 1.3, speed: 1.12, warm: false },
];

export const CloudTransitionLayer: React.FC<{ f: number }> = ({ f }) => {
  if (f < 88 || f > 188) return null;

  const progress = interpolate(f, [92, 178], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Peaks right at the handoff (f ~ 132) so there is never a hard cut
  const blanketOpacity = interpolate(f, [92, 126, 142, 182], [0, 0.96, 0.94, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const parting = interpolate(progress, [0.35, 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {/* Soft sunlit mist veil at peak cloud-break */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 60% 35%, rgba(255, 249, 232, 0.94) 0%, rgba(235, 244, 248, 0.82) 60%, rgba(212, 230, 240, 0.65) 100%)",
          opacity: interpolate(f, [106, 132, 156], [0, 0.88, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, opacity: blanketOpacity }}
      >
        <defs>
          <filter id="drone-cloud-blur" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <linearGradient id="cloud-warm-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#fffdf6" />
            <stop offset="68%" stopColor="#f5ecda" />
            <stop offset="100%" stopColor="#d4dce6" />
          </linearGradient>
          <linearGradient id="cloud-cool-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#e8f1f6" />
            <stop offset="100%" stopColor="#c5d6e4" />
          </linearGradient>
        </defs>

        <g filter="url(#drone-cloud-blur)">
          {BREAK_CLOUDS.map((c, idx) => {
            const tx = c.dirX * parting * 980 * c.speed;
            const ty = c.dirY * parting * 620 * c.speed;
            const s = 0.72 + progress * 0.95 * c.speed;
            return (
              <g
                key={idx}
                transform={`translate(${c.cx + tx}, ${c.cy + ty}) scale(${s})`}
                opacity={0.9}
              >
                <ellipse
                  cx={0}
                  cy={0}
                  rx={c.rx}
                  ry={c.ry}
                  fill={c.warm ? "url(#cloud-warm-grad)" : "url(#cloud-cool-grad)"}
                />
                <ellipse
                  cx={-c.rx * 0.38}
                  cy={c.ry * 0.14}
                  rx={c.rx * 0.56}
                  ry={c.ry * 0.65}
                  fill={c.warm ? "#fff9ec" : "#f2f8fc"}
                  opacity={0.85}
                />
                <ellipse
                  cx={c.rx * 0.36}
                  cy={-c.ry * 0.1}
                  rx={c.rx * 0.52}
                  ry={c.ry * 0.6}
                  fill="#ffffff"
                  opacity={0.8}
                />
              </g>
            );
          })}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
