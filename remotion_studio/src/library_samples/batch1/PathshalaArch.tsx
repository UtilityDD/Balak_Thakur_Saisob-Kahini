/**
 * Lababu's pathshala — the NEW tin chouchala (bungalow-pattern four slopes).
 * Painted bera, teal timber frames, corrugated tin drawn as SVG ridges,
 * three seating tiers in the open front a child can sit on.
 *
 * The right end is a side wall in perspective, so the school is a building.
 * The open front has jamb thickness and shade, so the room goes back.
 * The front eave rises toward that far end; the tin is not a flat lid.
 *
 * Not broken thatch, not the age-10 poor tin hut, not a steel frame, not glass walls.
 *
 * Origin (x, y) is the yard ground. Negative local y is above that ground.
 *
 * Front tier (1st class, palm-leaf mats) — the sitting surface Ep05SeatedBalak uses:
 *   local x = 940 (mat centre). Arch at x=40 → world x = 980.
 *   local y = -48 (PATHSHALA_FRONT_TIER_Y = -THRESHOLD_H). 48 px above the ground origin.
 *
 * Door: framed opening local x 760..1120 (centre 940), y -400..0. Height is DOOR_H (400).
 * A 12 px wooden sill lies on the floor of that opening; the frame itself stays 400 tall.
 *
 * Middle tier (2nd class, gachha tops) local y = -128.
 * Back tier (3rd class, bamboo machan) local y = -196.
 */
import React, { useId } from "react";
import { hash, lerp, noise1 } from "../../cinematic/core/anim";
import { ContactShadow } from "../../ghibli_pipeline/GhibliStage";
import { BambooBar, DOOR_H, MudMottle, ROOM_GROUND, THRESHOLD_H } from "../SvgRooms";

type Pt = { x: number; y: number };

const pt = (x: number, y: number): Pt => ({ x, y });
const lp = (a: Pt, b: Pt, t: number): Pt => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
const quad = (a: Pt, b: Pt, c: Pt, d: Pt) =>
  `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)} L ${c.x.toFixed(1)} ${c.y.toFixed(1)} L ${d.x.toFixed(1)} ${d.y.toFixed(1)} Z`;

/** Sitting surface of the front tier (mat centre). Ground origin is 0. */
export const PATHSHALA_FRONT_TIER_Y = -THRESHOLD_H;

const SEAT_X = 940;
const DOOR_L = 760;
const DOOR_R = 1120;
const MID_SEAT_Y = -128;
const BACK_SEAT_Y = -196;

/** Front eave rises to the right: that end is further from the camera. */
const FL = pt(36, -436);
const FR = pt(1610, -536);
const RL = pt(470, -644);
const RR = pt(1140, -728);
const BL = pt(-70, -418);
const BR = pt(1988, -448);
const BKL = pt(540, -706);
const BKR = pt(1060, -782);

const eaveY = (x: number) => FL.y + ((x - FL.x) / (FR.x - FL.x)) * (FR.y - FL.y);
/** Wall plate, a hand under the eave. */
const plateY = (x: number) => eaveY(x) + 22;

/** Open front, between the two solid wings. Balak's door (760..1120) sits inside it. */
const OPEN_L = 348;
const OPEN_R = 1452;
/** Front-right arris, where the side wall turns away. */
const CORNER = 1568;
const SIDE_FT = pt(1872, -430);
const SIDE_FB = pt(1972, -96);
const SIDE_NB = pt(CORNER, 2);

const sidePt = (u: number, v: number): Pt => {
  const top = lp(pt(CORNER, plateY(CORNER)), SIDE_FT, u);
  const bot = lp(SIDE_NB, SIDE_FB, u);
  return lp(top, bot, v);
};

function TealPost({ x, y0, y1, w = 20 }: { x: number; y0: number; y1: number; w?: number }) {
  const h = y1 - y0;
  return (
    <g>
      <rect x={x - w / 2} y={y0} width={w} height={h} rx={3} fill="#3f736b" />
      <rect x={x - w / 2 + 2} y={y0 + 1} width={Math.max(3, w * 0.26)} height={h - 2} fill="#8fb8ae" opacity={0.5} />
      <rect x={x + w / 2 - 4} y={y0} width={4} height={h} fill="#244840" opacity={0.75} />
      <path d={`M ${x - w / 2} ${y1 - 22} L ${x - w / 2 + 8} ${y1 - 16} L ${x - w / 2} ${y1 - 8} Z`} fill="#6b4528" />
      <ellipse cx={x} cy={y1 - 1} rx={w * 0.46} ry={3} fill="#2a1c10" opacity={0.22} />
    </g>
  );
}

function TealOpening({
  x, y, w, h, bars, seed,
}: { x: number; y: number; w: number; h: number; bars: number; seed: number }) {
  return (
    <g>
      <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} fill="#3f736b" />
      <rect x={x - 8} y={y - 8} width={w + 16} height={5} fill="#7aada3" opacity={0.7} />
      <rect x={x + w + 4} y={y - 4} width={4} height={h + 8} fill="#2c514b" />
      <rect x={x} y={y} width={w} height={h} fill="#24180e" />
      <rect x={x} y={y} width={w} height={h * 0.42} fill="#3a2a1c" opacity={0.5} />
      {Array.from({ length: bars }, (_, i) => (
        <BambooBar
          key={i}
          x={x + 8 + (i * (w - 18)) / Math.max(1, bars - 1)}
          y={y + 3}
          h={h - 6}
          seed={seed + i}
        />
      ))}
      <rect x={x - 12} y={y + h + 2} width={w + 24} height={7} rx={1} fill="#2c514b" />
      <rect x={x - 12} y={y + h + 2} width={w + 24} height={2} fill="#7aada3" opacity={0.45} />
    </g>
  );
}

function PalmMat({ x, y, w = 220, seed = 1 }: { x: number; y: number; w?: number; seed?: number }) {
  const hw = w / 2;
  const d = 16;
  const back = hw * 0.86;
  const rot = (hash(seed) - 0.5) * 2;
  const n = Math.max(8, Math.round(w / 14));
  const outline = `M ${-back} ${-d} L ${back} ${-d} L ${hw} ${d} L ${-hw} ${d} Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot.toFixed(2)})`}>
      <ellipse cx={0} cy={d + 1} rx={hw * 0.96} ry={3.2} fill="#2a1608" opacity={0.2} />
      <path d={outline} fill="#d9be7c" />
      <g stroke="#b89a58" strokeWidth={1} opacity={0.72}>
        {Array.from({ length: n }, (_, i) => {
          const u = -hw + (i + 0.5) * (w / n);
          return (
            <line key={i} x1={(u - 5).toFixed(1)} y1={-d + 2} x2={(u + 7).toFixed(1)} y2={d - 2} />
          );
        })}
      </g>
      <path d={outline} fill="none" stroke="#a2833f" strokeWidth={2} />
      <path d={`M ${-hw + 6} ${d - 2} L ${hw - 6} ${d - 2}`} stroke="#f0dca4" strokeWidth={1.1} opacity={0.65} />
    </g>
  );
}

function Gachha({ x, top, foot }: { x: number; top: number; foot: number }) {
  return (
    <g>
      <ellipse cx={x} cy={foot + 2} rx={16} ry={3.6} fill="#2a1608" opacity={0.28} />
      <path d={`M ${x - 11} ${foot} L ${x - 9} ${top + 2} L ${x + 9} ${top + 2} L ${x + 11} ${foot} Z`} fill="#6e4a2c" />
      <path d={`M ${x - 6} ${foot - 2} L ${x - 5} ${top + 4}`} stroke="#a87848" strokeWidth={2.1} opacity={0.65} />
      <path d={`M ${x + 5} ${foot - 3} L ${x + 4} ${top + 5}`} stroke="#3a2414" strokeWidth={1.6} opacity={0.4} />
      <ellipse cx={x} cy={top} rx={10.5} ry={3.5} fill="#94683f" />
      <ellipse cx={x - 2} cy={top - 0.7} rx={5} ry={1.4} fill="#e2c48a" opacity={0.55} />
    </g>
  );
}

function TinRidges({
  clipId, eaveL, eaveR, ridgeL, ridgeR, n, face, shade, lit,
}: {
  clipId: string;
  eaveL: Pt;
  eaveR: Pt;
  ridgeL: Pt;
  ridgeR: Pt;
  n: number;
  face: string;
  shade: string;
  lit: string;
}) {
  return (
    <g clipPath={`url(#${clipId})`}>
      {Array.from({ length: n }, (_, i) => {
        const tw = 0.33 / n;
        const jog = (hash(i + 11) - 0.5) * 0.0014;
        const t = (i + 0.5) / n + jog;
        const a = lp(eaveL, eaveR, t - tw);
        const b = lp(eaveL, eaveR, t + tw);
        const c = lp(ridgeL, ridgeR, t + tw * 0.7);
        const d0 = lp(ridgeL, ridgeR, t - tw * 0.7);
        const midE = lp(a, b, 0.68);
        const midR = lp(d0, c, 0.68);
        return (
          <g key={i}>
            <path d={quad(a, b, c, d0)} fill={i % 2 === 0 ? face : shade} />
            <path d={`M ${midE.x.toFixed(1)} ${midE.y.toFixed(1)} L ${midR.x.toFixed(1)} ${midR.y.toFixed(1)}`} stroke={lit} strokeWidth={1.25} opacity={0.8} />
          </g>
        );
      })}
    </g>
  );
}

function TinFan({
  clipId, from, eaveL, eaveR, n, face, shade,
}: {
  clipId: string;
  from: Pt;
  eaveL: Pt;
  eaveR: Pt;
  n: number;
  face: string;
  shade: string;
}) {
  return (
    <g clipPath={`url(#${clipId})`}>
      {Array.from({ length: n }, (_, i) => {
        const a = lp(eaveL, eaveR, i / n);
        const b = lp(eaveL, eaveR, (i + 0.58) / n);
        return <path key={i} d={`M ${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)} L ${from.x} ${from.y} Z`} fill={i % 2 === 0 ? face : shade} />;
      })}
    </g>
  );
}

export const PathshalaArch: React.FC<{ x?: number; y?: number; f?: number }> = ({
  x = 0,
  y = ROOM_GROUND,
  f = 0,
}) => {
  const uid = `psa${useId().replace(/:/g, "")}`;
  const seatY = PATHSHALA_FRONT_TIER_Y;
  const lip = seatY + 22;
  const far = seatY - 22;
  const sway = noise1(f * 0.05, 51) * 1.4;

  const frontD = quad(FL, FR, RR, RL);
  const hipLD = `M ${FL.x} ${FL.y} L ${RL.x} ${RL.y} L ${BL.x} ${BL.y} Z`;
  const hipRD = `M ${FR.x} ${FR.y} L ${BR.x} ${BR.y} L ${RR.x} ${RR.y} Z`;
  const backD = quad(RL, RR, BKR, BKL);
  const floorD = "M 390 -2 L 1436 -8 L 1372 -172 L 448 -158 Z";
  const yL = plateY(OPEN_L);
  const yR = plateY(OPEN_R);
  const yC = plateY(CORNER);
  const openD = `M ${OPEN_L} 2 L ${OPEN_L} ${yL.toFixed(1)} L ${OPEN_R} ${yR.toFixed(1)} L ${OPEN_R} 2 Z`;
  const soffitD = `M ${(FL.x + 6).toFixed(1)} ${(FL.y + 1).toFixed(1)} L ${(FR.x - 8).toFixed(1)} ${(FR.y + 1).toFixed(1)} L ${(CORNER - 6).toFixed(1)} ${(yC + 2).toFixed(1)} L 58 ${plateY(58).toFixed(1)} Z`;
  const sideD = quad(pt(CORNER, yC), SIDE_FT, SIDE_FB, SIDE_NB);

  const stumpX = [440, 620, 820, 1040, 1160];

  return (
    <g transform={`translate(${x}, ${y})`}>
      <defs>
        <pattern id={`${uid}-weave`} width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#e4c98e" />
          <g stroke="#c4ae74" strokeWidth={0.9} opacity={0.62}>
            <line x1={0} y1={2} x2={9} y2={2} />
            <line x1={0} y1={4.5} x2={9} y2={4.5} />
            <line x1={0} y1={7} x2={9} y2={7} />
            <line x1={11} y1={0} x2={11} y2={9} />
            <line x1={13.5} y1={0} x2={13.5} y2={9} />
            <line x1={16} y1={0} x2={16} y2={9} />
            <line x1={2} y1={9} x2={2} y2={18} />
            <line x1={4.5} y1={9} x2={4.5} y2={18} />
            <line x1={7} y1={9} x2={7} y2={18} />
            <line x1={9} y1={11} x2={18} y2={11} />
            <line x1={9} y1={13.5} x2={18} y2={13.5} />
            <line x1={9} y1={16} x2={18} y2={16} />
          </g>
        </pattern>
        <pattern id={`${uid}-dado`} width="18" height="18" patternUnits="userSpaceOnUse">
          <rect width="18" height="18" fill="#b3593d" />
          <g stroke="#8f4330" strokeWidth={0.9} opacity={0.6}>
            <line x1={0} y1={2} x2={9} y2={2} />
            <line x1={0} y1={5} x2={9} y2={5} />
            <line x1={11} y1={0} x2={11} y2={9} />
            <line x1={14} y1={0} x2={14} y2={9} />
            <line x1={3} y1={9} x2={3} y2={18} />
            <line x1={9} y1={12} x2={18} y2={12} />
            <line x1={9} y1={15} x2={18} y2={15} />
          </g>
        </pattern>
        <pattern id={`${uid}-inweave`} width="16" height="16" patternUnits="userSpaceOnUse">
          <rect width="16" height="16" fill="#cbb07a" />
          <g stroke="#a89060" strokeWidth={0.8} opacity={0.55}>
            <line x1={0} y1={2} x2={8} y2={2} />
            <line x1={0} y1={5} x2={8} y2={5} />
            <line x1={10} y1={0} x2={10} y2={8} />
            <line x1={13} y1={0} x2={13} y2={8} />
            <line x1={2} y1={8} x2={2} y2={16} />
            <line x1={8} y1={11} x2={16} y2={11} />
          </g>
        </pattern>
        <linearGradient id={`${uid}-sheen`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3a4448" stopOpacity={0.2} />
          <stop offset="42%" stopColor="#3a4448" stopOpacity={0} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0.3} />
        </linearGradient>
        <linearGradient id={`${uid}-eave`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c140c" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#1c140c" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-ceiling`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a1c10" stopOpacity={0.42} />
          <stop offset="70%" stopColor="#2a1c10" stopOpacity={0.08} />
          <stop offset="100%" stopColor="#2a1c10" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8f6b45" />
          <stop offset="100%" stopColor="#c4a06c" />
        </linearGradient>
        <linearGradient id={`${uid}-cavity`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#140c06" stopOpacity={0.46} />
          <stop offset="30%" stopColor="#140c06" stopOpacity={0.16} />
          <stop offset="58%" stopColor="#140c06" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-sidefade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1c140c" stopOpacity={0} />
          <stop offset="100%" stopColor="#1c140c" stopOpacity={0.3} />
        </linearGradient>
        <clipPath id={`${uid}-front`}>
          <path d={frontD} />
        </clipPath>
        <clipPath id={`${uid}-hipl`}>
          <path d={hipLD} />
        </clipPath>
        <clipPath id={`${uid}-hipr`}>
          <path d={hipRD} />
        </clipPath>
        <clipPath id={`${uid}-back`}>
          <path d={backD} />
        </clipPath>
        <clipPath id={`${uid}-floor`}>
          <path d={floorD} />
        </clipPath>
        <clipPath id={`${uid}-soffit`}>
          <path d={soffitD} />
        </clipPath>
        <clipPath id={`${uid}-open`}>
          <path d={openD} />
        </clipPath>
      </defs>

      <ContactShadow x={980} y={14} rx={860} ry={22} opacity={0.32} />

      {/* short shaded return on the near left, so that edge is not a sawn cut */}
      <path d={`M 52 ${plateY(52).toFixed(1)} L -78 ${(plateY(52) + 38).toFixed(1)} L -40 -18 L 52 2 Z`} fill={`url(#${uid}-weave)`} />
      <path d="M 52 -168 L -62 -142 L -40 -18 L 52 2 L 48 -168 Z" fill={`url(#${uid}-dado)`} />
      <path d={`M 52 ${plateY(52).toFixed(1)} L -78 ${(plateY(52) + 38).toFixed(1)} L -40 -18 L 52 2 Z`} fill="#2a1c10" opacity={0.3} />
      <path d="M 52 -176 L -58 -150 L -62 -142 L 48 -168 Z" fill="#2c514b" />

      {/* right side wall, receding. The school turns a corner here. */}
      <path d={sideD} fill={`url(#${uid}-weave)`} />
      <path d={quad(sidePt(0, 0.64), sidePt(1, 0.64), sidePt(1, 1), sidePt(0, 1))} fill={`url(#${uid}-dado)`} />
      <path d={quad(sidePt(0, 0.6), sidePt(1, 0.6), sidePt(1, 0.66), sidePt(0, 0.66))} fill="#3f736b" />
      <path d={sideD} fill={`url(#${uid}-sidefade)`} />
      {[0.22, 0.46, 0.7].map((u) => {
        const a = sidePt(u, 0);
        const b = sidePt(u, 1);
        return <line key={u} x1={a.x.toFixed(1)} y1={a.y.toFixed(1)} x2={b.x.toFixed(1)} y2={b.y.toFixed(1)} stroke="#c4ae74" strokeWidth={2.4} opacity={0.4} />;
      })}
      <path d={quad(sidePt(0.3, 0.3), sidePt(0.58, 0.3), sidePt(0.58, 0.58), sidePt(0.3, 0.58))} fill="#3f736b" />
      <path d={quad(sidePt(0.34, 0.34), sidePt(0.54, 0.34), sidePt(0.54, 0.54), sidePt(0.34, 0.54))} fill="#24180e" />
      {[0.38, 0.44, 0.5].map((u) => {
        const a = sidePt(u, 0.35);
        const b = sidePt(u, 0.53);
        return <line key={`sb${u}`} x1={a.x.toFixed(1)} y1={a.y.toFixed(1)} x2={b.x.toFixed(1)} y2={b.y.toFixed(1)} stroke="#5a3c1c" strokeWidth={3} />;
      })}
      <path d={quad(sidePt(0.48, 0.72), sidePt(0.66, 0.7), sidePt(0.64, 0.84), sidePt(0.46, 0.86))} fill="#8f4330" opacity={0.32} />
      <path d={quad(pt(1556, -22), lp(pt(CORNER, -8), SIDE_FB, 0.96), pt(SIDE_FB.x + 8, SIDE_FB.y + 14), pt(1572, 8))} fill="#b89060" />
      <path d={quad(pt(1556, -22), lp(pt(CORNER, -8), SIDE_FB, 0.96), lp(pt(CORNER, -16), pt(SIDE_FB.x - 6, SIDE_FB.y - 8), 0.96), pt(1564, -30))} fill="#e2c49a" />
      {Array.from({ length: 7 }, (_, i) => {
        const u0 = 0.04 + i * 0.12;
        const u1 = u0 + 0.07;
        return (
          <path
            key={`sbk${i}`}
            d={quad(lp(pt(1572, -14), pt(1944, -90), u0), lp(pt(1572, -14), pt(1944, -90), u1), lp(pt(1576, -4), pt(1956, -80), u1), lp(pt(1576, -4), pt(1956, -80), u0))}
            fill={hash(i + 21) > 0.5 ? "#c47a52" : "#a85d3c"}
            stroke="#6a3220"
            strokeWidth={0.4}
          />
        );
      })}
      <path d={`M ${CORNER} ${yC.toFixed(1)} L ${SIDE_FT.x} ${SIDE_FT.y} L ${SIDE_FT.x} ${SIDE_FT.y + 16} L ${CORNER} ${(yC + 18).toFixed(1)} Z`} fill="#3f736b" />
      <path d={`M ${CORNER} ${yC.toFixed(1)} L ${SIDE_FT.x} ${SIDE_FT.y} L ${SIDE_FT.x} ${SIDE_FT.y + 4} L ${CORNER} ${(yC + 4).toFixed(1)} Z`} fill="#7aada3" opacity={0.5} />

      {/* interior: side walls of the room, then the back wall. The right side sits higher. */}
      <path d={`M ${OPEN_L} 0 L ${OPEN_L} ${yL.toFixed(1)} L 418 -422 L 430 -156 Z`} fill="#cbb07a" />
      <path d={`M ${OPEN_L} 0 L ${OPEN_L} ${yL.toFixed(1)} L 418 -422 L 430 -156 Z`} fill="#1c0e04" opacity={0.22} />
      <path d={`M ${OPEN_R} -2 L ${OPEN_R} ${yR.toFixed(1)} L 1364 -468 L 1388 -176 Z`} fill="#a89060" />
      <path d={`M ${OPEN_R} -2 L ${OPEN_R} ${yR.toFixed(1)} L 1364 -468 L 1388 -176 Z`} fill="#140c06" opacity={0.38} />
      <path d="M 430 -156 L 1388 -176 L 1364 -468 L 418 -422 Z" fill={`url(#${uid}-inweave)`} />
      <path d="M 430 -156 L 1388 -176 L 1364 -468 L 418 -422 Z" fill={`url(#${uid}-ceiling)`} />
      <path d="M 418 -422 L 1364 -468 L 1360 -454 L 422 -410 Z" fill="#3a2414" opacity={0.28} />
      <path d="M 418 -422 L 530 -432 L 500 -156 L 430 -156 Z" fill="#1c0e04" opacity={0.16} />

      <TealOpening x={860} y={-390} w={170} h={96} bars={6} seed={61} />
      {/* chalk board, no glass */}
      <rect x={560} y={-360} width={150} height={86} fill="#3f736b" />
      <rect x={568} y={-352} width={134} height={70} fill="#2c3338" />
      <path d="M 590 -330 H 680 M 584 -312 H 670 M 596 -294 H 650" stroke="#ecebe2" strokeWidth={1.6} opacity={0.55} />

      <g transform={`rotate(${sway.toFixed(2)} 1088 -388)`}>
        <line x1={1044} y1={-390} x2={1136} y2={-386} stroke="#7a5a32" strokeWidth={3} />
        <path d="M 1058 -388 Q 1068 -340 1054 -300 Q 1092 -332 1118 -296 Q 1108 -348 1114 -388 Z" fill="#a8342a" opacity={0.88} />
        <path d="M 1072 -370 Q 1090 -348 1104 -360" stroke="#e8d0a0" strokeWidth={1.2} fill="none" opacity={0.35} />
      </g>

      <g clipPath={`url(#${uid}-floor)`}>
        <path d={floorD} fill={`url(#${uid}-floor)`} />
        <MudMottle x={220} y={-160} w={1460} h={156} seed={51} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M ${280 + i * 260} -40 q 36 -8 78 3`}
            fill="none"
            stroke="#8a5a38"
            strokeWidth={5}
            opacity={0.2}
            strokeLinecap="round"
          />
        ))}
      </g>
      <path d="M 760 -4 L 1120 -4 L 1088 -86 L 792 -90 Z" fill="#ffe2a8" opacity={0.14} />

      {/* back tier: bamboo machan, sit line y = -196 */}
      <ellipse cx={900} cy={-148} rx={520} ry={8} fill="#2a1608" opacity={0.22} />
      {[400, 560, 760, 980, 1180, 1340].map((lx) => (
        <g key={lx}>
          <rect x={lx - 5} y={-182} width={10} height={34} rx={4} fill="#c6a056" />
          <rect x={lx - 2} y={-180} width={3} height={30} fill="#f0dc9a" opacity={0.45} />
          <rect x={lx - 7} y={-168} width={14} height={3.2} rx={1} fill="#5a3c1c" />
        </g>
      ))}
      <path d="M 320 -210 L 1380 -216 L 1420 -186 L 280 -182 Z" fill="#d8bc78" />
      {Array.from({ length: 32 }, (_, i) => (
        <line key={i} x1={310 + i * 32} y1={-208} x2={330 + i * 32} y2={-186} stroke="#a88448" strokeWidth={1.3} opacity={0.55} />
      ))}
      <path d="M 280 -186 L 1420 -190 L 1414 -178 L 286 -176 Z" fill="#c6a056" />
      <path d="M 286 -184 L 1414 -188" stroke="#f0dc9a" strokeWidth={2} opacity={0.55} />
      <rect x={700} y={BACK_SEAT_Y - 6} width={52} height={14} rx={2} fill="#8a5a32" />
      <rect x={704} y={BACK_SEAT_Y - 4} width={44} height={10} fill="#3b4146" />

      {/* middle tier: packed rise + gachha, stump tops at y = -128 */}
      <path d="M 340 -70 L 1400 -76 L 1360 -94 L 380 -90 Z" fill="#7a5434" />
      <path d="M 380 -118 L 1360 -124 L 1400 -76 L 340 -70 Z" fill="#a07848" />
      <path d="M 380 -118 L 1360 -124 L 1348 -112 L 392 -108 Z" fill="#6a4428" opacity={0.28} />
      {stumpX.map((sx, i) => (
        <Gachha key={sx} x={sx} top={MID_SEAT_Y} foot={-98 + (i % 2) * 3} />
      ))}

      {/* teacher's low desk, right of the aisle, clear of the front mat */}
      <g>
        <ellipse cx={1260} cy={-114} rx={70} ry={5} fill="#2a1608" opacity={0.25} />
        <rect x={1204} y={-168} width={10} height={52} fill="#5a3a20" />
        <rect x={1310} y={-168} width={10} height={52} fill="#5a3a20" />
        <rect x={1204} y={-168} width={116} height={16} fill="#6a4426" />
        <path d="M 1198 -168 L 1326 -168 L 1320 -182 L 1204 -182 Z" fill="#8e5e36" />
        <path d="M 1204 -180 L 1320 -180" stroke="#c49464" strokeWidth={1.3} opacity={0.7} />
        <rect x={1216} y={-178} width={36} height={6} rx={1} fill="#d6c08a" />
        <g transform="translate(1296 -176)">
          <path d="M -6 0 Q -7 -8 -3 -10 L 3 -10 Q 7 -8 6 0 Z" fill="#c9a043" />
          <ellipse cx={0} cy={-10} rx={3} ry={1.2} fill="#5a4214" />
          <path d="M -4 -2 Q -5 -7 -2 -9" stroke="#f2d488" strokeWidth={1} fill="none" opacity={0.8} />
        </g>
        <g transform="translate(1190 -176) rotate(-6)">
          <path d="M 0 0 Q 50 -2 108 1" stroke="#b48c4c" strokeWidth={3} fill="none" strokeLinecap="round" />
          {[22, 48, 74].map((nx) => (
            <rect key={nx} x={nx} y={-2.2} width={2} height={4.4} fill="#8a6630" />
          ))}
        </g>
      </g>

      {/* front tier: 1st-class dais. Sitting surface (mat centre) is local y = -48 */}
      <path d={`M 200 ${lip} L 1448 ${lip} L 1488 -4 L 160 -4 Z`} fill="#7a5434" />
      <path d={`M 200 ${lip} L 1448 ${lip} L 1440 ${lip + 7} L 208 ${lip + 7} Z`} fill="#5a3a22" />
      <path d={`M 240 ${far} L 1390 ${far} L 1448 ${lip} L 200 ${lip} Z`} fill="#c4a06a" />
      <path d={`M 240 ${far} L 1390 ${far} L 1378 ${far + 8} L 252 ${far + 8} Z`} fill="#6a4428" opacity={0.3} />
      <path d={`M 270 ${far + 8} L 1360 ${far + 8} L 1410 ${seatY + 4} L 230 ${seatY + 4} Z`} fill="#ffe6b4" opacity={0.16} />
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M ${360 + i * 300} ${seatY + 6} q 40 -5 90 2`}
          fill="none"
          stroke="#a07848"
          strokeWidth={4}
          opacity={0.28}
          strokeLinecap="round"
        />
      ))}
      <PalmMat x={560} y={seatY} w={200} seed={3} />
      <PalmMat x={SEAT_X} y={seatY} w={236} seed={1} />
      <PalmMat x={1280} y={seatY} w={200} seed={5} />
      <g transform="translate(1288 -40) rotate(-8)">
        <rect x={-26} y={-7} width={52} height={16} rx={2} fill="#8a5a32" />
        <rect x={-22} y={-5} width={44} height={12} fill="#3b4146" />
        <path d="M -14 -1 H 12 M -10 3 H 8" stroke="#ecebe2" strokeWidth={1} opacity={0.7} />
      </g>

      {/* shade inside the open front: dark under the lintel, clear by the front tier */}
      <path d={openD} fill={`url(#${uid}-cavity)`} />
      <path d={`M ${OPEN_L} 2 L ${OPEN_L} ${yL.toFixed(1)} L 470 ${(yL + 36).toFixed(1)} L 448 -8 Z`} fill="#140c06" opacity={0.16} />
      <path d={`M ${OPEN_R} -2 L ${OPEN_R} ${yR.toFixed(1)} L 1404 -148 L 1424 -16 Z`} fill="#140c06" opacity={0.22} />

      {/* bamboo tie under the plate, along the front only */}
      <path d={`M 56 ${(plateY(56) + 8).toFixed(1)} L ${CORNER - 8} ${(yC + 8).toFixed(1)} L ${CORNER - 8} ${(yC + 18).toFixed(1)} L 56 ${(plateY(56) + 18).toFixed(1)} Z`} fill="#c6a056" />
      <path d={`M 56 ${(plateY(56) + 10).toFixed(1)} L ${CORNER - 8} ${(yC + 10).toFixed(1)}`} stroke="#f0dc9a" strokeWidth={2.2} opacity={0.45} />

      {/* painted bera wings. Tops follow the rising plate. */}
      <path d={`M 48 ${plateY(48).toFixed(1)} L ${OPEN_L} ${yL.toFixed(1)} L ${OPEN_L} 0 L 48 2 Z`} fill={`url(#${uid}-weave)`} />
      <path d={`M 48 -172 L ${OPEN_L} -178 L ${OPEN_L} 0 L 48 2 Z`} fill={`url(#${uid}-dado)`} />
      <path d={`M 48 -178 L ${OPEN_L} -184 L ${OPEN_L} -174 L 48 -168 Z`} fill="#3f736b" />
      <path d={`M 48 ${plateY(48).toFixed(1)} L ${OPEN_L} ${yL.toFixed(1)} L ${OPEN_L} ${(yL + 34).toFixed(1)} L 48 ${(plateY(48) + 34).toFixed(1)} Z`} fill={`url(#${uid}-eave)`} />
      <path d={`M ${OPEN_R} ${yR.toFixed(1)} L ${CORNER} ${yC.toFixed(1)} L ${CORNER} 2 L ${OPEN_R} -2 Z`} fill={`url(#${uid}-weave)`} />
      <path d={`M ${OPEN_R} -180 L ${CORNER} -186 L ${CORNER} 2 L ${OPEN_R} -2 Z`} fill={`url(#${uid}-dado)`} />
      <path d={`M ${OPEN_R} -186 L ${CORNER} -192 L ${CORNER} -182 L ${OPEN_R} -176 Z`} fill="#3f736b" />
      <path d={`M ${OPEN_R} ${yR.toFixed(1)} L ${CORNER} ${yC.toFixed(1)} L ${CORNER} ${(yC + 32).toFixed(1)} L ${OPEN_R} ${(yR + 32).toFixed(1)} Z`} fill={`url(#${uid}-eave)`} />
      <ellipse cx={160} cy={-250} rx={28} ry={10} fill="#c4ae74" opacity={0.35} />
      <line x1={CORNER - 1} y1={yC} x2={CORNER - 1} y2={2} stroke="#2a1c10" strokeWidth={3} opacity={0.45} />

      <TealOpening x={108} y={-314} w={148} h={108} bars={5} seed={71} />
      <TealOpening x={1472} y={-360} w={72} h={96} bars={4} seed={81} />

      {/* open-front jambs: the wall's thickness, sun from the right */}
      <path d={`M ${OPEN_L} 0 L ${OPEN_L} ${yL.toFixed(1)} L ${(OPEN_L + 46).toFixed(0)} ${(yL - 6).toFixed(1)} L ${OPEN_L + 40} -22 Z`} fill="#d8c49a" />
      <path d={`M ${OPEN_L} 0 L ${OPEN_L} ${yL.toFixed(1)} L ${OPEN_L + 10} ${(yL + 4).toFixed(1)} L ${OPEN_L + 8} -2 Z`} fill="#6b4a2c" />
      <path d={`M ${OPEN_R} -2 L ${OPEN_R} ${yR.toFixed(1)} L ${OPEN_R - 44} ${(yR - 8).toFixed(1)} L ${OPEN_R - 36} -26 Z`} fill="#3a2414" />
      <path d={`M ${OPEN_L} ${yL.toFixed(1)} L ${OPEN_R} ${yR.toFixed(1)} L ${OPEN_R - 44} ${(yR - 8).toFixed(1)} L ${OPEN_L + 46} ${(yL - 6).toFixed(1)} Z`} fill="#24180e" />
      <path d={`M ${OPEN_L} ${(yL + 8).toFixed(1)} L ${OPEN_R} ${(yR + 6).toFixed(1)}`} stroke="#1a100c" strokeWidth={10} opacity={0.28} />

      {/* plinth under the front wings: plaster, one brick course at the toe */}
      <path d="M 36 -34 L 346 -34 L 354 6 L 28 8 Z" fill="#c4a06c" />
      <path d="M 36 -34 L 346 -34 L 342 -26 L 40 -26 Z" fill="#e2c49a" />
      <MudMottle x={40} y={-32} w={300} h={36} seed={17} />
      {Array.from({ length: 8 }, (_, i) => (
        <rect
          key={i}
          x={52 + i * 34}
          y={-16}
          width={26}
          height={11}
          rx={1}
          fill={hash(i + 4) > 0.5 ? "#c47a52" : "#a85d3c"}
          stroke="#6a3220"
          strokeWidth={0.4}
        />
      ))}
      <path d={`M ${OPEN_R - 8} -30 L ${CORNER + 10} -36 L ${CORNER + 16} 8 L ${OPEN_R - 16} 6 Z`} fill="#b89060" />
      <path d={`M ${OPEN_R - 8} -30 L ${CORNER + 10} -36 L ${CORNER + 6} -26 L ${OPEN_R - 4} -22 Z`} fill="#e2c49a" />
      {Array.from({ length: 3 }, (_, i) => (
        <rect
          key={`rp${i}`}
          x={OPEN_R + 8 + i * 34}
          y={-16 + (i % 2)}
          width={24}
          height={11}
          rx={1}
          fill={hash(i + 9) > 0.5 ? "#c47a52" : "#a85d3c"}
          stroke="#6a3220"
          strokeWidth={0.4}
        />
      ))}

      {/* teal wall plate, rising with the eave */}
      <path d={`M 40 ${plateY(40).toFixed(1)} L ${CORNER} ${yC.toFixed(1)} L ${CORNER} ${(yC + 24).toFixed(1)} L 40 ${(plateY(40) + 24).toFixed(1)} Z`} fill="#3f736b" />
      <path d={`M 40 ${plateY(40).toFixed(1)} L ${CORNER} ${yC.toFixed(1)} L ${CORNER} ${(yC + 5).toFixed(1)} L 40 ${(plateY(40) + 5).toFixed(1)} Z`} fill="#7aada3" opacity={0.55} />
      <path d={`M 40 ${(plateY(40) + 20).toFixed(1)} L ${CORNER} ${(yC + 20).toFixed(1)} L ${CORNER} ${(yC + 24).toFixed(1)} L 40 ${(plateY(40) + 24).toFixed(1)} Z`} fill="#2c514b" />
      <path d={`M 620 ${plateY(620).toFixed(1)} L 636 ${(plateY(620) + 8).toFixed(1)} L 620 ${(plateY(620) + 14).toFixed(1)} Z`} fill="#6b4528" />

      {/* door: opening x 760..1120, y -400..0, height 400. Leaves folded clear of the seat */}
      <path d={`M ${DOOR_L} ${-DOOR_H} L 692 ${-DOOR_H + 16} L 684 -14 L ${DOOR_L} 0 Z`} fill="#2f5e57" />
      {[0.28, 0.56, 0.82].map((u) => (
        <line
          key={u}
          x1={DOOR_L + (692 - DOOR_L) * u}
          y1={-DOOR_H + 16 * u}
          x2={DOOR_L + (684 - DOOR_L) * u}
          y2={-14 * u}
          stroke="#1e3e38"
          strokeWidth={1.5}
          opacity={0.7}
        />
      ))}
      <path d={`M ${DOOR_R} ${-DOOR_H} L 1188 ${-DOOR_H + 16} L 1196 -14 L ${DOOR_R} 0 Z`} fill="#2a564f" />
      {[0.28, 0.56, 0.82].map((u) => (
        <line
          key={`d${u}`}
          x1={DOOR_R + (1188 - DOOR_R) * u}
          y1={-DOOR_H + 16 * u}
          x2={DOOR_R + (1196 - DOOR_R) * u}
          y2={-14 * u}
          stroke="#1e3e38"
          strokeWidth={1.5}
          opacity={0.65}
        />
      ))}
      {/* door reveals: the frame steps back into the room, clear of the mat at x=940 */}
      <path d={`M ${DOOR_L} ${-DOOR_H} L ${DOOR_L + 26} ${-DOOR_H + 14} L ${DOOR_L + 22} -16 L ${DOOR_L} 0 Z`} fill="#1a100c" opacity={0.4} />
      <path d={`M ${DOOR_R} ${-DOOR_H} L ${DOOR_R - 26} ${-DOOR_H + 14} L ${DOOR_R - 22} -16 L ${DOOR_R} 0 Z`} fill="#140c08" opacity={0.5} />
      <path d={`M ${DOOR_L} ${-DOOR_H} L ${DOOR_R} ${-DOOR_H} L ${DOOR_R - 26} ${-DOOR_H + 14} L ${DOOR_L + 26} ${-DOOR_H + 14} Z`} fill="#140c06" opacity={0.42} />
      <rect x={DOOR_L - 18} y={-DOOR_H - 24} width={DOOR_R - DOOR_L + 36} height={24} fill="#3f736b" />
      <rect x={DOOR_L - 18} y={-DOOR_H - 24} width={DOOR_R - DOOR_L + 36} height={5} fill="#7aada3" opacity={0.6} />
      <rect x={776} y={-12} width={328} height={12} fill="#6b4426" />
      <rect x={776} y={-12} width={328} height={3} fill="#e2c49a" opacity={0.7} />
      <ellipse cx={940} cy={-4} rx={46} ry={3} fill="#f0e2c4" opacity={0.35} />

      <TealPost x={70} y0={plateY(70)} y1={0} w={22} />
      <TealPost x={CORNER - 6} y0={yC} y1={0} w={20} />
      <TealPost x={749} y0={plateY(749)} y1={0} w={22} />
      <TealPost x={1131} y0={plateY(1131)} y1={0} w={22} />

      {/* broom by the left jamb */}
      <line x1={708} y1={-156} x2={682} y2={-6} stroke="#7a5a32" strokeWidth={4} strokeLinecap="round" />
      {Array.from({ length: 7 }, (_, i) => (
        <line key={i} x1={682} y1={-8} x2={664 + i * 5} y2={5} stroke={i % 2 ? "#c9a85e" : "#8a6234"} strokeWidth={1.6} />
      ))}

      {/* soffit: thickness of the tin, ridges seen from underneath, rising to the right */}
      <path d={soffitD} fill="#5c666c" />
      <g clipPath={`url(#${uid}-soffit)`}>
        {Array.from({ length: 36 }, (_, i) => {
          const t = (i + 0.5) / 36;
          const e = lp(FL, FR, t);
          const inner = lp(pt(58, plateY(58)), pt(CORNER - 6, yC + 2), t);
          return <line key={i} x1={e.x.toFixed(1)} y1={(e.y + 2).toFixed(1)} x2={inner.x.toFixed(1)} y2={inner.y.toFixed(1)} stroke="#3e484c" strokeWidth={2} opacity={0.45} />;
        })}
      </g>
      {[0.14, 0.3, 0.46, 0.62, 0.78, 0.92].map((t) => {
        const e = lp(FL, FR, t);
        const inner = lp(pt(58, plateY(58)), pt(CORNER - 6, yC + 2), t);
        return (
          <g key={t}>
            <line x1={inner.x.toFixed(1)} y1={inner.y.toFixed(1)} x2={e.x.toFixed(1)} y2={e.y.toFixed(1)} stroke="#c6a056" strokeWidth={7} strokeLinecap="round" />
            <line x1={(inner.x + 2).toFixed(1)} y1={(inner.y - 1).toFixed(1)} x2={(e.x - 1).toFixed(1)} y2={(e.y + 3).toFixed(1)} stroke="#f0dc9a" strokeWidth={1.8} opacity={0.45} />
          </g>
        );
      })}

      {/* chouchala: back slope, hips, front slope. Corrugations are ridges, not a flat slab */}
      <path d={backD} fill="#7a848a" />
      <TinRidges clipId={`${uid}-back`} eaveL={BKL} eaveR={BKR} ridgeL={RL} ridgeR={RR} n={26} face="#8e989e" shade="#6e787e" lit="#c5ced3" />
      <path d={hipLD} fill="#7d878d" />
      <TinFan clipId={`${uid}-hipl`} from={RL} eaveL={BL} eaveR={FL} n={16} face="#8a949c" shade="#6a747a" />
      <path d={hipRD} fill="#8d979d" />
      <TinFan clipId={`${uid}-hipr`} from={RR} eaveL={FR} eaveR={BR} n={18} face="#b7c1c6" shade="#8a949c" />
      <path d={frontD} fill="#aeb8be" />
      <TinRidges clipId={`${uid}-front`} eaveL={FL} eaveR={FR} ridgeL={RL} ridgeR={RR} n={78} face="#d5dee2" shade="#9aa4aa" lit="#f7fafb" />
      <g clipPath={`url(#${uid}-front)`}>
        {[0.36, 0.66].map((k) => {
          const left = lp(FL, RL, k);
          const right = lp(FR, RR, k);
          return (
            <g key={k}>
              <line x1={left.x} y1={left.y} x2={right.x} y2={right.y} stroke="#6e787e" strokeWidth={1.7} opacity={0.7} />
              <line x1={left.x} y1={left.y + 3} x2={right.x} y2={right.y + 3} stroke="#f4f7f8" strokeWidth={1.1} opacity={0.45} />
            </g>
          );
        })}
        {Array.from({ length: 10 }, (_, i) => {
          const t = (i + 0.5) / 10;
          const p1 = lp(lp(FL, FR, t), lp(RL, RR, t), 0.36);
          const p2 = lp(lp(FL, FR, t), lp(RL, RR, t), 0.66);
          return (
            <g key={i}>
              <circle cx={p1.x} cy={p1.y} r={1.5} fill="#5a646a" />
              <circle cx={p2.x} cy={p2.y} r={1.5} fill="#5a646a" />
            </g>
          );
        })}
        <path d={frontD} fill={`url(#${uid}-sheen)`} />
      </g>

      <path d={`M ${FR.x} ${FR.y} L ${BR.x} ${BR.y} L ${BR.x - 10} ${BR.y + 10} L ${FR.x - 4} ${FR.y + 12} Z`} fill="#7a848c" />
      <path d={`M ${FL.x} ${FL.y} L ${FR.x} ${FR.y} L ${FR.x} ${FR.y + 12} L ${FL.x} ${FL.y + 12} Z`} fill="#6a747a" />
      <path d={`M ${FL.x} ${FL.y} L ${FR.x} ${FR.y}`} stroke="#f4f7f8" strokeWidth={2.2} />
      <path d={`M ${BL.x} ${BL.y} L ${FL.x} ${FL.y}`} stroke="#9aa4aa" strokeWidth={6} strokeLinecap="round" />
      <path d={`M ${FL.x} ${FL.y} L ${RL.x} ${RL.y}`} stroke="#d5dce0" strokeWidth={8} strokeLinecap="round" />
      <path d={`M ${FR.x} ${FR.y} L ${RR.x} ${RR.y}`} stroke="#e4eaec" strokeWidth={8} strokeLinecap="round" />
      <path d={`M ${FR.x} ${FR.y} L ${BR.x} ${BR.y}`} stroke="#c5ced3" strokeWidth={7} strokeLinecap="round" />
      <path d={`M ${RL.x} ${RL.y} L ${RR.x} ${RR.y}`} stroke="#eef2f4" strokeWidth={14} strokeLinecap="round" />
      <path d={`M ${RL.x} ${RL.y - 3} L ${RR.x} ${RR.y - 3}`} stroke="#ffffff" strokeWidth={2.4} opacity={0.75} />
      <path d={`M ${BKL.x} ${BKL.y} L ${BKR.x} ${BKR.y}`} stroke="#9aa4aa" strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};
