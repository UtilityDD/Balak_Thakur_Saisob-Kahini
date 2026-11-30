/**
 * Gayali haat — far edge of the riverbank market only.
 * One canal, two small empty country boats, and the trees on the far bank.
 * Bamboo stalls, cane baskets and cloth awnings are GayaliHaatArch and
 * GayaliHaatLife. This is not a second market, not a pond in the yard,
 * and not a sheet of water down to the market earth.
 *
 * The sample places this layer at depth 0.40 without ground lock, and
 * passes `y` as the market ground (ROOM_GROUND, 930). Every water and
 * bank point in this file stays above that line. When y is 930 the
 * nearest mud lip ends at 626 (y − 304). HAAT_STAND is local (900, 0)
 * on the arch at world x 40, so Balak's feet are world (940, y) on dry
 * ground in the arch. Nothing here is drawn at y, and nothing here is
 * a person.
 *
 * `f` drives the shared crowns, a small rock on each boat, and the
 * canal ripples. No extra swing on top of SvgPalm / SvgCanopyTree.
 */
import React, { useId } from "react";
import { SvgBanana, SvgCanopyTree, SvgPalm } from "../SvgNature";

/** Empty nouka. (x, y) is the waterline centre. No boatman. */
const CountryBoat: React.FC<{ x: number; y: number; s?: number; f: number; flip?: boolean }> = ({
  x,
  y,
  s = 1,
  f,
  flip,
}) => {
  const rock = Math.sin(f * 0.05 + x * 0.01) * 1.5;
  const bob = Math.sin(f * 0.07 + x * 0.02) * 0.7;
  return (
    <g transform={`translate(${x}, ${y + bob}) scale(${flip ? -s : s}, ${s})`}>
      <ellipse cx={0} cy={5} rx={48} ry={3} fill="#1a3330" opacity={0.28} />
      <g transform={`rotate(${rock.toFixed(2)})`}>
        <path d="M -62 1 Q -40 9 0 9 Q 40 9 62 1 Q 46 -1 0 0 Q -46 -1 -62 1 Z" fill="#7a4e30" />
        <path d="M -52 -1 Q 0 6 52 -1 L 44 -7 Q 0 -1 -44 -7 Z" fill="#a87448" />
        <path d="M -62 1 Q -70 -8 -64 -14" fill="none" stroke="#5c3818" strokeWidth={3.2} strokeLinecap="round" />
        <path d="M 62 1 Q 70 -7 64 -13" fill="none" stroke="#5c3818" strokeWidth={3.2} strokeLinecap="round" />
        <path d="M -44 -6 Q 0 0 44 -6" fill="none" stroke="#4a2c14" strokeWidth={1.3} />
        <path d="M -14 -3 L 16 -3" stroke="#6a4424" strokeWidth={2.1} strokeLinecap="round" />
        <path d="M 16 -4 L 30 -26" stroke="#c4a060" strokeWidth={2.1} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Short reeds on a bank. Tips rise; the root is the lowest point. */
const BankReeds: React.FC<{ x: number; y: number; f: number; n?: number }> = ({ x, y, f, n = 7 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const bx = x + (i - (n - 1) / 2) * 5.2;
      const sway = Math.sin(f * 0.045 + i * 0.7 + x * 0.01) * 1.7;
      const h = 18 + (i % 3) * 7;
      const tip = bx + sway * 1.5;
      return (
        <path
          key={i}
          d={`M ${bx.toFixed(1)} ${y} Q ${(bx + sway).toFixed(1)} ${(y - h * 0.55).toFixed(1)} ${tip.toFixed(1)} ${(y - h).toFixed(1)}`}
          fill="none"
          stroke={i % 2 ? "#6e8a42" : "#8aa456"}
          strokeWidth={1.35}
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

/**
 * Far canal and the trees behind it.
 * Water occupies only y − 420 … y − 328. The near lip stops at y − 304.
 */
export const GayaliHaatMid: React.FC<{ y: number; f: number }> = ({ y, f }) => {
  const uid = `ghm${useId().replace(/:/g, "")}`;
  const farBank = y - 436;
  const waterFar = y - 416;
  const waterNear = y - 328;
  const lip = y - 304;
  const water = [
    `M -260 ${waterFar + 8}`,
    `Q 180 ${waterFar - 6} 620 ${waterFar + 10}`,
    `Q 1080 ${waterFar + 2} 1540 ${waterFar + 12}`,
    `Q 1960 ${waterFar - 2} 2240 ${waterFar + 8}`,
    `L 2188 ${waterNear - 6}`,
    `Q 1560 ${waterNear} 940 ${waterNear - 4}`,
    `Q 360 ${waterNear - 2} -220 ${waterNear - 8}`,
    "Z",
  ].join(" ");

  return (
    <g>
      <SvgPalm x={-120} y={farBank} h={330} f={f} />
      <SvgCanopyTree x={180} y={farBank + 4} h={320} fruit="mango" f={f} />
      <SvgPalm x={440} y={farBank + 6} h={270} f={f} flip />
      <SvgBanana x={660} y={farBank + 8} h={180} f={f} />
      <SvgPalm x={1280} y={farBank + 4} h={290} f={f} />
      <SvgCanopyTree x={1560} y={farBank} h={340} fruit="jamun" f={f} />
      <SvgBanana x={1800} y={farBank + 8} h={170} f={f} />
      <SvgPalm x={2060} y={farBank - 2} h={350} f={f} flip />

      <path
        d={`M -240 ${farBank - 10} Q 480 ${farBank - 22} 960 ${farBank - 8} Q 1500 ${farBank - 18} 2220 ${farBank - 6} L 2180 ${waterFar + 10} Q 960 ${waterFar + 16} -200 ${waterFar + 8} Z`}
        fill="#c4a070"
      />
      <path
        d={`M -230 ${farBank - 4} Q 700 ${farBank - 14} 2200 ${farBank - 2}`}
        fill="none"
        stroke="#7d9a52"
        strokeWidth={3}
        opacity={0.85}
      />

      <defs>
        <linearGradient id={`${uid}-canal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d5ead2" />
          <stop offset="42%" stopColor="#6aa098" />
          <stop offset="100%" stopColor="#3c6c70" />
        </linearGradient>
        <clipPath id={`${uid}-clip`}>
          <path d={water} />
        </clipPath>
      </defs>
      <path d={water} fill={`url(#${uid}-canal)`} />
      <g clipPath={`url(#${uid}-clip)`}>
        {Array.from({ length: 6 }, (_, i) => {
          const yy = waterFar + 16 + i * 13;
          const d = Array.from({ length: 14 }, (__, k) => {
            const px = -240 + k * 190;
            const py = yy + Math.sin(f * 0.04 + i * 0.8 + k * 0.55) * (2.2 + (i % 2));
            return `${k === 0 ? "M" : "L"} ${px} ${py.toFixed(1)}`;
          }).join(" ");
          return (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="#f4fff6"
              strokeWidth={1.1}
              opacity={0.16 + (i % 2) * 0.08}
            />
          );
        })}
      </g>

      <CountryBoat x={320} y={waterFar + 46} s={0.62} f={f} />
      <CountryBoat x={1680} y={waterFar + 38} s={0.5} f={f} flip />

      <path
        d={`M -220 ${waterNear - 8} Q 400 ${waterNear - 2} 960 ${waterNear - 4} Q 1560 ${waterNear - 1} 2200 ${waterNear - 6} L 2160 ${lip} Q 960 ${lip} -180 ${lip - 2} Z`}
        fill="#8a6844"
      />
      <path
        d={`M -200 ${waterNear - 2} Q 960 ${waterNear + 4} 2180 ${waterNear}`}
        fill="none"
        stroke="#6a8a48"
        strokeWidth={2.4}
        opacity={0.8}
      />

      <BankReeds x={80} y={waterFar + 4} f={f} />
      <BankReeds x={860} y={waterFar + 6} f={f} n={5} />
      <BankReeds x={1420} y={waterFar + 2} f={f} />
      <BankReeds x={520} y={waterNear - 2} f={f} n={6} />
      <BankReeds x={1240} y={waterNear - 4} f={f} n={5} />
      <BankReeds x={1980} y={waterNear} f={f} n={6} />
    </g>
  );
};
