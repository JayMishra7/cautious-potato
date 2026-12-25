# Mumbai Circuit — Asset Integration Map

## Status language
- **Available:** file is present in the shared asset library.
- **Candidate:** likely useful, but not validated in the new renderer.
- **Needs refinement:** blockout or placeholder quality; not premium-ready.
- **Integrated:** loaded and used in the actual circuit runtime.
- **QA approved:** visual, functional, legal and target-device checks passed.

Prototype 0.3 now loads the shared JP-STREET-001, JP-PROP-002 and JP-LAND-001 embedded glTF packs as optional trackside dressing. Their final scale, visual quality and mobile performance still require visual QA; they are not yet QA approved.

## Existing assets to reuse
| Asset / pack | Intended use | Current caveat / next action |
|---|---|---|
| JP-BIKE-001 starter sportbike | Player bike | Gzip-compressed GLB; decompress, validate, inspect silhouette, scale, wheels and fit |
| JP-BIKE-002–006 fleet | Garage and AI bikes | Low-poly blockouts; inspect and refine |
| JP-RIDER-001 | Rider character | Cube-based blockout; no rig or animation; refine proportions and fit |
| JP-GEAR-002 | Helmet, jacket, trousers, gloves, boots | Low-poly blockouts; fit and refine |
| JP-RACE-001 road kit | Curves, chicane, hairpin, transitions | Provisional geometry; inspect joins, normals, pivots and dimensions |
| JP-RACE-002 barriers | Track edge safety | Blockouts; set collision and verify placement |
| JP-RACE-003 start/finish | Gantry, lights, timing board and grid | Blockouts; wire countdown/lap events |
| JP-ROAD-001 | Asphalt, markings, crossings, signals, kerb and median | Verify modules suit race speed and scale |
| JP-PROP-002 | Cones, barricades and street props | Blockouts; use selectively outside track bounds |
| JP-TRAFFIC-001 | Taxi, auto, bus identity and street fixtures | Generic blockouts; avoid uncontrolled traffic in race lanes |
| JP-VEH-003–012 | City traffic vehicles | Blockouts; optional distant/static traffic after optimization |
| JP-LAND-001 | Mumbai-inspired landmark set | Simplified interpretations, not exact replicas |
| JP-STREET-001 | Shops, bus stop, vendor cart, chai stall and entrance | Blockouts; dress circuit perimeter |
| ZN-MUM-001 Marine Drive | Coastal road, sea wall, railing, palms, skyline and water | Fictional zone blockout; reuse selected modules after scale/visual review |
| JP-FX-001 | Wet road, haze, golden hour, rain and dust presets | Shader fragments/presets; renderer adaptation and mobile profiling required |
| JP-AUD-001 | Procedural engine/UI/traffic SFX | Web Audio functions; integrate and tune in race context |
| JP-MISS-003 | Checkpoint/finish/coin/rank/timer graphics | SVG graphics; use for HUD/billboards where appropriate |

## New work likely required

### P0 — required for a premium playable circuit
- Production-quality player motorcycle and matching rider; blockout is not enough.
- Track route file with segment transforms, centerline, width, checkpoints, start grid and respawn locations.
- Road materials: asphalt variation, lane paint, kerbs, skid marks and surface roughness.
- Consistent road joins, shoulders/run-off, barrier ends and corner transitions.
- Premium Mumbai building façades and skyline depth; avoid obvious repeated blocks.
- Trackside lighting and readable signage, with original fictional signage where needed.
- Bike/rider animation and handling response.
- UI typography, icons and responsive layouts for menu, garage, HUD, pause and results.
- Audio mix and race ambience.
- Performance tiers and asset loading strategy.

### P1 — after first complete race
- More detailed AI bike variants and rider appearances.
- Weather presets and wet-road handling.
- More trackside props, animated city ambience and distant traffic.
- Extra bike cosmetics, garage details and replay/photo mode.

## Integration rules
1. Never overwrite shared asset library source files for circuit-specific tuning.
2. Keep circuit-specific variants under public/mumbai-circuit/assets/.
3. Record source asset ID, source version, license and local changes in a manifest.
4. Validate glTF/GLB structure and preview all models in the target renderer.
5. Confirm meter scale, origin, forward axis, wheel pivots, rider fit, normals and material settings.
6. Optimize geometry, textures, draw calls, shadows and transparent materials for mobile.
7. Mark an item Integrated only after it is loaded by the game; QA approved only after device testing.
