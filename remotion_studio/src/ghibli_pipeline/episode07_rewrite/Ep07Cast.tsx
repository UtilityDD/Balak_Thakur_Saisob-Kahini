import React from "react";
import { clamp } from "../../cinematic/core/anim";
import { CAST, type CastEntry } from "../../cinematic/rig/cast";
import { Puppet, type CastMember, type Pose, type PropRenderer, type PuppetAnchors, type PuppetProps } from "../../cinematic/rig/Puppet";
import { ContactShadow } from "../GhibliStage";

/**
 * EPISODE 7 REWRITE: THE CAST (Labababu's pathshala). Built on the shared Puppet rig and the Episode 6 cast entries;
 * nothing shared is edited. Balak himself is NOT here: use Ep05StandingBalak / Ep05SeatedBalak with EP05_BALAK_LOOK
 * (`../episode05_rewrite/Ep05RewriteCast`), at the child scales below.
 *
 * ---------------------------------------------------------------------------------------------------------------
 * SIZES (CHR-08, CHR-09). K = the adult Puppet scale at that depth (Surendra uses K). Heights are px from the ground
 * to the top of the hair at K = 1 (measured on Cast07QA's ruler; Balak standing = 265, Surendra = 375):
 *   Labababu  ~ 394  (1.49 x Balak)   tall, dignified, taller than Surendra
 *   Inspector ~ 376  (1.42 x Balak)
 *   Pandit A  ~ 367  (1.38 x Balak)   Pandit B ~ 358 (1.35 x Balak)
 *   Student 3 ~ 300  (1.13 x Balak)   a boy of about 9
 *   Student 2 ~ 287  (1.08 x Balak)   Student 1 ~ 277 (1.05 x Balak)
 * Size order in every frame: Balak < the boys < the adults. Balak standing: `s = EP07_CHILD_SCALE.standingBalak.s * K`,
 * `headScale = EP07_CHILD_SCALE.standingBalak.headScale`; seated: `s = EP07_CHILD_SCALE.seatedBalak.s * K`.
 * Every boy has `headScale 0.8` (cast entry), so the boys sit next to Balak's plate head (CHR-08).
 *
 * ---------------------------------------------------------------------------------------------------------------
 * API (all figures are Puppets in the Ghibli ink, `#ghibli-char-ink`: put <GhibliCharFilterDefs /> once in the layer)
 * ---------------------------------------------------------------------------------------------------------------
 *  EP07_CAST            { labababu, inspector, panditA, panditB, student1, student2, student3 } (CastEntry data)
 *  EP07_CHILD_SCALE     Balak's scales relative to K (same numbers as Episode 6).
 *  EP07_SIZE            the measured heights above, plus ratio versus standing Balak.
 *
 *  <Ep07Person cast={EP07_CAST.x} {...PuppetProps} shadow? ink? />
 *      Any Episode 7 Puppet with its contact shadow and the hand props "cane" and "umbrella" wired in.
 *  <Ep07Labababu {...PuppetProps (cast optional)} />   LABABABU: late 50s, tall, white dhoti, chadar, plain kurta, short
 *      grey hair, grey moustache, thin tilak. Hand prop: rProp / lProp "cane" (see below). Example:
 *      <Ep07Labababu f={f} lifeF={lifeF} x={900} y={820} scale={K} acting={() => ({ ...EP07_GESTURES.caneHeld, bodyTurn: 0.4 })} />
 *  <Ep07Inspector {...PuppetProps} />                  INSPECTOR: 1920s Bengali babu (see EP07_CAST.inspector): dhoti,
 *      long buttoned half-sleeve coat, chadar on the shoulder, spectacles, black leather shoes (drawn over the bare
 *      feet from the rig's foot anchors, they follow the walk), black umbrella: rProp / lProp "umbrella".
 *      <Ep07Inspector f={f} lifeF={lifeF} x={1200} y={820} scale={K} acting={() => EP07_GESTURES.umbrellaStick} />
 *  <Ep07Pandit variant="a" | "b" {...PuppetProps} />   PANDIT: the silent assistant teachers (two re-tints of the
 *      Labababu type: A balding, grey chadar; B younger, parted hair, tan chadar). <Ep07Pandit variant="b" f={f} x={500} y={820} scale={K} />
 *  <Ep07Student n={1|2|3} {...PuppetProps} />          STUDENT1 = village boy A (Ep 6 look), STUDENT2 = the culprit
 *      friend (Ep 6 look), STUDENT3 = a NEW boy (round face, big ears, snub nose, mustard vest). <Ep07Student n={3} f={f} x={700} y={820} scale={K} />
 *
 *  Props (ink-style SVG, they follow the Puppet's fist every frame, so no float):
 *  makeEp07CaneInHand({ snapped?, grip?, angle?, length? }) -> PropRenderer      register as `props={{ cane: makeEp07CaneInHand() }}`
 *      (Ep07Person / Ep07Labababu already register "cane" = whole, "caneSnapped" = the held stump, "caneRaised" = shorter, raised and pointing).
 *      grip = fraction of the length above the fist (default 0.18), angle = degrees from world-down toward the
 *      figure's facing side (0 straight down: planted / carried; 70 = raised, pointing; -20 behind the back).
 *  <Ep07Cane x y len? rot? snapped? gap? /> a loose cane on its own: (x, y) its foot, rot degrees clockwise from
 *      pointing up; `snapped` draws the two halves with `gap` px between them (the break on a boy's back, the
 *      pieces on the floor). The held stump of a snapped cane is makeEp07CaneInHand({ snapped: true }).
 *  makeEp07UmbrellaInHand({ open?, angle?, length? }) -> PropRenderer            (registered as "umbrella")
 *  <Ep07Umbrella x y len? rot? open? /> a loose black cloth umbrella: (x, y) the ferrule (tip) on the ground,
 *      rot degrees clockwise from upright, open 0 closed .. 1 open canopy.
 *
 *  EP07_GESTURES   pose presets to spread into a pose key: caneHeld, caneRaised, caneSnappedHeld, umbrellaStick,
 *                  umbrellaCarried, studentAttention.
 *
 *  <Ep07PupilFillers x y scale count seed? mode? spacing? lifeF? />   (also exported as PUPIL_FILLERS)
 *      A row of `count` calm painted pupils for the back rows, deterministic from `seed` (no Math.random), left to
 *      right from x (x = the left edge of the first pupil, the row grows toward +x; pass negative spacing to grow left),
 *      sitting on baseline y. mode "seated" (faces three-quarter, eyes closed or lowered) | "back" (turned away, hair
 *      only) | "mixed" (default, by seed). They breathe a hair on lifeF. Draw them BEHIND the principals, no ink filter
 *      needed (they carry their own line).
 */

/* =============================================================================================================== */
/* Cast entries                                                                                                    */
/* =============================================================================================================== */

const skinWarm = { skin: "#d9a07a", skinLight: "#f0c4a0", skinShade: "#b47853", lips: "#b0605a" };

/**
 * Labababu (লববাবু, "পোন মশায়"), late 50s, head pandit: tall and dignified, stern yet charitable. Short grey hair, a full
 * grey moustache, a thin tilak, spectacles-free; plain cream kurta with full sleeves, a plain white dhoti to the calf and
 * a white chadar over the shoulder. Bare feet. The cane is a hand prop ("cane").
 */
const LABABABU: CastEntry = {
  id: "ep07Labababu",
  age: "elder",
  sex: "m",
  height: 1.08,
  girth: 0.96,
  skin: "#c28d62",
  skinLight: "#e3b48a",
  skinShade: "#a06f49",
  lips: "#97574c",
  hair: "#8a8883",
  hairLight: "#d2cfc8",
  hairStyle: "cropped",
  outfit: "kurta",
  top: "#f3ecdb",
  topLight: "#fffaec",
  topShade: "#d3c8ae",
  topTrim: "#c5b890",
  sleeve: "full",
  lower: "dhoti",
  lowerColor: "#faf6ea",
  lowerShade: "#d6ccb5",
  lowerTrim: "#a9976e",
  dhotiLength: "calf",
  scarf: { color: "#f6f1e3", shade: "#d2c8ae", trim: "#a3926a", style: "drape" },
  mustache: "#a29f98",
  tilak: true,
  face: { faceLen: 1.08, jaw: 0.84, chin: 0.44, cheekPuff: 0.0 },
  look: { lashes: 0.15, kajal: 0, browWeight: 1.5, lipTint: "#8e4d42", mustache: 0.95, ageLines: 0.65, hairGrey: 0.8 },
  seed: 701,
};

/**
 * The Inspector (ইন্সপেক্টর বাবু), 1920s Bengali babu in his 40s or 50s: a long buttoned half-sleeve coat (a stone-grey
 * cotton coat to the knee over a short-sleeve shirt, the dhoti showing below it), a fine dhoti, a chadar folded over the
 * shoulder, steel spectacles, oiled parted hair with a grey streak, a trim moustache. Leather shoes (Ep07Inspector).
 * No chapkan, no pocket watch (STO-24).
 */
const INSPECTOR: CastEntry = {
  id: "ep07Inspector",
  age: "adult",
  sex: "m",
  height: 1.02,
  girth: 1.06,
  skin: "#caa078",
  skinLight: "#e8c39b",
  skinShade: "#a67a55",
  lips: "#9a5a50",
  hair: "#1d1612",
  hairLight: "#5b4d42",
  hairStyle: "parted",
  outfit: "kurta",
  top: "#b8b09a",
  topLight: "#d3ccb7",
  topShade: "#8f8872",
  topTrim: "#5e5a4a",
  sleeve: "half",
  lower: "dhoti",
  lowerColor: "#f5f0e2",
  lowerShade: "#d1c7ae",
  lowerTrim: "#5e5a4a",
  dhotiLength: "calf",
  scarf: { color: "#efe8d4", shade: "#cbbf9f", trim: "#6a5638", style: "drape" },
  mustache: "#1d1612",
  glasses: true,
  face: { faceLen: 1.04, jaw: 0.8, chin: 0.42, cheekPuff: 0.05 },
  look: { lashes: 0.2, kajal: 0, browWeight: 1.2, lipTint: "#94524a", mustache: 0.6, ageLines: 0.3, hairGrey: 0.2 },
  seed: 709,
};

/** Assistant pandit A (about 50): the Labababu type re-tinted: balding grey hair, a grey chadar, a short white moustache. */
const PANDIT_A: CastEntry = {
  ...LABABABU,
  id: "ep07PanditA",
  height: 1.0,
  girth: 1.05,
  skin: "#b9835a",
  skinLight: "#dcad84",
  skinShade: "#97663f",
  hairStyle: "balding",
  hair: "#9a978f",
  hairLight: "#dad7cf",
  top: "#ece3cb",
  topLight: "#faf3de",
  topShade: "#cbbf9f",
  tilak: false,
  scarf: { color: "#cfc9ba", shade: "#a9a290", trim: "#7a7258", style: "drape" },
  mustache: "#b0ada5",
  face: { faceLen: 1.0, jaw: 0.86, chin: 0.46, cheekPuff: 0.06 },
  look: { lashes: 0.15, kajal: 0, browWeight: 1.1, lipTint: "#94544a", mustache: 0.55, ageLines: 0.55, hairGrey: 0.85 },
  seed: 713,
};

/** Assistant pandit B (about 35): younger, lean, oiled parted black hair, a tan chadar, a small tilak, thin black moustache. */
const PANDIT_B: CastEntry = {
  ...LABABABU,
  id: "ep07PanditB",
  height: 0.97,
  girth: 0.86,
  skin: "#c99668",
  skinLight: "#e6bb90",
  skinShade: "#a67448",
  hairStyle: "parted",
  hair: "#16100d",
  hairLight: "#4f4036",
  top: "#f1e6c6",
  topLight: "#fbf3da",
  topShade: "#cfc19c",
  tilak: true,
  scarf: { color: "#c9a574", shade: "#a07f50", trim: "#6e4e2a", style: "drape" },
  mustache: "#16100d",
  face: { faceLen: 1.1, jaw: 0.72, chin: 0.4, cheekPuff: -0.02 },
  look: { lashes: 0.25, kajal: 0, browWeight: 1.25, lipTint: "#8e4d42", mustache: 0.4, ageLines: 0.1, hairGrey: 0 },
  seed: 719,
};

/**
 * Student 3 (the cheeky boy, about 9, Finn's part): NOT the Episode 6 elder brother. A round, full-cheeked face with big
 * ears, a snub nose and wide-set round eyes; light tan skin, short sticking-up dark-brown hair ("tousled"), a mustard
 * cotton vest over a knee dhoti with a thin green border. Barefoot.
 */
const STUDENT3: CastEntry = {
  id: "ep07Student3",
  age: "child",
  sex: "m",
  height: 1.32,
  headScale: 0.8,
  girth: 1.1,
  skin: "#e0aa7e",
  skinLight: "#f3cca4",
  skinShade: "#bb8458",
  lips: "#b8625a",
  hair: "#2f1f16",
  hairLight: "#6a4c38",
  hairStyle: "tousled",
  outfit: "vest",
  top: "#c9a043",
  topLight: "#e1bf63",
  topShade: "#9c7a2c",
  topTrim: "#f1e6c4",
  sleeve: "none",
  lower: "dhoti",
  lowerColor: "#f1ead6",
  lowerShade: "#cdc0a2",
  lowerTrim: "#5f8a52",
  dhotiLength: "knee",
  face: { crown: 1.06, cheek: 1.12, jaw: 0.96, chin: 0.46, chinRound: 0.8, eyeSize: 0.2, eyeRound: 0.66, eyeSep: 0.34, nose: 0.62, noseLen: 0.8, noseWidth: 1.1, earSize: 1.45, cheekPuff: 0.12 } as CastEntry["face"],
  look: { lashes: 0.5, kajal: 0, browWeight: 0.7, lipTint: "#b8625a", ageLines: 0, hairGrey: 0 },
  seed: 727,
};

/** The Episode 7 cast. Student 1 and 2 are the Episode 6 entries unchanged (same faces, same voices' bodies). */
export const EP07_CAST = {
  labababu: LABABABU,
  inspector: INSPECTOR,
  panditA: PANDIT_A,
  panditB: PANDIT_B,
  student1: { ...CAST.villageBoyA, id: "villageBoyA" } as CastEntry,
  student2: CAST.culpritFriend,
  student3: STUDENT3,
} satisfies Record<string, CastEntry>;

export type Ep07CastId = keyof typeof EP07_CAST;

/** Balak's scales relative to the adult scale K (identical to Episode 6, CHR-08). Multiply `s` by K. */
export const EP07_CHILD_SCALE = {
  standingBalak: { s: 0.525, headScale: 1.45 },
  seatedBalak: { s: 0.74 },
} as const;

/** Heights (px, ground to hair top, at K = 1) and the ratio versus standing Balak (265). Measured on Cast07QA's ruler. */
export const EP07_SIZE = {
  balakStanding: { h: 265, ratio: 1 },
  student1: { h: 277, ratio: 277 / 265 },
  student2: { h: 287, ratio: 287 / 265 },
  student3: { h: 300, ratio: 300 / 265 },
  panditB: { h: 358, ratio: 358 / 265 },
  panditA: { h: 367, ratio: 367 / 265 },
  inspector: { h: 376, ratio: 376 / 265 },
  labababu: { h: 394, ratio: 394 / 265 },
} as const;

/* =============================================================================================================== */
/* Hand props: the cane and the umbrella (ink-style SVG)                                                            */
/* =============================================================================================================== */

const INK = "#3A2618";

/** One cane piece from (0,0) the foot up to (0,-len): a slightly tapering bamboo kanchi with nodes. `splinter` = a ragged broken top. */
const CanePiece: React.FC<{ len: number; w?: number; splinter?: "top" | "bottom" | "none"; id: string }> = ({ len, w = 3.4, splinter = "none", id }) => {
  const w0 = w;
  const w1 = w * 0.78;
  const nodes = [0.16, 0.38, 0.6, 0.82].filter((k) => k < 0.97);
  const topY = -len;
  const ragTop = splinter === "top";
  const ragBot = splinter === "bottom";
  const body =
    `M ${-w0} 0 ` +
    (ragBot ? `L ${-w0 * 0.4} 5 L ${-w0 * 0.1} -2 L ${w0 * 0.3} 6 L ${w0} 0 ` : `Q 0 ${w0 * 0.5} ${w0} 0 `) +
    `L ${w1} ${topY} ` +
    (ragTop ? `L ${w1 * 0.5} ${topY - 7} L ${w1 * 0.1} ${topY + 2} L ${-w1 * 0.3} ${topY - 6} L ${-w1} ${topY} ` : `Q 0 ${topY - w1 * 0.6} ${-w1} ${topY} `) +
    `Z`;
  return (
    <g>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b9923f" />
          <stop offset="45%" stopColor="#e2c473" />
          <stop offset="100%" stopColor="#8d6a2a" />
        </linearGradient>
      </defs>
      <path d={body} fill={`url(#${id})`} stroke={INK} strokeWidth={1.3} strokeLinejoin="round" />
      {nodes.map((k) => (
        <path key={k} d={`M ${-w0 * 1.08} ${-len * k} Q 0 ${-len * k + 1.6} ${w0 * 1.08} ${-len * k}`} stroke={INK} strokeWidth={1} fill="none" opacity={0.85} />
      ))}
      {ragTop && <path d={`M ${-w1 * 0.3} ${topY - 6} L ${-w1 * 0.1} ${topY + 6} M ${w1 * 0.5} ${topY - 7} L ${w1 * 0.2} ${topY + 8}`} stroke="#f0dca0" strokeWidth={0.9} fill="none" />}
    </g>
  );
};

/**
 * A loose bamboo cane (কঞ্চি), ink style. (x, y) = its foot; `rot` degrees clockwise from pointing up; `len` px (default
 * 150). snapped: the two halves of the broken cane, `gap` px apart along the cane (the upper half's foot is ragged, the
 * lower half's top is ragged); the break is at 55% of the length.
 */
export const Ep07Cane: React.FC<{ x: number; y: number; len?: number; rot?: number; snapped?: boolean; gap?: number }> = ({ x, y, len = 150, rot = 0, snapped = false, gap = 26 }) => {
  const id = `e7c${Math.round(x * 7 + y * 3)}${snapped ? "s" : "w"}`;
  return (
    <g transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${rot.toFixed(2)})`}>
      {!snapped ? (
        <CanePiece len={len} id={id} />
      ) : (
        <>
          <CanePiece len={len * 0.55} splinter="top" id={id + "a"} />
          <g transform={`translate(0, ${(-len * 0.55 - gap).toFixed(2)}) rotate(${(gap * 0.5).toFixed(1)})`}>
            <CanePiece len={len * 0.45} splinter="bottom" id={id + "b"} />
          </g>
        </>
      )}
    </g>
  );
};

/**
 * The cane in the Puppet's fist (rProp / lProp "cane"). The hand frame is rotated back to the world, so the cane keeps
 * its world angle however the forearm turns and always passes through the closed fist. grip = fraction of the length above
 * the fist; angle = degrees from world-down toward the figure's facing side; length in prop units (about 3.2 x the
 * hand size: default 172 reaches the ground from a hand at the hip, shorten it for a carried cane). snapped: the held stump only (about 55% of the length,
 * ragged end), the other half is a loose <Ep07Cane snapped> or a second piece the scene places.
 */
export const makeEp07CaneInHand =
  (o: { snapped?: boolean; grip?: number; angle?: number; length?: number } = {}): PropRenderer =>
  ({ worldRot, side, scale }) => {
    const L = (o.length ?? 172) * (o.snapped ? 0.55 : 1);
    const grip = o.grip ?? 0.18;
    const ang = o.angle ?? 8;
    // world-down = +y after rotate(-worldRot); side flips the lean so "toward facing side" is consistent
    return (
      <g transform={`scale(${scale}) rotate(${(-worldRot + side * -ang).toFixed(2)})`}>
        <g transform={`translate(0, ${(L * (1 - grip)).toFixed(2)})`}>
          <CanePiece len={L} splinter={o.snapped ? "top" : "none"} id={`e7ch${o.snapped ? "s" : "w"}`} />
        </g>
      </g>
    );
  };

/** Crook handle: the shaft's end at (0, y) curling over to the right (a walking-stick J). */
const Crook: React.FC<{ y: number }> = ({ y }) => {
  const d = `M 0 ${y} L 0 ${y - 4} Q 0 ${y - 17} 10 ${y - 16} Q 17 ${y - 15} 17 ${y - 6}`;
  return (
    <g>
      <path d={d} stroke="#4a2f19" strokeWidth={4.4} fill="none" strokeLinecap="round" />
      <path d={d} stroke={INK} strokeWidth={0.9} fill="none" strokeLinecap="round" opacity={0.7} />
      <path d={`M 1 ${y - 6} Q 1 ${y - 14} 9 ${y - 14}`} stroke="#8a5c36" strokeWidth={1.2} fill="none" opacity={0.8} />
    </g>
  );
};

const UMB_GRAD = (id: string) => (
  <defs>
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#403c3a" />
      <stop offset="50%" stopColor="#1d1b1a" />
      <stop offset="100%" stopColor="#0d0c0c" />
    </linearGradient>
  </defs>
);

/**
 * CLOSED umbrella, carried frame: the ferrule (tip) at (0, 0), the furled black cloth tapering up over the lower 62% of
 * the length, bare shaft above it and the crook handle at y = -len.
 */
const UmbrellaClosed: React.FC<{ len: number; id: string }> = ({ len, id }) => {
  const top = -len * 0.62;
  return (
    <g>
      {UMB_GRAD(id)}
      <path d={`M 0 ${-len} L 0 0`} stroke="#5a3d22" strokeWidth={2.6} strokeLinecap="round" />
      <Crook y={-len} />
      <path d={`M 0 ${top - 2} Q -8.5 ${top * 0.5} -7 -5 L 7 -5 Q 8.5 ${top * 0.5} 0 ${top - 2} Z`} fill={`url(#${id})`} stroke={INK} strokeWidth={1.3} strokeLinejoin="round" />
      <path d={`M -5 -5 Q 0 -1 5 -5`} stroke={INK} strokeWidth={1} fill="none" />
      <path d={`M 3 ${top * 0.9} Q 6 ${top * 0.5} 4.5 -7`} stroke="#5f5a55" strokeWidth={0.9} fill="none" />
      <path d={`M -7 ${top * 0.3} L 7 ${top * 0.3} M -7.6 ${top * 0.58} L 7.6 ${top * 0.58}`} stroke="#6f6a63" strokeWidth={1} opacity={0.8} />
      <path d={`M 0 0 L 0 8`} stroke="#8a8a86" strokeWidth={3} strokeLinecap="round" />
      <path d={`M 0 0 L 0 8`} stroke={INK} strokeWidth={0.7} />
    </g>
  );
};

/** OPEN umbrella, in use: the crook handle at (0, 0), the shaft up (-y), the canopy of radius up to 60 on top. */
const UmbrellaOpen: React.FC<{ len: number; open: number; id: string }> = ({ len, open, id }) => {
  const o = clamp(open);
  const R = 14 + 46 * o;
  const topY = -len;
  const skirtY = topY + 8 + 22 * o;
  return (
    <g>
      {UMB_GRAD(id)}
      <path d={`M 0 -6 L 0 ${topY}`} stroke="#5a3d22" strokeWidth={2.6} strokeLinecap="round" />
      <path d={`M 0 0 L 0 -3 Q 0 12 -9 11 Q -15 10 -15 3`} stroke="#4a2f19" strokeWidth={4.4} fill="none" strokeLinecap="round" />
      <path d={`M 0 ${topY - 3} Q ${-R * 0.9} ${topY + 3} ${-R} ${skirtY} Q ${-R * 0.5} ${skirtY + 5} 0 ${skirtY + 2} Q ${R * 0.5} ${skirtY + 5} ${R} ${skirtY} Q ${R * 0.9} ${topY + 3} 0 ${topY - 3} Z`} fill={`url(#${id})`} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      {[-0.62, -0.28, 0.28, 0.62].map((k) => (
        <path key={k} d={`M 0 ${topY - 1} Q ${R * k * 0.9} ${topY + 6} ${R * k} ${skirtY + 2}`} stroke="#5f5a55" strokeWidth={0.8} fill="none" />
      ))}
      <path d={`M ${-R * 0.78} ${skirtY - 1} Q ${-R * 0.4} ${skirtY + 3} 0 ${skirtY + 1}`} stroke="#756f68" strokeWidth={0.9} fill="none" opacity={0.7} />
      <path d={`M 0 ${topY - 3} L 0 ${topY - 9}`} stroke="#8a8a86" strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
};

/**
 * A loose black cloth umbrella (ছাতা). CLOSED (open = 0, default): (x, y) = the ferrule on the ground, standing or leaning,
 * the crook handle at the top; `rot` degrees clockwise from upright. OPEN (open > 0): (x, y) = the crook handle (where the
 * hand is), the canopy above; rot as before. `len` px (default 140 closed, 110 open).
 */
export const Ep07Umbrella: React.FC<{ x: number; y: number; len?: number; rot?: number; open?: number }> = ({ x, y, len, rot = 0, open = 0 }) => {
  const id = `e7u${Math.round(x * 5 + y * 3)}`;
  return (
    <g transform={`translate(${x.toFixed(2)}, ${y.toFixed(2)}) rotate(${rot.toFixed(2)})`}>
      {open > 0.02 ? <UmbrellaOpen len={len ?? 110} open={open} id={id} /> : <UmbrellaClosed len={len ?? 140} id={id} />}
    </g>
  );
};

/**
 * The umbrella in the Puppet's fist (rProp / lProp "umbrella"). Closed (default): carried like a walking stick, the
 * crook handle in the fist, the furled cloth and ferrule down toward the ground; angle = degrees from world-down toward the
 * facing side (default 10). Open (open > 0): the shaft goes up through the fist, the canopy above (raise the arm,
 * rS about 70); angle = lean from upright. length in prop units (default 150 closed, 90 open).
 */
export const makeEp07UmbrellaInHand =
  (o: { open?: number; angle?: number; length?: number } = {}): PropRenderer =>
  ({ worldRot, side, scale }) => {
    const open = o.open ?? 0;
    const ang = o.angle ?? 10;
    if (open > 0.02) {
      const L = o.length ?? 90;
      return (
        <g transform={`scale(${scale}) rotate(${(-worldRot + side * ang).toFixed(2)})`}>
          <UmbrellaOpen len={L} open={open} id="e7uo" />
        </g>
      );
    }
    const L = o.length ?? 150;
    return (
      <g transform={`scale(${scale}) rotate(${(-worldRot + side * -ang).toFixed(2)})`}>
        <g transform={`translate(0, ${(L * 0.92).toFixed(2)})`}>
          <UmbrellaClosed len={L} id="e7uh" />
        </g>
      </g>
    );
  };

/* =============================================================================================================== */
/* Gesture presets                                                                                                 */
/* =============================================================================================================== */

/** Pose presets (spread into a pose key; shoulder / elbow values are for the right arm and bodyTurn > 0). */
export const EP07_GESTURES = {
  /** Labababu stands with the cane held low in the right fist, tip near the ground (stern, waiting). */
  caneHeld: { rProp: "cane", rHand: "hold", rS: 12, rE: 38 } as Partial<Pose>,
  /** The cane raised and pointing out toward a boy (prop "caneRaised" = makeEp07CaneInHand({ angle: 75, grip: 0.2, length: 130 })). */
  caneRaised: { rProp: "caneRaised", rHand: "hold", rS: 62, rE: 34 } as Partial<Pose>,
  /** The held stump of the snapped cane (props "caneSnapped"). */
  caneSnappedHeld: { rProp: "caneSnapped", rHand: "hold", rS: 14, rE: 44 } as Partial<Pose>,
  /** Inspector with the closed umbrella held like a stick, ferrule near the ground. */
  umbrellaStick: { rProp: "umbrella", rHand: "hold", rS: 10, rE: 34 } as Partial<Pose>,
  /** Inspector carrying the umbrella hooked on the forearm, lower and slanting (walking). */
  umbrellaCarried: { rProp: "umbrella", rHand: "hold", rS: 20, rE: 58 } as Partial<Pose>,
  /** A pupil sitting up, attentive: calm lift of the head, a small smile. */
  studentAttention: { lean: 2, headNod: -1, eyeY: -0.1, smile: 0.12 } as Partial<Pose>,
} as const;

/* =============================================================================================================== */
/* Components                                                                                                      */
/* =============================================================================================================== */

const HAND_PROPS: Record<string, PropRenderer> = {
  cane: makeEp07CaneInHand(),
  caneSnapped: makeEp07CaneInHand({ snapped: true }),
  caneRaised: makeEp07CaneInHand({ angle: 75, grip: 0.2, length: 130 }),
  umbrella: makeEp07UmbrellaInHand(),
};

export type Ep07PersonProps = PuppetProps & { shadow?: boolean; ink?: boolean; shadowRx?: number };

/** Any Episode 7 Puppet in the Ghibli ink with its contact shadow and the hand props "cane" / "caneSnapped" / "umbrella". */
export const Ep07Person: React.FC<Ep07PersonProps> = ({ shadow = true, ink = true, shadowRx, props, ...pp }) => {
  const s = pp.scale ?? 1;
  const rx = shadowRx ?? (pp.seated ? 70 : 44) * s * pp.cast.height;
  return (
    <g filter={ink ? "url(#ghibli-char-ink)" : undefined}>
      {shadow && <ContactShadow x={pp.x} y={pp.y + 1} rx={rx} ry={rx * 0.22} opacity={0.3} />}
      <Puppet {...pp} props={{ ...HAND_PROPS, ...(props ?? {}) }} />
    </g>
  );
};

type NoCast = Omit<Ep07PersonProps, "cast"> & { cast?: CastMember };

/** LABABABU (see the header). */
export const Ep07Labababu: React.FC<NoCast> = ({ cast = EP07_CAST.labababu, ...rest }) => <Ep07Person {...rest} cast={cast} />;

/** PANDIT: variant "a" (balding, grey chadar) or "b" (younger, parted hair, tan chadar). Silent assistant teachers. */
export const Ep07Pandit: React.FC<NoCast & { variant?: "a" | "b" }> = ({ variant = "a", cast, ...rest }) => (
  <Ep07Person {...rest} cast={cast ?? (variant === "b" ? EP07_CAST.panditB : EP07_CAST.panditA)} />
);

/** STUDENT n = 1 (village boy A), 2 (the culprit friend), 3 (the new cheeky boy). */
export const Ep07Student: React.FC<NoCast & { n?: 1 | 2 | 3 }> = ({ n = 1, cast, ...rest }) => (
  <Ep07Person {...rest} cast={cast ?? (n === 3 ? EP07_CAST.student3 : n === 2 ? EP07_CAST.student2 : EP07_CAST.student1)} />
);

/** Draws its child function's result at its own render time (after the siblings before it have rendered). */
const Late: React.FC<{ draw: () => React.ReactNode }> = ({ draw }) => <>{draw()}</>;

/** One black leather shoe, sole centre (x, y), toe toward `dir` (+1 right / -1 left); `open` 0..1 how side-on it is. */
const Shoe: React.FC<{ x: number; y: number; s: number; dir: 1 | -1; side: number; lift: number }> = ({ x, y, s, dir, side, lift }) => {
  const L = 25 * s;
  const H = 12.5 * s;
  const cx = x + dir * L * 0.12;
  const cy = y - lift;
  const d =
    `M ${cx - dir * L * 0.55} ${cy - H * 1.25} ` + // back of the ankle opening
    `Q ${cx - dir * L * 0.62} ${cy - H * 0.2} ${cx - dir * L * 0.55} ${cy} ` + // heel
    `L ${cx + dir * L * 0.55} ${cy} ` + // sole
    `Q ${cx + dir * L * 0.82} ${cy - H * 0.2} ${cx + dir * L * 0.5} ${cy - H * 0.95} ` + // toe cap
    `Q ${cx + dir * L * 0.1} ${cy - H * 1.2} ${cx - dir * L * 0.2} ${cy - H * 1.3} Z`; // vamp up to the ankle
  return (
    <g>
      <path d={d} fill="#1c1715" stroke={INK} strokeWidth={1.1} strokeLinejoin="round" />
      <path d={`M ${cx - dir * L * 0.5} ${cy - 0.6 * s} L ${cx + dir * L * 0.55} ${cy - 0.6 * s}`} stroke="#4a403a" strokeWidth={1.4 * s} strokeLinecap="round" />
      <path d={`M ${cx + dir * L * 0.05} ${cy - H * 1.05} Q ${cx + dir * L * 0.35} ${cy - H * 0.9} ${cx + dir * L * 0.52} ${cy - H * 0.55}`} stroke="#6a5c52" strokeWidth={0.9} fill="none" opacity={0.7} />
    </g>
  );
};

/**
 * INSPECTOR: EP07_CAST.inspector with leather shoes drawn over the bare feet from the rig's foot anchors (`anchors().feet`),
 * so they follow the walk and stay planted; plus the hand props. `shoes` (default true) can be turned off for a close-up on
 * the face. Pass your own `anchors` callback as usual, it is still called.
 */
export const Ep07Inspector: React.FC<NoCast & { shoes?: boolean }> = ({ cast = EP07_CAST.inspector, shoes = true, shadow = true, ink = true, shadowRx, props, anchors, ...pp }) => {
  const cap: { a: PuppetAnchors | null } = { a: null };
  const s = pp.scale ?? 1;
  const rx = shadowRx ?? (pp.seated ? 70 : 44) * s * cast.height;
  const bt = (pp.acting?.(pp.f) as Partial<Pose> | undefined)?.bodyTurn ?? 0;
  const dir: 1 | -1 = (bt >= 0 ? 1 : -1) * (pp.flip ? -1 : 1) as 1 | -1;
  return (
    <g filter={ink ? "url(#ghibli-char-ink)" : undefined}>
      {shadow && <ContactShadow x={pp.x} y={pp.y + 1} rx={rx} ry={rx * 0.22} opacity={0.3} />}
      <Puppet
        {...pp}
        cast={cast}
        props={{ ...HAND_PROPS, ...(props ?? {}) }}
        anchors={(a) => {
          cap.a = a;
          anchors?.(a);
        }}
      />
      {shoes && !pp.seated && (
        <Late
          draw={() =>
            cap.a ? (
              <g>
                {cap.a.feet.map((ft) => (
                  <Shoe key={ft.side} x={ft.x} y={ft.y} s={s * Math.sqrt(cast.height)} dir={dir} side={ft.side} lift={ft.lift} />
                ))}
              </g>
            ) : null
          }
        />
      )}
    </g>
  );
};

/* =============================================================================================================== */
/* Pupil fillers                                                                                                   */
/* =============================================================================================================== */

const rng = (seed: number) => {
  let a = (seed * 2654435761) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const FILLER_SKIN = ["#c8946a", "#b8825a", "#d6a47a", "#a8744e", "#c28a60"];
const FILLER_SKIN_SH = ["#a8744e", "#986a46", "#b88a62", "#8a5c3a", "#a47650"];
const FILLER_HAIR = ["#1a1210", "#241812", "#2c1d15", "#15100d"];
/** muted, calm, green-village palette for the cloth: fawn, sage, faded indigo, undyed cotton, soft ochre */
const FILLER_CLOTH = ["#efe6cf", "#c7cf9e", "#8ea77c", "#7d93a6", "#e0c88f", "#d9d1b8", "#a9b88a"];
const FILLER_CLOTH_SH = ["#cfc3a6", "#a2ab76", "#6b8660", "#5f7385", "#bda468", "#b4ac94", "#85946a"];

const Filler: React.FC<{ x: number; y: number; s: number; r: () => number; mode: "seated" | "back"; breath: number }> = ({ x, y, s, r, mode, breath }) => {
  const si = Math.floor(r() * FILLER_SKIN.length);
  const ci = Math.floor(r() * FILLER_CLOTH.length);
  const skin = FILLER_SKIN[si];
  const skinSh = FILLER_SKIN_SH[si];
  const hair = FILLER_HAIR[Math.floor(r() * FILLER_HAIR.length)];
  const hs = 0.92 + r() * 0.16; // head size
  const tilt = (r() - 0.5) * 7; // head tilt, degrees
  const turn = (r() - 0.5) * 0.8; // 3/4 turn for seated faces
  const bare = r() < 0.4;
  const hr = 29 * hs * s;
  const shW = 40 * s;
  const shY = y - 98 * s + breath * s;
  const headY = y - 138 * s + breath * 0.6 * s;
  const cloth = FILLER_CLOTH[ci];
  const clothSh = FILLER_CLOTH_SH[ci];
  const sw = 1.2;
  return (
    <g>
      {/* crossed legs and lap (a low wide mound of cloth) */}
      <path d={`M ${x - 62 * s} ${y} Q ${x - 66 * s} ${y - 26 * s} ${x - 30 * s} ${y - 36 * s} Q ${x} ${y - 42 * s} ${x + 30 * s} ${y - 36 * s} Q ${x + 66 * s} ${y - 26 * s} ${x + 62 * s} ${y} Q ${x} ${y + 7 * s} ${x - 62 * s} ${y} Z`} fill="#f1e9d3" stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
      <path d={`M ${x - 40 * s} ${y - 12 * s} Q ${x - 5 * s} ${y - 22 * s} ${x + 40 * s} ${y - 10 * s}`} stroke="#c9bd9e" strokeWidth={1} fill="none" />
      {/* torso */}
      <path d={`M ${x - shW} ${y - 34 * s} Q ${x - shW - 3 * s} ${shY + 4 * s} ${x - shW * 0.78} ${shY} Q ${x} ${shY - 11 * s} ${x + shW * 0.78} ${shY} Q ${x + shW + 3 * s} ${shY + 4 * s} ${x + shW} ${y - 34 * s} Z`} fill={bare ? skin : cloth} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
      <path d={`M ${x + shW * 0.35} ${shY + 2 * s} Q ${x + shW * 0.7} ${(shY + y - 34 * s) / 2} ${x + shW * 0.62} ${y - 36 * s}`} stroke={bare ? skinSh : clothSh} strokeWidth={2.2 * s} fill="none" opacity={0.6} />
      {/* neck */}
      <path d={`M ${x - 9 * s} ${shY - 4 * s} L ${x - 8 * s} ${headY + hr * 0.7} L ${x + 8 * s} ${headY + hr * 0.7} L ${x + 9 * s} ${shY - 4 * s} Z`} fill={mode === "back" ? skinSh : skin} stroke={INK} strokeWidth={sw * 0.8} />
      {/* head */}
      <g transform={`rotate(${tilt.toFixed(1)}, ${x}, ${headY + hr * 0.8})`}>
        <ellipse cx={x} cy={headY} rx={hr * 0.9} ry={hr} fill={skin} stroke={INK} strokeWidth={sw} />
        {/* ears */}
        <ellipse cx={x - hr * 0.9} cy={headY + hr * 0.1} rx={hr * 0.16} ry={hr * 0.26} fill={skin} stroke={INK} strokeWidth={sw * 0.8} />
        <ellipse cx={x + hr * 0.9} cy={headY + hr * 0.1} rx={hr * 0.16} ry={hr * 0.26} fill={skin} stroke={INK} strokeWidth={sw * 0.8} />
        {mode === "back" ? (
          <path d={`M ${x - hr * 0.92} ${headY + hr * 0.15} Q ${x - hr * 1.0} ${headY - hr * 1.05} ${x} ${headY - hr * 1.05} Q ${x + hr * 1.0} ${headY - hr * 1.05} ${x + hr * 0.92} ${headY + hr * 0.15} Q ${x + hr * 0.7} ${headY + hr * 0.55} ${x} ${headY + hr * 0.6} Q ${x - hr * 0.7} ${headY + hr * 0.55} ${x - hr * 0.92} ${headY + hr * 0.15} Z`} fill={hair} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
        ) : (
          <>
            <path d={`M ${x - hr * 0.92} ${headY - hr * 0.05} Q ${x - hr * 0.95} ${headY - hr * 1.08} ${x + hr * 0.05} ${headY - hr * 1.06} Q ${x + hr * 0.98} ${headY - hr * 1.0} ${x + hr * 0.92} ${headY - hr * 0.1} Q ${x + hr * 0.55} ${headY - hr * 0.58} ${x + turn * hr * 0.3} ${headY - hr * 0.55} Q ${x - hr * 0.5} ${headY - hr * 0.6} ${x - hr * 0.92} ${headY - hr * 0.05} Z`} fill={hair} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />
            {/* lowered calm eyes (closed arcs), a tiny nose and mouth */}
            <path d={`M ${x - hr * 0.5 + turn * hr * 0.25} ${headY + hr * 0.08} q ${hr * 0.18} ${hr * 0.12} ${hr * 0.36} 0`} stroke={INK} strokeWidth={1.2} fill="none" strokeLinecap="round" />
            <path d={`M ${x + hr * 0.14 + turn * hr * 0.25} ${headY + hr * 0.08} q ${hr * 0.18} ${hr * 0.12} ${hr * 0.36} 0`} stroke={INK} strokeWidth={1.2} fill="none" strokeLinecap="round" />
            <path d={`M ${x + turn * hr * 0.3} ${headY + hr * 0.2} q ${hr * 0.06} ${hr * 0.22} ${-hr * 0.04} ${hr * 0.3}`} stroke={skinSh} strokeWidth={1.2} fill="none" strokeLinecap="round" />
            <path d={`M ${x - hr * 0.2 + turn * hr * 0.3} ${headY + hr * 0.62} q ${hr * 0.2} ${hr * 0.08} ${hr * 0.4} 0`} stroke="#8a4a40" strokeWidth={1.3} fill="none" strokeLinecap="round" />
          </>
        )}
      </g>
    </g>
  );
};

/**
 * PUPIL_FILLERS: a row of `count` calm painted pupils for the back rows (see the header). Deterministic from `seed`.
 * Scale 1 = a seated boy about 175 px tall (like Balak seated at K = 1); the row advances `spacing` px per pupil (default
 * 118 x scale). Pupils are drawn left to right in order; in a classroom draw the back row first.
 */
export const Ep07PupilFillers: React.FC<{
  x: number;
  y: number;
  scale?: number;
  count: number;
  seed?: number;
  mode?: "seated" | "back" | "mixed";
  spacing?: number;
  lifeF?: number;
}> = ({ x, y, scale = 1, count, seed = 7, mode = "mixed", spacing, lifeF = 0 }) => {
  const r = rng(seed);
  const step = spacing ?? 118 * scale;
  return (
    <g>
      {Array.from({ length: Math.max(0, Math.round(count)) }, (_, i) => {
        const m: "seated" | "back" = mode === "mixed" ? (r() < 0.3 ? "back" : "seated") : mode;
        const jx = (r() - 0.5) * 16 * scale;
        const jy = (r() - 0.5) * 6 * scale;
        const ph = r() * 6.28;
        // a hair of breath on the life clock, different per pupil, only up to ~1 px
        const breath = Math.sin(lifeF * 0.07 + ph) * 0.9 + Math.sin(lifeF * 0.031 + ph * 2) * 0.4;
        return <Filler key={i} x={x + i * step + jx} y={y + jy} s={scale} r={r} mode={m} breath={breath} />;
      })}
    </g>
  );
};

export const PUPIL_FILLERS = Ep07PupilFillers;
