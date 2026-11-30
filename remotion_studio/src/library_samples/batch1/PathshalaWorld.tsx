/**
 * Lababu's pathshala — far jungle, the trees on the roof corners, the step path (batch 1).
 * Tin chouchala, painted bera, teal frames, three seating tiers: those are PathshalaArch.
 * This file does not draw the building or any person.
 *
 * Far planes are SvgFarCanopy, seeds 51 / 52 / 53, horizon heights matched to Sample 1.
 * Arch at world x=40. Front eave corners are about world (60, ground−458) and
 * (1920, ground−458). Palms and one shade mango stand behind those corners so the
 * crowns cross the tin. The door sill is world x=980 on the ground. PathshalaStepPath
 * is the short worn path from that step; PathshalaMid does not draw it.
 */
import React from "react";
import { noise2D } from "@remotion/noise";
import { hash } from "../../cinematic/core/anim";
import { SvgBambooClump } from "../SvgMidGround";
import { SvgBanana, SvgCanopyTree, SvgFarCanopy, SvgPalm } from "../SvgNature";

/** Farthest haze: a ridge only, almost no individual trees. */
export const PathshalaRidge: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={176} f={f} seed={51} ridgeOnly />
);

/** Nearer far plane: pale crowns poking a second foliage mass. */
export const PathshalaPale: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={236} f={f} seed={52} buryTrunks />
);

/** Nearest far plane: denser mixed jungle, still hazy. */
export const PathshalaDense: React.FC<{ f: number }> = ({ f }) => (
  <SvgFarCanopy y={318} f={f} seed={53} dense buryTrunks />
);

/** Door centre when the arch sits at world x=40. The sill is on the ground line. */
const STEP_X = 980;

/**
 * Worn earth from the sill toward the camera, about 120px, then it ends.
 * Grassy edges, a pale centre, a few pebbles. Not a field.
 * Not drawn by PathshalaMid — the sample paints this on the ground layer.
 */
export const PathshalaStepPath: React.FC<{ y: number; f: number }> = ({ y, f }) => {
  const n = 6;
  const left: string[] = [];
  const right: string[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const cy = y + 3 + t * 118;
    const half = 30 + Math.pow(t, 0.9) * 26;
    const bow = Math.sin(t * Math.PI) * 12;
    const jL = (hash(510 + i * 4) - 0.5) * 8;
    const jR = (hash(640 + i * 4) - 0.5) * 8;
    left.push(`${(STEP_X - half - bow + jL).toFixed(1)} ${cy.toFixed(1)}`);
    right.push(`${(STEP_X + half * 0.92 + bow * 0.22 + jR).toFixed(1)} ${cy.toFixed(1)}`);
  }
  const d = `M ${left[0]} ${left
    .slice(1)
    .map((p) => `L ${p}`)
    .join(" ")} ${right
    .slice()
    .reverse()
    .map((p) => `L ${p}`)
    .join(" ")} Z`;
  return (
    <g>
      <path d={d} fill="none" stroke="#8ea24a" strokeWidth={18} opacity={0.34} strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#b09858" strokeWidth={7} opacity={0.5} strokeLinejoin="round" />
      <path d={d} fill="#c6a06c" />
      <path
        d={`M ${STEP_X - 8} ${y + 8} C ${STEP_X - 16} ${y + 40} ${STEP_X + 18} ${y + 64} ${STEP_X - 14} ${y + 108}`}
        fill="none"
        stroke="#e2c48a"
        strokeWidth={14}
        opacity={0.4}
        strokeLinecap="round"
      />
      <ellipse cx={STEP_X} cy={y + 6} rx={46} ry={7} fill="#d7b888" opacity={0.55} />
      {Array.from({ length: 22 }, (_, i) => {
        const t = hash(i * 7 + 2);
        const cx = STEP_X + (hash(i * 11) - 0.5) * (36 + t * 52);
        const cy = y + 12 + t * 100;
        return (
          <ellipse
            key={i}
            cx={cx.toFixed(1)}
            cy={cy.toFixed(1)}
            rx={1.1 + hash(i) * 2}
            ry={0.7 + hash(i + 3) * 1}
            fill={i % 3 === 0 ? "#e6cc9c" : "#8c6a40"}
            opacity={0.55}
          />
        );
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const t = hash(i * 3 + 9);
        const leftSide = i % 2 === 0;
        const ex = leftSide ? STEP_X - 36 - t * 48 : STEP_X + 32 + t * 44;
        const ey = y + 8 + t * 108;
        const sway = noise2D("pathshala-path", i * 0.37, f * 0.028) * 1.6;
        const s = 0.5 + hash(i + 4) * 0.4;
        return (
          <g key={`g${i}`} transform={`translate(${ex.toFixed(1)} ${ey.toFixed(1)}) scale(${s.toFixed(2)})`}>
            {[-2, -1, 0, 1, 2].map((k) => (
              <path
                key={k}
                d={`M ${k * 2.2} 1 Q ${k * 3 + sway} -6 ${k * 4.6 + sway} ${-12 + Math.abs(k)}`}
                fill="none"
                stroke={k % 2 ? "#7ea24a" : "#587f32"}
                strokeWidth={1.6}
                strokeLinecap="round"
              />
            ))}
          </g>
        );
      })}
    </g>
  );
};

/**
 * Trees behind the school. The step path is PathshalaStepPath, not drawn here.
 * `y` is the ground the sample passes (ROOM_GROUND). `f` drives the breeze.
 * The four corner trees are h=620 so the crowns cross the tin and stay in frame.
 * The mango's feet sit higher, behind the roof, so that shorter crown still clears the eave.
 */
export const PathshalaMid: React.FC<{ y: number; f: number }> = ({ y, f }) => (
  <g>
    <SvgBambooClump x={-520} y={y - 46} h={380} f={f} seed={51} />
    <SvgBanana x={-340} y={y - 12} h={230} f={f} />
    <SvgBanana x={2280} y={y - 14} h={250} f={f} />
    {/* left eave corner, then a second palm along the left slope */}
    <SvgPalm x={-20} y={y - 4} h={620} f={f} />
    <SvgPalm x={128} y={y - 8} h={620} f={f} />
    {/* right eave corner: one palm, and the only shade tree */}
    <SvgPalm x={1868} y={y - 6} h={620} f={f} flip />
    <SvgCanopyTree x={1720} y={y - 88} h={620} fruit="mango" f={f} />
  </g>
);
