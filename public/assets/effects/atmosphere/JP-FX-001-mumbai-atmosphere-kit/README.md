# JP-FX-001 — Mumbai Atmosphere Effects Kit

**Batch:** BATCH-FX-001 · **Version:** v001 · **Status:** Source exported; renderer integration and visual/mobile QA pending

A lightweight, procedural atmosphere source kit for Mumbai coastal streets. It provides shader fragments and data presets rather than heavy image textures or external libraries.

## Components
- **JP-FX-001A** — Wet road / puddle response shader
- **JP-FX-001B** — Coastal distance haze shader
- **JP-FX-001C** — Golden-hour color grade shader
- **JP-FX-001D** — Monsoon rain streak shader
- **JP-FX-001E** — Airborne dust speck shader
- **JP-FX-001F** — Five atmosphere presets and simple particle helpers

## Files
- `shaders/v001/*.glsl` — GLSL ES 1.00 snippets.
- `source/v001/atmosphere-presets.js` — ES module preset and particle helper source.
- `presets/v001/zone-atmosphere.json` — machine-readable preset values.
- `asset.json` — pack manifest.
- `preview/mumbai-atmosphere-v001.svg` — visual concept board.

## Presets
- `clear` — baseline daytime.
- `coastalHaze` — soft sea-facing distance haze.
- `monsoonLight` — light rain with wet-road response.
- `monsoonHeavy` — stronger rain and wetness, use sparingly on low-end devices.
- `goldenHour` — warm sunset grade.

## Integration notes
These are shader fragments, not complete standalone programs. Merge the functions into the existing WebGL material/post-process shaders, declare and update the uniforms shown in each file, and ensure the functions are called in the correct render pass. The game currently uses raw WebGL; no renderer integration is performed by this asset batch.

Start with one preset at a time. Profile fill-rate and overdraw on low-end phones. Avoid full-screen rain plus multiple particle layers at high resolution. Use a seeded RNG for deterministic replay if required.
