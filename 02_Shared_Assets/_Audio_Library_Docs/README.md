# Balak Thakur audio starter library

License-safe starter music, ambience, and SFX for *Balak Thakur / শৈশব কাহিনী*, organized so it can drop into the repo’s `02_Shared_Assets/` tree.

## Drop-in layout (matches `01_Series_Bible/asset_taxonomy_and_library_plan.md`)

```
02_Shared_Assets/
  Music_Loops/                 # 48 kHz stereo 16-bit WAV, PascalCase names
  SFX_Pack/Ambient_Beds/       # snake_case / amb_* names
  SFX_Pack/Foley_and_Events/   # snake_case / sfx_* names
  asset_catalog.json           # schema_version 1.0, same description as the empty repo catalog, assets[] filled
```

Copy `02_Shared_Assets/` from this folder into a **local** working copy of the repo (merge with existing `Background_Refs/`, `Character_Refs/`, and `Templates/`). **Do not push** unless Dipankar asks.

All **canonical taxonomy slots** are filled, including the two that were missing from the repo: `Monsoon_Tension_Loop.wav` and `village_market_haat.wav`.

Existing repo files are ~16 s procedural mono loops. These starters are longer recorded beds, 48 kHz stereo. They are not all seamless loops — trim or crossfade before locking a mix.

## Other files

- `originals/` — files as downloaded (Mixkit WAV, Incompetech MP3, Commons, Freesound HQ previews).
- `catalog.csv` — human catalog (filename, title, source, page URL, author, license, attribution, duration, suggested use).
- `CREDITS.md` — licenses and required credit lines for YouTube.
- `MAPPING.md` — slot-by-slot mapping to the taxonomy.
- `asset_catalog.fragment.json` — same `schema_version` 1.0 wrapper as the repo catalog, ready to replace the empty `assets: []`.
- `pixabay_todo.md` — exact Pixabay item URLs to fetch in a browser (pages 403 from this environment).

## Zip

The full folder is about **2.0 GB** (originals + 48 kHz drop-in copies), so it is not zipped whole. A slimmer merge pack of the **canonical slots + all foley + docs** is at `/workspace/balak-thakur-audio-library.zip` if it stays under ~500 MB. Additional music beds and extra ambiences remain in this folder only.

## Attribution

See `CREDITS.md`. Mixkit and CC0/public-domain items do not require credit. You **must** credit Kevin MacLeod (CC BY 4.0) for every Incompetech cue you use, plus Benboncan (uludhwani stand-in), David Bolton (conch), ap_krishna (khol), yasodanandana (karatalas, CC BY 3.0), Calcuttan (Kalighat market), xserra (Tagore festival preview), dobroide (harmonium phrase), YleArkisto / Lubini / juskiddink (oars/rowing), and any other CC BY item you use.

## What is in the zip vs the full folder

The zip is a **merge pack under ~500 MB**:

- All **canonical taxonomy** music loops (6) and ambient beds (5)
- All **foley/events**, including the gap-fill kartal, dheki stand-in, tanpura, harmonium drone, heartbeat, close ship horn, and multi-bells
- Almost all gap-fill drop-ins (Kolkata/Kalighat markets, Indian kids chant/play, Tagore preview, tanpura, harmonium drone and phrase, oar splash, alt rowing, heartbeat, ship horns, multi-bells, dheki stand-in, karatalas). Left out of the zip only because of the 500 MB cap, but present in the full folder: `amb_boat_oars_rowing.wav` (~2:57, the preferred wooden-oars bed) and `sfx_temple_bell_valley.wav`.
- `catalog.csv`, `CREDITS.md`, `MAPPING.md`, `README.md`, `pixabay_todo.md`, and `asset_catalog.json` / `asset_catalog.fragment.json`

The **full box folder** `/workspace/balak-thakur-audio-library/` also has additional music beds (kids theme, magical/dream, tender, festival alt, etc.), extra ambiances (pond/frogs, heavy rain, farm, pathshala, more river layers, wooden oars, Kalighat/Kolkata if omitted from a tight zip), and `originals/`. Those are omitted from the zip only because of size.

A 30 Nov 2026 gap-fill pass added mortar/pestle-with-grain (dheki stand-in), karatalas, real Kolkata and Kalighat market beds, Indian kids chant/play, tanpura and harmonium drones, wooden oars, a 60 bpm heartbeat, a close ship horn, and Shiva multi-bells. Still missing under allowed licenses: ektara, a true Bengal dheki, and Bengali pathshala classroom chanting. See `CREDITS.md` and `pixabay_todo.md`.

## Copy into the local repo (30 Nov 2026, Asia/Calcutta)

These library files already existed in `C:\Dipankar\Balak_Thakur_AI_Studio\02_Shared_Assets` and were placed under `_Upgrades_to_review/<same relative path>` so the repo copies were **not** overwritten. The repo's `asset_catalog.json`, `Templates/`, `Background_Refs/`, `Character_Refs/`, and library_review/SVG files were left untouched.

Files in `_Upgrades_to_review/`:

- `Music_Loops/Festival_Folk_Loop.wav`
- `Music_Loops/Sacred_Night_Ambient.wav`
- `Music_Loops/Theme_Intro_Bansuri.wav`
- `Music_Loops/Village_Peace_Loop.wav`
- `Music_Loops/Warm_Family_Flute.wav`
- `SFX_Pack/Ambient_Beds/bengal_night_crickets.wav`
- `SFX_Pack/Ambient_Beds/dawn_birds_temple.wav`
- `SFX_Pack/Ambient_Beds/monsoon_rain_courtyard.wav`
- `SFX_Pack/Ambient_Beds/padma_river_day.wav`
- `SFX_Pack/Foley_and_Events/chime_pop.wav`
- `SFX_Pack/Foley_and_Events/distant_ship_horn.wav`
- `SFX_Pack/Foley_and_Events/goat_bleat_happy.wav`
- `SFX_Pack/Foley_and_Events/monsoon_rain.wav`
- `SFX_Pack/Foley_and_Events/river_water.wav`
- `SFX_Pack/Foley_and_Events/soft_magical_shimmer.wav`
- `SFX_Pack/Foley_and_Events/sparkler_crackle.wav`
- `SFX_Pack/Foley_and_Events/temple_bell_drop.wav`
- `SFX_Pack/Foley_and_Events/uludhwani.wav`
- `asset_catalog.json`

A merge-ready catalog is in `_Audio_Library_Docs/asset_catalog.fragment.json`. Review `_Upgrades_to_review/asset_catalog.json` before merging; do not replace the repo catalog blindly. New audio (including `Monsoon_Tension_Loop.wav` and `village_market_haat.wav`, which were not already in the repo) landed in the normal taxonomy folders.
