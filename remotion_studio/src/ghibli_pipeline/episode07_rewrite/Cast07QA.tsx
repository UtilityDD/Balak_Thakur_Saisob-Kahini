import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BN_FONT, ensureBanglaFont } from "../../cinematic/fonts";
import { Ep05StandingBalak } from "../episode05_rewrite/Ep05RewriteCast";
import { GhibliCharFilterDefs } from "../GhibliStage";
import {
  EP07_CAST,
  EP07_CHILD_SCALE,
  EP07_GESTURES,
  EP07_SIZE,
  Ep07Cane,
  Ep07Inspector,
  Ep07Labababu,
  Ep07Pandit,
  Ep07PupilFillers,
  Ep07Student,
  Ep07Umbrella,
} from "./Ep07Cast";

/**
 * Cast07QA (Episode 7): the whole cast side by side at ONE scale on paper. Frame 0 is the still to judge.
 *  Top row (K = 0.9, dashed lines = Balak's crown): Labababu with the cane (frame 120 on: raised, pointing), Labababu with the snapped stump, the Inspector
 *    with the umbrella and shoes, Pandit A, Pandit B, Student 1 (village boy A), Student 2 (culprit friend),
 *    Student 3 (the new boy), Balak (standing, EP05 look).
 *  Bottom left: close-ups (scale 2.2) of Labababu, the Inspector and Student 3 for faces and hands.
 *  Bottom middle: the loose props (cane whole and snapped, the umbrella closed and open).
 *  Bottom right: PUPIL_FILLERS, two back rows (seed 7 and 19).
 */
const PAPER = "#e9dfcb";
const K = 0.9;
const LINE_Y = 520;
const SHEET_BN = (t: string, x: number, y: number, size = 15, w = 400) => (
  <text x={x} y={y} fontFamily={BN_FONT} fontSize={size} fill="#3a2a1c" textAnchor="middle" fontWeight={w}>
    {t}
  </text>
);

export const Cast07QA: React.FC = () => {
  ensureBanglaFont();
  const f = useCurrentFrame();
  const W = 1920 / 9;
  const xs = (i: number) => W * i + W / 2;
  const bal = EP07_CHILD_SCALE.standingBalak;
  const common = { f, lifeF: f, y: LINE_Y, scale: K } as const;
  const crown = LINE_Y - 265 * K; // Balak's crown, from the measured 265 at K = 1
  return (
    <AbsoluteFill style={{ background: PAPER }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <GhibliCharFilterDefs f={f} rimDir={-1} sunColor="#ffe2a6" />
        <rect x={0} y={LINE_Y} width={1920} height={40} fill="#c9b796" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M 0 ${LINE_Y - 50 * (i + 1)} L 1920 ${LINE_Y - 50 * (i + 1)}`} stroke="#b9ab92" strokeWidth={1} strokeDasharray="4 6" />
        ))}
        <path d={`M 0 ${crown} L 1920 ${crown}`} stroke="#c0392b" strokeWidth={1.4} strokeDasharray="8 5" opacity={0.75} />
        <text x={16} y={34} fontFamily={BN_FONT} fontSize={22} fontWeight={700} fill="#3a2a1c">
          Episode 7 cast at one scale (adults K = {K}; Balak s = {bal.s}K, headScale {bal.headScale}); guides every 50 px, red = Balak's crown
        </text>

        {/* ---- top row ---- */}
        <Ep07Labababu {...common} x={xs(0)} acting={() => ({ ...(f >= 120 ? EP07_GESTURES.caneRaised : EP07_GESTURES.caneHeld), bodyTurn: 0.35, smile: 0 })} />
        <Ep07Labababu {...common} x={xs(1)} acting={() => ({ ...EP07_GESTURES.caneSnappedHeld, bodyTurn: 0.35, brow: 0.3 })} />
        <Ep07Inspector {...common} x={xs(2)} acting={() => ({ ...EP07_GESTURES.umbrellaStick, bodyTurn: 0.35, smile: 0.1 })} />
        <Ep07Pandit variant="a" {...common} x={xs(3)} acting={() => ({ bodyTurn: 0.3 })} />
        <Ep07Pandit variant="b" {...common} x={xs(4)} acting={() => ({ bodyTurn: 0.3 })} />
        <Ep07Student n={1} {...common} x={xs(5)} acting={() => ({ bodyTurn: 0.35, smile: 0.2 })} />
        <Ep07Student n={2} {...common} x={xs(6)} acting={() => ({ bodyTurn: 0.35, smile: 0.25 })} />
        <Ep07Student n={3} {...common} x={xs(7)} acting={() => ({ bodyTurn: 0.35, smile: 0.3 })} />
        <Ep05StandingBalak x={xs(8)} y={LINE_Y} s={bal.s * K} headScale={bal.headScale} f={f} lifeF={f} pose="standQuiet" halo={false} ground={false} />
        {[
          ["লববাবু + cane", "labababu"],
          ["লববাবু + stump", "labababu"],
          ["ইন্সপেক্টর + ছাতা", "inspector"],
          ["পণ্ডিত A", "panditA"],
          ["পণ্ডিত B", "panditB"],
          ["ছাত্র ১ (boy A)", "student1"],
          ["ছাত্র ২ (culprit)", "student2"],
          ["ছাত্র ৩ (NEW)", "student3"],
          ["বালক", "balakStanding"],
        ].map(([t, k], i) => (
          <g key={i}>
            {SHEET_BN(t, xs(i), LINE_Y + 28, 16, 600)}
            {SHEET_BN(`h ${(EP07_SIZE as any)[k].h} (${(EP07_SIZE as any)[k].ratio.toFixed(2)} x Balak)`, xs(i), LINE_Y + 48, 13)}
          </g>
        ))}

        {/* ---- close-ups ---- */}
        <g>
          <clipPath id="cu7a">
            <rect x={20} y={610} width={250} height={460} />
          </clipPath>
          <clipPath id="cu7b">
            <rect x={280} y={610} width={250} height={460} />
          </clipPath>
          <clipPath id="cu7c">
            <rect x={540} y={610} width={250} height={460} />
          </clipPath>
          <g clipPath="url(#cu7a)">
            <rect x={20} y={610} width={250} height={460} fill="#efe6d4" />
            <Ep07Labababu f={f} lifeF={f} x={165} y={640 + 394 * 2.0} scale={2.0} acting={() => ({ ...EP07_GESTURES.caneHeld, bodyTurn: 0.35 })} />
          </g>
          <g clipPath="url(#cu7b)">
            <rect x={280} y={610} width={250} height={460} fill="#efe6d4" />
            <Ep07Inspector f={f} lifeF={f} x={405} y={640 + 376 * 2.0} scale={2.0} acting={() => ({ ...EP07_GESTURES.umbrellaStick, bodyTurn: 0.35 })} />
          </g>
          <g clipPath="url(#cu7c)">
            <rect x={540} y={610} width={250} height={460} fill="#efe6d4" />
            <Ep07Student n={3} f={f} lifeF={f} x={665} y={640 + 300 * 2.0} scale={2.0} acting={() => ({ bodyTurn: 0.35, smile: 0.3 })} />
          </g>
        </g>

        {/* ---- loose props ---- */}
        <rect x={810} y={610} width={290} height={460} fill="#efe6d4" />
        <Ep07Cane x={850} y={900} len={170} rot={4} />
        <Ep07Cane x={950} y={940} len={170} rot={2} snapped gap={30} />
        <Ep07Umbrella x={1040} y={950} len={170} rot={-6} />
        <Ep07Umbrella x={950} y={1050} len={130} open={1} rot={0} />
        {SHEET_BN("cane whole, snapped; umbrella closed, open", 955, 1074, 13)}

        {/* ---- fillers ---- */}
        <rect x={1110} y={610} width={790} height={460} fill="#d5dcb2" />
        <rect x={1110} y={960} width={790} height={110} fill="#b8c58e" />
        <Ep07PupilFillers x={1150} y={850} scale={0.62} count={9} seed={7} lifeF={f} />
        <Ep07PupilFillers x={1150} y={960} scale={0.82} count={7} seed={19} lifeF={f} />
        {SHEET_BN("PUPIL_FILLERS rows (seed 7, seed 19)", 1505, 628, 15, 600)}
      </svg>
    </AbsoluteFill>
  );
};
