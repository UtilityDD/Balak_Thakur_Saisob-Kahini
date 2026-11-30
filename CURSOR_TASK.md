# Task for the Cursor agent: finish the open library places (2026-11-30)

You are taking over part of a job. Claude agents are working in the same folder **at the same time**, so keep to your part.

## Where to work
- **All work happens in `E:\Codes\Balak_Thakur_Production`** (the production worktree), even if your window has
  `E:\Codes\Balak_Thakur_Saisob-Kahini` open. Run commands from the production folder with Git Bash.
- Remotion project: `E:\Codes\Balak_Thakur_Production\remotion_studio`.

## Read first, in this order
1. `E:\Codes\Balak_Thakur_Production\AGENT_LIBRARY_ASSET_STANDARD.md`, all of it. Sections **13** (working method) and
   **14** (director's notes, open places, faults seen) are your brief.
2. The top part of `E:\Codes\Balak_Thakur_Production\PENDING_WORK.md`.
3. `E:\Codes\Balak_Thakur_Saisob-Kahini\CLAUDE.md` (the director's rules).

## Your places, in this order (updated 2026-11-30 16:30)
First rework **05** from `CURSOR_REVIEW_05.md`. Then 15, 02, 03, 10, 14. One at a time; finish the whole loop for one before starting the next.

## Not yours while Claude is working
- Do not edit places **04, 06, 07, 08, 09, 11, 13, 16, 17, 18** (their `Sample*` files and Claude's files in `library_samples/redo/`).
  Claude holds them: five are awaiting review and 06, 07, 09, 13, 18 are being built now.
- Do not edit shared files: `DepthKit`, `SvgNature`, `SvgRooms`, `SvgMidGround`, `SampleNature`, `SampleLife`,
  `VillageYardLife`, `VillageDistance`, `YardEdge`, `Sample01*`, `Sample12*`, `batch2/Field*`, `redo/PlaceShell.tsx`,
  `lib_one.sh`, `lib_all.sh`, `entry.tsx`, `Root.tsx`. If your place needs a change, copy the piece into your own new file.
- Never touch `remotion_studio/src/param_bismoy_ep01/`.

## Rendering on this machine
- It has 16 GB of RAM and little of it is free. **Render only with `bash lib_one.sh <NN> <tag> <frames...>`**; it waits
  for a shared lock so only one render runs at a time. Do not start other renders, bundles or a second Studio.
  A render may wait several minutes for its turn; use a long timeout and do not delete the lock yourself.
- `lib_one.sh` needs your own `remotion_studio/src/library_samples/redo/entry_<NN>.tsx` (see section 13.6).

## How to work (this is what makes the quality)
1. Before any code, open the images of Sample 1 and Sample 12 (`check_lib/s01lookfinal_f0.png`,
   `check_lib/s12final_f48.png`) and of your place (`check_lib/r1/sheet.png` or `check_lib/r1b/sheet.png`, then a
   full-size render of your own). Write down every fault you see.
2. After every change: render, **open the image**, compare with Samples 1 and 12, fix the three worst faults, repeat.
   Usually 3 to 5 rounds. Crop and enlarge people, doors and animals.
3. If you cannot view images, stop and tell the director. Never report visual work as done from code alone.
4. Back up `library_samples/` before your first change. No commit, no push.

## After each place
Show the director the stills of frames 0, 48 and 95, say what still looks weak, add a dated line to `PENDING_WORK.md`,
and **wait for review** before the next place.
