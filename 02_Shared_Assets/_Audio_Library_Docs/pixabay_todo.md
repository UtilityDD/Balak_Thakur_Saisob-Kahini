# Pixabay todo — fetch in a browser later

Pixabay item and search pages returned a Cloudflare challenge (HTTP 403) from this environment, so nothing from Pixabay was ingested. All listed pages use the Pixabay Content License (commercial / YouTube use allowed; attribution not required). Open these in a signed-in or challenge-passing browser and download the audio into `originals/pixabay/`, then convert to 48 kHz stereo 16-bit WAV in the usual taxonomy folders.

Compiled 30 Nov 2026, Asia/Calcutta (UTC+5:30). Up to ~15 exact item URLs, plus a few search pages for gaps that still have no stable slug.

## Priority item pages (exact `pixabay.com/sound-effects/...` URLs)

1. **Kolkata fish market (best Bengal haat candidate still not on disk)**  
   https://pixabay.com/sound-effects/city-kolkata-fish-market-ambience-bustling-sounds-of-vendors-amp-buyers-339954/  
   “City Kolkata Fish Market Ambience – Bustling Sounds of Vendors & Buyers” by arunangshubanerjee · ~1:05. Stronger geographic match than the Mixkit generic crowd in `village_market_haat.wav`. Do not overwrite that canonical slot; add as `amb_kolkata_fish_market.wav` (or similar) under `SFX_Pack/Ambient_Beds/`.

2. **Indian village ambience**  
   https://pixabay.com/sound-effects/nature-indian-village-ambience-219221/  
   “Indian Village ambience” by ranjit_foley. Rural voices/birds bed — useful courtyard or lane colour.

3. **Indian tanpura**  
   https://pixabay.com/sound-effects/musical-indian-tanpura-313494/  
   “INDIAN TANPURA” by ETHNICsoundscapes. Possible longer drone to sit beside the CC0 Freesound tanpura takes already in the library.

4. **Temple music / chanting**  
   https://pixabay.com/sound-effects/city-temple-musicchanting-66372/  
   “Temple Music:Chanting” by freesound_community. Listen first (may include music or identifiable voices). Closest Pixabay lead for temple/pathshala-adjacent chanting.

5. **Temple bells**  
   https://pixabay.com/sound-effects/film-special-effects-temple-bells-277268/  
   “Temple Bells” by kalsstockmedia.

6. **Pooja bell (fast)**  
   https://pixabay.com/sound-effects/film-special-effects-pooja-bell-fast-415391/  
   “Pooja Bell Fast” by T_Raviraj. Short ritual-bell punctuation.

7. **Temple bell, Valley of the Temples (already on disk from Freesound, optional re-fetch)**  
   https://pixabay.com/sound-effects/musical-temple-bell-valley-of-the-temples-22897/  
   Same recording as `sfx_temple_bell_valley.wav` (Mista Bumpy / Freesound, CC0). Only needed if a higher-quality Pixabay original is wanted.

8. **Riverside forest / birds / crickets / water**  
   https://pixabay.com/sound-effects/nature-nature-sounds-riverside-forest-birds-jungle-crickets-water-hq2496-190668/

9. **Copyright-free rain**  
   https://pixabay.com/sound-effects/nature-copyright-free-rain-sounds-331497/

10. **Rain with birds and flowing water**  
    https://pixabay.com/sound-effects/nature-rain-with-birds-and-flowing-water-sounds-432016/

11. **Heartbeat (musical)**  
    https://pixabay.com/sound-effects/musical-heartbeat-125140/  
    by PURNANAND_WASAVE. Optional; a CC0 60 bpm heartbeat is already on disk (`sfx_heartbeat_60bpm.wav`).

12. **Heartbeat SFX**  
    https://pixabay.com/sound-effects/film-special-effects-heartbeat-sfx-320981/  
    by Kave_msri.

13. **Heartbeat 100 BPM**  
    https://pixabay.com/sound-effects/film-special-effects-heartbeat-100-bpm-152055/  
    by Universfield.

14. **Heartbeat sound effect**  
    https://pixabay.com/sound-effects/heartbeat-sound-effect-111218/  
    by ShidenBeatsMusic.

15. **Rowing / paddle colour (optional; a CC BY wooden-oars bed is already on disk)**  
    https://pixabay.com/sound-effects/musical-rowrow-105489/  
    “rowrow” by freesound_community. Also browse https://pixabay.com/sound-effects/search/paddling/ and https://pixabay.com/sound-effects/search/river%20boat/ for “Paddles rowing on a calm water stream” / “Gentle Rowboat on a Quiet Lake” if those item slugs appear in the browser.

## Search pages (item slug not confirmed from this environment)

Use these to hunt remaining gaps — ektara, a true dheki, Bengali/Indian classroom chanting, “Indian Temple Bell,” and “Busy Village Market Square In India” (WhiteNoiseSleepers was mentioned in search results but no stable item URL was confirmed; a same-title listing also appears off-Pixabay at thetatide.com and should not be used unless the Pixabay item page itself is found and the Content License is visible).

- https://pixabay.com/sound-effects/search/indian/
- https://pixabay.com/sound-effects/search/temple/
- https://pixabay.com/sound-effects/search/tanpura/
- https://pixabay.com/sound-effects/search/kolkata/
- https://pixabay.com/sound-effects/search/ektara/
- https://pixabay.com/sound-effects/search/harmonium/
- https://pixabay.com/sound-effects/search/flute/
- https://pixabay.com/sound-effects/search/market%20india/
- https://pixabay.com/sound-effects/search/children%20chanting/
- https://pixabay.com/music/search/indian%20folk/

## After download

Convert with:

`ffmpeg -i <original> -ar 48000 -ac 2 -c:a pcm_s16le <drop-in.wav>`

Then append a row to `catalog.csv`, add a credit line in `CREDITS.md` if needed (Pixabay Content License does not require attribution), and add an object to `02_Shared_Assets/asset_catalog.json` / `asset_catalog.fragment.json`.
