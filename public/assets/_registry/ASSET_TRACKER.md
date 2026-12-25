# JP RIDER — Asset Production Tracker

Last updated: 2026-12-25
Repository: [JayMishra7/cautious-potato](https://github.com/JayMishra7/cautious-potato)
Working branch: `chore/asset-library-foundation`

## Status definitions
- `Not started` — listed and planned; no production work has begun.
- `Concept created` — visual direction or concept approved.
- `Source created` — editable source file exists in the asset folder.
- `Exported` — the source/runtime package or export is committed and recorded. It may still be a blockout or shader snippet; integration, visual review and mobile QA are separate gates.
- `Integrated` — loaded and used by the game.
- `QA approved` — tested on target mobile browsers and approved.

## Production batches

**Inventory checkpoint: 21 production batches recorded (19 asset packs + 2 Mumbai Circuit design/prototype records).** Exported means the source/runtime package is committed; it does not mean integrated or QA approved.

| # | Batch ID | Batch | Status | Pack link | Remaining gate |
|---:|---|---|---|---|---|
| 01 | BATCH-UI-001 | UI and icons | **Exported** | [Open pack](../ui) | UI integration and mobile QA pending |
| 02 | BATCH-ENV-001 | Road signs and markings | **Exported** | [Open pack](../environment/road-signs/JP-ENV-001-mumbai-road-signs-markings) | Sprite integration and mobile QA pending |
| 03 | BATCH-DEL-001 | Delivery props | **Exported** | [Open pack](../missions/food-delivery/JP-MISS-002-delivery-props-kit) | Sprite integration and mobile QA pending |
| 04 | BATCH-PROP-001 | Small roadside 3D props | **Integrated** | [Open pack](../environment/street-props/JP-PROP-002-mumbai-street-props-kit) | Loaded in Mumbai Circuit prototype 0.3; placement, visual refinement and mobile QA pending |
| 05 | BATCH-AUD-001 | Audio effects | **Exported** | [Open pack](../audio/JP-AUD-001-procedural-sfx) | Gameplay event wiring and listening QA pending |
| 06 | BATCH-GEAR-001 | Helmets and rider accessories | **Exported** | [Open pack](../characters/gear/JP-GEAR-002-rider-equipment-kit) | Visual refinement, renderer integration and mobile QA pending |
| 07 | BATCH-CHAR-001 | Main rider character | **Exported** | [Open pack](../characters/riders/JP-RIDER-001-main-rider) | Visual review, rigging and animation pending |
| 08 | BATCH-VEH-001 | Mumbai traffic vehicles | **Exported** | [Open pack](../vehicles/traffic/JP-VEH-003-012-mumbai-traffic-vehicle-pack) | Visual refinement, renderer integration and mobile QA pending |
| 09 | BATCH-BIKE-001 | Player motorcycle fleet | **Exported** | [Open pack](../vehicles/motorcycles/fleet/JP-BIKE-002-006-motorcycle-fleet-pack) | Starter bike review; fleet fit and mobile QA pending |
| 10 | BATCH-ZONE-001 | Marine Drive starter zone | **Exported** | [Open pack](../world/india/mumbai/zones/ZN-MUM-001-marine-drive) | Zone integration, route/collision tuning and mobile QA pending |
| 11 | BATCH-LAND-001 | Mumbai landmark architecture | **Integrated** | [Open pack](../world/india/mumbai/landmarks/JP-LAND-001-mumbai-iconic-landmarks) | Loaded as distant trackside dressing in Mumbai Circuit prototype 0.3; scale and mobile QA pending |
| 12 | BATCH-STREET-001 | Mumbai street-life kit | **Integrated** | [Open pack](../world/india/mumbai/street-details/JP-STREET-001-mumbai-street-life-kit) | Loaded in Mumbai Circuit prototype 0.3; placement, visual refinement and mobile QA pending |
| 13 | BATCH-ROAD-001 | Mumbai road infrastructure | **Exported** | [Open pack](../environment/road-infrastructure/JP-ROAD-001-mumbai-road-kit) | Visual refinement, renderer integration and mobile QA pending |
| 14 | BATCH-TRAFFIC-001 | Mumbai traffic identity | **Exported** | [Open pack](../vehicles/traffic/JP-TRAFFIC-001-mumbai-traffic-identity-kit) | Visual refinement, renderer integration and mobile QA pending |
| 15 | BATCH-FX-001 | Mumbai atmosphere effects | **Exported** | [Open pack](../effects/atmosphere/JP-FX-001-mumbai-atmosphere-kit) | Visual refinement, renderer integration and mobile QA pending |
| 16 | BATCH-MISS-001 | Mission gameplay props | **Exported** | [Open pack](../missions/gameplay/JP-MISS-003-mission-gameplay-props) | HUD/billboard integration, event wiring and mobile QA pending |
| 17 | BATCH-RACE-001 | Modular racing road kit | **Exported** | [Open pack](../environment/racing-road/JP-RACE-001-modular-racing-road-kit) | Visual review, route assembly, collision setup, renderer integration and mobile QA pending |
| 18 | BATCH-RACE-002 | Racing safety barrier kit | **Exported** | [Open pack](../environment/racing-barriers/JP-RACE-002-racing-safety-barrier-kit) | Visual review, scale/pivot checks, collision setup, renderer integration and mobile QA pending |
| 19 | BATCH-RACE-003 | Race start and finish kit | **Exported** | [Open pack](../environment/racing-start-finish/JP-RACE-003-race-start-finish-kit) | Visual review, countdown/lap event wiring, renderer integration and mobile QA pending |

## BATCH-UI-001 — UI and icons

**Status: Exported — 15/15 assets complete; integration/QA pending**

Planned asset list:

| Asset ID | Asset | Target format | Status |
|---|---|---|---|
| JP-UI-001 | JP RIDER logo and app icon | SVG | Exported |
| JP-UI-002 | Game favicon | SVG | Integrated |
| JP-UI-003 | Main menu background | SVG | Exported |
| JP-UI-004 | Settings icon | SVG | Exported |
| JP-UI-005 | Garage icon | SVG | Exported |
| JP-UI-006 | Delivery mission icon | SVG | Exported |
| JP-UI-007 | Racing mission icon | SVG | Exported |
| JP-UI-008 | Coins icon | SVG | Exported |
| JP-UI-009 | Reward points icon | SVG | Exported |
| JP-UI-010 | Map/navigation icons | SVG | Exported |
| JP-UI-011 | Pause/play icons | SVG | Exported |
| JP-UI-012 | Speedometer graphics | SVG | Exported |
| JP-UI-013 | Fuel/boost indicators | SVG | Exported |
| JP-UI-014 | Achievement badges | SVG | Exported |
| JP-UI-015 | Loading screen graphics | SVG | Exported |

## Asset completion rules

An item is not considered complete merely because a concept image exists. Before marking an asset `Exported`, check in its editable source where applicable, preview, manifest, licence/attribution record and optimized runtime export. Mark `Integrated` only after it is loaded in the game. Mark `QA approved` only after mobile-browser testing.

Do not overwrite released versions. Use the naming and versioning rules in this registry.


## BATCH-ENV-001 — Road signs and markings

**Status: Exported — 12/12 components complete; integration/QA pending**

| Asset ID | Component | Target format | Status |
|---|---|---|---|
| JP-ENV-001A | Speed limit 40 sign | SVG | Exported |
| JP-ENV-001B | No entry sign | SVG | Exported |
| JP-ENV-001C | One way sign | SVG | Exported |
| JP-ENV-001D | U-turn sign | SVG | Exported |
| JP-ENV-001E | Pedestrian crossing warning | SVG | Exported |
| JP-ENV-001F | School zone warning | SVG | Exported |
| JP-ENV-001G | Stop sign | SVG | Exported |
| JP-ENV-001H | Lane direction arrow | SVG | Exported |
| JP-ENV-001I | Zebra crossing road marking | SVG | Exported |
| JP-ENV-001J | Stop line road marking | SVG | Exported |
| JP-ENV-001K | Divider chevrons | SVG | Exported |
| JP-ENV-001L | Speed hump marking | SVG | Exported |

Pack manifest: `public/assets/environment/road-signs/JP-ENV-001-mumbai-road-signs-markings/asset.json`.


## BATCH-DEL-001 — Delivery props

**Status: Exported — 8/8 components complete; integration/QA pending**

| Asset ID | Component | Target format | Status |
|---|---|---|---|
| JP-MISS-002A | Insulated delivery backpack | SVG | Exported |
| JP-MISS-002B | Food delivery bag | SVG | Exported |
| JP-MISS-002C | Small parcel | SVG | Exported |
| JP-MISS-002D | Courier box | SVG | Exported |
| JP-MISS-002E | Fragile package | SVG | Exported |
| JP-MISS-002F | Pickup marker | SVG | Exported |
| JP-MISS-002G | Drop-off marker | SVG | Exported |
| JP-MISS-002H | VIP parcel | SVG | Exported |

Pack manifest: `public/assets/missions/food-delivery/JP-MISS-002-delivery-props-kit/asset.json`.


## BATCH-PROP-001 — Small roadside 3D props

**Status: Exported — 7/7 props complete; integration/QA pending**

| Asset ID | Prop | Target format | Status |
|---|---|---|---|
| JP-PROP-002A | Traffic cone | glTF 2.0 | Exported |
| JP-PROP-002B | Road barricade | glTF 2.0 | Exported |
| JP-PROP-002C | Street dustbin | glTF 2.0 | Exported |
| JP-PROP-002D | Streetlight | glTF 2.0 | Exported |
| JP-PROP-002E | Road divider | glTF 2.0 | Exported |
| JP-PROP-002F | Public bench | glTF 2.0 | Exported |
| JP-PROP-002G | Roadside stall | glTF 2.0 | Exported |

Pack manifest: `public/assets/environment/street-props/JP-PROP-002-mumbai-street-props-kit/asset.json`.


## BATCH-AUD-001 — Audio effects

**Status: Exported — 12/12 sound functions complete; integration/QA pending**

| Asset ID | Sound | Delivery | Status |
|---|---|---|---|
| JP-AUD-001A | Motorcycle engine idle/start | Web Audio API | Exported |
| JP-AUD-001B | Motorcycle acceleration/rev | Web Audio API | Exported |
| JP-AUD-001C | Motorcycle braking/skid | Web Audio API | Exported |
| JP-AUD-001D | Motorcycle horn | Web Audio API | Exported |
| JP-AUD-001E | Auto-rickshaw horn | Web Audio API | Exported |
| JP-AUD-001F | Mumbai traffic ambience | Web Audio API | Exported |
| JP-AUD-001G | Delivery completed | Web Audio API | Exported |
| JP-AUD-001H | Coin collection | Web Audio API | Exported |
| JP-AUD-001I | Mission failed | Web Audio API | Exported |
| JP-AUD-001J | UI button click | Web Audio API | Exported |
| JP-AUD-001K | Rain ambience | Web Audio API | Exported |
| JP-AUD-001L | Countdown beep | Web Audio API | Exported |

Pack manifest: `public/assets/audio/JP-AUD-001-procedural-sfx/asset.json`.


## BATCH-GEAR-001 — Helmets and rider accessories

**Status: Exported — 6/6 starter meshes complete; rig integration/QA pending**

| Asset ID | Equipment | Target format | Status |
|---|---|---|---|
| JP-GEAR-002A | Full-face helmet | glTF 2.0 | Exported |
| JP-GEAR-002B | Open-face helmet | glTF 2.0 | Exported |
| JP-GEAR-002C | Riding gloves pair | glTF 2.0 | Exported |
| JP-GEAR-002D | Riding boots pair | glTF 2.0 | Exported |
| JP-GEAR-002E | Riding jacket | glTF 2.0 | Exported |
| JP-GEAR-002F | Riding trousers | glTF 2.0 | Exported |

Pack manifest: `public/assets/characters/gear/JP-GEAR-002-rider-equipment-kit/asset.json`.


## BATCH-CHAR-001 — Main rider character

**Status: Exported — v001 lightweight seated rider blockout; final refinement and integration pending**

| Asset ID | Component | Target format | Status |
|---|---|---|---|
| JP-RIDER-001 | Main rider character, seated riding pose | glTF 2.0 | Exported |

Pack: `public/assets/characters/riders/JP-RIDER-001-main-rider/`.


## Asset library QA checkpoint — 2026-12-25

**Checkpoint status: structural review completed; visual review and game integration still pending.**

- Consolidated the duplicate JP-UI-001 logo record: `public/assets/ui/logo/JP-UI-001-jp-rider-logo/` is the canonical folder. The stale duplicate `public/assets/ui/logos/JP-UI-001-jp-rider-logo/` files were removed.
- Confirmed the rider glTF parses as glTF 2.0 with 13 named scene nodes, 13 meshes, 4 materials and an embedded buffer. It is a cube-based seated blockout, not a rigged or animated rider.
- Confirmed the rider equipment glTF parses as glTF 2.0 with 6 named nodes/meshes, 6 materials, 12 accessors and embedded geometry. It remains a low-poly blockout; fitting and shape review remain open.
- Confirmed the roadside props glTF parses as glTF 2.0 with 7 named nodes/meshes, 7 materials, 14 accessors and embedded geometry.
- These checks verify file structure and named contents only. They do not constitute a visual approval, Khronos validator pass, renderer compatibility test or mobile QA sign-off.
- Road signs and delivery props are single SVG sprite/contact sheets. The component catalogue links each component ID to the shared export; standalone per-symbol exports are not currently present.
- JP-BIKE-001 remains review-state: its export is gzip-compressed GLB and must be decompressed and validated before runtime loading.

Do not mark any of these 3D assets `QA approved` until visual previews, a glTF validator pass, scale/pivot checks and target-device rendering have been completed.


## Preview links
- [Main rider glTF preview](./previews/rider-v001-preview.svg)
- [Rider equipment glTF preview](./previews/gear-v001-preview.svg)
- [Mumbai roadside props glTF preview](./previews/props-v001-preview.svg)

These previews are generated from the committed glTF geometry and transforms. They are preliminary inspection aids, not final renderer screenshots or QA approval.


## BATCH-VEH-001 — Mumbai traffic vehicles

**Status: Exported — 10/10 lightweight v001 blockouts complete; integration/QA pending**

| Asset ID | Vehicle | Target format | Status |
|---|---|---|---|
| JP-VEH-003 | Mumbai city bus | glTF 2.0 | Exported |
| JP-VEH-004 | Compact hatchback | glTF 2.0 | Exported |
| JP-VEH-005 | Mumbai sedan | glTF 2.0 | Exported |
| JP-VEH-006 | Urban SUV | glTF 2.0 | Exported |
| JP-VEH-007 | Delivery van | glTF 2.0 | Exported |
| JP-VEH-008 | Light goods truck | glTF 2.0 | Exported |
| JP-VEH-009 | Heavy goods truck | glTF 2.0 | Exported |
| JP-VEH-010 | Mumbai police vehicle | glTF 2.0 | Exported |
| JP-VEH-011 | City ambulance | glTF 2.0 | Exported |
| JP-VEH-012 | City scooter | glTF 2.0 | Exported |

Pack: `public/assets/vehicles/traffic/JP-VEH-003-012-mumbai-traffic-vehicle-pack/`.

The self-contained glTF contains ten named vehicle root nodes, embedded geometry, simple materials and no external textures. These are first-pass low-poly blockouts, not final photorealistic vehicles. Review silhouettes, scale, pivots, wheel placement, collision bounds and mobile performance before integration. Generic unbranded styling is used throughout.

Preview: [Mumbai traffic vehicles v001](../vehicles/traffic/JP-VEH-003-012-mumbai-traffic-vehicle-pack/preview/mumbai-traffic-vehicles-v001.svg).


## BATCH-BIKE-001 — Player motorcycle fleet

**Status: Exported — 5/5 additional motorcycle classes complete; integration/QA pending**

| Asset ID | Motorcycle | Target format | Status |
|---|---|---|---|
| JP-BIKE-002 | Performance superbike | glTF 2.0 | Exported |
| JP-BIKE-003 | Naked street motorcycle | glTF 2.0 | Exported |
| JP-BIKE-004 | Adventure motorcycle | glTF 2.0 | Exported |
| JP-BIKE-005 | Commuter motorcycle | glTF 2.0 | Exported |
| JP-BIKE-006 | Urban scooter | glTF 2.0 | Exported |

Pack: `public/assets/vehicles/motorcycles/fleet/JP-BIKE-002-006-motorcycle-fleet-pack/`.

The self-contained glTF includes five named motorcycle root nodes, shared low-poly box/wheel geometry, material variants and embedded buffers. These are lightweight first-pass blockouts, not final photorealistic models. Check silhouette, wheel alignment, steering/fork pivots, scale and rider fit before integration and mobile QA.

JP-BIKE-001 starter sportbike remains in its original folder and review status; this batch does not replace it.

Preview: [Motorcycle fleet v001](../vehicles/motorcycles/fleet/JP-BIKE-002-006-motorcycle-fleet-pack/preview/motorcycle-fleet-v001.svg).


## BATCH-ZONE-001 — Marine Drive starter zone

**Status: Exported — 8/8 modular environment components complete; integration/QA pending**

| Asset ID | Component | Target format | Status |
|---|---|---|---|
| ZN-MUM-001A | Coastal road segment | glTF 2.0 | Exported |
| ZN-MUM-001B | Promenade paving module | glTF 2.0 | Exported |
| ZN-MUM-001C | Marine sea wall module | glTF 2.0 | Exported |
| ZN-MUM-001D | Promenade railing module | glTF 2.0 | Exported |
| ZN-MUM-001E | Coastal palm tree | glTF 2.0 | Exported |
| ZN-MUM-001F | Coastal planter and shrubs | glTF 2.0 | Exported |
| ZN-MUM-001G | Mumbai skyline block cluster | glTF 2.0 | Exported |
| ZN-MUM-001H | Arabian Sea water plane | glTF 2.0 | Exported |

Pack: `public/assets/world/india/mumbai/zones/ZN-MUM-001-marine-drive/`.

The self-contained glTF contains eight named component roots, embedded geometry and materials, with no external textures. A provisional zone layout JSON and catalogue preview are included. This is a fictional Marine Drive-inspired blockout, not a surveyed or geographically accurate reconstruction. Route bounds, collisions, renderer integration and mobile QA remain pending.

Preview: [Marine Drive zone v001](../world/india/mumbai/zones/ZN-MUM-001-marine-drive/preview/marine-drive-zone-v001.svg).


## BATCH-LAND-001 — Mumbai landmark architecture

**Status: Exported — 5/5 architectural blockouts complete; refinement/integration/QA pending**

| Asset ID | Landmark / architecture | Target format | Status |
|---|---|---|---|
| JP-LAND-001A | Gateway of India inspired arch | glTF 2.0 | Exported |
| JP-LAND-001B | Rajabai Clock Tower inspired landmark | glTF 2.0 | Exported |
| JP-LAND-001C | Mumbai Art Deco facade module | glTF 2.0 | Exported |
| JP-LAND-001D | Marine Drive apartment frontage | glTF 2.0 | Exported |
| JP-LAND-001E | Nariman Point skyline cluster | glTF 2.0 | Exported |

Pack: `public/assets/world/india/mumbai/landmarks/JP-LAND-001-mumbai-iconic-landmarks/`.

The self-contained glTF includes five named landmark roots, shared box geometry and material variants. Models are simplified original interpretations, not exact architectural replicas. Visual refinement, placement, scale, collision, camera framing, renderer integration and mobile QA remain pending.

Preview: [Mumbai landmarks v001](../world/india/mumbai/landmarks/JP-LAND-001-mumbai-iconic-landmarks/preview/mumbai-landmarks-v001.svg).


## BATCH-STREET-001 — Mumbai street life kit

**Status: Exported — 7/7 street-detail blockouts complete; refinement/integration/QA pending**

| Asset ID | Street detail | Target format | Status |
|---|---|---|---|
| JP-STREET-001A | Mumbai neighbourhood shopfront | glTF 2.0 | Exported |
| JP-STREET-001B | City bus shelter | glTF 2.0 | Exported |
| JP-STREET-001C | Local bus stop pole and sign | glTF 2.0 | Exported |
| JP-STREET-001D | Street vendor handcart | glTF 2.0 | Exported |
| JP-STREET-001E | Compact roadside chai stall | glTF 2.0 | Exported |
| JP-STREET-001F | Street utility cabinet | glTF 2.0 | Exported |
| JP-STREET-001G | Residential building entrance | glTF 2.0 | Exported |

Pack: `public/assets/world/india/mumbai/street-details/JP-STREET-001-mumbai-street-life-kit/`.

The self-contained glTF contains seven named roots, 49 scene nodes, shared box geometry and 11 material variants. Generic signage only; no real business logos. Visual refinement, placement, collision, renderer integration and mobile QA remain pending.

Preview: [Mumbai street-life kit v001](../world/india/mumbai/street-details/JP-STREET-001-mumbai-street-life-kit/preview/mumbai-street-life-v001.svg).


## BATCH-ROAD-001 — Mumbai road infrastructure kit

**Status: Exported — 8/8 road infrastructure blockouts complete; refinement/integration/QA pending**

| Asset ID | Road component | Target format | Status |
|---|---|---|---|
| JP-ROAD-001A | Two-lane asphalt road segment | glTF 2.0 | Exported |
| JP-ROAD-001B | Painted lane divider markings | glTF 2.0 | Exported |
| JP-ROAD-001C | Zebra pedestrian crossing | glTF 2.0 | Exported |
| JP-ROAD-001D | Raised speed breaker | glTF 2.0 | Exported |
| JP-ROAD-001E | Traffic signal assembly | glTF 2.0 | Exported |
| JP-ROAD-001F | Street lamp pole | glTF 2.0 | Exported |
| JP-ROAD-001G | Roadside curb and drain module | glTF 2.0 | Exported |
| JP-ROAD-001H | Concrete median divider | glTF 2.0 | Exported |

Pack: `public/assets/environment/road-infrastructure/JP-ROAD-001-mumbai-road-kit/`.

The self-contained glTF contains eight named roots, 65 scene nodes, shared box geometry and 10 material variants. Road dimensions are provisional game geometry, not engineering specifications. Road alignment, collision, visual refinement, renderer integration and mobile QA remain pending.

Preview: [Mumbai road kit v001](../environment/road-infrastructure/JP-ROAD-001-mumbai-road-kit/preview/mumbai-road-kit-v001.svg).


## BATCH-TRAFFIC-001 — Mumbai traffic identity kit

**Status: Exported — 7/7 traffic identity blockouts complete; refinement/integration/QA pending**

| Asset ID | Component | Target format | Status |
|---|---|---|---|
| JP-TRAFFIC-001A | Mumbai black-and-yellow taxi | glTF 2.0 | Exported |
| JP-TRAFFIC-001B | Mumbai auto-rickshaw | glTF 2.0 | Exported |
| JP-TRAFFIC-001C | Red-band city bus identity variant | glTF 2.0 | Exported |
| JP-TRAFFIC-001D | Traffic police roadside booth | glTF 2.0 | Exported |
| JP-TRAFFIC-001E | Taxi stand signpost | glTF 2.0 | Exported |
| JP-TRAFFIC-001F | Public parking signpost | glTF 2.0 | Exported |
| JP-TRAFFIC-001G | Flexible roadside bollard | glTF 2.0 | Exported |

Pack: `public/assets/vehicles/traffic/JP-TRAFFIC-001-mumbai-traffic-identity-kit/`.

The self-contained glTF contains seven named roots, 55 scene nodes, shared box geometry and 10 material variants. Vehicle liveries and signage are generic original treatments; no official BEST, police, government or taxi-union marks are used. Vehicle proportions, wheel pivots, collisions, visual refinement, renderer integration and mobile QA remain pending.

Preview: [Mumbai traffic identity v001](../vehicles/traffic/JP-TRAFFIC-001-mumbai-traffic-identity-kit/preview/mumbai-traffic-identity-v001.svg).


## BATCH-FX-001 — Mumbai atmosphere effects

**Status: Exported — 5 shader fragments and 5 presets complete; renderer integration and visual/mobile QA pending**

| Asset ID | Effect | Target format | Status |
|---|---|---|---|
| JP-FX-001A | Wet road and puddle response shader | GLSL / JS / JSON | Exported |
| JP-FX-001B | Coastal distance haze shader | GLSL / JS / JSON | Exported |
| JP-FX-001C | Golden-hour color grade shader | GLSL / JS / JSON | Exported |
| JP-FX-001D | Monsoon rain streak shader | GLSL / JS / JSON | Exported |
| JP-FX-001E | Airborne dust speck shader | GLSL / JS / JSON | Exported |
| JP-FX-001F | Atmosphere presets and particle helpers | GLSL / JS / JSON | Exported |

Pack: `public/assets/effects/atmosphere/JP-FX-001-mumbai-atmosphere-kit/`.

Texture-free procedural source pack: wet-road response, coastal haze, sunset grade, rain streaks, dust specks and five atmosphere presets. Shader snippets require integration into the raw WebGL renderer; performance and mobile QA pending.

Preview: [Mumbai atmosphere v001](../effects/atmosphere/JP-FX-001-mumbai-atmosphere-kit/preview/mumbai-atmosphere-v001.svg).


## BATCH-MISS-001 — Mission gameplay props

**Status: Exported — 8/8 standalone SVG assets complete; integration/QA pending**

| Asset ID | Component | Target format | Status |
|---|---|---|---|
| JP-MISS-003A | Racing checkpoint gate | SVG | Exported |
| JP-MISS-003B | Race finish gate | SVG | Exported |
| JP-MISS-003C | Coin pickup token | SVG | Exported |
| JP-MISS-003D | Reward star token | SVG | Exported |
| JP-MISS-003E | Delivery timer marker | SVG | Exported |
| JP-MISS-003F | Combo streak emblem | SVG | Exported |
| JP-MISS-003G | Mission rank badge | SVG | Exported |
| JP-MISS-003H | Delivery streak marker | SVG | Exported |

Pack: `public/assets/missions/gameplay/JP-MISS-003-mission-gameplay-props/`.

Eight original standalone vector graphics for checkpoints, finish gate, coin/reward pickups, timer, combo, rank and delivery streak. Gate graphics are 2D billboard/HUD concepts, not 3D geometry. Integration, gameplay event wiring, mobile sizing/accessibility and QA pending.

Preview: [Mission gameplay props v001](../missions/gameplay/JP-MISS-003-mission-gameplay-props/preview/mission-gameplay-props-v001.svg).


## BATCH-RACE-001 — Modular racing road kit

**Status: Exported — 5/5 lightweight road modules complete; route assembly/integration/QA pending**

| Asset ID | Component | Target format | Status |
|---|---|---|---|
| JP-RACE-001A | Left 90-degree road curve | glTF 2.0 | Exported |
| JP-RACE-001B | Right 90-degree road curve | glTF 2.0 | Exported |
| JP-RACE-001C | Chicane S-curve connector | glTF 2.0 | Exported |
| JP-RACE-001D | 180-degree hairpin curve | glTF 2.0 | Exported |
| JP-RACE-001E | Straight road transition connector | glTF 2.0 | Exported |

Pack manifest: `public/assets/environment/racing-road/JP-RACE-001-modular-racing-road-kit/asset.json`. One self-contained glTF contains five named road-surface meshes. Nominal width 10 m; curve radii are provisional. Reuse JP-ROAD-001A/B/G/H for straight road, markings, curb/drain and median dressing. Geometry is a blockout, not a finished road material or collision solution.


## BATCH-RACE-002 — Racing safety barrier kit

**Status: Exported — 4/4 lightweight barrier blockouts complete; visual review/integration/QA pending**

| Asset ID | Component | Target format | Status |
|---|---|---|---|
| JP-RACE-002A | Concrete racing barrier | glTF 2.0 | Exported |
| JP-RACE-002B | Stacked tyre barrier | glTF 2.0 | Exported |
| JP-RACE-002C | Metal guardrail | glTF 2.0 | Exported |
| JP-RACE-002D | Barrier end cap and corner protector | glTF 2.0 | Exported |

Pack manifest: `public/assets/environment/racing-barriers/JP-RACE-002-racing-safety-barrier-kit/asset.json`. Four named barrier meshes are packaged in one embedded glTF 2.0 file. Collision setup and final material treatment are not included in this blockout export.


## BATCH-RACE-003 — Race start and finish kit

**Status: Exported — 4/4 lightweight start/finish blockouts complete; visual review/integration/QA pending**

| Asset ID | Component | Target format | Status |
|---|---|---|---|
| JP-RACE-003A | 3D race starting gantry | glTF 2.0 | Exported |
| JP-RACE-003B | Race starting light assembly | glTF 2.0 | Exported |
| JP-RACE-003C | Lap counter and timing board | glTF 2.0 | Exported |
| JP-RACE-003D | Starting grid floor markings | glTF 2.0 | Exported |

Pack manifest: `public/assets/environment/racing-start-finish/JP-RACE-003-race-start-finish-kit/asset.json`. Four named meshes are packaged in one embedded glTF 2.0 file. Reuse JP-MISS-003A and JP-MISS-003B for existing 2D checkpoint/finish billboards. Grid markings may need a final decal/road-overlay treatment.

| 20 | BATCH-RACE-004 | Compact Mumbai night circuit prototype | **Review** | [Open Mumbai Circuit](../../mumbai-circuit) | Approx. 520 m loop committed in project code; measure route, inspect visuals, validate collision and complete repeated desktop/mobile QA. |
| 21 | BATCH-MISS-002 | Mumbai story-driven race challenges — three configurations | **Planned** | [Mission catalogue](../../mumbai-circuit/docs/MISSION_CATALOG.md) | Stories are briefings only; all use the same circuit and race controls. Medicine 420 m prototype wired in 0.3; 5 km and 518 m challenges remain future configurations. |
## Mumbai Circuit runtime integration evidence

The following reusable v001 packs are referenced by the Mumbai Circuit runtime loader in `public/mumbai-circuit/src/main.js`. Their export paths were checked in the repository tree. This confirms code wiring and file presence, not successful visual rendering on every browser/device.

| Asset ID | Runtime file | Runtime status | Remaining QA |
|---|---|---|---|
| JP-STREET-001 | `world/india/mumbai/street-details/JP-STREET-001-mumbai-street-life-kit/exports/v001/mumbai-street-life-v001.gltf` | **Integrated — loader reference verified** | Placement, visual review and mobile QA |
| JP-PROP-002 | `environment/street-props/JP-PROP-002-mumbai-street-props-kit/exports/v001/mumbai-street-props-v001.gltf` | **Integrated — loader reference verified** | Placement, visual refinement and mobile QA |
| JP-LAND-001 | `world/india/mumbai/landmarks/JP-LAND-001-mumbai-iconic-landmarks/exports/v001/mumbai-iconic-landmarks-v001.gltf` | **Integrated — loader reference verified** | Scale, placement, visual review and mobile QA |

The CSV master inventory includes one pack-level row for each of these IDs in addition to any component-level rows. Do not upgrade these entries to `QA approved` until rendered in the game and checked on target mobile browsers.
