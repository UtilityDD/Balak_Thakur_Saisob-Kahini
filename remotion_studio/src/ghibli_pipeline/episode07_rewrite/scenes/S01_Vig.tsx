import React from "react";
import { staticFile } from "remotion";
import { clamp, hash, lerp } from "../../../cinematic/core/anim";
import { CAST } from "../../../cinematic/rig/cast";
import { Hen, Crow, Sparrow } from "../../../cinematic/life/VillageLife";
import { type Pose, walkPose, walkTravel, type WalkOpts } from "../../../cinematic/rig/Puppet";
import { ContactShadow, GhibliCutout } from "../../GhibliStage";
import { GHIBLI_ANCHORS as A5 } from "../../episode05/plateAnchors";
import { Ep07Labababu, Ep07Person } from "../Ep07Cast";
import { ClothBundle, INK, NeemSprig, RiceBasket, ramp, win } from "./S01_Set";
import { NAT } from "./S01_Time";

/**
 * S01_Vig: the four charity acts of 01b (STO-22, director 2026-11-30: all four, quick, silent, discreet), drawn on stand-in plates.
 *   V1  NAT[0]  fame: Labababu walks the lane, a villager joins his palms to him.            lane plate
 *   V2a NAT[1]  smallpox: neem on a dark doorway, a woman beckons, he hurries up with his band. lane plate + mud house (no faces of the sick)
 *   V2b NAT[1]  the blocked cremation: a covered bier on the paddy path, men standing apart, he comes and puts his shoulder under it. field plate (distant, silhouettes)
 *   V3a NAT[2]  rice and dal at Harish Nama's house: the basket set down, hungry children, joined palms. lane plate + house
 *   V3b NAT[2]  cloth for Nanda Mali's wife: an arm from the door gap, the cloth passed to it.   lane plate + house
 * Plates are stand-ins (EP07_VIEWS in S01_Set). Houses are the Episode 5/6 cut-outs. Plants are not drawn here (they stand still).
 */

export const MUD_HOUSE = "images/ghibli_ep05/mud_house_main_sketch.png";
export const FRIEND_HOUSE = "images/ghibli_ep06/friend_house_front.png";
export const VIG_PRELOAD: readonly string[] = [MUD_HOUSE, FRIEND_HOUSE];

/** shot windows of the vignettes (scene-local), from the narration phrases */
export const V1 = { a: NAT[0][0] - 8, b: NAT[1][0] + 2 };
export const V2A = { a: NAT[1][0] + 2, b: NAT[1][0] + 70 };
export const V2B = { a: NAT[1][0] + 70, b: NAT[2][0] - 2 };
export const V3A = { a: NAT[2][0] - 2, b: NAT[2][0] + 62 };
export const V3B = { a: NAT[2][0] + 62, b: NAT[3][0] - 8 };

/** SOUND (exported for the sound pass; scene-local frames) */
export const S01_VIG_SOUND = {
  walkLane: V1.a + 4,
  doorKnock: V2A.a + 30,
  bierLift: V2B.a + 62,
  basketSet: V3A.a + 30,
  clothPass: V3B.a + 30,
};

const Kl = (y: number) => 0.62 + (y - 900) * 0.001;

const walkOf = (f: number, o: Omit<WalkOpts, "scale" | "height" | "seed" | "child">, y: number, cast: { height: number; seed: number }, flip = false) => {
  const opts: WalkOpts = { ...o, scale: Kl(y), height: cast.height, seed: cast.seed, flip };
  const tr = walkTravel(f, opts);
  return { x: tr.bodyX, pose: tr.moving ? walkPose(f, opts) : ({} as Partial<Pose>) };
};

const Person: React.FC<{ cast: typeof CAST.womanA; f: number; x: number; y: number; s?: number; flip?: boolean; acting?: Partial<Pose>; reachAt?: { x: number; y: number }; opacity?: number }> = ({ cast, f, x, y, s, flip, acting, reachAt, opacity }) => (
  <Ep07Person cast={cast} f={f} lifeF={f} x={x} y={y} scale={s ?? Kl(y)} flip={flip} acting={() => acting ?? {}} reachAt={reachAt ? () => reachAt : undefined} reachExact opacity={opacity} />
);

/* ------------------------------------------------------------------ V1: the lane */
export const VigLane: React.FC<{ f: number }> = ({ f }) => {
  const y = 1060;
  const w = walkOf(f, { start: V1.a + 2, dur: 118, fromX: 760, toX: 1560, startIn: 14, stopIn: 12, kind: "hurry", carrySide: 1 }, y, EP7_LABABABU);
  const near = ramp(f, V1.a + 60, V1.a + 100);
  const watch = win(f, V1.a + 30, V1.a + 56, V1.b, V1.b + 10);
  return (
    <g>
      <Ep07Labababu f={f} lifeF={f} x={w.x} y={y} scale={Kl(y)} acting={() => ({ ...w.pose, rProp: "cane", rHand: "hold", smile: 0.1, brow: 0.1 })} />
      {/* a villager at the fence joins his palms as he passes, bows his head; a woman behind him draws her veil */}
      <Person cast={CAST.listenerA} f={f} x={1330} y={1010} acting={{ join: near, headNod: 6 * near, lean: 3 * near, bodyTurn: -0.3, smile: 0.25 }} flip />
      <Person cast={CAST.womanA} f={f} x={1130} y={985} acting={{ bodyTurn: 0.3, headTurn: 0.2 * watch, smile: 0.2, lHand: "relaxed", join: 0.6 * near }} s={Kl(985) * 0.97} />
      <Hen x={640} y={1120} s={0.8} flip={false} lifeF={f} seed={3} />
      <Crow x={1490} y={655} s={0.7} lifeF={f} flip seed={2} />
    </g>
  );
};
const EP7_LABABABU = { height: 1.08, seed: 701 };

/* ------------------------------------------------------------------ houses */
const MudHouse: React.FC<{ x: number; y: number; h: number; flip?: boolean }> = ({ x, y, h, flip }) => (
  <g transform={flip ? `translate(${2 * x} 0) scale(-1 1)` : undefined}>
    <GhibliCutout file={MUD_HOUSE} anchor={A5.mud_house_main_sketch} x={x} y={y} targetHeight={h} />
  </g>
);
const FRIEND_ASPECT = 3978 / 2400;
const FriendHouse: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <image href={staticFile(FRIEND_HOUSE)} x={x - (h * FRIEND_ASPECT) / 2} y={y - h * 0.975} width={h * FRIEND_ASPECT} height={h} preserveAspectRatio="none" />
);
/** house geometry on the world plane (set by the cut-out sizes below) */
export const HOUSE1 = { x: 1010, y: 1000, h: 560 };
export const DOOR1 = { x: HOUSE1.x + 180, plinthY: HOUSE1.y - 150, groundY: HOUSE1.y + 28 };

/* ------------------------------------------------------------------ V2a: smallpox doorway */
export const VigPox: React.FC<{ f: number }> = ({ f }) => {
  const t0 = V2A.a;
  const gy = DOOR1.groundY + 20;
  const w1 = walkOf(f, { start: t0 - 2, dur: 62, fromX: 250, toX: DOOR1.x - 190, startIn: 10, stopIn: 12, kind: "hurry" }, gy, EP7_LABABABU);
  const b1 = walkOf(f, { start: t0 + 6, dur: 62, fromX: 130, toX: DOOR1.x - 300, startIn: 10, stopIn: 14, kind: "hurry", carrySide: 1 }, gy + 8, CAST.villageBoyB);
  const b2 = walkOf(f, { start: t0 + 10, dur: 62, fromX: 20, toX: DOOR1.x - 390, startIn: 10, stopIn: 14, kind: "hurry", carrySide: 1 }, gy + 14, CAST.villageBoyD);
  const beckon = win(f, t0 + 6, t0 + 16, t0 + 52, t0 + 62);
  const fear = ramp(f, t0 + 40, t0 + 60);
  return (
    <g>
      <MudHouse x={HOUSE1.x} y={HOUSE1.y} h={HOUSE1.h} />
      <NeemSprig x={DOOR1.x} y={DOOR1.plinthY - 190} s={1.15} />
      {/* the woman at the dark doorway: fingers to her mouth, then she beckons, then joins her palms */}
      <Person cast={CAST.womanB} f={f} x={DOOR1.x + 8} y={DOOR1.plinthY + 4} s={0.74} acting={{ mouthHand: -(1 - beckon) * (1 - fear), reach: beckon * 0.0, lean: 2, bodyTurn: -0.35, brow: 0.7, browTilt: 0.5, smile: 0, join: fear, headNod: 4 * fear }} flip />
      <Ep07Labababu f={f} lifeF={f} x={w1.x} y={gy} scale={Kl(gy)} acting={() => ({ ...w1.pose, rProp: "cane", rHand: "hold", brow: 0.3 })} />
      <Person cast={CAST.villageBoyB} f={f} x={b1.x} y={gy + 8} acting={b1.pose} />
      <Person cast={CAST.villageBoyD} f={f} x={b2.x} y={gy + 14} acting={b2.pose} />
      <RiceBasket x={b1.x + 70 * Kl(gy)} y={gy + 6} s={0.0} />
    </g>
  );
};

/* ------------------------------------------------------------------ V2b: the bier on the paddy path */
const Silhouette: React.FC<{ x: number; y: number; s: number; f: number; seed: number; arms?: number; carry?: number; tone?: string }> = ({ x, y, s, f, seed, arms = 0, carry = 0, tone = "#f0e6d0" }) => {
  const bob = carry ? Math.abs(Math.sin(f * 0.34 + seed)) * 3 * s : 0.8 * Math.sin(f * 0.05 + seed) * s;
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${s})`}>
      <ellipse cx={0} cy={bob / s + 3} rx={26} ry={6} fill="#26301a" opacity={0.28} />
      <path d="M -14 0 L -12 -78 L 12 -78 L 14 0 Z" fill={tone} stroke={INK} strokeWidth={1.6} />
      <path d={`M -12 -78 Q 0 -112 12 -78 L 11 -128 Q 0 -140 -11 -128 Z`} fill="#c28d62" stroke={INK} strokeWidth={1.4} />
      <circle cx={0} cy={-150} r={19} fill="#c28d62" stroke={INK} strokeWidth={1.4} />
      <path d="M -19 -154 Q 0 -178 19 -154 Q 12 -166 0 -166 Q -12 -166 -19 -154 Z" fill="#1c1410" />
      {/* arms: raised toward the bier, or folded (argument) */}
      <path d={`M -11 -118 Q -30 ${-100 + carry * -22} ${-34} ${-100 + carry * -46 - arms * 20}`} fill="none" stroke="#c28d62" strokeWidth={9} strokeLinecap="round" />
      <path d={`M 11 -118 Q 30 ${-100 + carry * -22} ${34} ${-100 + carry * -46 - arms * 10}`} fill="none" stroke="#c28d62" strokeWidth={9} strokeLinecap="round" />
    </g>
  );
};

const Bier: React.FC<{ x: number; y: number; s: number; lift: number }> = ({ x, y, s, lift }) => (
  <g transform={`translate(${x} ${y - lift}) scale(${s})`}>
    <path d="M -96 -6 L 96 -6" stroke="#8d7338" strokeWidth={8} strokeLinecap="round" />
    <path d="M -96 -18 L 96 -18" stroke="#9c8448" strokeWidth={6} strokeLinecap="round" />
    <path d="M -80 -18 Q -78 -66 -50 -70 Q 0 -80 52 -70 Q 80 -64 82 -18 Z" fill="#f3efe4" stroke={INK} strokeWidth={1.6} />
    <path d="M -40 -64 Q 0 -72 40 -64" fill="none" stroke="#d6cfba" strokeWidth={3} />
    {Array.from({ length: 9 }, (_, i) => (
      <circle key={i} cx={-68 + i * 17} cy={-72 + Math.sin(i) * 3} r={6.5} fill={i % 2 ? "#e9a52b" : "#f0c34a"} stroke="#9a6a1c" strokeWidth={0.8} />
    ))}
  </g>
);

export const VigBier: React.FC<{ f: number }> = ({ f }) => {
  const t0 = V2B.a;
  const gy = 940;
  const lab = walkOf(f, { start: t0 + 2, dur: 56, fromX: 330, toX: 760, startIn: 10, stopIn: 12, kind: "hurry", carrySide: 1 }, gy, EP7_LABABABU);
  const b1 = walkOf(f, { start: t0 + 6, dur: 56, fromX: 230, toX: 690, startIn: 10, stopIn: 14, kind: "hurry" }, gy + 6, CAST.villageBoyB);
  const lifted = ramp(f, t0 + 62, t0 + 76);
  const move = ramp(f, t0 + 76, t0 + 150);
  const bx = 960 + 70 * move;
  const sc = 0.34;
  const arg = (k: number) => 0.5 + 0.5 * Math.sin(f * 0.13 + k) * (1 - lifted);
  return (
    <g>
      {/* men standing apart in a knot, arguing (the social quarrel): arms up and down, a little turning */}
      <Silhouette x={1180} y={gy + 22} s={0.42} f={f} seed={1} arms={arg(1)} tone="#e8dcc0" />
      <Silhouette x={1240} y={gy + 28} s={0.4} f={f} seed={2} arms={arg(2)} tone="#cdbf9e" />
      <Silhouette x={1300} y={gy + 20} s={0.43} f={f} seed={3} arms={arg(3)} tone="#e8dcc0" />
      <Bier x={bx} y={gy - 12} s={sc * 1.5} lift={lifted * 16} />
      {[-72, -28, 28, 72].map((dx, i) => (
        <Silhouette key={i} x={bx + dx * sc * 1.5} y={gy + 6} s={sc * 1.15} f={f} seed={i * 2} carry={lifted} tone={i % 2 ? "#f0e6d0" : "#d8cba8"} />
      ))}
      <Ep07Labababu f={f} lifeF={f} x={lab.x} y={gy} scale={Kl(gy)} acting={() => ({ ...lab.pose, rProp: "cane", rHand: "hold", brow: 0.35 })} />
      <Person cast={CAST.villageBoyB} f={f} x={b1.x} y={gy + 6} acting={b1.pose} />
    </g>
  );
};

/* ------------------------------------------------------------------ V3a: rice and dal */
export const HOUSE2 = { x: 1040, y: 1040, h: 560 };
export const VigRice: React.FC<{ f: number }> = ({ f }) => {
  const t0 = V3A.a;
  const gy = HOUSE2.y + 10;
  const w = walkOf(f, { start: t0, dur: 38, fromX: 420, toX: 820, startIn: 10, stopIn: 14, kind: "hurry", carrySide: 1 }, gy, EP7_LABABABU);
  const bend = win(f, t0 + 36, t0 + 54, t0 + 70, t0 + 84);
  const set = ramp(f, t0 + 40, t0 + 56);
  const k = Kl(gy);
  const basketX = lerp(w.x + 70 * k, 880, set);
  const basketY = lerp(gy - 135 * k, gy + 6, set);
  const kids = ramp(f, t0 + 50, t0 + 66);
  const join = ramp(f, t0 + 54, t0 + 74);
  return (
    <g>
      <FriendHouse x={HOUSE2.x + 40} y={HOUSE2.y - 20} h={HOUSE2.h} />
      <Ep07Labababu f={f} lifeF={f} x={w.x} y={gy} scale={k} acting={() => ({ ...w.pose, ...(f > t0 + 34 ? { crouch: 0.25 * bend, lean: 6 * bend } : {}), rProp: f < t0 + 56 ? "" : "cane", rHand: "relaxed", smile: 0.18 })} />
      {/* the basket rides at his hip until it is set down */}
      <RiceBasket x={basketX} y={basketY} s={0.9 * k / 0.62} />
      {/* the hungry household: a woman at the porch joins her palms, two thin children run to the basket */}
      <Person cast={CAST.womanA} f={f} x={1090} y={HOUSE2.y - 28} s={0.66} acting={{ join: join, headNod: 7 * join, bodyTurn: -0.35, smile: 0.2 * join, lean: 4 * join }} flip />
      <Person cast={CAST.villageBoyC} f={f} x={lerp(1020, 930, kids)} y={gy + 8} s={k * 0.8} acting={{ lean: 6 * kids, crouch: 0.1 * kids, smile: 0.45 * kids, eyeX: -0.6, bodyTurn: -0.4, reach: -0.6 * kids, reachUp: 0 }} reachAt={{ x: 880, y: gy - 30 }} flip />
      <Person cast={CAST.villageBoyE} f={f} x={lerp(1100, 970, kids)} y={gy + 16} s={k * 0.74} acting={{ lean: 4 * kids, smile: 0.4 * kids, eyeX: -0.6, bodyTurn: -0.4, crouch: 0.2 * kids }} flip />
    </g>
  );
};

/* ------------------------------------------------------------------ V3b: cloth for Nanda Mali's wife */
export const VigCloth: React.FC<{ f: number }> = ({ f }) => {
  const t0 = V3B.a;
  const gy = HOUSE2.y + 10;
  const k = Kl(gy);
  const w = walkOf(f, { start: t0, dur: 34, fromX: 520, toX: 880, startIn: 10, stopIn: 12, kind: "hurry", carrySide: 1 }, gy, EP7_LABABABU);
  const pass = ramp(f, t0 + 30, t0 + 48);
  const M = { x: 960, y: gy - 215 * k };
  const doorX = 1010;
  const reachL = ramp(f, t0 + 28, t0 + 46) * (1 - ramp(f, t0 + 74, t0 + 90));
  const cloth = f < t0 + 56 ? M : { x: M.x + 28 * ramp(f, t0 + 58, t0 + 80), y: M.y + 20 * ramp(f, t0 + 58, t0 + 80) };
  const inside = ramp(f, t0 + 56, t0 + 84);
  return (
    <g>
      <FriendHouse x={HOUSE2.x + 40} y={HOUSE2.y - 20} h={HOUSE2.h} />
      {/* she stands inside the door gap: only an arm and half a face show past the door leaf */}
      <Person cast={CAST.womanB} f={f} x={doorX + 55} y={HOUSE2.y - 52} s={0.7} acting={{ reach: -pass * 1.0, reachUp: 1, rHand: "open", lHand: "relaxed", bodyTurn: -0.5, lean: 6 * pass, headNod: 3 * inside, brow: 0.5, smile: 0.2 * inside, join: 0 }} reachAt={{ x: M.x - 14, y: M.y }} flip />
      <path d={`M ${doorX + 8} ${HOUSE2.y - 330} L ${doorX + 8} ${HOUSE2.y - 52} L ${doorX + 62} ${HOUSE2.y - 52} L ${doorX + 60} ${HOUSE2.y - 330} Z`} fill="#6b4a2c" stroke={INK} strokeWidth={2} opacity={0.0} />
      <Ep07Labababu f={f} lifeF={f} x={w.x} y={gy} scale={k} acting={() => ({ ...w.pose, ...(f > t0 + 30 ? { reach: reachL, reachUp: 1, lHand: "open", rHand: "relaxed", lean: 4 * reachL, bodyTurn: 0.45 } : {}), smile: 0.2 })} reachAt={() => ({ x: M.x, y: M.y })} />
      <ClothBundle x={cloth.x} y={cloth.y} s={1.0} rot={-8} />
      {/* his band waits behind him with the load */}
      <Person cast={CAST.villageBoyB} f={f} x={w.x - 90} y={gy + 8} s={k * 0.8} acting={{ smile: 0.25 }} />
    </g>
  );
};

/* village life for the lane vignettes (creatures only) */
export const LaneLife: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sparrow x={420} y={1130} s={0.8} lifeF={f} seed={4} auto />
    <Sparrow x={1700} y={1150} s={0.8} lifeF={f} seed={9} flip auto />
  </g>
);
void hash;
void clamp;
void ContactShadow;
