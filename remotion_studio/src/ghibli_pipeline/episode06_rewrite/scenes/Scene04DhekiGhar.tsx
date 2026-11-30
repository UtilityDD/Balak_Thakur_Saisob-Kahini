import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { clamp, EASE, hash, lerp, makeActing, noise1, type PoseKey } from "../../../cinematic/core/anim";
import type { Cam } from "../../../cinematic/core/Stage";
import { BASE_POSE, headShake, type Lighting, type Pose, scoldPulse, stampPulse, STAMP } from "../../../cinematic/rig/Puppet";
import { Sparrow } from "../../../cinematic/life/VillageLife";
import { GhibliSunShafts } from "../../core/GhibliAtmosphere";
import { GhibliDappledLight } from "../../core/GhibliLifeKit";
import { PondButterflies } from "../../episode04/Ep04PondLife";
import { CalmGroundCover as PondBankGroundCover } from "./Ep06Calm";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { ContactShadow, GhibliCharFilterDefs, GhibliGrade, GhibliLayer, GhibliPreload, GhibliStage } from "../../GhibliStage";
import { ep05GlowBeat } from "../../episode05_rewrite/Ep05BalakDivine";
import { Ep05Person, Ep05SeatedBalak, Ep05StandingBalak } from "../../episode05_rewrite/Ep05RewriteCast";
import { EP05R_LIGHT } from "../../episode05_rewrite/Ep05RewriteCast";
import { camAt, FigureDefs, frameOn, PaintedPlate, PLATE_RECT, plateKeep, type Shot, shotAt, WarmWash } from "../../episode05_rewrite/scenes/RewriteKit";
import { ep06rPhraseLocal } from "../subtitles";
import { ep06rRoleRms, ep06rSpan } from "../timing";
import { ROLE_CAST6, roleMouth6 } from "./Ep06Skel";

/**
 * Scene 04 `04_dheki_ghar_here_too_puja` (Chapter 12, part 1; blueprint section 4). Acting pass 2026-11-29.
 *
 * STORY: bathed women pound chira in the thatched dheki-ghar (the foot-pedal beam: Gini Ma stamps the pedal, the pestle
 * rises and falls into the stone mortar, the second woman turns the chira between strokes: AG7 + the dheki thud), while a
 * few boys, Biru among them (04a: "আমাদের উদাসীন বীরুও ছিল"), sit in the mango boughs over the thatch. Stray droplets run
 * off the eave onto the winnowing tray (never crude: no body is shown doing it). 04b: Gini Ma shoos ("সর সর"), sees the
 * drops ("অ্যাঁ!") and cries out; both women stop. 04c: the boys drop out of the tree behind the low leaves and point at
 * Biru; 04c's speaker blames him, AG8: they bolt left along the lawn. 04d: Biru alone bears the scolding (Gini Ma's finger,
 * the second woman's murmur), glances back at the empty lane, sighs; 04e "হায় রে, এখানেও পূজো!" then P5 (held).
 *
 * STAND-IN SET (swappable): the new plate `dheki_ghar_mango_courtyard.png` does not exist. DHEKI_VIEW below names the
 * stand-in (ghibli_ep06/ujanchar_veranda_back + the painted mango cut-out); the dheki shed (thatch roof, posts, beam,
 * mortar, tray) is drawn here in SVG over it. When the real plate is painted set DHEKI_VIEW.plate, empty `tree` and set
 * SHED_DRAWN false (the SVG pieces are then skipped; the figures and props keep working from the SHED/DHEKI anchors).
 *
 * Everything is keyed to the generated spans and caption phrases (span(), ep06rPhraseLocal), never to raw frames except
 * small offsets inside a span. Scene-local frame f is the story clock; the pauses are beats where only life moves.
 */

const SC = "04_dheki_ghar_here_too_puja";
const span = (k: string) => ep06rSpan(SC, k);

/* ------------------------------------------------------------------ */
/* View (the one swappable thing)                                      */
/* ------------------------------------------------------------------ */

const DHEKI_VIEW = {
  plate: "images/ghibli_ep06/ujanchar_veranda_back.png",
  tree: { href: "images/ghibli_ep05/tree_mango_sketch.png", x: 1100, y: 905, h: 860, aspect: 1291 / 1240 } as { href: string; x: number; y: number; h: number; aspect: number } | null,
  /** the SVG shed (roof, posts, beam, mortar) is drawn only for the stand-in plate */
  shedDrawn: true,
};
const PRELOAD = [DHEKI_VIEW.plate, ...(DHEKI_VIEW.tree ? [DHEKI_VIEW.tree.href] : []), "images/ghibli_ep06/prop_clay_kolshi.png", "images/ghibli_ep06/prop_bamboo_basket.png", "images/ghibli_ep06/prop_rice_sack.png"];

/* ------------------------------------------------------------------ */
/* Anchors                                                             */
/* ------------------------------------------------------------------ */

const GROUND = 985;
const TREE_X = 1100;
const SHED = { x0: 1330, x1: 1960, ridge: 400, eave: 524 };
const STEP = { x0: 1410, x1: 1545, top: 922 };
const GINI = { x: 1472, y: STEP.top, s: 0.74 };
const PIVOT = { x: 1620, y: 905 };
const TAIL = 140;
const FRONT = 150;
const MORTAR = { x: 1770, y: GROUND - 2 };
const PESTLE_L = 62;
const TRAY = { x: 1550, y: 1030 };
const WOMAN_B = { x: 1852, y: 986, s: 0.72 };
const BIRU = { x: 1075, y: 1000, s: 0.44 };
const BOUGH = { a: { x: 1085, y: 535 }, b: { x: 1520, y: 410 } };
const boughY = (x: number) => lerp(BOUGH.a.y, BOUGH.b.y, clamp((x - BOUGH.a.x) / (BOUGH.b.x - BOUGH.a.x)));
const SEAT = [
  { x: 1300, s: 0.6 },
  { x: 1390, s: 0.6 },
  { x: 1470, s: 0.72 },
];
const BIRU_SEAT = { x: 1215, y: boughY(1215) + 6, s: 0.5 };
const LIGHT: Lighting = { ...EP05R_LIGHT.lateMorning, rimStrength: 0.35 };
const LIGHT_SHADE: Lighting = { ...EP05R_LIGHT.lateMorning, rimStrength: 0.15, brightness: 0.92 };

/* ------------------------------------------------------------------ */
/* Spans and phrase cues                                               */
/* ------------------------------------------------------------------ */

const a04 = span("04a_Narrator_DhekiGharSetup.wav");
const ag7 = span("AG7_dheki_and_mangoes");
const l4b = span("04b_DhekiWoman_Outcry.wav");
const l4c = span("04c_Playmate2_BlameBiru.wav");
const ag8 = span("AG8_boys_bolt");
const l4d = span("04d_Narrator_LeftAloneScolded.wav");
const l4e = span("04e_Balak_HereTooPuja.wav");
const p5 = span("P5");
const ph = (snip: string, fb: number) => ep06rPhraseLocal(SC, snip, fb);

const K = {
  snan: ph("একদিন ঢেকী", a04.from + 6),
  shuchi: ph("শুচি হয়ে", a04.from + 66),
  asnat: ph("অস্নাত", a04.from + 164),
  sark: ph("সারাক্ষণ", a04.from + 357),
  boys: ph("ওদিকে কয়েকটা", a04.from + 264),
  chale: ph("ঢেকী ঘরের চালে", a04.from + 560),
  biru: ph("তাদের মধ্যে", a04.from + 380),
  sar: l4b.from + 2,
  an: ph("অ্যাঁ", l4b.from + 70),
  ke: ph("কে, কে এমন", l4b.from + 143),
  dosh: ph("নিজেদের দোষ", l4d.from + 8),
  palal: ph("বন্ধুরা সব", l4d.from + 64),
  chup: ph("বীরু চুপ করে", l4d.from + 110),
  pechon: ph("তারপর পেছন", l4d.from + 183),
  dirgho: ph("দীর্ঘশ্বাস", l4d.from + 243),
};

/* the dheki rhythm: stamp cycle (frames), first stamp at T0, the last cycle ends before the outcry */
const PERIOD = 28;
const T0 = 8;
const STOP = l4b.from - 2;
/** the gag (AG7): the culprit boy wets from the bough; g0 = the beat's first frame */
const G0 = ag7.from + 2;
const stampStarts = (() => {
  const out: number[] = [];
  for (let t = T0; t + PERIOD <= STOP; t += PERIOD) out.push(t);
  return out;
})();
/** the pestle's strike frames (the dheki thud; for the sound pass) */
export const DHEKI_THUDS: number[] = stampStarts.map((t) => t + PERIOD + 5).filter((t) => t <= STOP + 8);

/** pedal pressed 0..1: ramps down as the foot lands, released (pestle falls) as the next knee lifts */
const pedal = (f: number): number => {
  if (stampStarts.length === 0 || f < stampStarts[0]) return 0;
  let u = 0;
  for (const s of stampStarts) {
    const ph0 = f - s;
    if (ph0 >= 8 && ph0 < 13) u = EASE.inOut((ph0 - 8) / 5);
    else if (ph0 >= 13 && ph0 < PERIOD + 1) u = 1;
    else if (ph0 >= PERIOD + 1 && ph0 < PERIOD + 5 && s === stampStarts[stampStarts.length - 1]) u = 1 - EASE.in((ph0 - PERIOD - 1) / 4);
  }
  // release into the next cycle's strike
  for (const s of stampStarts) {
    const ph0 = f - s;
    if (ph0 >= PERIOD + 1 && ph0 < PERIOD + 5 && stampStarts.includes(s + PERIOD)) u = Math.min(u, 1 - EASE.in((ph0 - PERIOD - 1) / 4));
    if (ph0 >= PERIOD + 5 && ph0 < PERIOD + 8 && stampStarts.includes(s + PERIOD)) u = 0;
  }
  return u;
};

/* ------------------------------------------------------------------ */
/* Camera                                                              */
/* ------------------------------------------------------------------ */

const WIDE = frameOn(1200, 620, 1.0);
const CAMS = {
  wide: WIDE,
  dheki: frameOn(1560, 730, 1.35),
  treeUp: frameOn(1330, 500, 1.35),
  biruSeat: frameOn(1275, 520, 1.9),
  ag7: frameOn(1450, 640, 1.18),
  gini: frameOn(1440, 740, 1.75),
  tray: frameOn(1545, 830, 2.0),
  look: frameOn(1330, 690, 1.25),
  boys: frameOn(1260, 760, 1.3),
  scold: frameOn(1290, 770, 1.5),
  empty: frameOn(1020, 780, 1.4),
  biruCu: frameOn(1195, 790, 1.95),
  mortar: frameOn(1690, 840, 1.85),
  giniShoo: frameOn(1470, 770, 1.7),
  culprit: frameOn(1485, 400, 2.7),
  culpritTight: frameOn(1500, 440, 2.5),
  followA: frameOn(1530, 520, 2.1),
  followB: frameOn(1520, 790, 1.7),
};
const SHOTS: Shot[] = [
  { name: "04a", from: 0, view: "d", cam: CAMS.wide, push: { to: CAMS.dheki, a: K.snan + 30, b: K.shuchi + 40 }, note: "the dheki shed, bathed women pounding" },
  { name: "04a · mortar", from: K.asnat - 6, view: "d", cam: CAMS.mortar, note: "the pestle and the chira" },
  { name: "04a · shoo", from: K.sark - 6, view: "d", cam: CAMS.giniShoo, note: "sar sar, dur dur: her shooing hand" },
  { name: "04a · boughs", from: K.boys - 6, view: "d", cam: CAMS.treeUp, note: "up to the boys in the mango boughs" },
  { name: "04a · Biru", from: K.biru - 8, view: "d", cam: CAMS.treeUp, push: { to: CAMS.biruSeat, a: K.biru - 8, b: K.biru + 40 }, note: "Biru among them, detached" },
  { name: "AG7 · gag", from: ag7.from - 8, view: "d", cam: CAMS.culprit, push: { to: CAMS.culpritTight, a: G0 + 2, b: G0 + 22 }, note: "the culprit boy's face: wide relieved grin, then oops; the stream runs to the thatch edge" },
  { name: "AG7 · follow", from: G0 + 30, view: "d", cam: CAMS.followA, push: { to: CAMS.followB, a: G0 + 40, b: l4b.from - 4 }, note: "follow the wet patch and the fat drips down to Gini and the tray" },
  { name: "04b", from: l4b.from - 6, view: "d", cam: CAMS.gini, note: "Gini Ma: sar sar" },
  { name: "04b · drops", from: K.an - 9, view: "d", cam: CAMS.tray, note: "the droplets on the tray" },
  { name: "04b · ke", from: K.ke - 6, view: "d", cam: CAMS.look, note: "who did this?" },
  { name: "04c", from: l4c.from - 40, view: "d", cam: CAMS.boys, note: "the boys drop down and point" },
  { name: "AG8", from: ag8.from - 2, view: "d", cam: CAMS.boys, note: "they bolt" },
  { name: "04d", from: l4d.from, view: "d", cam: CAMS.scold, note: "Biru bears the scolding alone" },
  { name: "04d · look back", from: K.pechon - 8, view: "d", cam: CAMS.empty, note: "the empty lane" },
  { name: "04e", from: l4e.from - 7, view: "d", cam: CAMS.empty, push: { to: CAMS.biruCu, a: K.dirgho + 4, b: l4e.from + 6 }, note: "the sigh" },
];

/* ------------------------------------------------------------------ */
/* Small drawn pieces                                                  */
/* ------------------------------------------------------------------ */

const INK = "#3A2618";
const n1 = (v: number) => Math.round(v * 10) / 10;

/** a thatch roof band with straw courses and a ragged eave */
const ThatchRoof: React.FC<{ f: number }> = ({ f }) => {
  const { x0, x1, ridge, eave } = SHED;
  const strokes = Array.from({ length: 520 }, (_, i) => {
    const u = hash(i * 3.1);
    const x = x0 - 20 + u * (x1 - x0 + 40);
    const yb = ridge + 2 + hash(i * 7.7) * (eave - ridge - 8);
    const L = 14 + hash(i * 5.3) * 30;
    const tone = hash(i * 9.1);
    const slant = (x - (x0 + x1) / 2) * 0.03 + (hash(i * 1.3) - 0.5) * 12;
    return <path key={i} d={`M ${n1(x)} ${n1(yb)} q ${n1(slant * 0.4)} ${n1(L * 0.5)} ${n1(slant)} ${n1(L * 0.8)}`} stroke={tone > 0.7 ? "#f0d994" : tone > 0.35 ? "#bd9448" : "#8a6a30"} strokeWidth={2.6 + hash(i * 2.2) * 2.4} strokeLinecap="round" fill="none" opacity={0.7} />;
  });
  const courses = [0.22, 0.4, 0.58, 0.76].map((k, i) => (
    <path key={i} d={`M ${x0 - 20 + 70 * (1 - k)} ${n1(lerp(ridge, eave, k))} Q ${(x0 + x1) / 2} ${n1(lerp(ridge, eave, k) + 7)} ${x1 + 20 - 70 * (1 - k)} ${n1(lerp(ridge, eave, k))}`} stroke="#6e5226" strokeWidth={2.6} fill="none" opacity={0.28} />
  ));
  const fringe = Array.from({ length: 70 }, (_, i) => {
    const x = x0 - 24 + (i / 69) * (x1 - x0 + 48);
    const L = 14 + hash(i * 4.4) * 24;
    return <path key={i} d={`M ${n1(x)} ${eave + 2} q ${n1(-2 + hash(i * 1.7) * 4)} ${n1(L * 0.6)} ${n1(-4 + hash(i * 3.7) * 8)} ${n1(L)}`} stroke={hash(i * 8.8) > 0.5 ? "#a07c38" : "#7a5a28"} strokeWidth={2.6} fill="none" strokeLinecap="round" opacity={0.9} />;
  });
  const sway = Math.sin(f * 0.02) * 0.6;
  return (
    <g>
      <path d={`M ${x0 - 30} ${eave + 8} L ${x0 + 40} ${ridge} L ${x1 - 40} ${ridge} L ${x1 + 30} ${eave + 8} Q ${(x0 + x1) / 2} ${eave + 26 + sway} ${x0 - 30} ${eave + 8} Z`} fill="#b78f43" stroke={INK} strokeWidth={1.4} strokeOpacity={0.6} strokeLinejoin="round" />
      {courses}
      {strokes}
      {/* the ridge roll */}
      <path d={`M ${x0 + 30} ${ridge + 2} Q ${(x0 + x1) / 2} ${ridge - 16} ${x1 - 30} ${ridge + 2} L ${x1 - 34} ${ridge + 16} Q ${(x0 + x1) / 2} ${ridge} ${x0 + 34} ${ridge + 16} Z`} fill="#8b6a30" stroke={INK} strokeWidth={1.2} strokeOpacity={0.55} />
      {fringe}
      <path d={`M ${x0 - 30} ${eave + 12} Q ${(x0 + x1) / 2} ${eave + 30} ${x1 + 30} ${eave + 12}`} stroke="#3a2812" strokeWidth={6} fill="none" opacity={0.22} />
    </g>
  );
};

/** soft shade under the roof: figures sit in a cooler pool of light */
const ShedShade: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="shed-shade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3a2a14" stopOpacity="0.5" />
        <stop offset="0.75" stopColor="#5a4120" stopOpacity="0.12" />
        <stop offset="1" stopColor="#5a4120" stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect x={SHED.x0 - 10} y={SHED.eave} width={SHED.x1 - SHED.x0 + 20} height={GROUND - SHED.eave + 14} fill="url(#shed-shade)" />
    <ellipse cx={(SHED.x0 + SHED.x1) / 2} cy={GROUND + 6} rx={(SHED.x1 - SHED.x0) / 2} ry={20} fill="#3a2a14" opacity={0.22} />
  </g>
);

const Post: React.FC<{ x: number; y0: number; y1: number; w?: number }> = ({ x, y0, y1, w = 18 }) => (
  <g>
    <path d={`M ${x - w / 2} ${y0} L ${x - w / 2 + 1} ${y1} L ${x + w / 2 - 1} ${y1} L ${x + w / 2} ${y0} Z`} fill="#8b6339" stroke={INK} strokeWidth={1.2} strokeOpacity={0.65} />
    <path d={`M ${x + w * 0.1} ${y0} L ${x + w * 0.16} ${y1}`} stroke="#c49a63" strokeWidth={2} opacity={0.6} />
    <ellipse cx={x} cy={y1 + 1} rx={w * 0.9} ry={3.5} fill="#2a1c0c" opacity={0.3} />
  </g>
);

/** the dheki beam on its trestle: tail pedal left, pestle hanging into the mortar at the right */
const DhekiBeam: React.FC<{ u: number }> = ({ u }) => {
  const th = lerp(0.07, -0.1, u);
  const c = Math.cos(th);
  const s = Math.sin(th);
  const tail = { x: PIVOT.x - TAIL * c, y: PIVOT.y + TAIL * -s };
  const front = { x: PIVOT.x + FRONT * c, y: PIVOT.y + FRONT * s };
  const tip = { x: MORTAR.x, y: front.y + PESTLE_L };
  const px = front.x - 6;
  return (
    <g>
      {/* trestle posts */}
      <Post x={PIVOT.x - 10} y0={PIVOT.y + 6} y1={GROUND} w={13} />
      <Post x={PIVOT.x + 12} y0={PIVOT.y + 6} y1={GROUND - 4} w={13} />
      {/* beam */}
      <path d={`M ${n1(tail.x)} ${n1(tail.y - 7)} L ${n1(front.x)} ${n1(front.y - 7)} L ${n1(front.x)} ${n1(front.y + 7)} L ${n1(tail.x)} ${n1(tail.y + 7)} Z`} fill="#7a5530" stroke={INK} strokeWidth={1.3} strokeOpacity={0.7} strokeLinejoin="round" />
      <path d={`M ${n1(tail.x + 6)} ${n1(tail.y - 3)} L ${n1(front.x - 6)} ${n1(front.y - 3)}`} stroke="#c0935a" strokeWidth={2.2} opacity={0.6} />
      {/* pedal pad at the tail */}
      <rect x={tail.x - 6} y={tail.y - 11} width={34} height={7} rx={2} fill="#a37a48" stroke={INK} strokeWidth={1} strokeOpacity={0.6} transform={`rotate(${n1((-th * 180) / Math.PI)} ${n1(tail.x)} ${n1(tail.y)})`} />
      {/* pestle: a vertical shaft from the front end down to the mortar, an iron-banded foot */}
      <path d={`M ${n1(px - 7)} ${n1(front.y)} L ${n1(tip.x - 9)} ${n1(tip.y)} L ${n1(tip.x + 9)} ${n1(tip.y)} L ${n1(px + 7)} ${n1(front.y)} Z`} fill="#8a6234" stroke={INK} strokeWidth={1.2} strokeOpacity={0.7} />
      <rect x={tip.x - 11} y={tip.y - 14} width={22} height={5} rx={2} fill="#4a4a50" opacity={0.85} />
      <ellipse cx={PIVOT.x} cy={PIVOT.y} rx={5} ry={5} fill="#3a2a16" opacity={0.8} />
    </g>
  );
};

const Mortar: React.FC<{ f: number }> = ({ f }) => {
  // chira flakes jump with each strike
  const hit = DHEKI_THUDS.find((t) => f >= t && f < t + 10);
  const k = hit === undefined ? 0 : 1 - (f - hit) / 10;
  return (
    <g>
      <ellipse cx={MORTAR.x} cy={MORTAR.y + 4} rx={50} ry={13} fill="#6a5c4a" stroke={INK} strokeWidth={1.2} strokeOpacity={0.6} />
      <ellipse cx={MORTAR.x} cy={MORTAR.y + 1} rx={40} ry={9} fill="#2c2418" />
      <ellipse cx={MORTAR.x} cy={MORTAR.y - 1} rx={32} ry={6} fill="#e9deb6" />
      {k > 0 &&
        Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI;
          return <ellipse key={i} cx={n1(MORTAR.x + Math.cos(a) * (14 + 14 * (1 - k)) * (i % 2 ? 1 : -1))} cy={n1(MORTAR.y - 8 - 22 * k * Math.sin(a + 0.3))} rx={2.6} ry={1.4} fill="#f3ead0" opacity={k} />;
        })}
    </g>
  );
};

const Tray: React.FC<{ f: number }> = ({ f }) => {
  // each stray droplet lands as a small dark spot with a ripple; the spots dry slowly
  return (
    <g>
      <ellipse cx={TRAY.x} cy={TRAY.y + 4} rx={78} ry={15} fill="#2a1c0c" opacity={0.2} />
      <ellipse cx={TRAY.x} cy={TRAY.y} rx={72} ry={16} fill="#b9945a" stroke={INK} strokeWidth={1.3} strokeOpacity={0.65} />
      <ellipse cx={TRAY.x} cy={TRAY.y - 2} rx={62} ry={11} fill="#efe6c8" />
      {Array.from({ length: 14 }, (_, i) => (
        <ellipse key={i} cx={n1(TRAY.x - 50 + hash(i * 2.3) * 100)} cy={n1(TRAY.y - 6 + hash(i * 3.9) * 8)} rx={4.5} ry={1.7} fill="#fffaea" opacity={0.8} />
      ))}
      {DROPS.map((d, i) => {
        const t = f - d.land;
        if (t < 0 || d.step) return null;
        const wet = 0.5 * (1 - clamp(t / 180));
        return (
          <g key={i}>
            <ellipse cx={d.x} cy={d.y} rx={5} ry={1.8} fill="#9d8a5c" opacity={wet} />
            {t < 12 && <ellipse cx={d.x} cy={d.y} rx={4 + t * 1.2} ry={1.4 + t * 0.42} fill="none" stroke="#fffaf0" strokeWidth={1.1} opacity={0.8 * (1 - t / 12)} />}
          </g>
        );
      })}
    </g>
  );
};

/** stray droplets: run off the eave tip, fall (gravity), land on the chira tray */
const FALL = 20;
const DROPS: { x: number; land: number; y: number; start: number; step?: boolean }[] = [
  { x: 1530, land: 0, y: TRAY.y - 2, start: 0 },
  { x: 1556, land: 0, y: TRAY.y, start: 0 },
  { x: 1582, land: 0, y: TRAY.y - 3, start: 0 },
  { x: 1542, land: 0, y: TRAY.y + 1, start: 0 },
  { x: 1570, land: 0, y: TRAY.y - 1, start: 0 },
  { x: 1522, land: 0, y: STEP.top + 2, start: 0, step: true },
  { x: 1534, land: 0, y: STEP.top + 4, start: 0, step: true },
];
/** drips off the eave right after the stream's wet patch has spread on the thatch; the last ones as she cries "an!" */
const dropStarts = [G0 + 50, G0 + 60, G0 + 72, K.an - 12, K.an + 6, G0 + 66, G0 + 80];
DROPS.forEach((d, i) => {
  d.start = dropStarts[i];
  d.land = d.start + FALL;
});

/* ---- the gag: a plain stream of water from the culprit's bough to the thatch edge, a drip trail, then a wet patch ---- */
const ARC = { s: { x: 1503, y: 444 }, e: { x: 1558, y: 512 }, lift: 34 };
const ARC_HEAD = G0 + 10;
const ARC_TAIL = G0 + 32;
const arcPt = (u: number) => ({ x: lerp(ARC.s.x, ARC.e.x, u) + 4 * Math.sin(u * Math.PI), y: lerp(ARC.s.y, ARC.e.y, u * u) - ARC.lift * Math.sin(Math.PI * u) * (1 - 0.35 * u) });
const GagArc: React.FC<{ f: number }> = ({ f }) => {
  const uh = clamp((f - ARC_HEAD) / 20);
  const ut = clamp((f - ARC_TAIL) / 20);
  const wetU = EASE.out(clamp((f - (ARC_HEAD + 18)) / 50));
  const wetFade = 1 - clamp((f - (G0 + 230)) / 260);
  const pts: { x: number; y: number }[] = [];
  if (uh > ut + 0.01)
    for (let k = 0; k <= 26; k++) {
      const u = lerp(ut, uh, k / 26);
      const q = arcPt(u);
      pts.push({ x: q.x, y: q.y + 1.2 * Math.sin(u * 18 + f * 0.5) });
    }
  const d = pts.length ? "M " + pts.map((q) => `${n1(q.x)} ${n1(q.y)}`).join(" L ") : "";
  return (
    <g>
      {wetU > 0 && (
        <g opacity={wetFade}>
          <ellipse cx={ARC.e.x - 4} cy={ARC.e.y + 4} rx={10 + 36 * wetU} ry={4 + 13 * wetU} fill="#4a3216" opacity={0.62} />
          <ellipse cx={ARC.e.x - 22} cy={ARC.e.y + 10} rx={4 + 22 * wetU} ry={2 + 7 * wetU} fill="#4a3216" opacity={0.5} />
          <ellipse cx={ARC.e.x + 16} cy={ARC.e.y + 12} rx={3 + 18 * wetU} ry={2 + 6 * wetU} fill="#4a3216" opacity={0.5} />
        </g>
      )}
      {pts.length > 0 && (
        <g>
          <path d={d} stroke="#5b9ab8" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.85} />
          <path d={d} stroke="#c3e7f7" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d={d} stroke="#ffffff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.75} transform="translate(-1.5 -1.5)" />
        </g>
      )}
      {Array.from({ length: 6 }, (_, i) => {
        const t0 = ARC_HEAD + 8 + i * 3;
        const t = f - t0;
        if (t < 0 || t > 18) return null;
        const q = arcPt(0.5 + i * 0.08);
        const y = q.y + (t / 18) * (t / 18) * 46;
        return <path key={i} d={`M ${n1(q.x)} ${n1(y - 12)} Q ${n1(q.x + 5)} ${n1(y)} ${n1(q.x)} ${n1(y + 5)} Q ${n1(q.x - 5)} ${n1(y)} ${n1(q.x)} ${n1(y - 12)} Z`} fill="#c3e7f7" stroke="#5b9ab8" strokeWidth={1.4} opacity={0.95} />;
      })}
      {f >= ARC_HEAD + 18 && f < ARC_TAIL + 30 &&
        [0, 1, 2].map((i) => {
          const t = (f - ARC_HEAD - 18 + i * 4) % 14;
          return <ellipse key={i} cx={ARC.e.x + (i - 1) * 9} cy={ARC.e.y - 2} rx={3 + t * 1.5} ry={1.4 + t * 0.5} fill="none" stroke="#c3e7f7" strokeWidth={2} opacity={0.85 * (1 - t / 14)} />;
        })}
    </g>
  );
};

/* ---- the bough sways as one limb: every boy, leaf and mango on it uses the same phase, scaled by distance out from the trunk ---- */
const swayY = (x: number, f: number): number => {
  const w = clamp((x - BOUGH.a.x) / (BOUGH.b.x - BOUGH.a.x));
  const slow = 2.2 * Math.sin(f * 0.043 + 0.4) + 0.9 * Math.sin(f * 0.101 + 1.7);
  const giggle = f > G0 + 6 && f < G0 + 76 ? 0.8 * Math.sin(f * 0.8) * Math.min(1, (f - G0 - 6) / 8) * Math.min(1, (G0 + 76 - f) / 10) : 0;
  return w * (slow + giggle);
};
const swayX = (x: number, f: number): number => 0.22 * swayY(x, f);
const sway = (x: number, f: number): string => `translate(${n1(swayX(x, f))} ${n1(swayY(x, f))})`;

/** a mango tossed between two boys (04a: harmless fun in the tree) */
const TOSS = [0, 1, 2, 3].map((k) => K.boys + 34 + k * 74).filter((t) => t + 22 < G0 - 14);
const TossMango: React.FC<{ f: number }> = ({ f }) => {
  const idx = TOSS.findIndex((t) => f >= t && f < t + 20);
  if (idx < 0) return null;
  const t = (f - TOSS[idx]) / 20;
  const dir = idx % 2 === 0 ? 1 : -1;
  const a = dir === 1 ? { x: 1400, y: boughY(1390) - 52 } : { x: 1458, y: boughY(1465) - 50 };
  const b = dir === 1 ? { x: 1458, y: boughY(1465) - 50 } : { x: 1400, y: boughY(1390) - 52 };
  const x = lerp(a.x, b.x, t);
  const y = lerp(a.y, b.y, t) - 46 * Math.sin(Math.PI * t);
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(t * 300)}) scale(0.9)`}>
      <path d="M -9 0 Q -10 16 0 20 Q 11 16 9 0 Q 0 -8 -9 0 Z" fill="#9bb04a" stroke={INK} strokeWidth={0.9} strokeOpacity={0.6} />
      <path d="M -4 2 Q -5 10 0 14" stroke="#d8d276" strokeWidth={1.4} fill="none" opacity={0.7} />
    </g>
  );
};

const Droplets: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {DROPS.map((d, i) => {
      const t = f - d.start;
      // swell at the thatch tip, then fall
      if (t < -10 || t > FALL + (d.step ? 12 : 0)) return null;
      if (t > FALL && d.step) {
        const k = (t - FALL) / 12;
        return <ellipse key={i} cx={d.x} cy={d.y} rx={4 + k * 16} ry={1.5 + k * 5} fill="none" stroke="#c3e7f7" strokeWidth={2} opacity={0.9 * (1 - k)} />;
      }
      if (t < 0) return <ellipse key={i} cx={d.x} cy={SHED.eave + 26} rx={5.5 + (t + 10) * 0.12} ry={6 + (t + 10) * 0.3} fill="#bfe3f4" stroke="#4f93b3" strokeWidth={1.6} opacity={0.95} />;
      const y = lerp(SHED.eave + 26, d.y, (t / FALL) * (t / FALL));
      return (
        <g key={i}>
          <path d={`M ${d.x} ${n1(y - 30)} Q ${d.x + 8} ${n1(y - 6)} ${d.x} ${n1(y + 8)} Q ${d.x - 8} ${n1(y - 6)} ${d.x} ${n1(y - 30)} Z`} fill="#bfe3f4" stroke="#4f93b3" strokeWidth={1.8} opacity={0.97} />
        </g>
      );
    })}
  </g>
);

/** a mango bough: a tapering limb that comes out of the trunk and ends in a tuft of leaves */
const Bough: React.FC<{ f: number }> = ({ f }) => {
  const { a, b } = BOUGH;
  const dy = swayY(b.x, f);
  const mx = (a.x + b.x) / 2 + swayX(b.x, f) / 2;
  const my = (a.y + b.y) / 2 + 26 + dy / 2;
  const bx = b.x + swayX(b.x, f);
  const by = b.y + dy;
  return (
    <g>
      <path d={`M ${a.x + 10} ${a.y + 58} Q ${n1(mx)} ${n1(my - 4)} ${n1(bx)} ${n1(by - 2)} Q ${n1(mx + 6)} ${n1(my + 8)} ${a.x + 10} ${a.y + 72} Q ${a.x - 2} ${a.y + 66} ${a.x + 10} ${a.y + 58} Z`} fill="#74665a" stroke={INK} strokeWidth={1.2} strokeOpacity={0.55} strokeLinejoin="round" />
      <g transform={sway(b.x, f)}>
        <LeafScreen f={f} cx={b.x + 6} cy={b.y + 2} w={70} h={34} seed={91} />
      </g>
    </g>
  );
};

/** the mango tree stands on a raised earthen-and-brick tree platform (a Bengali "gachtala bedi"): shadow on the lawn,
 * brick rim, soil top with leaf litter and the roots flaring over it. Nothing else moves; the trunk base is at (TREE_X, TREE_BASE_Y). */
const TREE_BASE_Y = 905;
const PLAT = { rx: 128, ry: 27, h: 50 };
const TreePlatform: React.FC = () => {
  const cx = TREE_X;
  const cy = TREE_BASE_Y;
  const { rx, ry, h } = PLAT;
  const side = `M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy} L ${cx + rx} ${cy + h} A ${rx} ${ry} 0 0 1 ${cx - rx} ${cy + h} Z`;
  const rows = [0.33, 0.66].map((k) => `M ${cx - rx} ${cy + h * k} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy + h * k}`);
  const ticks = Array.from({ length: 15 }, (_, i) => {
    const a = (i + 0.5) / 15;
    const x = cx - rx + a * 2 * rx;
    const yTop = cy + ry * Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2));
    return { x, yTop, row: i % 2 };
  });
  const litter = Array.from({ length: 22 }, (_, i) => {
    const a = hash(i * 4.1) * Math.PI * 2;
    const r = 0.25 + hash(i * 2.3) * 0.75;
    return { x: cx + Math.cos(a) * rx * r * 0.95, y: cy + Math.sin(a) * ry * r * 0.9, i };
  });
  return (
    <g>
      {/* soft contact shadow on the lawn, then the platform's own shade */}
      <ellipse cx={cx + 8} cy={cy + h + 12} rx={rx + 34} ry={18} fill="#1f2b12" opacity={0.2} />
      <ellipse cx={cx + 6} cy={cy + h + 8} rx={rx + 10} ry={12} fill="#1f2b12" opacity={0.32} />
      <path d={side} fill="#b0693f" stroke={INK} strokeWidth={1.3} strokeOpacity={0.55} strokeLinejoin="round" />
      {rows.map((d, i) => (
        <path key={i} d={d} stroke="#6e3c22" strokeWidth={1.6} fill="none" opacity={0.55} />
      ))}
      {ticks.map((t, i) => {
        const y0 = t.yTop + (t.row ? h * 0.33 : 0);
        const y1 = y0 + h * 0.33;
        return <path key={i} d={`M ${n1(t.x)} ${n1(t.row ? y0 : t.yTop)} L ${n1(t.x)} ${n1(t.row ? y1 : t.yTop + h * 0.33)}`} stroke="#6e3c22" strokeWidth={1.4} opacity={0.5} />;
      })}
      <path d={side} fill="url(#plat-shade)" />
      {/* the soil top */}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#a37f4c" stroke={INK} strokeWidth={1.3} strokeOpacity={0.5} />
      <ellipse cx={cx} cy={cy - 2} rx={rx - 14} ry={ry - 6} fill="#b8935a" opacity={0.7} />
      {litter.map((l) => (
        <ellipse key={l.i} cx={n1(l.x)} cy={n1(l.y)} rx={3 + hash(l.i) * 6} ry={1.2 + hash(l.i * 3) * 2} fill={l.i % 3 ? "#8a6a2c" : "#6f6a30"} opacity={0.6} />
      ))}
      <defs>
        <linearGradient id="plat-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#1f1208" stopOpacity="0.38" />
        </linearGradient>
      </defs>
      {/* the roots flaring over the platform */}
      {/* the trunk's own shade on the soil (the painted trunk carries its root flare) */}
      <ellipse cx={cx + 4} cy={cy + 6} rx={74} ry={12} fill="#3a2a14" opacity={0.38} />
    </g>
  );
};

const Leaf: React.FC<{ x: number; y: number; r: number; c: string }> = ({ x, y, r, c }) => (
  <path d={`M 0 0 Q ${n1(r * 0.35)} ${n1(-r * 0.32)} ${n1(r)} 0 Q ${n1(r * 0.35)} ${n1(r * 0.3)} 0 0 Z`} transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1((hash(x * 0.37 + y * 0.11) - 0.5) * 360)})`} fill={c} stroke={INK} strokeWidth={0.7} strokeOpacity={0.5} />
);

/** low hanging leaves in front of the boys on the bough (they hide the climb down) */
const LeafScreen: React.FC<{ f: number; cx: number; cy: number; w: number; h: number; seed: number }> = ({ f, cx, cy, w, h, seed }) => {
  const cols = ["#5c7b3a", "#6f8f3f", "#4d6a30", "#84a24a", "#3f5a2a"];
  return (
    <g>
      {Array.from({ length: 62 }, (_, i) => {
        const u = hash(seed + i * 1.9);
        const v = hash(seed * 2 + i * 2.7);
        const sw = Math.sin(f * 0.043 + seed) * 0.9 + Math.sin(f * 0.11 + i * 0.35) * 0.35;
        return <Leaf key={i} x={cx + (u - 0.5) * w + sw} y={cy + (v - 0.5) * h} r={30 + hash(i * 3.3 + seed) * 26} c={cols[i % cols.length]} />;
      })}
    </g>
  );
};

const Mangoes: React.FC<{ f: number }> = ({ f }) => (
  <g>
    {[
      [1265, 470],
      [1345, 438],
      [1410, 452],
      [1490, 420],
    ].map(([x, y], i) => (
      <g key={i} transform={`translate(${n1(x + swayX(x, f))} ${n1(y + swayY(x, f))})`}>
        <path d="M 0 -14 L 0 -4" stroke="#4a3a20" strokeWidth={1.4} />
        <path d="M -9 0 Q -10 16 0 20 Q 11 16 9 0 Q 0 -8 -9 0 Z" fill="#9bb04a" stroke={INK} strokeWidth={0.9} strokeOpacity={0.6} />
        <path d="M -4 2 Q -5 10 0 14" stroke="#d8d276" strokeWidth={1.4} fill="none" opacity={0.7} />
      </g>
    ))}
  </g>
);

/** a hibiscus bush (flowering shrub) for the left foreground and beside the shed */
const Hibiscus: React.FC<{ x: number; y: number; s: number; f: number; seed: number }> = ({ x, y, s, f, seed }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={70} ry={10} fill="#1f2b12" opacity={0.28} />
    {Array.from({ length: 26 }, (_, i) => {
      const u = hash(seed + i * 2.1);
      const v = hash(seed + i * 4.7);
      const sw = 0; /* director 2026-11-29: shrubs stand still */
      return <Leaf key={i} x={(u - 0.5) * 120 + sw} y={-8 - v * 100} r={26 + hash(i * 6.1) * 18} c={["#4f7a36", "#628e3c", "#3f6a2c"][i % 3]} />;
    })}
    {Array.from({ length: 5 }, (_, i) => {
      const bx = (hash(seed + i * 8.1) - 0.5) * 100;
      const by = -40 - hash(seed + i * 3.3) * 70;
      return (
        <g key={i} transform={`translate(${n1(bx)} ${n1(by)})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx={0} cy={-8} rx={5.5} ry={9} fill="#d8353a" stroke="#7a1a1e" strokeWidth={0.6} strokeOpacity={0.5} transform={`rotate(${a})`} />
          ))}
          <circle r={2.6} fill="#f0c04a" />
        </g>
      );
    })}
  </g>
);

/** a clay pot, a basket and a sack set about the shed (reuse of the Ep06 painted props) */
const PropImg: React.FC<{ href: string; x: number; y: number; h: number; aspect: number }> = ({ href, x, y, h, aspect }) => (
  <g>
    <ellipse cx={x} cy={y + 2} rx={h * aspect * 0.46} ry={h * 0.08} fill="#2a1c0c" opacity={0.3} />
    <image href={staticFile(href)} x={x - (h * aspect) / 2} y={y - h} width={h * aspect} height={h} preserveAspectRatio="xMidYMax meet" />
  </g>
);

/** a puff of dust where a boy lands / a quick run starts */
const DustPuff: React.FC<{ x: number; y: number; f: number; start: number; s?: number }> = ({ x, y, f, start, s = 1 }) => {
  const t = f - start;
  if (t < 0 || t > 20) return null;
  const k = t / 20;
  return (
    <g opacity={0.5 * (1 - k)}>
      {[-1, 1, 0].map((d, i) => (
        <ellipse key={i} cx={x + d * (12 + 30 * k) * s} cy={y - (4 + 14 * k) * s * (i === 2 ? 1.6 : 1)} rx={(10 + 14 * k) * s} ry={(5 + 8 * k) * s} fill="#d8c49a" />
      ))}
    </g>
  );
};

/** falling mango leaves when the boughs shake */
const FallingLeaves: React.FC<{ f: number; start: number; x: number }> = ({ f, start, x }) => (
  <g>
    {Array.from({ length: 7 }, (_, i) => {
      const t = f - start - i * 3;
      if (t < 0 || t > 60) return null;
      const lx = x + (hash(i * 3.3) - 0.5) * 160 + Math.sin(t * 0.18 + i) * 22;
      const ly = 440 + t * 5.5 + hash(i) * 20;
      return <g key={i} transform={`rotate(${t * 9 + i * 40} ${n1(lx)} ${n1(ly)})`}><Leaf x={lx} y={ly} r={16} c="#6f8f3f" /></g>;
    })}
  </g>
);

/* ------------------------------------------------------------------ */
/* Acting                                                              */
/* ------------------------------------------------------------------ */

const gate = (f: number, a: number, b: number) => EASE.inOut(clamp((f - a) / Math.max(1, b - a)));
const BASE = BASE_POSE as Pose;

/** Gini Ma: stamps the pedal, then the outcry, the finger, the scolding. */
const giniActing = (f: number): Partial<Pose> => {
  const keyed = makeActing<Pose>(BASE, [
    { f: 0, bodyTurn: 0.45, lean: 2, smile: 0.1, lS: 14, lE: 20, lHand: "relaxed", rS: 8, rE: -10, brow: 0.0, ease: "inOut" },
    // 04a "sarakkhon sar sar, dur dur bhab": her shooing hand, twice, while the pestle goes on
    { f: K.sark, bodyTurn: -0.35, lS: 62, lE: 14, lHand: "open", brow: 0.2, smile: 0, in: 12, ease: "inOut" },
    { f: K.sark + 22, lS: 40, lE: 40, in: 8, ease: "inOut" },
    { f: K.sark + 40, lS: 66, lE: 10, in: 8, ease: "inOut" },
    { f: K.sark + 64, bodyTurn: 0.45, lS: 14, lE: 20, lHand: "relaxed", brow: 0, smile: 0.1, in: 16, ease: "inOut" },
    // a drop of the gag lands on the thatch above: she glances up before she speaks
    { f: l4b.from - 14, eyeY: -0.7, headNod: -4, brow: 0.3, in: 10, ease: "inOut" },
    { f: l4b.from - 4, ease: "inOut", in: 8 },
    // 04b "sar sar": she turns toward the courtyard, one palm out, shooing
    { f: l4b.from + 6, bodyTurn: -0.55, lean: -3, lS: 62, lE: 14, lHand: "open", brow: 0.35, smile: 0, eyeY: 0, headNod: 0, in: 10, ease: "inOut" },
    { f: l4b.from + 22, lS: 40, lE: 40, in: 8, ease: "inOut" },
    { f: l4b.from + 38, lS: 66, lE: 10, in: 8, ease: "inOut" },
    // "an!" the drops: she looks down at the tray, hand to the chest, then up at the thatch
    { f: K.an - 4, bodyTurn: 0.1, lean: 8, headNod: 6, eyeY: 0.7, brow: 0.9, browTilt: 0.4, gasp: 0.25, lS: 24, lE: -70, lHand: "open", in: 8, ease: "inOut" },
    { f: K.an + 20, bodyTurn: 0.3, lean: -2, headNod: -4, eyeY: -0.7, lS: 30, lE: -60, in: 12, ease: "inOut" },
    // "ke, ke emon kaj korol": turns on the courtyard, chin up, fists on the hips, angry
    { f: K.ke - 2, bodyTurn: -0.5, lean: 0, headNod: -1, eyeY: 0, brow: -0.15, browTilt: -0.8, gasp: 0, lS: 10, lE: 20, lHand: "relaxed", in: 10, ease: "inOut" },
    { f: K.ke + 18, hips: 1, in: 10, ease: "inOut" },
    // 04c / 04d: she looks at Biru and scolds: finger out, shake of the head
    { f: l4c.from + 8, hips: 0, bodyTurn: -0.6, lean: 3, brow: -0.2, browTilt: -0.85, in: 12, ease: "inOut" },
    { f: l4d.from + 14, jab: -1, lean: 5, in: 10, ease: "inOut" },
    { f: l4d.from + 120, jab: 0, hips: 1, lean: 0, in: 14, ease: "inOut" },
    { f: K.chup + 70, jab: -1, hips: 0, lean: 5, in: 12, ease: "inOut" },
    { f: K.pechon, jab: 0, hips: 0, lean: 0, brow: 0.05, browTilt: -0.3, bodyTurn: -0.3, in: 16, ease: "inOut" },
    { f: l4e.from, bodyTurn: 0.1, lS: 6, lE: -10, brow: 0.2, browTilt: 0.2, smile: 0, in: 20, ease: "inOut" },
  ]);
  const base = keyed(f);
  // the stamping foot
  let stamp = 0;
  let dY = 0;
  for (const s of stampStarts) {
    if (f > s && f < s + STAMP.end) {
      const p = stampPulse(f, s);
      stamp = -p.stamp;
      dY = p.dY;
    }
  }
  const shake = headShake(f, l4d.from + 150, 70, 0.3, 3) + headShake(f, K.chup + 20, 60, 0.28, 2.5);
  const scold = scoldPulse(f, l4d.from + 14, 106, 11);
  const scold2 = scoldPulse(f, K.chup + 70, 70, 11);
  const jabW = Math.max(scold, scold2);
  return {
    ...base,
    stamp,
    bodyY: (base.bodyY ?? 0) + dY,
    headTurn: (base.headTurn ?? 0) + shake,
    jab: (f > l4d.from + 10 && f < K.pechon ? -jabW : 0) * ((base.jab ?? 0) < -0.5 ? 1 : (base.jab ?? 0) < 0 ? Math.abs(base.jab ?? 0) : 0),
  };
};

/** The second woman: kneels at the mortar turning the chira, then recoils and murmurs. */
const womanBActing = (f: number): Partial<Pose> => {
  const keyed = makeActing<Pose>(BASE, [
    { f: 0, bodyTurn: 0.45, lean: 6, smile: 0.12, eyeY: 0.55, kneel: 0, ease: "inOut" },
    { f: l4b.from + 10, ease: "inOut", in: 8 },
    { f: l4b.from + 34, lean: -4, headNod: -2, eyeY: 0, mouthHand: -1, brow: 0.6, browTilt: 0.4, in: 10, ease: "inOut" },
    { f: K.an + 6, headNod: 5, eyeY: 0.6, lean: 3, mouthHand: -1, in: 8, ease: "inOut" },
    { f: K.an + 30, headNod: -4, eyeY: -0.7, in: 12, ease: "inOut" },
    { f: K.ke + 6, mouthHand: 0, lean: -2, eyeY: 0, browTilt: -0.4, brow: 0.1, headNod: 0, in: 12, ease: "inOut" },
    { f: l4d.from + 20, headTilt: 5, browTilt: -0.55, in: 16, ease: "inOut" },
  ]);
  const base = keyed(f);
  return { ...base, headTurn: (base.headTurn ?? 0) + headShake(f, l4d.from + 90, 60, 0.22, 2.5) };
};

/** womanB's hand: into the mortar between strokes, withdrawn as the pestle falls */
const womanBReach = (f: number): { x: number; y: number } => {
  const u = pedal(f);
  const inMortar = stampStarts.length && f >= T0 ? 1 - u : 0;
  return { x: lerp(MORTAR.x + 52, MORTAR.x + 28, inMortar), y: lerp(MORTAR.y - 70, MORTAR.y - 10, inMortar) };
};

/** laughter envelope 0..1 for tree boy i: bursts of giggles while they pick mangoes, a long fit during the gag */
const laughEnv = (i: number, f: number): number => {
  const gag = clamp((f - (G0 + 4 + i * 3)) / 8) * clamp((l4b.from + 4 - f) / 10);
  if (f < 90 || f > G0 - 10) return gag;
  const per = 92;
  const ph0 = (f + i * 31) % per;
  const burst = ph0 < 36 ? Math.sin((Math.PI * ph0) / 36) : 0;
  return Math.max(burst, gag);
};
/** the silent giggle: mouth wide open (the culprit: a wide relieved grin, then the "oops" gasp) */
const laughMouth = (i: number, f: number): number => {
  if (i === 0) {
    if (f >= G0 + 6 && f < G0 + 34) return 0.55 * clamp((f - G0 - 6) / 5);
    if (f >= G0 + 34 && f < G0 + 50) return 0.42;
    if (f >= G0 + 50 && f < l4b.from + 4) return 0.5 + 0.3 * Math.abs(Math.sin(f * 0.5));
  }
  const e = laughEnv(i, f);
  return e * (0.5 + 0.4 * Math.abs(Math.sin(f * 0.5 + i)));
};

/** a boy among the boughs: lean and peek, hold still, then scramble */
interface BoyDef {
  role: "playmateB" | "playmateC" | "playmate2";
  seat: number;
  down: number; // frame he drops
  landX: number;
  runDelay: number;
  runTo: number;
}
const BOYS: BoyDef[] = [
  { role: "playmate2", seat: 2, down: l4c.from - 28, landX: 1225, runDelay: 2, runTo: -150 },
  { role: "playmateB", seat: 1, down: l4c.from - 22, landX: 1268, runDelay: 0, runTo: -120 },
  { role: "playmateC", seat: 0, down: l4c.from - 33, landX: 1312, runDelay: 4, runTo: -200 },
];
const RUN_START = ag8.from + 2;
const RUN_DUR = 40;
const DROP_DUR = 9;
const LAND_Y = [1004, 1012, 996];

const boyPos = (b: BoyDef, i: number, f: number): { x: number; y: number; s: number; seated: boolean; mode: "tree" | "drop" | "stand" | "run" } => {
  const seat = SEAT[b.seat];
  const sy = boughY(seat.x) + 4;
  if (f < b.down) return { x: seat.x, y: sy, s: seat.s, seated: true, mode: "tree" };
  const u = (f - b.down) / DROP_DUR;
  if (u < 1) {
    const e = u * u;
    return { x: lerp(seat.x, b.landX, EASE.inOut(u)), y: lerp(sy, LAND_Y[i], e), s: lerp(seat.s, 0.66, EASE.out(u)), seated: u < 0.35, mode: "drop" };
  }
  const rs = RUN_START + b.runDelay;
  if (f < rs) return { x: b.landX, y: LAND_Y[i], s: 0.66, seated: false, mode: "stand" };
  const t = clamp((f - rs) / RUN_DUR);
  const e = t * t * (3 - 2 * t);
  return { x: lerp(b.landX, b.runTo, e), y: LAND_Y[i], s: 0.66, seated: false, mode: "run" };
};

const biruHidden = (f: number) => f >= l4c.from - 26 && f < l4c.from - 8;

/** a boy's pose keys (the pointing and blaming; the Puppet's jab points at Biru's face) */
const boyActing = (b: BoyDef, i: number) => (f: number): Partial<Pose> => {
  const p = boyPos(b, i, f);
  const sg = i % 2 === 0 ? 1 : -1;
  const R0 = { throwUp: 0, mouthHand: 0, jab: 0, headTurn: 0, headTilt: 0, headNod: 0, lean: 8, bodyTurn: -0.35, smile: 0.4, brow: 0, browTilt: 0, eyeY: 0.35, eyeX: 0, lid: 0, gasp: 0, rS: 10, rE: -10 };
  const kinds: Partial<Pose>[] = [
    { throwUp: sg, lean: 3, eyeY: 0.6, smile: 0.55 }, // reaching up for a mango
    { mouthHand: 1, headTilt: 5, smile: 1, lid: 0.25, lean: 4 }, // giggling
    { headTurn: 0.4 * sg, eyeX: 0.5 * sg, smile: 0.7 }, // glancing at a friend
    { lean: 10, headTilt: -4, smile: 0.5, eyeY: 0.1 }, // leaning out to look down
  ];
  const idle: PoseKey<Pose>[] = [];
  for (let t = 14 + i * 11, k = i; t < G0 - 14; t += 34 + i * 6, k++) idle.push({ f: t, ...R0, ...kinds[k % kinds.length], in: 12, ease: "inOut" });
  // the toss: boy 1 throws, boy 2 catches
  TOSS.forEach((t, n) => {
    if (i === 1) idle.push({ f: t - 4, ...R0, throwUp: n % 2 === 0 ? 1 : 0, smile: 0.8, lean: 2, eyeX: 0.4, in: 6, ease: "inOut" }, { f: t + 12, ...R0, mouthHand: 0, smile: 0.9, in: 8, ease: "inOut" });
    if (i === 2) idle.push({ f: t + 4, ...R0, throwUp: n % 2 === 0 ? 0 : -1, smile: 0.8, lean: 2, eyeX: -0.4, in: 8, ease: "inOut" }, { f: t + 22, ...R0, smile: 0.9, in: 8, ease: "inOut" });
  });
  const gag: PoseKey<Pose>[] =
    i === 0
      ? [
          // the culprit: a sly pause, the relieved naughty grin, a quick "oops", then grinning on
          { f: G0 - 12, ...R0, smile: 0.5, lid: 0.2, lean: -2, headTilt: 3, eyeY: 0.2, in: 10, ease: "inOut" },
          { f: G0 + 8, ...R0, smile: 1, lid: 0.35, lean: -6, headTilt: -4, headNod: -2, eyeY: 0.15, cheeks: 0.5, in: 10, ease: "inOut" },
          { f: G0 + 34, ...R0, brow: 0.9, gasp: 0.3, eyeY: -0.7, smile: 0.2, mouthHand: 1, headNod: 5, lean: 4, in: 7, ease: "inOut" },
          { f: G0 + 52, ...R0, mouthHand: 0, smile: 1, lid: 0.2, eyeX: -0.45, eyeY: 0.2, brow: 0.3, headTilt: 5, lean: 2, in: 8, ease: "inOut" },
        ]
      : i === 1
        ? [
            // hand over the mouth, shoulders bouncing, head thrown back
            { f: G0 + 4, ...R0, mouthHand: 1, smile: 1, lid: 0.35, headTilt: 7, headNod: -4, lean: 2, in: 8, ease: "inOut" },
            { f: G0 + 34, ...R0, mouthHand: 1, smile: 1, lid: 0.4, headTilt: -6, headTurn: 0.4, eyeX: 0.5, lean: 8, in: 8, ease: "inOut" },
            { f: G0 + 58, ...R0, mouthHand: 1, smile: 0.9, lid: 0.3, headTilt: 5, lean: 3, in: 8, ease: "inOut" },
          ]
        : [
            // no hand: a big open-mouth giggle, arms flailing; he nearly tips off his seat and catches himself
            { f: G0 + 6, ...R0, smile: 1, lid: 0.4, lean: -6, headNod: -5, headTilt: 6, in: 8, ease: "inOut" },
            { f: G0 + 30, ...R0, smile: 1, lid: 0.45, lean: 16, rS: 55, lS: 40, rE: -30, lE: -30, headTilt: -8, in: 12, ease: "inOut" },
            { f: G0 + 42, ...R0, smile: 1, lid: 0.45, lean: -8, rS: 25, lS: 62, rE: -25, lE: -35, headTilt: 7, in: 8, ease: "inOut" },
            { f: G0 + 56, ...R0, smile: 0.9, lid: 0.35, lean: 5, headTilt: 3, in: 10, ease: "inOut" },
        ];
  const keyed = makeActing<Pose>(BASE, [
    { f: 0, ...R0, smile: 0.35, ease: "inOut" },
    ...idle,
    ...gag,
    { f: l4b.from + 8, ...R0, lean: 0, smile: 0.05, headNod: 2, eyeY: 0.1, brow: 0.5, in: 14, ease: "inOut" },
    { f: K.an + 6, lean: -4, mouthHand: 1, brow: 0.8, in: 8, ease: "inOut" },
    { f: l4c.from - 30, mouthHand: 0, smile: 0.0, bodyTurn: -0.5, in: 6, ease: "inOut" },
    { f: l4c.from + 2 + i * 3, jab: 1, lean: 5, bodyTurn: -0.6, brow: 0.7, browTilt: 0.3, in: 8, ease: "inOut" },
    { f: RUN_START + b.runDelay - 4, jab: 0, bodyTurn: -0.9, lean: -4, in: 6, ease: "inOut" },
  ]);
  const base = keyed(f);
  if (p.mode === "run") {
    const w = {
      lean: -9,
      stride: 1.7,
      bodyY: -3 * Math.abs(Math.sin(f * 0.45 + i)),
      bodyTurn: -0.9,
      rS: 20 * Math.sin(f * 0.45 + i),
      lS: -20 * Math.sin(f * 0.45 + i),
      rE: 60,
      lE: 60,
      jab: 0,
    };
    return { ...base, ...w };
  }
  if (p.mode === "tree") {
    // the giggles shake the shoulders (the culprit joins after his "oops")
    const env = i === 0 ? (f > G0 + 46 ? laughEnv(i, f) : 0) : laughEnv(i, f);
    const k = env * Math.sin(f * 0.9 + i * 1.3);
    return { ...base, bodyY: (base.bodyY ?? 0) + 4.2 * k, lean: (base.lean ?? 0) + 3 * k, headTilt: (base.headTilt ?? 0) + 2 * k };
  }
  if (p.mode === "drop") return { ...base, lean: -6, rS: -50, lS: -50, rE: -10, lE: -10, stride: 0 };
  return base;
};

/** Biru on the bough, then standing: his body keys */
const biruTreePose = () => "sitCross" as const;

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

export const Scene04DhekiGhar: React.FC = () => {
  const f = useCurrentFrame();
  const shot = shotAt(f, SHOTS);
  const raw = camAt(f, shot);
  const cam: Cam = plateKeep({ ...raw, focus: 1, dof: 0 }, PLATE_RECT);

  // life clock: the story never stops moving (pauses P5: breathing, leaves, birds go on)
  const lf = f;
  const u = pedal(f);

  const giniMouth = roleMouth6(SC, "dhekiWoman", f);
  const boyMouth = (role: string) => roleMouth6(SC, role, f);
  const biruMouth = roleMouth6(SC, "balak", f);
  const scolding = f >= l4d.from + 14 && f < K.pechon ? 0.22 + 0.2 * Math.abs(Math.sin(f * 0.55)) * (0.5 + 0.5 * Math.sin(f * 0.13)) : 0;
  const giniM = Math.max(giniMouth, f >= K.dosh && f < K.pechon ? scolding * (0.5 + 0.5 * Math.sin(f * 0.09) ** 2) : 0);
  const murmur = f >= l4d.from + 40 && f < K.pechon ? 0.18 + 0.12 * Math.abs(Math.sin(f * 0.47 + 1)) * (0.5 + 0.5 * Math.sin(f * 0.11 + 2)) * (Math.sin(f * 0.07) > -0.2 ? 1 : 0) : 0;

  // Biru: seated on the bough, hidden during the climb down, then standing in the courtyard
  const biruOnTree = f < l4c.from - 26;
  const biruStands = f >= l4c.from - 8;
  const standStart = l4c.from - 8;
  const gazeAt = (fx: number, fy: number) => ({ x: fx, y: fy });
  const biruYaw = (() => {
    if (f < K.pechon - 4) return 1;
    return lerp(1, 0.28, gate(f, K.pechon - 4, K.pechon + 26)) + 0 * lerp(0, 0, 0);
  })();
  const returnYaw = lerp(biruYaw, 0.55, gate(f, K.dirgho + 8, l4e.from + 8));
  const sighCurve = (ff: number) => (ff > K.dirgho - 4 && ff < K.dirgho + 50 ? Math.sin(Math.PI * clamp((ff - (K.dirgho - 4)) / 54)) : 0);

  const BoyEl = (b: BoyDef, i: number) => {
    const p = boyPos(b, i, f);
    return (
      <g key={b.role}>
        <Ep05Person
          cast={ROLE_CAST6[b.role]}
          f={f}
          lifeF={lf}
          x={p.x}
          y={p.y}
          scale={p.s}
          flip={false}
          seated={p.seated}
          sitStyle={p.seated ? "crossLegged" : undefined}
          light={p.mode === "tree" ? LIGHT_SHADE : LIGHT}
          acting={boyActing(b, i)}
          mouth={() => mouthFromRms(Math.max(boyMouth(b.role), p.mode === "tree" ? laughMouth(i, f) : 0), f)}
          talk={() => Math.max(boyMouth(b.role), p.mode === "tree" ? laughMouth(i, f) : 0)}
          pointAt={() => ({ x: BIRU.x + 6, y: BIRU.y - 330 * BIRU.s * 1.05 })}
          shadow={p.mode !== "tree"}
          breathRate={p.mode === "run" ? 2 : 1.1}
        />
      </g>
    );
  };

  const treeBoys = BOYS.map((b, i) => ({ b, i, p: boyPos(b, i, f) }));
  const behindLeaves = treeBoys.filter((t) => (t.p.mode === "tree" || t.p.mode === "drop") && t.i !== 0);
  /** the culprit sits at the bough end IN FRONT of every leaf: nothing hides his face or body */
  const frontBoy = treeBoys.filter((t) => (t.p.mode === "tree" || t.p.mode === "drop") && t.i === 0);
  const onGround = treeBoys.filter((t) => t.p.mode === "stand" || t.p.mode === "run");

  const glow = ep05GlowBeat(f, 1e9, 48, 72, 60);

  return (
    <AbsoluteFill style={{ background: "#d9c08c", overflow: "hidden" }}>
      <GhibliStage cam={cam} background="#d9c08c">
        <GhibliPreload files={PRELOAD} />
        <PaintedPlate href={DHEKI_VIEW.plate} />

        {/* ---- the set: shed, shade, props ---- */}
        <GhibliLayer depth={1}>
          <FigureDefs f={lf} zoom={cam.zoom} />
          <GhibliCharFilterDefs f={lf} dapple shadeFactor={0.2} bounceColor="#7c9c78" sunColor="#ffe7aa" />
          {DHEKI_VIEW.shedDrawn && (
            <>
              <ShedShade />
              <Post x={SHED.x0} y0={SHED.eave} y1={GROUND} />
              <Post x={SHED.x1 - 20} y0={SHED.eave} y1={GROUND - 2} />
              <Post x={(SHED.x0 + SHED.x1) / 2 + 40} y0={SHED.eave} y1={GROUND - 6} w={14} />
              <PropImg href="images/ghibli_ep06/prop_rice_sack.png" x={1930} y={GROUND - 4} h={92} aspect={375 / 380} />
              <PropImg href="images/ghibli_ep06/prop_bamboo_basket.png" x={1680} y={GROUND - 12} h={58} aspect={426 / 320} />
              <PropImg href="images/ghibli_ep06/prop_clay_kolshi.png" x={1600} y={GROUND - 4} h={62} aspect={337 / 340} />
              {/* the earthen step the pedal-woman stands on */}
              <g>
                <path d={`M ${STEP.x0} ${STEP.top} L ${STEP.x1} ${STEP.top} L ${STEP.x1 + 8} ${GROUND + 2} L ${STEP.x0 - 8} ${GROUND + 2} Z`} fill="#a77d4e" stroke={INK} strokeWidth={1.2} strokeOpacity={0.6} />
                <path d={`M ${STEP.x0} ${STEP.top} L ${STEP.x1} ${STEP.top} L ${STEP.x1 + 2} ${STEP.top + 10} L ${STEP.x0 - 2} ${STEP.top + 10} Z`} fill="#c79d68" opacity={0.7} />
                {Array.from({ length: 16 }, (_, i) => (
                  <ellipse key={i} cx={n1(STEP.x0 + 8 + hash(i * 2.7) * (STEP.x1 - STEP.x0 - 12))} cy={n1(STEP.top + 16 + hash(i * 5.1) * 38)} rx={5 + hash(i) * 8} ry={2 + hash(i * 3) * 3} fill={i % 2 ? "#8c6538" : "#c9a36c"} opacity={0.5} />
                ))}
                <PondBankGroundCover patches={[{ x: (STEP.x0 + STEP.x1) / 2, y: GROUND + 4, w: STEP.x1 - STEP.x0 + 30, s: 0.8, ferns: 1, flowers: 0, seed: 81 }]} lifeF={lf} shadows={false} />
              </g>
              <Tray f={f} />
              <Mortar f={f} />
              <DhekiBeam u={u} />
              <ThatchRoof f={lf} />
            </>
          )}
          <GhibliDappledLight region={{ x: 700, y: 900, w: 1300, h: 150 }} lifeF={lf} mode="both" intensity={0.4} squash={0.4} seed={61} />
        </GhibliLayer>

        {/* ---- the tree, the bough, the boys in it (in front of the canopy, behind the low leaves) ---- */}
        <GhibliLayer depth={1}>
          <TreePlatform />
          {DHEKI_VIEW.tree && <image href={staticFile(DHEKI_VIEW.tree.href)} x={DHEKI_VIEW.tree.x - (DHEKI_VIEW.tree.h * DHEKI_VIEW.tree.aspect) / 2} y={DHEKI_VIEW.tree.y - DHEKI_VIEW.tree.h} width={DHEKI_VIEW.tree.h * DHEKI_VIEW.tree.aspect} height={DHEKI_VIEW.tree.h} preserveAspectRatio="xMidYMax meet" />}
          {/* grass tufts over the platform's edge and the roots (static: no swaying foliage) */}
          <PondBankGroundCover
            patches={[
              { x: TREE_X - 100, y: TREE_BASE_Y + 20, w: 80, s: 0.7, ferns: 0, flowers: 0, seed: 141 },
              { x: TREE_X + 104, y: TREE_BASE_Y + 22, w: 80, s: 0.7, ferns: 0, flowers: 0, seed: 142 },
              { x: TREE_X, y: TREE_BASE_Y + PLAT.h + 30, w: 300, s: 0.95, ferns: 1, flowers: 1, seed: 143 },
            ]}
            lifeF={lf}
            shadows={false}
          />
          <Bough f={lf} />
          <g>
            {behindLeaves.map(({ b, i }) => (
              <g key={b.role} transform={b.role && boyPos(b, i, f).mode === "tree" ? sway(SEAT[b.seat].x, f) : undefined}>
                {BoyEl(b, i)}
              </g>
            ))}
            {biruOnTree && (
              <g transform={sway(BIRU_SEAT.x, f)}>
                <Ep05SeatedBalak
                  x={BIRU_SEAT.x}
                  y={BIRU_SEAT.y}
                  s={BIRU_SEAT.s}
                  f={f}
                  lifeF={lf}
                  pose="sitCross"
                  face={{ lookX: f < K.biru ? 0.3 : -0.1, smile: 0.12, eyesDown: 0.05 }}
                  zoom={cam.zoom}
                  glowK={glow}
                  lapDetails={false}
                  shadow={false}
                  ground={false}
                  mouth={0}
                />
              </g>
            )}
          </g>
          <TossMango f={f} />
          <Mangoes f={lf} />
          {/* leaves over the boughs' lower edge: they hide the legs and the climb down; they ride the bough with the boys */}
          {[SEAT[0].x, SEAT[1].x, BIRU_SEAT.x].map((x, i) => (
            <g key={i} transform={sway(x, f)}>
              <LeafScreen f={lf} cx={x} cy={boughY(x) + 14} w={86} h={26} seed={31 + i * 7} />
            </g>
          ))}
          <g transform={sway(1260, f)}>
            <LeafScreen f={lf} cx={1260} cy={600} w={200} h={150} seed={7} />
          </g>
          {frontBoy.map(({ b, i, p }) => (
            <g key={b.role} transform={p.mode === "tree" ? sway(SEAT[b.seat].x, f) : undefined}>
              {BoyEl(b, i)}
            </g>
          ))}
          <FallingLeaves f={f} start={l4c.from - 34} x={1280} />
          <FallingLeaves f={f} start={K.an + 40} x={1400} />
        </GhibliLayer>

        {/* ---- the people ---- */}
        <GhibliLayer depth={1}>
          <GagArc f={f} />
          <Droplets f={f} />
          {/* the women */}
          <Ep05Person
            cast={ROLE_CAST6.womanB}
            f={f}
            lifeF={lf}
            x={WOMAN_B.x}
            y={WOMAN_B.y}
            scale={WOMAN_B.s}
            flip
            seated
            sitStyle="kneel"
            light={LIGHT_SHADE}
            acting={womanBActing}
            reachAt={womanBReach}
            mouth={() => mouthFromRms(murmur, f)}
            talk={() => murmur}
            softSleeves
          />
          <Ep05Person
            cast={ROLE_CAST6.dhekiWoman}
            f={f}
            lifeF={lf}
            x={GINI.x}
            y={GINI.y}
            scale={GINI.s}
            light={LIGHT_SHADE}
            acting={giniActing}
            mouth={() => mouthFromRms(giniM, f)}
            talk={() => giniM}
            pointAt={() => ({ x: BIRU.x + 8, y: BIRU.y - 320 * BIRU.s * 1.05 })}
            pointReach={0.82}
            softSleeves
            breathRate={f >= K.an - 4 && f < K.ke + 40 ? 1.7 : 1.1}
          />
          {onGround.map(({ b, i }) => BoyEl(b, i))}
          {BOYS.map((b, i) => (
            <DustPuff key={i} x={b.landX} y={LAND_Y[i]} f={f} start={b.down + DROP_DUR} s={0.8} />
          ))}
          {BOYS.map((b, i) => (
            <DustPuff key={`r${i}`} x={b.landX - 20} y={LAND_Y[i]} f={f} start={RUN_START + b.runDelay + 4} s={0.9} />
          ))}
          {/* Biru in the courtyard (after he drops down behind the leaves) */}
          {biruStands && (
            <Ep05StandingBalak
              x={BIRU.x}
              y={BIRU.y}
              s={BIRU.s}
              f={f}
              lifeF={lf}
              pose={f < l4c.from + 50 ? "standQuiet" : "standScolded"}
              prevPose="standQuiet"
              prevPoseStart={l4c.from + 40}
              poseStart={l4c.from + 50}
              blendFrames={16}
              expression={f >= K.dirgho + 4 ? "thoughtful" : "thoughtful"}
              yaw={returnYaw}
              face={{ smile: 0.04, eyesDown: f < K.pechon - 6 ? 0.35 : 0.12 }}
              gaze={[
                { start: standStart + 6, at: { x: 260, y: -330 } },
                { start: K.chup - 6, at: { x: 260, y: -250 } },
                { start: K.pechon - 8, at: { x: -250, y: -300 } },
                { start: K.dirgho + 8, at: { x: -60, y: -260 } },
                { start: l4e.from + 6, at: { x: 40, y: -300 } },
              ]}
              sigh={sighCurve}
              mouth={biruMouth}
              talk={biruMouth > 0.06 ? 1 : 0}
              zoom={cam.zoom}
              glowK={0}
            />
          )}
          {/* sparrows on the lawn; they scatter when the boys bolt */}
          <Sparrow x={1690} y={1018} s={0.9} lifeF={lf} seed={4} flutterAt={[RUN_START]} />
          <Sparrow x={1745} y={1026} s={0.9} lifeF={lf + 30} seed={9} flip flutterAt={[RUN_START + 3]} />
          <Hibiscus x={-30} y={1000} s={1.15} f={lf} seed={3} />
          <Hibiscus x={980} y={1010} s={0.8} f={lf} seed={11} />
          <PondButterflies flowers={[{ x: 990, y: 930 }, { x: 40, y: 900 }]} lifeF={lf} s={0.8} />
          <PondBankGroundCover
            patches={[
              { x: TREE_X, y: GROUND + 6, w: 220, s: 1.1, ferns: 2, flowers: 2, seed: 71 },
              { x: SHED.x0 + 4, y: GROUND + 4, w: 70, s: 0.9, ferns: 1, flowers: 0, seed: 72 },
              { x: SHED.x1 - 20, y: GROUND + 4, w: 90, s: 0.9, ferns: 1, flowers: 1, seed: 73 },
              { x: 520, y: 1040, w: 260, s: 1.25, ferns: 2, flowers: 2, seed: 74 },
              { x: 1900, y: 1070, w: 280, s: 1.3, ferns: 2, flowers: 1, seed: 75 },
            ]}
            lifeF={lf}
            shadows={false}
          />
        </GhibliLayer>
        <GhibliLayer depth={1.08}>
          <GhibliSunShafts f={lf} intensity={0.22} color="#ffebc0" count={4} />
        </GhibliLayer>
        <GhibliGrade warmth={0.26} vignette={0.34} bloomAt={[75, 22]} paperOpacity={0.2} />
      </GhibliStage>
      <WarmWash amount={0.06} vignette={0.2} color="#ffe2b0" />
    </AbsoluteFill>
  );
};
