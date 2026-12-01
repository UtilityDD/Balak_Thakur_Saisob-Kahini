# CREDITS — Balak Thakur audio starter library

Compiled 30 Nov 2026 (Asia/Calcutta, UTC+5:30) for *Balak Thakur / শৈশব কাহিনী* (Bengali village, Padma river, kids 5–12, YouTube distribution).
Repo stays read-only: this pack lives on the box at `/workspace/balak-thakur-audio-library/` and is **not** pushed.

## How to use in the repo

Drop-in tree: `02_Shared_Assets/` in this folder, laid out per `01_Series_Bible/asset_taxonomy_and_library_plan.md`:

- `02_Shared_Assets/Music_Loops/` — 48 kHz stereo WAV stems (PascalCase names)
- `02_Shared_Assets/SFX_Pack/Ambient_Beds/` — nature/walla beds
- `02_Shared_Assets/SFX_Pack/Foley_and_Events/` — short events
- `02_Shared_Assets/asset_catalog.json` — full catalog file, `schema_version: 1.0`, same `description` as the empty repo catalog, with `assets[]` filled
- `asset_catalog.fragment.json` at the library root is the same wrapper (for a clean merge into the empty catalog)

See `MAPPING.md` and `catalog.csv` for slot-by-slot sources. Keep `originals/` for provenance; mix from the 48 kHz drop-in WAVs.

## License policy used

- **Included:** Mixkit License (commercial/YouTube, attribution appreciated but not required); Pixabay Content License was preferred but Pixabay pages returned a Cloudflare challenge (HTTP 403) from this environment, so no Pixabay files were ingested; Freesound **CC0** and **CC BY** (no NC); Wikimedia Commons public domain / CC0 / CC BY; Incompetech **CC BY 4.0** (Kevin MacLeod).
- **Excluded:** CC BY-NC (including Freesound *Market in a small village* by Virgile_Loiseau, https://freesound.org/people/Virgile_Loiseau/sounds/725412/ — geographically ideal West Bengal haat, but non-commercial). BBC RemArc sound effects (non-commercial). CC BY-SA vocal bhajans (share-alike + identifiable singers — awkward for a kids YouTube series).
- **Not ingested (pointed to only):** Sonniss GDC free bundles (multi-GB); YouTube Audio Library (needs a Google login); FreePD.com (site closed); Incompetech *River Flute* (20+ min) is listed link-only.
- Freesound **original WAVs** usually need a free account. Where a direct original was not available, the public HQ preview was stored under `originals/freesound/` and converted to 48 kHz WAV for drop-in. Re-download the original WAV from the page if you want full resolution.

## Attribution you must include (YouTube description / end card)

Anything with a non-empty attribution below **must** be credited if you use that file. Mixkit, CC0, and public-domain items do not require credit (still nice to credit).

### CC BY 4.0

- **Emotional_Tender_Bed.wav** — "Almost Bliss" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Monsoon_Tension_Loop.wav** — "Crypto" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Sacred_Night_Ambient.wav** — "Dhaka" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Magical_Flashback_Cue.wav** — "Dreamy Flashback" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Lullaby_Harp_Bed.wav** — "Evening Fall (Harp)" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Intro_Outro_Stinger_Flute.wav** — "Flutey Sting" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Intro_Outro_Stinger_Heartwarming.wav** — "Heartwarming" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Magical_Dream_Bed.wav** — "Hidden Wonders" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Festival_Folk_Alt_Jalandhar.wav** — "Jalandhar" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Village_Peace_Loop.wav** — "Lotus" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Magical_Forest_Bed.wav** — "Magic Forest" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Playful_Kids_Theme.wav** — "Monkeys Spinning Monkeys" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Theme_Intro_Bansuri.wav** — "Nu Flute" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Intro_Story_Opener.wav** — "Our Story Begins" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **River_Flute_Groove.wav** — "River Fire" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Emotional_Somber_Bed.wav** — "Sad Trio" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Playful_Mischief_Cue.wav** — "Sneaky Adventure" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Playful_Village_Folk.wav** — "Thatched Villagers" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Warm_Family_Flute.wav** — "Thunderbird" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **Festival_Folk_Loop.wav** — "Vadodora Chill Mix" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **(link only)** — "River Flute" Kevin MacLeod (incompetech.com) Licensed under Creative Commons: By Attribution 4.0 https://creativecommons.org/licenses/by/4.0/
- **amb_boat_oars_rowing.wav** — "A wooden rowing boat, rowing on a calm lake..." by YleArkisto (Freesound https://freesound.org/people/YleArkisto/sounds/253162/) licensed under CC BY 4.0
- **sfx_khol_loop_low.wav** — "BPM 111 - LOW KHOL 1" by ap_krishna (Freesound https://freesound.org/people/ap_krishna/sounds/718508/) licensed under CC BY 4.0
- **amb_kalighat_market.wav** — "Kalighat Market Soundscape" by Calcuttan (Freesound https://freesound.org/people/Calcuttan/sounds/186721/) licensed under CC BY 4.0
- **amb_tagore_festival_crowd.wav** — "Tagore-festival-1.wav" by xserra (Freesound https://freesound.org/people/xserra/sounds/125978/) licensed under CC BY 4.0. HQ preview excerpt (~10s of a ~2:16 original).
- **sfx_harmonium_phrase_dobroide.wav** — "20090827.harmonium.wav" by dobroide (Freesound https://freesound.org/people/dobroide/sounds/78920/) licensed under CC BY 4.0
- **sfx_oars_water_splash.wav** — "Splashing Water by Oars.wav" by Lubini (Freesound https://freesound.org/people/Lubini/sounds/338345/) licensed under CC BY 4.0
- **amb_rowing_boat_alt.wav** — "Z Finland rowing.wav" by juskiddink (Freesound https://freesound.org/people/juskiddink/sounds/56166/) licensed under CC BY 4.0

### CC BY 3.0

- **sfx_kartal_karatalas.wav** — "YNDkaratalas01" by yasodanandana (Freesound https://freesound.org/people/yasodanandana/sounds/128676/) licensed under CC BY 3.0
- **sfx_kartal_karatalas_02.wav** — "YNDkaratalas02" by yasodanandana (Freesound https://freesound.org/people/yasodanandana/sounds/128675/) licensed under CC BY 3.0


### CC BY 2.5

- **sfx_shankha_conch_bolton.wav** — Conch shell by David Bolton, CC BY 2.5, via Wikimedia Commons (https://commons.wikimedia.org/wiki/File:Conch_shell.ogg)

## Item list

- **amb_padma_river_sunrise.wav** — “Atmosphere of a river at sunrise” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 1:00 · https://mixkit.co/free-sound-effects/download/2458/ · status: downloaded_and_dropin
- **amb_cows_birds_yard.wav** — “Barn with cows and birds ambience” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:55 · https://mixkit.co/free-sound-effects/download/1755/ · status: downloaded_and_dropin
- **village_market_haat.wav** — “Big crowd talking loop” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 1:00 · https://mixkit.co/free-sound-effects/download/364/ · status: downloaded_and_dropin
- **sfx_thunder_rain_hit.wav** — “Big thunder with rain” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:16 · https://mixkit.co/free-sound-effects/download/1291/ · status: downloaded_and_dropin
- **amb_riverbank_birds.wav** — “Birds chirping near the river” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 1:30 · https://mixkit.co/free-sound-effects/download/2473/ · status: downloaded_and_dropin
- **sfx_comic_boing.wav** — “Boing hit sound” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:01 · https://mixkit.co/free-sound-effects/download/2894/ · status: downloaded_and_dropin
- **amb_kids_playing_outdoors.wav** — “Busy park playground with kids playing” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 1:00 · https://mixkit.co/free-sound-effects/download/2264/ · status: downloaded_and_dropin
- **sfx_comic_positive.wav** — “Cartoon positive sound” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:03 · https://mixkit.co/free-sound-effects/download/2255/ · status: downloaded_and_dropin
- **sfx_chickens_cluck_short.wav** — “Chickens clucking short” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:03 · https://mixkit.co/free-sound-effects/download/1772/ · status: downloaded_and_dropin
- **amb_pathshala_children.wav** — “Children voices in school” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 2:02 · https://mixkit.co/free-sound-effects/download/2254/ · status: downloaded_and_dropin
- **sfx_bell_western_calling.wav** — “Church bell calling” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:28 · https://mixkit.co/free-sound-effects/download/603/ · status: downloaded_and_dropin
- **sfx_tribal_flute_phrase.wav** — “Cinematic tribal flute” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:13 · https://mixkit.co/free-sound-effects/download/2306/ · status: downloaded_and_dropin
- **sfx_whoosh_fast_transition.wav** — “Cinematic whoosh fast transition” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:01 · https://mixkit.co/free-sound-effects/download/1492/ · status: downloaded_and_dropin
- **sfx_whoosh_magic_gust.wav** — “Cinematic whoosh magic gust” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:08 · https://mixkit.co/free-sound-effects/download/2343/ · status: downloaded_and_dropin
- **sfx_cow_moo.wav** — “Cow moo” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:03 · https://mixkit.co/free-sound-effects/download/1744/ · status: downloaded_and_dropin
- **sfx_door_creak_open_close.wav** — “Creaking door open and close” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:06 · https://mixkit.co/free-sound-effects/download/199/ · status: downloaded_and_dropin
- **amb_night_crickets_field.wav** — “Crickets at night in nature” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 1:30 · https://mixkit.co/free-sound-effects/download/2475/ · status: downloaded_and_dropin
- **bengal_night_crickets.wav** — “Crickets near the river” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 3:00 · https://mixkit.co/free-sound-effects/download/2459/ · status: downloaded_and_dropin
- **sfx_dog_bark_twice.wav** — “Dog barking twice” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:02 · https://mixkit.co/free-sound-effects/download/1/ · status: downloaded_and_dropin
- **sfx_magic_glitter.wav** — “Fairy glitter” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:02 · https://mixkit.co/free-sound-effects/download/867/ · status: downloaded_and_dropin
- **soft_magical_shimmer.wav** — “Fairy magic sparkle” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:01 · https://mixkit.co/free-sound-effects/download/871/ · status: downloaded_and_dropin
- **sfx_magic_fairy_whoosh.wav** — “Fairy sparkle whoosh” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:05 · https://mixkit.co/free-sound-effects/download/869/ · status: downloaded_and_dropin
- **amb_village_morning_farm.wav** — “Farm animals in the morning” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:44 · https://mixkit.co/free-sound-effects/download/7/ · status: downloaded_and_dropin
- **sfx_footsteps_mud_puddle.wav** — “Footsteps in a muddy puddle” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:04 · https://mixkit.co/free-sound-effects/download/536/ · status: downloaded_and_dropin
- **sfx_footsteps_mud_deep.wav** — “Footsteps in deep mud” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:32 · https://mixkit.co/free-sound-effects/download/537/ · status: downloaded_and_dropin
- **sfx_footsteps_grass_tall.wav** — “Footsteps on tall grass” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:23 · https://mixkit.co/free-sound-effects/download/532/ · status: downloaded_and_dropin
- **amb_pond_frogs_forest.wav** — “Forest ambience with croaking frogs” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 1:54 · https://mixkit.co/free-sound-effects/download/1241/ · status: downloaded_and_dropin
- **sfx_goat_bleat_stutter.wav** — “Goat baa stutter” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:01 · https://mixkit.co/free-sound-effects/download/1771/ · status: downloaded_and_dropin
- **amb_goats_herd.wav** — “Goat herd moving” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:24 · https://mixkit.co/free-sound-effects/download/1758/ · status: downloaded_and_dropin
- **sfx_goat_bleat_single.wav** — “Goat single baa” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:01 · https://mixkit.co/free-sound-effects/download/1760/ · status: downloaded_and_dropin
- **amb_monsoon_rain_heavy.wav** — “Heavy rain ambience” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 2:10 · https://mixkit.co/free-sound-effects/download/1262/ · status: downloaded_and_dropin
- **amb_monsoon_rain_storm.wav** — “Heavy rain storm” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:36 · https://mixkit.co/free-sound-effects/download/1257/ · status: downloaded_and_dropin
- **amb_hens_rooster_yard.wav** — “Hens and rooster ambience” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:11 · https://mixkit.co/free-sound-effects/download/1756/ · status: downloaded_and_dropin
- **sfx_water_jump_in.wav** — “Jump into the water” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:02 · https://mixkit.co/free-sound-effects/download/1180/ · status: downloaded_and_dropin
- **sfx_kids_laugh_play_short.wav** — “Kids playing and laughing” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:07 · https://mixkit.co/free-sound-effects/download/2261/ · status: downloaded_and_dropin
- **monsoon_rain_courtyard.wav** — “Light rain looping” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 1:36 · https://mixkit.co/free-sound-effects/download/1249/ · status: downloaded_and_dropin
- **goat_bleat_happy.wav** — “Little goat bleat” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:01 · https://mixkit.co/free-sound-effects/download/319/ · status: downloaded_and_dropin
- **amb_kids_crowd_outdoors.wav** — “Loud children crowd outdoors” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:35 · https://mixkit.co/free-sound-effects/download/448/ · status: downloaded_and_dropin
- **sfx_magic_sparkle_whoosh.wav** — “Magic sparkle whoosh” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:04 · https://mixkit.co/free-sound-effects/download/2350/ · status: downloaded_and_dropin
- **dawn_birds_temple.wav** — “Morning birds” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 3:30 · https://mixkit.co/free-sound-effects/download/2472/ · status: downloaded_and_dropin
- **amb_village_morning_garden.wav** — “Morning sound in a garden” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 1:50 · https://mixkit.co/free-sound-effects/download/2464/ · status: downloaded_and_dropin
- **amb_fair_haat_laughter.wav** — “People in fair ambience and laughter” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:15 · https://mixkit.co/free-sound-effects/download/368/ · status: downloaded_and_dropin
- **amb_pond_crickets.wav** — “Pond ambience with crickets” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 2:28 · https://mixkit.co/free-sound-effects/download/1783/ · status: downloaded_and_dropin
- **sfx_indian_flute_sting.wav** — “Possitive indian flute” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:05 · https://mixkit.co/free-sound-effects/download/2312/ · status: downloaded_and_dropin
- **monsoon_rain.wav** — “Rain splashing” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:13 · https://mixkit.co/free-sound-effects/download/1264/ · status: downloaded_and_dropin
- **chime_pop.wav** — “Relaxing bell chime” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:02 · https://mixkit.co/free-sound-effects/download/3109/ · status: downloaded_and_dropin
- **padma_river_day.wav** — “River water flowing” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 3:00 · https://mixkit.co/free-sound-effects/download/2454/ · status: downloaded_and_dropin
- **river_water.wav** — “Running water” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:12 · https://mixkit.co/free-sound-effects/download/1323/ · status: downloaded_and_dropin
- **sfx_rooster_crow_short.wav** — “Short rooster crowing” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:02 · https://mixkit.co/free-sound-effects/download/2470/ · status: downloaded_and_dropin
- **amb_padma_river_birds_day.wav** — “Sounds of the river and birds” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 1:00 · https://mixkit.co/free-sound-effects/download/2453/ · status: downloaded_and_dropin
- **sfx_plate_cutlery_clink.wav** — “Stirring cutlery in ceramic plate” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:04 · https://mixkit.co/free-sound-effects/download/2835/ · status: downloaded_and_dropin
- **amb_village_lane_walla.wav** — “Street ambience with walking people” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:47 · https://mixkit.co/free-sound-effects/download/375/ · status: downloaded_and_dropin
- **amb_wind_storm.wav** — “Strong wild wind in a storm” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:14 · https://mixkit.co/free-sound-effects/download/2407/ · status: downloaded_and_dropin
- **amb_night_crickets_loop_short.wav** — “Summer night crickets loop” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:42 · https://mixkit.co/free-sound-effects/download/1789/ · status: downloaded_and_dropin
- **amb_monsoon_thunder_rumble.wav** — “Thunder rumble during a storm” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:52 · https://mixkit.co/free-sound-effects/download/2395/ · status: downloaded_and_dropin
- **sfx_twig_break.wav** — “Twig breaking” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:01 · https://mixkit.co/free-sound-effects/download/2945/ · status: downloaded_and_dropin
- **sfx_footsteps_grass_walk.wav** — “Walking on grass” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:15 · https://mixkit.co/free-sound-effects/download/1921/ · status: downloaded_and_dropin
- **amb_river_flow_long.wav** — “Water flowing in the river” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 3:00 · https://mixkit.co/free-sound-effects/download/2455/ · status: downloaded_and_dropin
- **sfx_water_splash.wav** — “Water splash” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:01 · https://mixkit.co/free-sound-effects/download/1311/ · status: downloaded_and_dropin
- **sfx_crow_call.wav** — “Wild raven bird calling” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:02 · https://mixkit.co/free-sound-effects/download/62/ · status: downloaded_and_dropin
- **amb_wind_open_field.wav** — “Wind blowing ambience” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 1:02 · https://mixkit.co/free-sound-effects/download/2658/ · status: downloaded_and_dropin
- **sfx_wood_hit.wav** — “Wood hard hit” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:00 · https://mixkit.co/free-sound-effects/download/2182/ · status: downloaded_and_dropin
- **sfx_wood_floorboard_creak.wav** — “Wooden floorboard creak” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:01 · https://mixkit.co/free-sound-effects/download/337/ · status: downloaded_and_dropin
- **amb_wooden_boat_water.wav** — “Wooden ship on the sea” by Mixkit / Envato · Mixkit · Mixkit License (SFX Free) — commercial/YouTube use allowed; attribution not required · 0:33 · https://mixkit.co/free-sound-effects/download/1187/ · status: downloaded_and_dropin
- **Emotional_Tender_Bed.wav** — “Almost Bliss” by Kevin MacLeod · Incompetech · CC BY 4.0 · 5:17 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1900015 · status: downloaded_and_dropin
- **Monsoon_Tension_Loop.wav** — “Crypto” by Kevin MacLeod · Incompetech · CC BY 4.0 · 3:24 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600013 · status: downloaded_and_dropin
- **Sacred_Night_Ambient.wav** — “Dhaka” by Kevin MacLeod · Incompetech · CC BY 4.0 · 4:08 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400003 · status: downloaded_and_dropin
- **Magical_Flashback_Cue.wav** — “Dreamy Flashback” by Kevin MacLeod · Incompetech · CC BY 4.0 · 2:07 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100532 · status: downloaded_and_dropin
- **Lullaby_Harp_Bed.wav** — “Evening Fall (Harp)” by Kevin MacLeod · Incompetech · CC BY 4.0 · 2:25 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100236 · status: downloaded_and_dropin
- **Intro_Outro_Stinger_Flute.wav** — “Flutey Sting” by Kevin MacLeod · Incompetech · CC BY 4.0 · 0:25 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100435 · status: downloaded_and_dropin
- **Intro_Outro_Stinger_Heartwarming.wav** — “Heartwarming” by Kevin MacLeod · Incompetech · CC BY 4.0 · 1:12 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100207 · status: downloaded_and_dropin
- **Magical_Dream_Bed.wav** — “Hidden Wonders” by Kevin MacLeod · Incompetech · CC BY 4.0 · 3:00 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700006 · status: downloaded_and_dropin
- **Festival_Folk_Alt_Jalandhar.wav** — “Jalandhar” by Kevin MacLeod · Incompetech · CC BY 4.0 · 4:09 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400018 · status: downloaded_and_dropin
- **Village_Peace_Loop.wav** — “Lotus” by Kevin MacLeod · Incompetech · CC BY 4.0 · 5:28 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1900019 · status: downloaded_and_dropin
- **Magical_Forest_Bed.wav** — “Magic Forest” by Kevin MacLeod · Incompetech · CC BY 4.0 · 4:20 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600044 · status: downloaded_and_dropin
- **Playful_Kids_Theme.wav** — “Monkeys Spinning Monkeys” by Kevin MacLeod · Incompetech · CC BY 4.0 · 2:05 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400011 · status: downloaded_and_dropin
- **Theme_Intro_Bansuri.wav** — “Nu Flute” by Kevin MacLeod · Incompetech · CC BY 4.0 · 1:23 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100680 · status: downloaded_and_dropin
- **Intro_Story_Opener.wav** — “Our Story Begins” by Kevin MacLeod · Incompetech · CC BY 4.0 · 1:25 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100856 · status: downloaded_and_dropin
- **River_Flute_Groove.wav** — “River Fire” by Kevin MacLeod · Incompetech · CC BY 4.0 · 6:40 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1700055 · status: downloaded_and_dropin
- **Emotional_Somber_Bed.wav** — “Sad Trio” by Kevin MacLeod · Incompetech · CC BY 4.0 · 4:12 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100089 · status: downloaded_and_dropin
- **Playful_Mischief_Cue.wav** — “Sneaky Adventure” by Kevin MacLeod · Incompetech · CC BY 4.0 · 1:13 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100644 · status: downloaded_and_dropin
- **Playful_Village_Folk.wav** — “Thatched Villagers” by Kevin MacLeod · Incompetech · CC BY 4.0 · 4:05 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100720 · status: downloaded_and_dropin
- **Warm_Family_Flute.wav** — “Thunderbird” by Kevin MacLeod · Incompetech · CC BY 4.0 · 6:02 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600017 · status: downloaded_and_dropin
- **Festival_Folk_Loop.wav** — “Vadodora Chill Mix” by Kevin MacLeod · Incompetech · CC BY 4.0 · 3:43 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1400050 · status: downloaded_and_dropin
- **(not downloaded)** — “River Flute” by Kevin MacLeod · Incompetech · CC BY 4.0 · 00:20:28 · https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1900005 · status: link_only
- **Bansuri_Sample_E_Bass.wav** — “Bansuri sample E bass” by Original uploader (public domain) · Wikimedia Commons · Public domain · 1:39 · https://commons.wikimedia.org/wiki/File:Bansuri_sample_E_bass.ogg · status: downloaded_and_dropin
- **sfx_shankha_conch_bolton.wav** — “Conch shell (shankha)” by David Bolton · Wikimedia Commons · CC BY 2.5 · 0:07 · https://commons.wikimedia.org/wiki/File:Conch_shell.ogg · status: downloaded_and_dropin
- **temple_bell_drop.wav** — “Ghanta (leather mallet, 2015)” by the_very_Real_Horst · Wikimedia Commons (also on Freesound) · CC0 1.0 · 0:45 · https://commons.wikimedia.org/wiki/File:274316_the-very-real-horst_ghanta-leather-mallet-2015-05-16.wav · status: downloaded_and_dropin
- **(not downloaded)** — “A wooden rowing boat, rowing on a calm lake” by YleArkisto · Freesound · CC BY 4.0 · ? · https://freesound.org/people/YleArkisto/sounds/253162/ · status: link_only_download_failed
- **sfx_khol_loop_low.wav** — “BPM 111 - LOW KHOL 1 - Khols by AP Krishna” by ap_krishna · Freesound · CC BY 4.0 · 0:33 · https://freesound.org/people/ap_krishna/sounds/718508/ · status: downloaded_and_dropin
- **(not downloaded)** — “Cloth Rustle 3” by zazz.sound.design · Freesound · CC0 1.0 · ? · https://freesound.org/people/zazz.sound.design/sounds/435289/ · status: link_only_download_failed
- **sfx_shankha_conch_roofdog.wav** — “Conch.wav” by RoofDog · Freesound · CC0 1.0 · 0:11 · https://freesound.org/people/RoofDog/sounds/78974/ · status: downloaded_and_dropin
- **(not downloaded)** — “Harmonium Drone1” by easy_thunder · Freesound · CC0 1.0 · ? · https://freesound.org/people/easy_thunder/sounds/264407/ · status: link_only_download_failed
- **Sitar_Phrase_Short.wav** — “Indian sitar” by amritofficial69 · Freesound · CC0 1.0 · 0:28 · https://freesound.org/people/amritofficial69/sounds/273666/ · status: downloaded_and_dropin
- **distant_ship_horn.wav** — “Long Distant Foghorn” by Danjocross · Freesound · CC0 1.0 · 0:08 · https://freesound.org/people/Danjocross/sounds/507471/ · status: downloaded_and_dropin
- **(not downloaded)** — “Oriental Ululation” by jazzbones1 · Freesound · CC0 1.0 · ? · https://freesound.org/people/jazzbones1/sounds/213539/ · status: link_only_download_failed
- **(not downloaded)** — “Temple bells” by zachrau · Freesound · CC0 1.0 · ? · https://freesound.org/people/zachrau/sounds/232440/ · status: link_only_download_failed
- **(not downloaded)** — “Walking on wooden floor wearing sandals” by Lashim · Freesound · CC0 1.0 · ? · https://freesound.org/people/Lashim/sounds/581277/ · status: link_only_download_failed
- **sfx_bansuri_phrase_rag_jog.wav** — “bansuri_flute_rag_jog” by Ninad_P · Freesound · CC0 1.0 · 0:04 · https://freesound.org/people/Ninad_P/sounds/448458/ · status: downloaded_and_dropin
- **sfx_shankha_conch_short_pbimal.wav** — “conch-middle-00” by pbimal (recording: Devraj Paudyal) · Freesound · CC0 1.0 · 0:02 · https://freesound.org/people/pbimal/sounds/570665/ · status: downloaded_and_dropin
- **sparkler_crackle.wav** — “firecracker sparkler ignite, burn, fizzle out2” by kyles · Freesound · CC0 1.0 · 1:16 · https://freesound.org/people/kyles/sounds/637526/ · status: downloaded_and_dropin
- **(not downloaded)** — “heartbeat-60bpm” by loudernoises · Freesound · CC0 1.0 · ? · https://freesound.org/people/loudernoises/sounds/332821/ · status: link_only_download_failed
- **(not downloaded)** — “ship horn.wav” by monotraum · Freesound · CC0 1.0 · ? · https://freesound.org/people/monotraum/sounds/208714/ · status: link_only_download_failed
- **sfx_tanpura_drone_mielitietty.wav** — “tanpura drone #3” by MieliTietty · Freesound · CC0 1.0 · 1:01 · https://freesound.org/people/MieliTietty/sounds/619263/ · status: downloaded_and_dropin (retry succeeded)

## Gaps still open (updated 30 Nov 2026, Asia/Calcutta)

Filled in the gap-fill pass (see the section below): dheki stand-in (mortar/pestle with grain, not a true Bengal dheki); kartal/karatala (CC BY 3.0, credit required); real Kolkata/Kalighat market beds (canonical `village_market_haat.wav` is still the Mixkit generic crowd and was not overwritten); Indian children festival chant and outdoor play (not Bengali pathshala classroom chanting); tanpura drone; harmonium drone (derived 60s CC0 loop); wooden boat oars; heartbeat; close ship horn; multi-bells.

Still open:

- **No commercial-safe ektara** (non-SA). Wikimedia Commons “Ektara Hindi Wikipedia ad background music.wav” and “Dotara.wav” are CC BY-SA 4.0 and were not used (avoid SA for music).
- **No true Bengal dheki** or courtyard grain-pounding bed. `sfx_dheki_mortar_pestle_grain.wav` is a mortar/pestle-with-grain CC0 substitute. The closer village-pounding bed (Martin.Sadoux 416450) and ibrizie wooden pestle (621170) stayed CDN-blocked.
- **No Bengali pathshala / classroom chanting.** Closest on disk: `amb_india_kids_chant_ganpati.wav` (Indian kids at a Ganpati gathering, CC0) and the short Tagore-festival HQ preview (Bengal, CC BY 4.0, ~10s). Generic Mixkit school voices remain in `amb_pathshala_children.wav`.
- **Preferred CC0 manjeera** (johnnyguitar01 418152, https://freesound.org/people/johnnyguitar01/sounds/418152/) could not be fetched (empty/rate-limited page). Kartal is still filled by yasodanandana’s karatalas (CC BY 3.0).
- **Incompetech *River Flute*** remains link-only on purpose (~20 min, skipped as requested).
- The following Freesound originals are still CDN-blocked; alternates now fill the same slots: easy_thunder Harmonium Drone1 (264407), zachrau Temple bells (232440), monotraum ship horn (208714), loudernoises heartbeat 332821 (filled instead by 332818).
- Virgile_Loiseau 725412 (West Bengal village market) remains **CC BY-NC 4.0** and must not be used.
- Pixabay remains 403 from this environment; exact candidate URLs are in `pixabay_todo.md`.

`Theme_Intro_Bansuri` still uses Kevin MacLeod’s *Nu Flute* (dizi-like). Kitchen is still only a plate/cutlery clink. `uludhwani` is still a generic ululation (Benboncan, CC BY), not a documented Bengali women’s uludhwani.


## Update after Freesound CDN retries (30 Nov 2026, Asia/Calcutta)

A second pass recovered some previews that were previously HTTP 403:

- **`uludhwani.wav`** is now filled with Benboncan’s “_Ululating.wav” (**CC BY, credit required**): https://freesound.org/people/Benboncan/sounds/62876/ — the preferred CC0 jazzbones1 “Oriental Ululation” page is still listed in the catalog but its CDN preview was blocked here.
- **`sfx_cloth_rustle.wav`** — zazz.sound.design, CC0, now downloaded.
- **`sfx_footsteps_sandals_wood.wav`** — Lashim, CC0, now downloaded (khadam stand-in).


## Gap-fill update (30 Nov 2026, Asia/Calcutta)

Freesound HQ previews (browser UA + `Referer: https://freesound.org/`) and Wikimedia Commons direct downloads filled the remaining researched gaps, except ektara and true pathshala/Bengali classroom chanting. All new drop-ins are 48 kHz stereo 16-bit WAV.

### Required attribution (in addition to the lists above)

Use these credit lines if you use the file:

- **sfx_kartal_karatalas.wav** / **sfx_kartal_karatalas_02.wav** — yasodanandana, CC BY 3.0 (see CC BY 3.0 section).
- **amb_kalighat_market.wav** — Calcuttan, CC BY 4.0.
- **amb_tagore_festival_crowd.wav** — xserra, CC BY 4.0 (HQ preview excerpt only).
- **sfx_harmonium_phrase_dobroide.wav** — dobroide, CC BY 4.0.
- **amb_boat_oars_rowing.wav** — YleArkisto, CC BY 4.0.
- **sfx_oars_water_splash.wav** — Lubini, CC BY 4.0.
- **amb_rowing_boat_alt.wav** — juskiddink, CC BY 4.0.

### CC0 / no credit required (still nice to credit)

- **sfx_dheki_mortar_pestle_grain.wav** — “pestle and mortar empty and with grain” by spanrucker · Freesound · CC0 1.0 · 0:53 · https://freesound.org/people/spanrucker/sounds/272229/ — dheki/rice-husking stand-in, not a true Bengal dheki.
- **amb_kolkata_cloth_market.wav** — “Kolkata market_ppl selling cloths_CsG.wav” by csaszi · Freesound · CC0 1.0 · 0:51 · https://freesound.org/people/csaszi/sounds/450730/ — real Kolkata cloth-market walla; stronger haat colour than the Mixkit generic crowd. License verified Creative Commons 0 on the Freesound page.
- **amb_india_kids_chant_ganpati.wav** — “Ganpati kids shout chant close and kidding around India” by kyles · Freesound · CC0 1.0 · 0:25 · https://freesound.org/people/kyles/sounds/451442/
- **amb_india_kids_playing_outside.wav** — “kids fooling around outside shouting ohhhh India” by kyles · Freesound · CC0 1.0 · 0:19 · https://freesound.org/people/kyles/sounds/451448/
- **sfx_tanpura_drone.wav** — “Tanpura Droning Pluck Riff longer C sharp” by luckylittleraven · Freesound · CC0 1.0 · 0:25 · https://freesound.org/people/luckylittleraven/sounds/416575/
- **sfx_tanpura_slow_pluck_E.wav** — “Tanpura Slow plucking 01 E minor” by luckylittleraven · Freesound · CC0 1.0 · 0:21 (HQ preview) · https://freesound.org/people/luckylittleraven/sounds/416772/
- **sfx_tanpura_drone_mielitietty.wav** — “tanpura drone #3” by MieliTietty · Freesound · CC0 1.0 · 1:01 · https://freesound.org/people/MieliTietty/sounds/619263/ — previously link-only; retry succeeded.
- **sfx_harmonium_note_E3.wav** / **sfx_harmonium_note_E4.wav** — “Harmonium-E3” / “Harmonium-E4” by cabled_mess · Freesound · CC0 1.0 · https://freesound.org/people/cabled_mess/sounds/523870/ and https://freesound.org/people/cabled_mess/sounds/523867/
- **sfx_harmonium_drone.wav** — 60s drone derived by looping cabled_mess “Harmonium-E3” (CC0) with short fades. The longer easy_thunder Harmonium Drone1 preview remains CDN-blocked.
- **sfx_heartbeat_60bpm.wav** — “heartbeat-60bpm-limited.wav” by loudernoises · Freesound · CC0 1.0 · 0:15 (HQ preview of a ~30s original) · https://freesound.org/people/loudernoises/sounds/332818/ — alternate to the 404'd 332821 preview.
- **sfx_ship_horn_close.wav** — “Cruise ship Albatros ship horn” by Tvabutzku1234 · Wikimedia Commons · CC0 1.0 · 0:29 · https://commons.wikimedia.org/wiki/File:Cruise_ship_Albatros_ship_horn.ogg — complements `distant_ship_horn.wav`; still a sea-going horn, not a Padma steamer.
- **sfx_ship_horn_triple.wav** — “Cruise Ship Horn, 3x” by Kinoton · Freesound · CC0 1.0 · 0:28 · https://freesound.org/people/Kinoton/sounds/352374/
- **sfx_temple_bells_multi.wav** — “Shiva Bells.wav” by grololo · Freesound · CC0 1.0 · 0:19 (HQ preview) · https://freesound.org/people/grololo/sounds/34870/ — Hindu multi-bell colour; complements `temple_bell_drop.wav`.
- **sfx_temple_bell_valley.wav** — “Temple Bell, Valley of the Temples” by Mista Bumpy · Freesound · CC0 1.0 · 1:30 · https://freesound.org/people/Mista%20Bumpy/sounds/232333/ — Hawaiian site; generic bell bed only.

### Also newly credited above (CC BY, credit required)

- **amb_kalighat_market.wav** — Calcuttan, CC BY 4.0, ~1:10, Kalighat (Kolkata) market soundscape.
- **amb_tagore_festival_crowd.wav** — xserra, CC BY 4.0, Bengal Tagore festival; **HQ preview ~10s** of a 2:16 original.
- **sfx_kartal_karatalas.wav** and **_02.wav** — yasodanandana, CC BY 3.0, real karatala strikes.
- **amb_boat_oars_rowing.wav** — YleArkisto, CC BY 4.0, ~2:57 wooden rowing boat on a calm lake (not the Padma).
- **sfx_oars_water_splash.wav** — Lubini, CC BY 4.0, ~0:38.
- **amb_rowing_boat_alt.wav** — juskiddink, CC BY 4.0, ~0:46.
- **sfx_harmonium_phrase_dobroide.wav** — dobroide, CC BY 4.0, ~0:32.
