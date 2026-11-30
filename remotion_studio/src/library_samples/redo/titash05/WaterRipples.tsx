/**
 * The Titash is a river. Dheu are long swells travelling downstream (left to
 * right). Between them, short current streaks run the same way. Nothing here
 * is a still pond ring.
 */
import React from "react";
import { hash } from "../../../cinematic/core/anim";
import { waterPath, waterPoint } from "./geometry";

const wrap = (u: number) => {
  const x = u % 1;
  return x < 0 ? x + 1 : x;
};

/**
 * One dheu: a short crescent, not a line across the whole river.
 * The crest bows up. The face sits on the downstream side.
 */
const dheu = (t: number, u0: number, span: number, amp: number) => {
  const crest: { x: number; y: number }[] = [];
  const face: { x: number; y: number }[] = [];
  const steps = 10;
  for (let i = 0; i <= steps; i++) {
    const k = i / steps;
    const u = u0 + span * k;
    const p = waterPoint(Math.min(0.9, Math.max(0.06, t)), wrap(u));
    const bow = Math.sin(k * Math.PI);
    crest.push({ x: p.x, y: p.y - bow * amp });
    face.push({ x: p.x + span * 18, y: p.y - bow * amp * 0.2 + amp * 0.65 });
  }
  return { crest, face };
};

const line = (pts: { x: number; y: number }[]) =>
  pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

const band = (crest: { x: number; y: number }[], trough: { x: number; y: number }[]) => {
  const back = [...trough].reverse();
  return `${line(crest)} ${back.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ")} Z`;
};

const DHEU = [
  { t: 0.18, u: 0.06, span: 0.22, amp: 14, speed: 0.008 },
  { t: 0.22, u: 0.42, span: 0.2, amp: 12, speed: 0.008 },
  { t: 0.34, u: 0.18, span: 0.24, amp: 11, speed: 0.009 },
  { t: 0.38, u: 0.58, span: 0.18, amp: 9, speed: 0.009 },
  { t: 0.5, u: 0.08, span: 0.2, amp: 8, speed: 0.01 },
  { t: 0.52, u: 0.48, span: 0.22, amp: 7, speed: 0.01 },
  { t: 0.64, u: 0.28, span: 0.18, amp: 5, speed: 0.011 },
  { t: 0.7, u: 0.66, span: 0.16, amp: 4, speed: 0.011 },
] as const;

const PADS = [
  { t: 0.12, u: 0.1 },
  { t: 0.2, u: 0.86 },
] as const;

export const TitashRipples: React.FC<{ f: number }> = ({ f }) => {
  const gid = `rip${React.useId().replace(/:/g, "")}`;
  return (
    <g>
      <defs>
        <clipPath id={gid}>
          <path d={waterPath()} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${gid})`}>
        {DHEU.map((wave, i) => {
          const room = Math.max(0.2, 0.94 - wave.span);
          const u = 0.03 + wrap(wave.u + f * wave.speed) * room;
          const { crest, face } = dheu(wave.t, u, wave.span, wave.amp);
          const near = 1 - wave.t;
          return (
            <g key={i}>
              <path d={band(crest, face)} fill="#dff7f2" opacity={0.14 + near * 0.1} />
              <path d={line(face)} fill="none" stroke="#0c3840" strokeWidth={1.2 + near * 1.8} opacity={0.32} strokeLinecap="round" />
              <path d={line(crest)} fill="none" stroke="#f7fffc" strokeWidth={2 + near * 2.2} opacity={0.72} strokeLinecap="round" />
            </g>
          );
        })}
        {Array.from({ length: 18 }, (_, i) => {
          const t = 0.14 + hash(i * 3 + 1) * 0.68;
          const u = wrap(hash(i * 7 + 4) + f * 0.01);
          const len = 0.05 + hash(i * 2) * 0.045;
          const a = waterPoint(t, u);
          const b = waterPoint(Math.max(0.08, t - 0.015), wrap(u + len));
          const near = 1 - t;
          const head = waterPoint(Math.max(0.08, t - 0.02), wrap(u + len));
          return (
            <g key={`cur${i}`}>
              <path
                d={`M ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)}`}
                fill="none"
                stroke="#d7f3ee"
                strokeWidth={0.7 + near * 1.1}
                opacity={0.28 + near * 0.2}
                strokeLinecap="round"
              />
              <circle cx={head.x} cy={head.y} r={1.1 + near * 1.3} fill="#f7fffc" opacity={0.55} />
            </g>
          );
        })}
        {PADS.map((p, i) => {
          const u = wrap(p.u + f * 0.0015);
          const c = waterPoint(p.t, u);
          return (
            <g key={`pad${i}`} transform={`translate(${c.x.toFixed(1)} ${c.y.toFixed(1)})`}>
              {[0, 1, 2, 3].map((k) => (
                <ellipse
                  key={k}
                  cx={(hash(i * 9 + k) - 0.5) * 22}
                  cy={(hash(i * 5 + k + 2) - 0.5) * 8}
                  rx={6 + hash(k + i) * 4}
                  ry={2.8}
                  fill={k % 2 ? "#2f6a34" : "#4e8a42"}
                  opacity={0.9}
                />
              ))}
            </g>
          );
        })}
      </g>
    </g>
  );
};
