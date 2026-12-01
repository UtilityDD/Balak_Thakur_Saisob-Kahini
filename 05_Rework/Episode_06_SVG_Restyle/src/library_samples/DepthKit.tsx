/**
 * Shared multiplane kit for the SVG + image-prop + texture samples (STO-25 / GHB-PLATE-02).
 * Architecture is SVG. Sky, grass and water are image textures. Trees, tulsi, banana, ghat are image props.
 * Never a complete painted house as the camera world.
 */
import React, { useId } from "react";
import { Easing, interpolate, staticFile, useCurrentFrame } from "remotion";
import { hash, noise1 } from "../cinematic/core/anim";
import type { Cam } from "../cinematic/core/Stage";
import { BN_FONT } from "../cinematic/fonts";
import {
  ContactShadow,
  GhibliAtmosphericHaze,
  GhibliCutout,
  GhibliForegroundBokeh,
  GhibliGrade,
  GhibliLayer,
  GhibliPreload,
  GhibliStage,
} from "../ghibli_pipeline/GhibliStage";
import { GhibliBirdFlock, GhibliGroundCover, GhibliWaterLight } from "../ghibli_pipeline/core/GhibliLifeKit";
import { zoomProportionalDof } from "../ghibli_pipeline/core/ghibliMotion";
import { SvgSky } from "./SvgNature";

export const SAMPLE_LEN = 96;
export const SAMPLE_TOTAL = SAMPLE_LEN * 5;

export const F = {
  skyMorning: "images/ghibli_ep04/sky_ep04_morning_courtyard.png",
  skyPond: "images/ghibli_ep04/sky_ep04_pond_day.png",
  skyAfternoon: "images/ghibli_ep04/sky_ep04_afternoon_gold.png",
  grass: "images/library_samples/tex_grass_lush_bengal.png",
  water: "images/library_samples/tex_water_titash.png",
  pondWater: "images/ghibli_ep04/pond_water_emerald_sketch.png",
  farTrees: "images/ghibli_ep05/far_trees_sketch.png",
  farTrees04: "images/ghibli_ep04/far_trees_ep04_sketch.png",
  banana: "images/ghibli_ep04/banana_clump_pond_sketch.png",
  jamun: "images/ghibli_ep05/tree_jamun_sketch.png",
  mandar: "images/ghibli_ep04/tree_mandar_bloom_sketch.png",
  tulsi: "images/ghibli_ep04/tulsi_mancha_ep04_sketch.png",
  ghat: "images/ghibli_ep04/brick_ghat_steps_sketch.png",
  mango: "images/library_samples/prop_mango_tree.png",
  palm: "images/library_samples/prop_coconut_palm.png",
  jaba: "images/ghibli_ep03/tree_jaba_sketch.png",
  shiuli: "images/ghibli_ep03/tree_shiuli_sketch.png",
  paper: "images/ghibli_ep03/watercolor_paper_grain.png",
} as const;

export const A = {
  mango: { width: 864, height: 1152, anchorX: 0.5, anchorY: 0.985 },
  palm: { width: 864, height: 1152, anchorX: 0.52, anchorY: 0.99 },
  banana: { width: 1488, height: 1150, anchorX: 0.474, anchorY: 0.9835 },
  jamun: { width: 934, height: 883, anchorX: 0.5, anchorY: 0.98 },
  mandar: { width: 1474, height: 1350, anchorX: 0.5046, anchorY: 0.98 },
  tulsi: { width: 944, height: 1400, anchorX: 0.4985, anchorY: 0.9871 },
  ghat: { width: 2074, height: 1100, anchorX: 0.4556, anchorY: 0.9782 },
  jaba: { width: 919, height: 1240, anchorX: 0.4778, anchorY: 0.9847 },
  shiuli: { width: 868, height: 1200, anchorX: 0.5047, anchorY: 0.985 },
};

/** Image props under library_samples/ are not on this machine. Do not preload them. */
export const PRELOAD = Object.values(F).filter((file) => !file.startsWith("images/library_samples/"));

export const SAMPLES = [
  {
    id: "ujanchar_house",
    bn: "উজানচরের ঘর — সকাল",
    en: "Ujanchar family house · morning",
    note: "Mud walls, do-chala thatch, bamboo posts. Charu on the veranda, Balak in the doorway.",
  },
  {
    id: "kachari",
    bn: "কৃষ্ণনগর কাছারি",
    en: "Krishnanagar kachari · kept estate office",
    note: "SVG veranda and office. An adult fits the door. Desk inside.",
  },
  {
    id: "pathshala",
    bn: "লববাবুর পাঠশালা",
    en: "Lababu's pathshala · new tin chouchala",
    note: "Looking in: three seating tiers. Balak sits on a tier with a slate.",
  },
  {
    id: "vedic_pond",
    bn: "বৈদিক বাড়ির পুকুর",
    en: "Vedic house pond · ghat and mandar",
    note: "SVG ghat steps a child can sit on. Far house on the bank.",
  },
  {
    id: "titash",
    bn: "তিতাসের কূল",
    en: "Titash riverbank · Bengal depth",
    note: "SVG bank, palms, water. Room enough to stand a boy on the kūl.",
  },
  {
    id: "vedic_house",
    bn: "মেদিনীমণ্ডলের বৈদিক বাড়ি",
    en: "Vedic house · ancestral brick and arches",
    note: "Terracotta walls, cream bands, round arches. Balak in the main arch, Surendra on the veranda.",
  },
  {
    id: "playing_field",
    bn: "উজানচরের মাঠ",
    en: "Ujanchar playing field · open grass",
    note: "Village-edge ground under the big mango: beaten earth, huts and fields behind. Balak stands on the earth.",
  },
  {
    id: "binoy_house",
    bn: "বিনয়ের ঘর",
    en: "Binoy's house · smaller mud and thatch",
    note: "Do-chala, bamboo posts, low mud plinth. Binoy in the door, Balak in the yard.",
  },
  {
    id: "lemon_court",
    bn: "লেবুতলা",
    en: "Lemon courtyard · Medinimandal",
    note: "Lemon trees in fruit, a low brick edge. Balak stands in the shade.",
  },
  {
    id: "vedic_shrine",
    bn: "ঠাকুরঘর",
    en: "Inner shrine · Medinimandal verandah",
    note: "Dark brick room off the verandah. Balak sits in the opening, Charu on the floor.",
  },
  {
    id: "vedic_kitchen",
    bn: "রান্নার ঘর",
    en: "Vedic cook-room · mud, chulha, thatch",
    note: "Soot-stained mud wing. Balak in the door, Charu by the clay stove.",
  },
  {
    id: "banana_grove",
    bn: "কলাবাগান",
    en: "Banana grove · by the kachari",
    note: "Trodden earth path, shade, no house. Balak stands on the path.",
  },
  {
    id: "friend_house",
    bn: "বন্ধুর বাড়ি",
    en: "Friend's house · mud and thatch",
    note: "Narrower than the family house. Charu in the door, Balak in the yard.",
  },
  {
    id: "medini_lane",
    bn: "মেদিনীমণ্ডলের গলি",
    en: "Medinimandal lane · brick wall and gate",
    note: "Earth lane, one brick-and-cream wall, one wooden gate. Balak in the gate.",
  },
  {
    id: "dheki_shed",
    bn: "ঢেঁকিঘর",
    en: "Dheki shed · under a mango",
    note: "Open pounding shed. Charu at the lever, Balak clear of the pestle.",
  },
  {
    id: "gayali_haat",
    bn: "গয়ালী হাট",
    en: "Gayali haat · bamboo stalls",
    note: "Riverbank market. One far canal. Balak on the market earth.",
  },
  {
    id: "birth_room",
    bn: "জন্মঘর",
    en: "Birth room · quiet inner mud room",
    note: "Charpai, clay lamp, kolshi. Balak in the door, Charu beside the bed.",
  },
  {
    id: "ujanchar_lane",
    bn: "উজানচরের গলি",
    en: "Ujanchar lane · a gali going away",
    note: "The road narrows into the distance. Khar, bamboo, some tin. Animals on the road.",
  },
] as const;

export function sampleCam(
  localF: number,
  home: { x: number; y: number; zoom: number },
  move?: { truck?: number; lift?: number; push?: number; rotFrom?: number; rotTo?: number; lookUp?: number },
): Cam {
  const truck = move?.truck ?? 64;
  const lift = move?.lift ?? 10;
  const push = move?.push ?? 1.2;
  const rotFrom = move?.rotFrom ?? 0;
  const rotTo = move?.rotTo ?? 0;
  const lookUp = move?.lookUp ?? 18;
  // One progress value drives every axis: a single ease in and a single ease out over the whole shot.
  // (Separate keys per axis made the lift and the roll stop and restart in the middle of the move.)
  const t = interpolate(localF, [0, SAMPLE_LEN - 1], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // zoom by a constant ratio so the push feels even from start to end
  const zoom = home.zoom * Math.pow(push, t);
  return {
    x: home.x + truck * t,
    y: home.y - lookUp + (lookUp + lift) * t,
    zoom,
    rot: rotFrom + (rotTo - rotFrom) * t,
    dof: zoomProportionalDof(zoom),
    focus: 1,
    shake: 0,
  };
}

export const Tex: React.FC<{ file: string; x: number; y: number; w: number; h: number; opacity?: number }> = ({
  file, x, y, w, h, opacity = 1,
}) => <image href={staticFile(file)} x={x} y={y} width={w} height={h} preserveAspectRatio="xMidYMid slice" opacity={opacity} />;

/** Wash a photo cut-out so it sits in the SVG world (desat, paper tooth, soft edge) — not a pasted photograph. */
function PropWashFilter({ id }: { id: string }) {
  return (
    <filter id={id} x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
      <feColorMatrix type="saturate" values="0.62" result="desat" />
      <feColorMatrix
        in="desat"
        type="matrix"
        values="1.06 0.05 0.02 0 0.03  0.03 1.02 0.02 0 0.015  0.01 0.04 0.88 0 -0.02  0 0 0 1 0"
        result="warm"
      />
      <feTurbulence type="fractalNoise" baseFrequency="0.028 0.034" numOctaves="2" seed="11" result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.9  0 0 0 0 0.84  0 0 0 0 0.72  0 0 0 0.22 0" result="paper" />
      <feBlend in="warm" in2="paper" mode="multiply" result="washed" />
      <feGaussianBlur in="washed" stdDeviation="0.45" result="soft" />
      <feComposite in="soft" in2="SourceAlpha" operator="in" />
    </filter>
  );
}

export const Prop: React.FC<{
  file: string;
  a: { width: number; height: number; anchorX: number; anchorY: number };
  x: number;
  y: number;
  h: number;
  f?: number;
  seed?: number;
  flip?: boolean;
  opacity?: number;
}> = ({ file, a, x, y, h, f = 0, seed = 0, flip, opacity = 1 }) => {
  const fid = `pw${useId().replace(/:/g, "")}`;
  const sway = Math.sin(f * 0.018 + seed) * 0.55 + noise1(f * 0.01, seed + 3) * 0.25;
  const w = h * (a.width / a.height);
  return (
    <g>
      <defs>
        <PropWashFilter id={fid} />
      </defs>
      <ContactShadow x={x} y={y + 2} rx={w * 0.28} ry={11} opacity={0.38} sunDir={1} />
      <g transform={`translate(${x}, ${y}) rotate(${sway}) ${flip ? "scale(-1,1)" : ""}`} filter={`url(#${fid})`} opacity={opacity}>
        <GhibliCutout file={file} anchor={a} x={0} y={0} targetHeight={h} />
      </g>
    </g>
  );
};

export const SkyWash: React.FC<{ file?: string }> = ({ file = F.skyMorning }) => (
  <Tex file={file} x={-480} y={-220} w={2880} h={980} />
);

export const FarJungle: React.FC<{ y?: number; green?: boolean }> = ({ y = 355, green = true }) => (
  <g>
    <Tex file={F.farTrees} x={-1600} y={y} w={3000} h={430} opacity={green ? 0.78 : 0.62} />
    <Tex file={F.farTrees} x={1200} y={y + 8} w={3000} h={420} opacity={green ? 0.72 : 0.58} />
    <rect x={-1800} y={y} width={5600} height={420} fill="#cfe0c4" opacity={0.22} style={{ mixBlendMode: "screen" }} />
    <rect x={-1800} y={y + 160} width={5600} height={280} fill="#d8ead0" opacity={0.16} />
    {green && <rect x={-1800} y={y + 280} width={5600} height={220} fill="#5e8a4a" opacity={0.14} />}
  </g>
);

/**
 * Receding village yard or river bank — not a close-up grass photo.
 * A standing camera sees a lawn (short blades, mottled wash). Never a hedge of giant leaves
 * with a hard rectangular cut (director, 2026-11-30, library samples).
 */
export const GrassField: React.FC<{
  y?: number;
  h?: number;
  f?: number;
  kind?: "yard" | "bank";
  seed?: number;
  /** false drops the built-in diagonal earth strip, for a place that draws its own footpath */
  path?: boolean;
}> = ({ y = 888, h = 240, f = 0, kind = "yard", seed = 1, path = true }) => {
  const x0 = -1100;
  const w = 4200;
  const bot = y + h + 80;
  const uid = `lawn-${kind}-${seed}-${Math.round(y)}`;
  const far = kind === "bank" ? "#8aa86a" : "#8fb35c";
  const mid = kind === "bank" ? "#6e8c4a" : "#6f9a44";
  const near = kind === "bank" ? "#5a7438" : "#5c8436";
  const earth = kind === "bank" ? "#b89a68" : "#c4b07a";
  const steps = 28;
  const lip = Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const px = x0 + t * w;
    const py = y + Math.sin(t * 11 + seed) * 5.5 + (hash(seed * 17 + i) - 0.5) * 11 + Math.sin(t * 3.2) * 4;
    return `${i === 0 ? "M" : "L"} ${px.toFixed(1)} ${py.toFixed(1)}`;
  }).join(" ");
  const bowl = `${lip} L ${x0 + w} ${bot} L ${x0} ${bot} Z`;
  const nBlades = Math.round(w / 14);
  const nTufts = Math.round(w / 52);
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-fall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={far} stopOpacity="0.92" />
          <stop offset="38%" stopColor={mid} stopOpacity="1" />
          <stop offset="100%" stopColor={near} stopOpacity="1" />
        </linearGradient>
        <clipPath id={`${uid}-clip`}>
          <path d={bowl} />
        </clipPath>
      </defs>
      <path d={bowl} fill={`url(#${uid}-fall)`} />
      <g clipPath={`url(#${uid}-clip)`}>
        {Array.from({ length: 34 }, (_, i) => {
          const hx = hash(seed + i * 9);
          const hy = hash(seed + i * 13);
          return (
            <ellipse
              key={`m${i}`}
              cx={x0 + 80 + hx * (w - 160)}
              cy={y + 18 + hy * (h + 20)}
              rx={70 + hx * 190}
              ry={12 + hy * 22}
              fill={hx > 0.62 ? "#86b456" : hx > 0.38 ? "#4e722c" : earth}
              opacity={0.22 + hy * 0.18}
            />
          );
        })}
        {kind === "yard" && path && (
          <path
            d={`M ${x0 + w * 0.22} ${y + 28} C ${x0 + w * 0.38} ${y + 52}, ${x0 + w * 0.48} ${y + 70}, ${x0 + w * 0.58} ${bot - 40} C ${x0 + w * 0.52} ${bot}, ${x0 + w * 0.44} ${bot}, ${x0 + w * 0.4} ${y + 44} Z`}
            fill={earth}
            opacity={0.28}
          />
        )}
        {kind === "bank" && (
          <ellipse cx={x0 + w * 0.48} cy={y + 14} rx={w * 0.42} ry={16} fill="#d2c094" opacity={0.28} />
        )}
      </g>
      {/* short blades along the horizon — lawn scale, not a leaf wall */}
      {Array.from({ length: nBlades }, (_, i) => {
        const hx = hash(seed * 3 + i);
        const px = x0 + 8 + i * 14 + (hx - 0.5) * 8;
        const lipY = y + Math.sin(((px - x0) / w) * 11 + seed) * 5.5 + (hash(seed + i) - 0.5) * 8;
        const hh = 10 + hx * 20;
        const sway = Math.sin(f * 0.045 + i * 0.4) * 1.8;
        const col = ["#4e732c", "#5f8638", "#6e9440", "#7aa24a"][i % 4];
        return (
          <path
            key={`b${i}`}
            d={`M ${px.toFixed(1)} ${lipY.toFixed(1)} Q ${(px + sway).toFixed(1)} ${(lipY - hh * 0.55).toFixed(1)} ${(px + sway * 1.5).toFixed(1)} ${(lipY - hh).toFixed(1)}`}
            stroke={col}
            strokeWidth={1.2 + hx * 0.8}
            fill="none"
            strokeLinecap="round"
            opacity={0.6 + hx * 0.28}
          />
        );
      })}
      {Array.from({ length: nTufts }, (_, i) => {
        const hx = hash(seed * 5 + i * 2.1);
        const px = x0 + 40 + i * 52 + (hx - 0.5) * 18;
        const lipY = y + 8 + Math.sin(((px - x0) / w) * 7) * 4;
        const s = 0.7 + hx * 0.5;
        const sway = Math.sin(f * 0.04 + i) * 2.2 * s;
        return (
          <g key={`t${i}`} transform={`translate(${px}, ${lipY})`} opacity={0.86}>
            {[0, 1, 2, 3, 4, 5].map((k) => {
              const lean = (k - 2.5) * 3.4 * s + sway;
              const hh = (14 + k * 2.4 + hx * 8) * s;
              return (
                <path
                  key={k}
                  d={`M 0 0 Q ${lean * 0.4} ${-hh * 0.5} ${lean} ${-hh}`}
                  stroke={["#4a6e2a", "#5c8034", "#6a8e3c", "#7a9c48", "#628638", "#54782e"][k]}
                  strokeWidth={1.45 * s}
                  fill="none"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        );
      })}
      {/* nearer tufts at the camera's feet — still short grass, never a hedge */}
      {Array.from({ length: Math.round(nTufts * 0.7) }, (_, i) => {
        const hx = hash(seed * 8 + i * 3.3);
        const px = x0 + 80 + i * 74 + (hx - 0.5) * 30;
        const py = y + h * (0.55 + hx * 0.35);
        const s = 0.95 + hx * 0.55;
        const sway = Math.sin(f * 0.038 + i * 1.7) * 2.8 * s;
        if (py > bot - 8) return null;
        return (
          <g key={`n${i}`} transform={`translate(${px}, ${py})`} opacity={0.78}>
            {[0, 1, 2, 3, 4, 5, 6].map((k) => {
              const lean = (k - 3) * 3.8 * s + sway;
              const hh = (16 + k * 3 + hx * 10) * s;
              return (
                <path
                  key={k}
                  d={`M 0 0 Q ${lean * 0.35} ${-hh * 0.52} ${lean} ${-hh}`}
                  stroke={["#3f5e24", "#52742e", "#65863a", "#739446", "#5a7c32", "#48682a", "#6a8e3c"][k]}
                  strokeWidth={1.6 * s}
                  fill="none"
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        );
      })}
      {/* tiny grass flowers — white, yellow, pink — a slight bob, never a hedge */}
      {Array.from({ length: 52 }, (_, i) => {
        const hx = hash(seed * 11 + i * 2.7);
        const hy = hash(seed * 13 + i * 4.1);
        const px = x0 + 80 + hx * (w - 160);
        const py = y + 14 + hy * (h * 0.82);
        if (py > bot - 10) return null;
        const bob = Math.sin(f * 0.048 + i) * 0.9;
        const col = ["#f7e6a0", "#f4c8d4", "#fff8ee", "#f0d070", "#e8f0c8"][i % 5];
        const core = ["#e0a028", "#d06070", "#d8c090", "#c48820", "#7a9a40"][i % 5];
        const ss = 0.5 + hx * 0.5;
        return (
          <g key={`fl${i}`} transform={`translate(${px.toFixed(1)}, ${(py + bob).toFixed(1)}) scale(${ss.toFixed(2)})`} opacity={0.9}>
            {[0, 72, 144, 216, 288].map((deg) => (
              <ellipse key={deg} cx={0} cy={-3.1} rx={1.7} ry={3} fill={col} transform={`rotate(${deg})`} />
            ))}
            <circle r={1.5} fill={core} />
          </g>
        );
      })}
    </g>
  );
};

export const WaterBand: React.FC<{ y: number; h: number; file?: string; f?: number }> = ({ y, h, file = F.water, f = 0 }) => (
  <g>
    <Tex file={file} x={-700} y={y} w={3400} h={h} opacity={0.78} />
    <rect x={-700} y={y} width={3400} height={h} fill="#9ec8b8" opacity={0.18} style={{ mixBlendMode: "screen" }} />
    {Array.from({ length: 9 }, (_, i) => {
      const yy = y + 18 + i * (h / 10);
      const amp = 5 + (i % 3) * 2;
      const d = Array.from({ length: 18 }, (__, k) => {
        const px = -700 + k * 200;
        const py = yy + Math.sin(f * 0.04 + i + k * 0.7) * amp;
        return `${k === 0 ? "M" : "L"} ${px} ${py.toFixed(1)}`;
      }).join(" ");
      return <path key={i} d={d} fill="none" stroke="#e8fff6" strokeWidth={1.1} opacity={0.22 + (i % 2) * 0.08} />;
    })}
  </g>
);

export const SampleLabel: React.FC<{ index: number }> = ({ index }) => {
  const s = SAMPLES[index];
  return (
    <div
      style={{
        position: "absolute",
        left: 22,
        top: 16,
        zIndex: 40,
        maxWidth: 760,
        pointerEvents: "none",
        textShadow: "0 1px 0 rgba(255,250,240,0.7)",
      }}
    >
      <div style={{ fontFamily: BN_FONT, fontSize: 28, fontWeight: 700, color: "#2a1f14", lineHeight: 1.15 }}>
        {s.bn}
      </div>
      <div style={{ fontFamily: BN_FONT, fontSize: 16, color: "#4a3828" }}>{s.en}</div>
      <div style={{ fontFamily: BN_FONT, fontSize: 14, color: "#6a5644", marginTop: 2 }}>{s.note}</div>
    </div>
  );
};

export {
  BambooFence,
  BrickPlinth,
  FamilyThatchHouse,
  LimeKachari,
  ThatchRoof,
  TinPathshala,
  VedicWing,
} from "./SvgBuildings";

export const SampleShell: React.FC<{
  index: number;
  cam: Cam;
  sky?: string;
  skyKind?: "morning" | "pond" | "afternoon";
  bg?: string;
  bloomAt?: [number, number];
  lifeF?: number;
  children: React.ReactNode;
}> = ({ index, cam, skyKind = "morning", bg = "#cfe8c4", bloomAt = [78, 18], lifeF, children }) => {
  const frame = useCurrentFrame();
  const lf = lifeF ?? frame;
  return (
    <GhibliStage cam={cam} background={bg} stable>
      <GhibliPreload files={PRELOAD} />
      <GhibliLayer depth={0.1} parallaxDrift={0.006} extraBlur={0.4}>
        <SvgSky kind={skyKind} f={lf} />
      </GhibliLayer>
      <GhibliLayer depth={0.105} extraBlur={1.1} parallaxDrift={0.012}>
        <GrassField y={390} h={620} f={lf} seed={3} kind="yard" />
      </GhibliLayer>
      {children}
      <GhibliLayer depth={1.22} extraBlur={3.1}>
        <GhibliForegroundBokeh f={lf} zoom={cam.zoom} />
      </GhibliLayer>
      <GhibliGrade warmth={0.32} vignette={0.36} bloomAt={bloomAt} paperOpacity={0.28} />
      <SampleLabel index={index} />
    </GhibliStage>
  );
};

export { GhibliLayer, GhibliAtmosphericHaze, GhibliBirdFlock, GhibliGroundCover, GhibliWaterLight };
