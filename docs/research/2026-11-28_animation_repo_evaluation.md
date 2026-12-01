# Reusable animation repositories: evaluation and recommended architecture

Date: 2026-11-28. Status: REPORT ONLY, awaiting the director's approval. Nothing has been installed, cloned or changed.

Method: GitHub API (metadata, licence, full file tree, README, package.json) for each repository, read on 2026-11-28.
Our stack for comparison: Remotion ^4.0.220, React 18.3.1, TypeScript, hand-built SVG rigs (`StandingChild`,
`SeatedChild`, `ThakurHeadPlate`, shared `Hand`), painted Ghibli plates in `GhibliStage`, story/life clocks, envelope
lip sync, GPU renders (`--gl=angle`).

## Summary table

| Repository | Licence (actual) | Maturity | Remotion fit | Reuse value for us | Integration |
|---|---|---|---|---|---|
| denerFernandes/animeStudio | **None** (no LICENSE file, none in README or package.json): all rights reserved | 1 author, 6 stars, created 2026-10-09, last push 2026-10-19, v0.1.0, not on npm | Good in principle (`pose = f(document, time)`, has a Remotion adapter), but React 19.3 and Remotion 4.0.534 | High as ideas; **legally unusable as code** | High (and blocked) |
| jelizarovas/posecraft | **MIT** (LICENSE file) | 1 author, 0 stars, created 2026-09-17, active (push 2026-11-27), v0.1, not on npm, "quality reset" in progress | Poor for its runtime (real-time `step(dt)` simulation, not seekable per frame); fine for its pure helpers | Medium: pure IK/FK/clip helpers; studio UX as a model | Low for helpers, high for the rest |
| ali-abassi/remotion-templates | **None** (README says third-party code keeps its own licences) | 1 author, 64 stars, last push 2026-08-23; 2,000 of 2,246 files are preview MP4s/thumbnails | Native Remotion | Low: marketing/corporate templates (ads, dashboards, kinetic type) | Blocked by licence |
| reactvideoeditor/remotion-templates | **MIT stated in README** (no LICENSE file) | 310 stars, last push 2026-04-21, 81 single-file templates | Native Remotion, any React | Low: simple transitions/backgrounds we mostly already have | Easy |
| remotion-dev/remotion `packages/template-three` | Template MIT; Remotion itself under the Remotion Licence (free for individuals, up to 3 employees, non-profits: the terms we already use) | Official, maintained (Remotion v4.0.547) | Native, but React 19.3 + @react-three/fiber 9.2 + three 0.178 | Low now: a phone-mockup demo of real 3D | Medium (React 19 upgrade or R3F 8) |

## 1. animeStudio (denerFernandes/animeStudio)

- **What it is:** a TypeScript pnpm monorepo. `packages/core` holds the format schemas, rig, IK, physics and render tree. `react` provides `<ToonFrame>`, `remotion` provides `<ToonComposition>`, and there are also `rigid` (Rapier), `lipsync` (Rhubarb), `import-svg` (layered SVG to character by naming convention), `cli`, a visual editor, a playground and a Remotion video app.
- **Architecture:** JSON documents (`*.toon.json` for characters, `*.scene.json` for scenes, `*.sequence.json` for sequences). Every frame is a pure function of the document and time, so out-of-order rendering is safe. That is the right model for Remotion.
- **Features matching our list:**
  - skeleton with forward kinematics, two-bone and FABRIK IK, and rotation limits;
  - spring secondary motion (hair, cloth, props hung from a hand);
  - moving holds, arcs, anticipation and settle;
  - look-at;
  - emotions;
  - personality walks with planted feet;
  - Preston Blair visemes (Rhubarb, TTS timestamps, or amplitude);
  - camera with parallax, depth of field, follow and shake;
  - transitions (crossfade, iris, wipe);
  - cel lighting;
  - a visual bone editor.
- **Licence:** none. With no licence, copyright law reserves all rights to the author: we may read the code, but we may not copy, adapt or depend on it in a production that will be published. This blocks reuse regardless of quality.
- **Dependencies and compatibility:** React 19.3, Remotion 4.0.534 (we use 4.0.220+ and React 18.3.1), TypeScript 7, pnpm workspaces, not published on npm. Rhubarb's recogniser is English-trained, so Bengali would fall back to amplitude or text alignment, which is what we already do.
- **Conflicts with our architecture:** it brings its own renderer, camera, lighting and character format. Adopting it means redrawing our characters in its format, which breaks "do not replace the existing character artwork". Its look is TV cartoon (cel lines, line boil, smears), not our painted Ghibli style.
- **Verdict:** the best design of the five, but unusable without a licence. The ideas (moving holds, arcs, look-at easing, cross-faded visemes) are general animation craft and can be written in our own code. If the director wants its code, the only route is asking the author to add a licence; the repository has one open issue and is quiet since 2026-10-19.

## 2. posecraft (jelizarovas/posecraft)

- **What it is:** a JavaScript library with TypeScript declarations, a Vite browser Studio, a Director, an agent CLI and an MCP agent tool. Its 815 files are mostly demo assets.
- **Studio features:**
  - selectable body parts with draggable rotation handles;
  - joint-limit arcs;
  - keyframes and transition blending;
  - undo/redo;
  - JSON export;
  - contacts and grips (planted feet, hands on handles);
  - 14 expressions per character;
  - actions such as walk, wave and seated actions.
- **Runtime:**
  - `AnimationController.step(dt)` is a real-time, stateful simulation (springs, ragdolls, reactions). This does not fit Remotion, where any frame must be renderable on its own without running the frames before it.
  - It also exports pure helpers: `sampleClip`, `interpolate`, `forwardKinematics`, `constrainPose`, `solveTwoBoneIK`, `mixAngle`, `wrapAngle`. Those are deterministic and usable.
- **Licence:** MIT. We may copy and adapt it, keeping the copyright notice. Its `public/assets/native-3d` models carry their own Quaternius licence; we don't need them.
- **Dependencies and compatibility:** private package (`private: true`), installable only from a pinned git commit. It has a React adapter, but that drives the real-time runtime, so we would not use it in Remotion.
- **Maturity:** v0.1 by one author with no outside users yet. The README itself announces an engine "quality reset", so its API will change.
- **Conflicts with our architecture:** its characters are its own artwork and skeleton format. Our rigs are React components with props, not joint lists. The useful parts are the pure IK/FK maths and the Studio's interaction design (select a part, rotate it with a handle, save JSON).
- **Verdict:** the most useful repository we may legally reuse, but only in small pieces. Vendor at most the pure IK/FK helpers (a few hundred lines, MIT notice kept) and only if ours fall short. Today the holder rigs already compute arm targets from the baby every frame (MOT-01 to MOT-07).

## 3. ali-abassi/remotion-templates

- **What it is:** 1,000 templates in 100 "family engines", for example ads, dashboards, lower thirds, kinetic typography, data visualisation and background loops. About 2,000 of its 2,246 files are preview MP4s and thumbnails.
- **Licence:** none. The README says original, "official-inspired" and "GitHub-inspired" mechanics are tracked under `research/`, and that third-party code keeps its own licences. There is no grant, so we can't copy it.
- **Verdict:** not relevant to character animation and not licensed. Skip it.

## 4. reactvideoeditor/remotion-templates

- **What it is:** 81 self-contained single-file templates, plain Remotion hooks, any React version.
- **Templates relevant to us:** `cross-dissolve`, `iris-transition`, `film-burn`, `fade-through-black`, `ken-burns`, `parallax-pan`, `letterbox-reveal`, `noise-grain`, `vignette-pulse`, `camera-shake`, `whip-pan`, `bokeh-circles`, `liquid-wave`.
- **Licence:** the README states MIT for personal and commercial use, with attribution appreciated. There is no LICENSE file, so keep a note of the README statement and credit it if we adapt anything.
- **Verdict:** easy to adapt but low value. We already have `GhibliWashTransition`, the outro iris, film grain, the multiplane camera and parallax, and the series rules forbid flashy transitions in a calm children's story. At most, a parallax-pan or letterbox idea could be rewritten in our style.

## 5. Remotion `packages/template-three`

- **What it is:** the official starter for `@remotion/three` with React Three Fiber, a 3D phone-mockup demo.
- **Licence:** the template is MIT. Remotion itself is under the Remotion Licence (free for individuals, organisations of up to 3 employees and non-profits; a company licence above that), the same terms the whole project already runs on.
- **Dependencies and compatibility:** React 19.3.1, R3F 9.2.0, three 0.178.0. Our project is on React 18.3.1. R3F 9 needs React 19, so we would either use R3F 8 or upgrade React for the whole studio, which risks every episode and the separate Param Bismoy series.
- **Verdict:** real 3D isn't needed for our painted 2.5D look. Our SVG multiplane already gives parallax, and the GPU path (`--gl=angle`) would handle WebGL, but it adds a second rendering system. Keep it in reserve for a special shot, such as a true depth fly-through of painted cards.

## Recommended architecture

**Do not adopt any of these engines.** Two would require redrawing Balak, one is unlicensed, and none matches the Ghibli look and our golden rules (never float, one baby face, shared `Hand`, divine-light rules). Instead, add a thin layer to our own rig, borrowing ideas freely and code only from MIT sources:

1. **Pose data, not new art.** A JSON-serialisable `RigPose` for the existing Balak rig:
   - Per-part transforms (head, torso, upper and lower arms, hands, legs) with x, y, scale and rotation, keyed by the part names our rig already has.
   - The rig components read a pose prop. This is opt-in, so delivered episodes stay pixel-identical, as with `plateLook="ref2"`.
2. **Selectable-part Studio editor.** The director's `Ep05RLayoutEditor` (JSON marks saved from the Studio) is already the right pattern. Extend it into a `RigPoseEditor` composition:
   - Pick a character, then pick a part.
   - Drag to move, use handles for scale and rotation, and save to `public/rig_poses/*.json`.
   - The posecraft Studio is the interaction model; written in our code.
3. **Reusable expression and gesture library.** A small registry of named poses and clips:
   - `smile` (mouth curve, cheek lift, eye squint);
   - `namaskar` / praying (palms together at the chest, hands meeting through the shared `Hand`);
   - `walk` (a cycle with planted feet and stride matched to travel, so no sliding).
   - Clips are pure functions of time, eased, with overlapping action and moving holds (ideas from animeStudio, written by us).
4. **IK.** Keep our current arm-target code. If a gesture needs it, vendor posecraft's MIT `solveTwoBoneIK` and `forwardKinematics` into `src/rig_lab/ik.ts` with the MIT notice.
5. **Lip sync.** Keep the envelope-driven mouths (Bengali works today). Optionally add vowel-shape variety from the voice envelope and caption text. No Rhubarb, which is English-trained.
6. **Camera, 2.5D and atmosphere.** Keep `GhibliStage`, `GhibliLifeKit`, `Ep04PondLife` (water, reflections, ducks, butterflies, kingfisher) and `GhibliWashTransition`. These already exceed what the template repositories offer.

## Proposed proof of concept (only after approval)

- **Where:** new files only, in a new folder `remotion_studio/src/rig_lab/`, registered as new compositions `RigLabPOC` and `RigPoseEditor`. No existing scene, rig default or artwork is changed. `param_bismoy_ep01` stays untouched.
- **Artwork:** the existing Balak (ref2 look) rig parts, not redrawn.
- **Demonstrates:**
  - character selection;
  - selectable head, body, arms and legs;
  - manual position, scale and rotation with JSON save;
  - one reusable smile;
  - one reusable namaskar;
  - one simple walk.
- **Delivery:** a Studio preview, then a short GPU render (about 10 s).
- **Estimate:** about one working session.

**Open question for the director:** which "Child Thakur artwork" should the POC use: the Balak Thakur ref2 rig (Episodes 4 and 5 Ghibli), or artwork from the separate Param Bismoy series (which we must not touch without permission)?
