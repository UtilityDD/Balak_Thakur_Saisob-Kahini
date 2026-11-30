/**
 * MediniLaneLife — flowers and one sparrow on the Medinimandal lane.
 * Props and one creature. No people. No pond, no water. The brick-and-cream
 * wall and the wooden gate belong to MediniLaneArch. VillageYardLife
 * (butterflies, the extra flower pass) is added by the sample, not drawn here.
 *
 * `y` is the ground line (the sample passes ROOM_GROUND, 930). Every base
 * sits on it. Arch world x is 0, so the x values below are world x.
 * Nothing enters world x 800–1200 (Balak on the lane, MEDINI_STAND at
 * local x 980). Crowns include a 1.7° root sway; the sparrow's hop stays
 * on the open earth short of that band.
 *
 *   jui         x = -140   wall foot, left
 *   shiuli      x = 80
 *   aparajita   x = 320    stake at the wall
 *   tagar       x = 560    crown ends by about x 592
 *   sparrow     x = 740    faces the gate; beak stays left of x 772
 *   shiuli      x = 1360   crown starts after about x 1312
 *   tagar       x = 1580
 *   jui         x = 1800
 *   aparajita   x = 2000   wall foot, right
 *
 * Jui, shiuli, tagar and aparajita come from VillageYardLife. Their breath
 * is 1.3° of sine plus 0.4° of noise, so the crown stays inside 1–2° and
 * the root does not travel. Seed 181 only changes that phase and the
 * sparrow's hop timing. Positions stay put.
 */
import React from "react";
import { Sparrow } from "../../cinematic/life/VillageLife";
import { AparajitaVine, JuiShrub, ShiuliShrub, TagarBush } from "../VillageYardLife";

/** World x. Bases are on the ground line. All sit outside 800–1200. */
const AT = {
  juiL: -140,
  shiuliL: 80,
  aparajitaL: 320,
  tagarL: 560,
  sparrow: 740,
  shiuliR: 1360,
  tagarR: 1580,
  juiR: 1800,
  aparajitaR: 2000,
} as const;

export const MediniLaneLife: React.FC<{ y: number; f: number; seed?: number }> = ({
  y,
  f,
  seed = 181,
}) => (
  <g pointerEvents="none">
    <JuiShrub x={AT.juiL} y={y} s={0.9} f={f} seed={seed + 1} />
    <ShiuliShrub x={AT.shiuliL} y={y} s={0.88} f={f} seed={seed + 3} />
    <AparajitaVine x={AT.aparajitaL} y={y} s={0.94} f={f} seed={seed + 5} />
    <TagarBush x={AT.tagarL} y={y} s={0.86} f={f} seed={seed + 7} />

    <ShiuliShrub x={AT.shiuliR} y={y} s={0.9} f={f} seed={seed + 9} />
    <TagarBush x={AT.tagarR} y={y} s={0.84} f={f} seed={seed + 13} />
    <JuiShrub x={AT.juiR} y={y} s={0.92} f={f} seed={seed + 15} />
    <AparajitaVine x={AT.aparajitaR} y={y} s={0.96} f={f} seed={seed + 17} />

    <Sparrow x={AT.sparrow} y={y} s={0.8} lifeF={f} seed={seed + 11} auto />
  </g>
);
