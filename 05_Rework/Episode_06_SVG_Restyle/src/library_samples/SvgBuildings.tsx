/**
 * Detailed SVG architecture for library samples (STO-25).
 * Volume, eave shade, plaster grain, recessed openings — not flat TV boxes.
 */
import React, { useId } from "react";
import { hash, lerp } from "../cinematic/core/anim";
import { ContactShadow } from "../ghibli_pipeline/GhibliStage";

function wash(x: number, y: number, w: number, h: number, fill: string, seed: number, opacity = 1) {
  const j = (n: number) => (hash(seed + n) - 0.5) * 7;
  return (
    <path
      d={`M ${x + j(1)} ${y + j(2)} L ${x + w + j(3)} ${y + j(4)} L ${x + w + j(5)} ${y + h + j(6)} L ${x + j(7)} ${y + h + j(8)} Z`}
      fill={fill}
      opacity={opacity}
    />
  );
}

function plasterMottle(x: number, y: number, w: number, h: number, seed: number, light: string, dark: string) {
  return Array.from({ length: 18 }, (_, i) => {
    const hx = hash(seed + i * 4.1);
    const hy = hash(seed + i * 7.3);
    return (
      <ellipse
        key={i}
        cx={x + 12 + hx * (w - 24)}
        cy={y + 10 + hy * (h - 20)}
        rx={18 + hx * 36}
        ry={7 + hy * 12}
        fill={hx > 0.5 ? light : dark}
        opacity={0.1 + hy * 0.12}
      />
    );
  });
}

export const BrickPlinth: React.FC<{ x: number; y: number; w: number; h: number; seed?: number }> = ({
  x, y, w, h, seed = 1,
}) => {
  const rows = Math.max(3, Math.round(h / 14));
  const cols = Math.max(6, Math.round(w / 26));
  const cap = 7;
  return (
    <g>
      {/* top cap — sunlit ledge */}
      <path d={`M ${x - 4} ${y} L ${x + w + 4} ${y} L ${x + w} ${y + cap} L ${x} ${y + cap} Z`} fill="#e2b894" />
      <path d={`M ${x} ${y + cap} L ${x + w} ${y + cap} L ${x + w - 2} ${y + cap + 3} L ${x + 2} ${y + cap + 3} Z`} fill="#a86a48" opacity={0.55} />
      {wash(x, y + cap, w, h - cap, "#b56a44", seed, 1)}
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const off = r % 2 ? 11 : 0;
          const bx = x + 3 + c * (w / cols) + off * 0.45;
          const by = y + cap + 2 + r * ((h - cap) / rows);
          const bw = w / cols - 3.2;
          const bh = (h - cap) / rows - 2.4;
          const k = hash(seed + r * 19 + c);
          const fill = k > 0.7 ? "#d09068" : k > 0.4 ? "#c47a52" : k > 0.2 ? "#a85d3c" : "#9a5236";
          return (
            <g key={`${r}-${c}`}>
              <rect x={bx} y={by} width={bw} height={bh} rx={1.1} fill={fill} stroke="#6a3220" strokeWidth={0.4} opacity={0.94} />
              <line x1={bx + 1} y1={by + 1} x2={bx + bw * 0.45} y2={by + 1} stroke="#f0c8a8" strokeWidth={0.6} opacity={0.35} />
            </g>
          );
        }),
      )}
      {/* left shade / right bounce */}
      <rect x={x} y={y + cap} width={18} height={h - cap} fill="#5a2e1c" opacity={0.18} />
      <rect x={x + w - 14} y={y + cap} width={14} height={h - cap} fill="#f0d0b0" opacity={0.12} />
      <rect x={x} y={y + h - 6} width={w} height={6} fill="#3a1c10" opacity={0.22} />
    </g>
  );
};

export const ThatchRoof: React.FC<{ x: number; y: number; w: number; h: number; seed?: number }> = ({
  x, y, w, h, seed = 2,
}) => {
  const ridge = y + 8;
  const left = x + 8;
  const right = x + w - 8;
  const eave = y + h;
  const mid = x + w * 0.5;
  return (
    <g>
      {/* under-eave mass */}
      <path d={`M ${left - 6} ${eave + 6} Q ${mid} ${ridge + 28} ${right + 6} ${eave + 6} L ${right} ${eave} Q ${mid} ${ridge + 14} ${left} ${eave} Z`} fill="#4a3018" opacity={0.45} />
      {/* dark underside */}
      <path d={`M ${left} ${eave} Q ${x + w * 0.22} ${ridge - 6} ${mid} ${ridge} Q ${x + w * 0.78} ${ridge - 4} ${right} ${eave} Z`} fill="#6a4824" />
      {/* sunlit thatch face */}
      <path d={`M ${left + 14} ${eave - 8} Q ${x + w * 0.28} ${ridge + 8} ${mid} ${ridge + 4} Q ${x + w * 0.72} ${ridge + 10} ${right - 14} ${eave - 8} Z`} fill="#c4a05a" />
      <path d={`M ${left + 40} ${eave - 18} Q ${x + w * 0.34} ${ridge + 16} ${mid} ${ridge + 12} Q ${x + w * 0.66} ${ridge + 18} ${right - 48} ${eave - 16} Z`} fill="#d8b86e" opacity={0.55} />
      {Array.from({ length: 42 }, (_, i) => {
        const t = i / 41;
        const px = lerp(left + 6, right - 6, t) + (hash(seed + i) - 0.5) * 10;
        const dark = hash(i) > 0.55;
        return (
          <path
            key={i}
            d={`M ${px} ${eave - 2} Q ${px + (hash(i + 3) - 0.5) * 16} ${ridge + 16 + hash(i) * 22} ${mid + (t - 0.5) * 36} ${ridge + 6}`}
            stroke={dark ? "#6e4a24" : "#a07a40"}
            strokeWidth={dark ? 1.35 : 0.95}
            fill="none"
            opacity={0.5 + hash(i + 9) * 0.28}
          />
        );
      })}
      {/* hanging fringe */}
      {Array.from({ length: 26 }, (_, i) => {
        const t = i / 25;
        const px = lerp(left + 4, right - 4, t);
        const len = 7 + hash(seed + i) * 11;
        return <line key={`f${i}`} x1={px} y1={eave} x2={px + (hash(i) - 0.5) * 3} y2={eave + len} stroke="#8a6230" strokeWidth={1.4} strokeLinecap="round" opacity={0.7} />;
      })}
      {/* ridge pole */}
      <path d={`M ${mid - 14} ${ridge - 2} L ${mid} ${ridge - 20} L ${mid + 14} ${ridge - 2} Z`} fill="#7a5428" />
      <ellipse cx={mid} cy={ridge - 4} rx={18} ry={3.5} fill="#5a3a18" opacity={0.35} />
    </g>
  );
};

function RecessedDoor({ x, y, w, h }: { x: number; y: number; w: number; h: number; seed?: number }) {
  const leaf = (w - 10) / 2;
  return (
    <g>
      <rect x={x - 5} y={y - 5} width={w + 10} height={h + 8} fill="#c4a888" />
      <rect x={x - 2} y={y - 2} width={w + 4} height={h + 4} fill="#3a2416" />
      <rect x={x} y={y} width={w} height={h} fill="#1a100a" />
      <rect x={x + 3} y={y + 4} width={leaf} height={h - 8} fill="#6a4228" rx={1} />
      <rect x={x + 5} y={y + 8} width={leaf - 8} height={h * 0.42} fill="#7a5234" opacity={0.7} />
      <rect x={x + 5} y={y + h * 0.52} width={leaf - 8} height={h * 0.38} fill="#5a3822" opacity={0.55} />
      <rect x={x + 7 + leaf} y={y + 4} width={leaf} height={h - 8} fill="#5a3822" rx={1} />
      <rect x={x + 9 + leaf} y={y + 8} width={leaf - 8} height={h * 0.42} fill="#6a442c" opacity={0.65} />
      <circle cx={x + leaf - 4} cy={y + h * 0.52} r={2.2} fill="#c4a050" />
      <circle cx={x + leaf + 8} cy={y + h * 0.52} r={2.2} fill="#b89040" />
      {/* jamb shade */}
      <rect x={x} y={y} width={5} height={h} fill="#120c08" opacity={0.45} />
      <rect x={x + w - 4} y={y} width={4} height={h} fill="#2a1810" opacity={0.25} />
      <rect x={x} y={y} width={w} height={6} fill="#0a0604" opacity={0.35} />
    </g>
  );
}

function RecessedWindow({ x, y, w, h, bars = 3, teal = false }: { x: number; y: number; w: number; h: number; bars?: number; teal?: boolean }) {
  const frame = teal ? "#2f6b6a" : "#5a3a22";
  return (
    <g>
      <rect x={x - 3} y={y - 3} width={w + 6} height={h + 8} fill={teal ? "#3d8a84" : "#c8b090"} />
      <rect x={x} y={y} width={w} height={h} fill="#1a2830" />
      <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} fill="#c5e0ee" />
      <rect x={x + 3} y={y + 3} width={w - 6} height={h * 0.42} fill="#e8f4fa" opacity={0.55} />
      <rect x={x + 3} y={y + h * 0.55} width={w - 6} height={h * 0.28} fill="#7aa0b0" opacity={0.2} />
      {Array.from({ length: bars }, (_, i) => (
        <line key={i} x1={x + 6 + ((i + 1) / (bars + 1)) * (w - 12)} y1={y + 2} x2={x + 6 + ((i + 1) / (bars + 1)) * (w - 12)} y2={y + h - 2} stroke={frame} strokeWidth={1.8} />
      ))}
      <rect x={x} y={y} width={w} height={h} fill="none" stroke={frame} strokeWidth={3} />
      <rect x={x - 2} y={y + h} width={w + 4} height={4} fill={teal ? "#245858" : "#8a6a48"} />
      <rect x={x} y={y} width={4} height={h} fill="#0a1218" opacity={0.28} />
    </g>
  );
}

/** Humble KEPT Ujanchar family house: high brick plinth, plaster volume, do-chala thatch. */
export const FamilyThatchHouse: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const uid = `fh${useId().replace(/:/g, "")}`;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4ead4" />
          <stop offset="55%" stopColor="#eadcc0" />
          <stop offset="100%" stopColor="#d4c09a" />
        </linearGradient>
        <linearGradient id={`${uid}-side`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6a5438" stopOpacity="0.22" />
          <stop offset="18%" stopColor="#6a5438" stopOpacity="0" />
          <stop offset="82%" stopColor="#fff8e8" stopOpacity="0" />
          <stop offset="100%" stopColor="#fff8e8" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <ContactShadow x={20} y={6} rx={240} ry={16} opacity={0.42} />
      <BrickPlinth x={-210} y={-78} w={460} h={78} seed={11} />
      <path d="M -198 -248 L 232 -248 L 232 -92 L -198 -92 Z" fill={`url(#${uid}-wall)`} />
      {plasterMottle(-198, -248, 430, 156, 21, "#fff6e4", "#c4b090")}
      <rect x={-198} y={-248} width={430} height={156} fill={`url(#${uid}-side)`} />
      {/* eave shade on wall */}
      <rect x={-198} y={-248} width={430} height={22} fill="#4a3820" opacity={0.22} />
      <rect x={-198} y={-92} width={430} height={10} fill="#c8b090" />
      <RecessedDoor x={-38} y={-186} w={78} h={112} />
      <RecessedWindow x={78} y={-196} w={54} h={42} bars={3} />
      <RecessedWindow x={-168} y={-200} w={40} h={32} bars={2} />
      {[-170, -90, 70, 160].map((px, i) => (
        <g key={px}>
          <rect x={px} y={-250} width={11} height={172} fill={i % 2 ? "#c4a06a" : "#b48a58"} />
          <rect x={px} y={-250} width={3} height={172} fill="#6a4a28" opacity={0.35} />
          <rect x={px + 7} y={-250} width={3} height={172} fill="#f0d8a8" opacity={0.25} />
        </g>
      ))}
      <rect x={-210} y={-258} width={460} height={14} fill="#d8c09a" />
      <rect x={-210} y={-258} width={460} height={5} fill="#8a6a40" opacity={0.25} />
      <ThatchRoof x={-240} y={-360} w={520} h={120} seed={31} />
      <rect x={-200} y={-86} width={434} height={14} fill="#3a2414" opacity={0.2} />
    </g>
  );
};

/** Kept lime-washed kachari: tiled roof, square pillars with volume, deep veranda. */
export const LimeKachari: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const uid = `kc${useId().replace(/:/g, "")}`;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${uid}-lime`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#faf7f0" />
          <stop offset="70%" stopColor="#ebe6da" />
          <stop offset="100%" stopColor="#d8d0c0" />
        </linearGradient>
        <linearGradient id={`${uid}-roofL`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#8a3828" />
          <stop offset="100%" stopColor="#c45a3c" />
        </linearGradient>
        <linearGradient id={`${uid}-roofR`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d46848" />
          <stop offset="100%" stopColor="#a84832" />
        </linearGradient>
      </defs>
      <ContactShadow x={20} y={8} rx={380} ry={18} opacity={0.4} />
      <BrickPlinth x={-360} y={-64} w={760} h={64} seed={41} />
      <rect x={-348} y={-250} width={736} height={196} fill={`url(#${uid}-lime)`} />
      {plasterMottle(-348, -250, 736, 196, 42, "#ffffff", "#c8c0b0")}
      <rect x={-348} y={-250} width={22} height={196} fill="#6a6458" opacity={0.12} />
      <rect x={-348} y={-250} width={736} height={18} fill="#4a4438" opacity={0.16} />
      <rect x={-348} y={-72} width={736} height={10} fill="#8aaa6a" opacity={0.16} />
      {[-250, -80, 90, 250].map((wx) => (
        <RecessedWindow key={wx} x={wx} y={-210} w={48} h={38} bars={1} />
      ))}
      <RecessedDoor x={-28} y={-188} w={58} h={124} seed={2} />
      {/* veranda floor */}
      <path d="M -352 -64 L 388 -64 L 400 -48 L -364 -48 Z" fill="#e8dcc8" />
      <path d="M -352 -64 L 388 -64 L 388 -58 L -352 -58 Z" fill="#4a3828" opacity={0.18} />
      {[-300, -140, 20, 180, 330].map((px) => (
        <g key={px}>
          <rect x={px + 6} y={-240} width={32} height={176} fill="#3a3228" opacity={0.18} />
          <rect x={px} y={-248} width={34} height={188} fill="#e8e0d0" />
          <rect x={px} y={-248} width={11} height={188} fill="#6a6458" opacity={0.32} />
          <rect x={px + 24} y={-248} width={10} height={188} fill="#ffffff" opacity={0.28} />
          <rect x={px - 5} y={-258} width={44} height={14} fill="#f7f3ea" />
          <rect x={px - 5} y={-64} width={44} height={12} fill="#c8c0b0" />
          <ellipse cx={px + 17} cy={-52} rx={22} ry={6} fill="#2a1c10" opacity={0.22} />
        </g>
      ))}
      <path d="M -390 -248 L 20 -340 L 430 -248 Z" fill={`url(#${uid}-roofL)`} />
      <path d="M -370 -248 L 20 -322 L 410 -248 Z" fill={`url(#${uid}-roofR)`} opacity={0.9} />
      {Array.from({ length: 20 }, (_, i) => {
        const t = i / 19;
        const y0 = lerp(-248, -318, t);
        const half = lerp(390, 22, t);
        return <line key={i} x1={-half} y1={y0} x2={half} y2={y0} stroke="#6a2418" strokeWidth={1.6} opacity={0.55} />;
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const t = (i + 0.5) / 12;
        const x0 = lerp(-360, 400, t);
        return <line key={`v${i}`} x1={x0} y1={-248} x2={20} y2={-336} stroke="#5a2010" strokeWidth={0.9} opacity={0.32} />;
      })}
      <rect x={-12} y={-348} width={24} height={18} fill="#8a3a28" />
      <ellipse cx={20} cy={-252} rx={200} ry={8} fill="#3a1810" opacity={0.16} />
    </g>
  );
};

/** New tin bungalow chouchala pathshala, painted bera, teal frames, three tiers inside. */
export const TinPathshala: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1 }) => {
  const uid = `ps${useId().replace(/:/g, "")}`;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${uid}-bera`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#edc57a" />
          <stop offset="100%" stopColor="#c89650" />
        </linearGradient>
        <linearGradient id={`${uid}-tinL`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9aadb4" />
          <stop offset="100%" stopColor="#5a6a70" />
        </linearGradient>
        <linearGradient id={`${uid}-tinR`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c0d0d4" />
          <stop offset="100%" stopColor="#7a8a90" />
        </linearGradient>
      </defs>
      <ContactShadow x={10} y={6} rx={300} ry={14} opacity={0.4} />
      <BrickPlinth x={-280} y={-52} w={580} h={52} seed={51} />
      <rect x={-268} y={-228} width={552} height={184} fill={`url(#${uid}-bera)`} />
      {plasterMottle(-268, -228, 552, 184, 52, "#f8d898", "#b88848")}
      <rect x={-268} y={-228} width={18} height={184} fill="#6a4a20" opacity={0.16} />
      <rect x={-268} y={-228} width={552} height={16} fill="#4a3018" opacity={0.18} />
      <rect x={-268} y={-92} width={552} height={42} fill="#c46a48" />
      <rect x={-268} y={-92} width={552} height={8} fill="#8a3a28" opacity={0.25} />
      <rect x={-48} y={-188} width={108} height={138} fill="#2f6b6a" />
      <rect x={-38} y={-178} width={88} height={128} fill="#1a1008" />
      <g>
        <rect x={-34} y={-170} width={80} height={118} fill="#4a3220" />
        <rect x={-30} y={-78} width={72} height={8} fill="#d2b48a" />
        <rect x={-28} y={-98} width={72} height={6} fill="#c4a06a" opacity={0.8} />
        <rect x={-24} y={-96} width={18} height={10} fill="#c4a06a" />
        <rect x={4} y={-96} width={18} height={10} fill="#b89058" />
        <rect x={-28} y={-124} width={12} height={16} fill="#8a6238" />
        <rect x={0} y={-124} width={12} height={16} fill="#7a542e" />
        <rect x={24} y={-124} width={12} height={16} fill="#8a6238" />
        <rect x={-30} y={-158} width={72} height={14} fill="#c8b080" />
        <rect x={18} y={-150} width={22} height={10} fill="#5a3a20" />
        <rect x={-34} y={-170} width={8} height={118} fill="#120c08" opacity={0.4} />
      </g>
      <rect x={-86} y={-178} width={46} height={128} fill="#3d8a84" />
      <rect x={-86} y={-178} width={8} height={128} fill="#245858" opacity={0.4} />
      <rect x={52} y={-178} width={46} height={128} fill="#347870" />
      <rect x={86} y={-178} width={12} height={128} fill="#1e4a48" opacity={0.3} />
      {[-200, 160].map((wx) => (
        <RecessedWindow key={wx} x={wx} y={-176} w={50} h={36} bars={3} teal />
      ))}
      <path d="M -300 -220 L 20 -318 L 340 -220 L 300 -188 L -20 -188 Z" fill="#7a8a90" />
      <path d="M -300 -220 L 20 -318 L -40 -188 Z" fill={`url(#${uid}-tinL)`} />
      <path d="M 20 -318 L 340 -220 L 300 -188 L -20 -188 Z" fill={`url(#${uid}-tinR)`} />
      {Array.from({ length: 18 }, (_, i) => {
        const t = i / 17;
        return <line key={i} x1={lerp(-290, 20, t)} y1={lerp(-218, -310, t)} x2={lerp(-40, 20, t)} y2={-190} stroke="#4a5a60" strokeWidth={1.5} opacity={0.5} />;
      })}
      {Array.from({ length: 16 }, (_, i) => {
        const t = i / 15;
        return <line key={`r${i}`} x1={lerp(20, 330, t)} y1={lerp(-314, -222, t)} x2={lerp(-16, 296, t)} y2={-190} stroke="#d0e0e4" strokeWidth={1.2} opacity={0.45} />;
      })}
      <rect x={-8} y={-328} width={16} height={12} fill="#5a6a70" />
      <ellipse cx={20} cy={-192} rx={160} ry={7} fill="#2a2010" opacity={0.18} />
    </g>
  );
};

/** Far ancestral Vedic house: orange brick, cream mouldings, two storeys, volume. */
export const VedicWing: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const uid = `vw${useId().replace(/:/g, "")}`;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} opacity={0.94}>
      <defs>
        <linearGradient id={`${uid}-brick`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e08a58" />
          <stop offset="100%" stopColor="#c06038" />
        </linearGradient>
      </defs>
      <ellipse cx={0} cy={8} rx={170} ry={10} fill="#2a3a18" opacity={0.2} />
      <rect x={-160} y={-210} width={320} height={210} fill={`url(#${uid}-brick)`} />
      {Array.from({ length: 8 }, (_, r) =>
        Array.from({ length: 10 }, (_, c) => (
          <rect
            key={`${r}-${c}`}
            x={-156 + c * 32 + (r % 2 ? 8 : 0)}
            y={-206 + r * 24}
            width={28}
            height={20}
            fill={hash(r * 11 + c) > 0.5 ? "#d47848" : "#c06038"}
            stroke="#8a3820"
            strokeWidth={0.4}
            opacity={0.55}
          />
        )),
      )}
      <rect x={-160} y={-210} width={16} height={210} fill="#6a3018" opacity={0.2} />
      <rect x={-160} y={-118} width={320} height={8} fill="#f0e4cc" />
      <rect x={-160} y={-214} width={320} height={10} fill="#f0e4cc" />
      <rect x={-160} y={-214} width={320} height={4} fill="#4a3018" opacity={0.2} />
      {[-110, -20, 70].map((ax) => (
        <g key={ax}>
          <rect x={ax} y={-200} width={42} height={78} fill="#3a2418" />
          <rect x={ax + 4} y={-196} width={34} height={36} fill="#f2dcc0" />
          <rect x={ax + 4} y={-196} width={34} height={14} fill="#fff6e8" opacity={0.4} />
        </g>
      ))}
      {[-100, -10, 80].map((ax) => (
        <g key={`d${ax}`}>
          <rect x={ax} y={-96} width={36} height={86} fill="#1a1008" opacity={0.7} />
          <rect x={ax + 4} y={-90} width={12} height={78} fill="#5a3820" opacity={0.5} />
        </g>
      ))}
      <path d="M -176 -214 L 0 -268 L 176 -214 Z" fill="#c45a38" />
      <path d="M -160 -214 L 0 -254 L 160 -214 Z" fill="#e07048" opacity={0.55} />
      <rect x={-8} y={-276} width={16} height={14} fill="#a84830" />
    </g>
  );
};

export const BambooFence: React.FC<{ x0: number; x1: number; y: number; f: number }> = ({ x0, x1, y, f }) => (
  <g>
    {Array.from({ length: Math.max(8, Math.round((x1 - x0) / 18)) }, (_, i) => {
      const x = x0 + i * 18;
      const sway = Math.sin(f * 0.03 + i) * 1.2;
      const hh = 42 + hash(i) * 14;
      return (
        <g key={i}>
          <line x1={x} y1={y} x2={x + sway} y2={y - hh} stroke="#8a6238" strokeWidth={4.2} strokeLinecap="round" />
          <line x1={x + 1.2} y1={y - 4} x2={x + sway + 1.2} y2={y - hh + 2} stroke="#e0c080" strokeWidth={1.4} strokeLinecap="round" opacity={0.55} />
        </g>
      );
    })}
    <line x1={x0} y1={y - 16} x2={x1} y2={y - 14} stroke="#a88858" strokeWidth={2.6} />
    <line x1={x0} y1={y - 30} x2={x1} y2={y - 28} stroke="#a88858" strokeWidth={2.1} />
    <ellipse cx={(x0 + x1) / 2} cy={y + 2} rx={(x1 - x0) * 0.48} ry={5} fill="#2a1c10" opacity={0.12} />
  </g>
);
