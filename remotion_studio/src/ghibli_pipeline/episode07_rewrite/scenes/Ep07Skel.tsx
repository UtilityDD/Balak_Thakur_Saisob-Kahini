import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { BN_FONT } from "../../../cinematic/fonts";
import { CAST } from "../../../cinematic/rig/cast";
import { type CastMember, type Lighting, type Pose, Puppet } from "../../../cinematic/rig/Puppet";
import { SeatedChild, seatedChildHands, type SeatedChildProps, type SeatedPose } from "../../../episode03/rig/SeatedChild";
import { StandingChild, standingChildJoints, type StandingChildProps, type StandingPose } from "../../../episode05/rig/StandingChild";
import { ContactShadow, GhibliGrade, GhibliLayer, GhibliPreload, GhibliStage } from "../../GhibliStage";
import { balakLivingBodyTransform } from "../../core/ghibliBalak";
import { mouthFromRms } from "../../episode04/Ep04GhibliShared";
import { EP05_BALAK_AGE, EP05_BALAK_LOOK } from "../../episode05_rewrite/ep05BalakLook";
import { EP05_BALAK_INK, EP05_GLOW, Ep05BalakDivine, Ep05BalakGroundGlow, ep05GlowLevel } from "../../episode05_rewrite/Ep05BalakDivine";
import {
  camAt,
  frameOn,
  FigureDefs,
  PaintedPlate,
  PLATE_RECT,
  plateKeep,
  SKELETON_LABELS,
  type Shot,
  shotAt,
  SUN_AFTERNOON,
  SUN_MORNING,
  WarmWash,
} from "../../episode05_rewrite/scenes/RewriteKit";
import { EP07R_SPANS, ep07rRoleRms, ep07rSpan, ep07rTalking } from "../timing";

/**
 * SKELETON KIT for the Ghibli Episode 7 rewrite scenes (the twin of episode05_rewrite/scenes/RewriteKit.tsx, which is
 * imported for its picture helpers and NOT edited: its mouth and tag helpers read Episode 5's timing, so this file has
 * Episode 7's own). A skeleton scene is declarative: a list of shots (cuts and one eased push each), per shot a view
 * (a plate plus optional cut-outs) and placeholder figures (Puppets with a mouth on their own lines, Balak in the
 * BAL-26f look with his restrained halo). The acting pass replaces the figures with real choreography.
 * The small top-left tag (scene, shot, beat, stand-in notes) shows only while SKELETON_LABELS (RewriteKit) is true.
 */

export const span = ep07rSpan;
export { PLATE_RECT, camAt, frameOn, shotAt, SUN_AFTERNOON, SUN_MORNING };
export type { Shot };

/** Name of the line or beat that holds scene-local frame f ("" between items). */
export const beatAt7 = (sceneId: string, f: number): string => {
  const w = EP07R_SPANS[sceneId] ?? {};
  let best = "";
  for (const [k, v] of Object.entries(w)) if (k !== "open" && k !== "tail" && f >= v.from && f < v.to) best = k;
  return best.replace(/\.wav$/, "");
};

/** 0..1 mouth level for a role: measured envelope, else a placeholder flap during the line's (estimated) window. */
export const roleMouth7 = (sceneId: string, role: string, f: number): number => {
  const r = ep07rRoleRms(sceneId, role, f);
  if (r > 0) return r;
  return ep07rTalking(sceneId, role, f) ? 0.28 + 0.22 * Math.abs(Math.sin(f * 0.62)) * (0.6 + 0.4 * Math.sin(f * 0.17)) : 0;
};

/** Episode 7 roles to cast members (blueprint section 2). STAND-INS: labababu = kedarkaka, inspector = haricharan (the real 50s / 40s Puppets are new, after approval). */
export const ROLE_CAST7: Record<string, CastMember> = {
  labababu: CAST.kedarkaka,
  inspector: CAST.haricharan,
  student1: CAST.villageBoyA,
  student2: CAST.villageBoyB,
  student3: CAST.villageBoyC,
  extraBoyD: CAST.villageBoyD,
  extraBoyE: CAST.villageBoyE,
  surendra: CAST.surendra,
};

/* ------------------------------------------------------------------ */
/* Figures                                                             */
/* ------------------------------------------------------------------ */

export interface Fig {
  /** a ROLE_CAST7 key, or "balak" (needs `kind`) */
  role: string;
  x: number;
  y: number;
  s: number;
  /** scene-local window the figure is on screen (default: always) */
  from?: number;
  to?: number;
  flip?: boolean;
  seated?: boolean;
  /** Balak only */
  kind?: "seated" | "standing";
  glowBeat?: number;
  /** Puppet acting overrides */
  acting?: Partial<Pose>;
  seatedPose?: SeatedPose;
  standPose?: StandingPose;
  light?: Lighting;
}

const SkelPuppet7: React.FC<{ sceneId: string; fig: Fig; f: number }> = ({ sceneId, fig, f }) => {
  const cast = ROLE_CAST7[fig.role];
  if (!cast) return null;
  const m = roleMouth7(sceneId, fig.role, f);
  return (
    <g>
      <ContactShadow x={fig.x} y={fig.y + 2} rx={(fig.seated ? 58 : 34) * fig.s} ry={9 * fig.s} opacity={0.3} castStretch={1.15} />
      <g filter="url(#ghibli-char-ink)">
        <Puppet
          cast={cast}
          f={f}
          lifeF={f}
          x={fig.x}
          y={fig.y}
          scale={fig.s}
          flip={fig.flip}
          seated={fig.seated}
          light={fig.light ?? SUN_MORNING}
          acting={fig.acting ? () => fig.acting as Partial<Pose> : undefined}
          mouth={() => mouthFromRms(m, f)}
          talk={() => m}
        />
      </g>
    </g>
  );
};

const SkelBalak7: React.FC<{ sceneId: string; fig: Fig; f: number; zoom: number }> = ({ sceneId, fig, f, zoom }) => {
  const m = roleMouth7(sceneId, "balak", f);
  const glowBeat = fig.glowBeat ?? 0;
  if (fig.kind === "standing") {
    const props: StandingChildProps = {
      x: fig.x,
      y: fig.y,
      s: fig.s,
      f,
      lifeF: f,
      flip: fig.flip,
      age: EP05_BALAK_AGE,
      build: "healthy",
      sturdy: true,
      headScale: 1.35,
      pose: fig.standPose ?? "standQuiet",
      poseStart: 0,
      mouth: m,
      talk: m > 0.06 ? 1 : 0,
      ...EP05_BALAK_LOOK,
    };
    const j = standingChildJoints(props);
    return (
      <g>
        <Ep05BalakDivine cx={j.glowAnchor.x} cy={j.glowAnchor.y} r={EP05_GLOW.haloR * j.headScale} glow={ep05GlowLevel("halo", glowBeat)} f={f} />
        <ContactShadow x={fig.x} y={fig.y + 2} rx={40 * fig.s} ry={9 * fig.s} opacity={0.3} castStretch={1.15} />
        <Ep05BalakGroundGlow x={fig.x} y={fig.y + 4} rx={110 * fig.s} ry={20 * fig.s} level={ep05GlowLevel("ground", glowBeat)} />
        <g filter={`url(#${EP05_BALAK_INK})`}>
          <StandingChild {...props} inkZoom={zoom} />
        </g>
      </g>
    );
  }
  const props: SeatedChildProps = {
    x: fig.x,
    y: fig.y,
    s: fig.s,
    f,
    lifeF: f,
    flip: fig.flip,
    design: "plate",
    age: EP05_BALAK_AGE,
    build: "healthy",
    pose: fig.seatedPose ?? "sitCross",
    poseStart: 0,
    face: { lookX: 0, smile: 0.2, eyesDown: 0 },
    mouth: m,
    talk: m > 0.06 ? 1 : 0,
    ...EP05_BALAK_LOOK,
  };
  const g = seatedChildHands(props).glowAnchor;
  return (
    <g transform={balakLivingBodyTransform({ x: fig.x, y: fig.y, f, facing: fig.flip ? -1 : 1, speechRms: m })}>
      <Ep05BalakDivine cx={g.cx} cy={g.cy} r={g.r * 0.7} glow={ep05GlowLevel("halo", glowBeat)} f={f} />
      <ContactShadow x={fig.x} y={fig.y + 2} rx={62 * fig.s} ry={12 * fig.s} opacity={0.3} castStretch={1.15} />
      <Ep05BalakGroundGlow x={fig.x} y={fig.y + 4} rx={150 * fig.s} ry={26 * fig.s} level={ep05GlowLevel("ground", glowBeat)} />
      <g filter={`url(#${EP05_BALAK_INK})`}>
        <SeatedChild {...props} inkZoom={zoom} />
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ */
/* Views                                                               */
/* ------------------------------------------------------------------ */

/** A transparent PNG stood on the ground: bottom-centre at (x, y), `h` tall, natural aspect `w / h`. */
export interface Cutout {
  href: string;
  x: number;
  y: number;
  h: number;
  aspect: number;
  opacity?: number;
}

export interface View {
  /** full-frame painted plate (2400 x 1350 round the frame) */
  plate: string;
  cutouts?: readonly Cutout[];
  /** warm wash 0..1 (soft-light) and vignette 0..1 */
  wash?: number;
  vignette?: number;
  /** what this view stands in for (shown in the skeleton tag) */
  standIn?: string;
}

export interface SkeletonSceneProps {
  sceneId: string;
  shots: readonly Shot[];
  views: Record<string, View>;
  figures: readonly Fig[];
  /** extra overlay drawn on top of everything inside the frame (e.g. a fade) */
  background?: string;
}

const preloadOf = (views: Record<string, View>): string[] => {
  const s = new Set<string>();
  for (const v of Object.values(views)) {
    s.add(v.plate);
    for (const c of v.cutouts ?? []) s.add(c.href);
  }
  return [...s];
};

const SkeletonTag7: React.FC<{ sceneId: string; shot: Shot; f: number; standIn?: string }> = ({ sceneId, shot, f, standIn }) => {
  if (!SKELETON_LABELS) return null;
  const beat = beatAt7(sceneId, f);
  return (
    <div
      style={{
        position: "absolute",
        left: 18,
        top: 14,
        padding: "6px 12px",
        borderRadius: 6,
        background: "rgba(20,12,6,0.55)",
        color: "#ffe9c4",
        fontFamily: `${BN_FONT}, sans-serif`,
        fontSize: 20,
        lineHeight: 1.3,
        pointerEvents: "none",
        maxWidth: 1100,
      }}
    >
      <div style={{ fontWeight: 700 }}>
        SKELETON · {sceneId} · {shot.name}
        {beat ? ` · ${beat}` : ""} · f{Math.round(f)}
      </div>
      {shot.note || standIn ? <div style={{ fontSize: 16, opacity: 0.85 }}>{[shot.note, standIn].filter(Boolean).join(" · ")}</div> : null}
    </div>
  );
};

/** The whole skeleton scene: shots -> view -> plate, cut-outs, figures (placeholder blocking), grade. */
export const SkeletonScene: React.FC<SkeletonSceneProps> = ({ sceneId, shots, views, figures, background = "#e6cfa4" }) => {
  const f = useCurrentFrame();
  const shot = shotAt(f, shots);
  const raw = camAt(f, shot);
  const cam = plateKeep({ ...raw, focus: 1, dof: 0 }, PLATE_RECT);
  const view = views[shot.view] ?? Object.values(views)[0];
  const visible = figures.filter((g) => (g.from === undefined || f >= g.from) && (g.to === undefined || f < g.to));
  return (
    <AbsoluteFill style={{ background, overflow: "hidden" }}>
      <GhibliStage cam={cam} background={background}>
        <GhibliPreload files={preloadOf(views)} />
        <PaintedPlate href={view.plate} />
        {(view.cutouts ?? []).map((c) => (
          <GhibliLayer key={c.href + c.x} depth={1}>
            <image
              href={staticFile(c.href)}
              x={c.x - (c.h * c.aspect) / 2}
              y={c.y - c.h}
              width={c.h * c.aspect}
              height={c.h}
              opacity={c.opacity ?? 1}
              preserveAspectRatio="xMidYMax meet"
            />
          </GhibliLayer>
        ))}
        <GhibliLayer depth={1}>
          <FigureDefs f={f} zoom={cam.zoom} />
          {[...visible]
            .sort((a, b) => a.y - b.y)
            .map((g, i) =>
              g.role === "balak" ? <SkelBalak7 key={`b${i}`} sceneId={sceneId} fig={g} f={f} zoom={cam.zoom} /> : <SkelPuppet7 key={`p${i}${g.role}`} sceneId={sceneId} fig={g} f={f} />,
            )}
        </GhibliLayer>
        <GhibliGrade warmth={0.26} vignette={0.34} bloomAt={[75, 22]} paperOpacity={0.22} />
      </GhibliStage>
      <WarmWash amount={view.wash ?? 0} vignette={view.vignette ?? 0} />
      <SkeletonTag7 sceneId={sceneId} shot={shot} f={f} standIn={view.standIn} />
    </AbsoluteFill>
  );
};

/** Frames of a scene-local window helper: the point a fraction `k` into a span. */
export const into = (sceneId: string, key: string, k: number): number => {
  const w = ep07rSpan(sceneId, key);
  return w.from + Math.round(w.frames * k);
};
