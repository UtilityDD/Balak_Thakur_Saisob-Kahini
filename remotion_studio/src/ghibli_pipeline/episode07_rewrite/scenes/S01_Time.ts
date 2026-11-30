import { EP07R_RMS, ep07rSpan } from "../timing";

/** Scene 01 clocks. Every number is scene-local and read from timing.ts (spans) or from the voice envelope (phrase windows). */
export const SC = "01_pathshala_chanting_and_rules";
const sp = (k: string) => ep07rSpan(SC, k);
export const AG1 = sp("AG1_pathshala_chanting_wide");
export const A = sp("01a_Student1_MathChant.wav");
export const P1 = sp("P1");
export const B = sp("01b_Narrator_LabababuNature.wav");
export const AG2 = sp("AG2_tree_yard_punishments");
export const C = sp("01c_Student1_JailorJoke.wav");
export const D = sp("01d_Labababu_NoHolidayRule.wav");
export const P2 = sp("P2");
export const E = sp("01e_Narrator_BiruFirstDay.wav");
export const P3 = sp("P3");
export const END = P3.to + 12;

/** Phrase windows of a clip (scene-local frames): runs of voice separated by a silence of at least `minGap` frames. */
export const phrases = (file: string, minGap = 14): Array<[number, number]> => {
  const env = EP07R_RMS[file] ?? [];
  const w = sp(file);
  const out: Array<[number, number]> = [];
  let s: number | null = null;
  let quiet = 0;
  for (let i = 0; i < env.length; i++) {
    if (env[i] > 0.05) {
      if (s === null) s = i;
      quiet = 0;
    } else if (s !== null) {
      quiet++;
      if (quiet >= minGap) {
        out.push([w.from + s, w.from + i - quiet + 1]);
        s = null;
      }
    }
  }
  if (s !== null) out.push([w.from + s, w.from + env.length - 1]);
  return out;
};

/** 01a: the lead's four calls, and the chorus windows that answer each (the gap after it). */
export const CHANT = phrases("01a_Student1_MathChant.wav", 20);
export const CHORUS: Array<[number, number]> = CHANT.map((c, i) => [c[1] + 2, i < CHANT.length - 1 ? CHANT[i + 1][0] - 2 : P1.from + 22]);
/** 01b: five narration phrases (fame, service, rice and cloth, the other face, the trembling rows). */
export const NAT = phrases("01b_Narrator_LabababuNature.wav", 14);
/** 01e: six runs: admitted, the tree boys, the cane, "pained Biru", the tear, the tear falls. */
export const BIR = phrases("01e_Narrator_BiruFirstDay.wav", 14);
