# Episode 06 SVG Restyle

A separate Remotion version of the 30 November Ghibli rewrite of Episode 6. It runs for 10,894 frames at 24 fps, or about 7 minutes 34 seconds, at 1920 × 1080.

Open [Open_Studio.cmd](Open_Studio.cmd) on Windows and select **Episode06SVGRestyle**. The folder has its own source and media. To install dependencies on another machine, run `npm ci` here first.

## Asset pipeline review

The asset-generation pipeline's reusable work is in the production worktree's `remotion_studio/src/library_samples`. Sample 1 supplies the Ujanchar family house. The field, friend's house and pathshala come from their corresponding library sets. The sets already have separate sky, canopy, land, architecture and vegetation components, so they can run inside Episode 6's camera without importing the library sample's demo camera or figures.

The older Ghibli rewrite uses the same animated SVG puppets but draws most of its sets from raster plates. Its local README still describes the build as a skeleton with estimated voices. The active timing file and the delivered 30 November cut show the later measured, fully staged version. This variant uses that measured version.

| Episode 6 shots | Set used in this variant |
| --- | --- |
| 01–02, lane and family courtyard | SVG lane dressing, Sample 1 mud-and-bamboo house, canonical tulsi mancha and an SVG hiding hut with foreground occlusion |
| 03, 05–06 and the outro field | Library playing-field ground, multiplane greenery and SVG trees |
| 04, ঢেঁকিঘর | SVG clearing, mango canopy and bamboo posts. The episode's animated dheki, branch, roof, women and children retain their existing stage positions. |
| 05, friend's house | The library's friend-house doorway and plinth aligned to Boudi's original foot position |
| Outro, lozenge close-up and Episode 7 glimpse | SVG field behind the jar and the library's tin-roof pathshala inside the existing glimpse mask |

The animation, camera keys, scene durations, voice, music, sound effects, lip sync and Bengali subtitle cues use the original cut's timing. The local copy also guards the hen's tail rotation before its first cluck, which fixes an invalid SVG transform seen in the motion check. The intro and source cards use the series artwork. The haystacks, small clay and cane props and paper grain use existing image assets.

## Where to edit the restyle

- `src/variant.tsx` registers the independent composition.
- `src/ghibli_pipeline/episode06_rewrite/scenes/RestyleSets.tsx` controls the new location backgrounds, depth planes and vegetation.
- `src/library_samples` contains the copied set components. The camera and actors are in the corresponding Episode 6 scene files.
- `public/images` contains the remaining raster props and card art for this variant.

Keep anything a puppet stands on or touches on its ground plane. Fit doors, floors, branches and occluders to the existing actor coordinates before tuning the background camera. The original production folder and original MP4 are separate from this version.

## Verification and export

TypeScript and the Remotion bundle were checked. The 11 sequences cover the full 10,894 frames with no gaps. The 122 audio files used by the mix were checked on disk. Representative frames were captured from the actual Remotion bundle in Chrome, including the main scenes and the outro.

The full-length deliverable is [Episode_06_SVG_Restyle.mp4](Episode_06_SVG_Restyle.mp4). It carries the revised shared-effects mix described in [Audio_Cues.md](Audio_Cues.md). The render used the local Chrome pipe for picture capture and NVIDIA H.264 encoding, with the revised stereo master muxed at its original time origin.

For export from this folder in a regular Windows terminal:

```powershell
node node_modules/@remotion/cli/remotion-cli.js render src/variant.tsx Episode06SVGRestyle Episode_06_SVG_Restyle.mp4 --codec=h264 --concurrency=2 --gl=angle
```

## Dhekighar motion polish

[Episode_06_SVG_Restyle_Motion_Polish.mp4](Episode_06_SVG_Restyle_Motion_Polish.mp4) is the revised full episode. The mango leaf angles are fixed, the branch movement eases to a stop after the dismount, and Biru's glances, pose change, sigh and speech motion blend more gradually. The earlier export is available for comparison.

The export reused the verified picture segments outside the shed scene and the same shared-SFX stereo master. All 10,894 frames decoded successfully at continuous 24 fps.

## Natural motion pass

The motion pass adds three brief branch reactions to the boys' movement in Dhekighar. Leaf angles stay stable and the branch settles after the climb-down. The brothers' walk has a distinct rhythm for each child, the boy receiving the ball looks and yields into the catch, and Boudi lets Dada see the note before he reacts. The first lozenge is passed directly from hand to hand. The playing field has a softer tree line and the mango tree casts a broad ground shadow.
[Open the verified Natural Motion export](Episode_06_SVG_Restyle_Natural_Motion.mp4).

## Updated outro narration

[Episode_06_SVG_Restyle_Outro_V2.mp4](Episode_06_SVG_Restyle_Outro_V2.mp4) uses the replacement `99_Outro_Sequential.wav` (28.070 seconds), with outro captions adjusted to the new pauses and corresponding picture and effects cues. The reading is 0.8 seconds shorter, and the full episode still runs for 10,894 frames. The closing mix was rebuilt from the individual effects and music stems with the new voice. The earlier Natural Motion export remains available for comparison.
