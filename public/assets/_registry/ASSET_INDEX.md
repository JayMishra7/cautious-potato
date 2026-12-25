# JP RIDER — Master Asset Inventory

Status values used across the library: `Planned`, `Review`, `Exported`, `Integrated`, `QA approved`, and `Deprecated`. Exported records have committed source/runtime files; integration and QA are tracked separately. The inventory includes 19 exported production batches plus pre-existing and planned records.

## Priority 0 — first playable asset batch

| Asset ID | Asset | Category / location | Intended use | Priority |
|---|---|---|---|---|
| JP-BIKE-001 | Starter street/sport motorcycle | vehicles/motorcycles/sport | Player bike, garage, delivery, racing | P0 |
| JP-RIDER-001 | Main rider character | characters/riders | Player character | P0 |
| JP-GEAR-001 | Rider helmet and outfit set | characters/helmets + outfits | Player character | P0 |
| JP-VEH-001 | Mumbai auto-rickshaw | vehicles/auto-rickshaws | Traffic | P0 |
| JP-VEH-002 | Mumbai black-yellow taxi | vehicles/cars | Traffic | P0 |
| JP-MISS-001 | Insulated delivery backpack | missions/food-delivery | Rider accessory and mission prop | P0 |
| JP-ZONE-001 | Marine Drive starter zone kit | world/india/mumbai/zones | First playable environment | P0 |
| JP-ROAD-001 | Mumbai urban road kit | environment/roads | Main road, junction and lane modules | P0 |
| JP-PROP-001 | Mumbai street furniture starter kit | environment/street-props | Signals, lights, signs, barriers | P0 |

## Motorcycles — JP-BIKE
- JP-BIKE-001 — starter street/sport motorcycle (P0)
- JP-BIKE-002 — performance superbike
- JP-BIKE-003 — naked street motorcycle
- JP-BIKE-004 — adventure motorcycle
- JP-BIKE-005 — commuter motorcycle
- JP-BIKE-006 — scooter

Use original fictional designs unless brand/model rights and licences are documented. Do not use manufacturer logos or distinctive protected branding without permission.

## Riders and gear — JP-RIDER / JP-GEAR
- JP-RIDER-001 — main rider
- JP-RIDER-002 — alternate rider
- JP-GEAR-001 — full-face helmet
- JP-GEAR-002 — riding jacket and trousers
- JP-GEAR-003 — gloves and boots
- JP-GEAR-004 — delivery rider outfit
- JP-GEAR-005 — cosmetic accessories

## Traffic vehicles — JP-VEH
- JP-VEH-001 — auto-rickshaw (P0)
- JP-VEH-002 — black-yellow taxi (P0)
- JP-VEH-003 — BEST-style city bus (use original/unbranded livery unless licensed)
- JP-VEH-004 — compact hatchback
- JP-VEH-005 — sedan
- JP-VEH-006 — SUV
- JP-VEH-007 — delivery van
- JP-VEH-008 — light goods truck
- JP-VEH-009 — heavy truck
- JP-VEH-010 — police vehicle
- JP-VEH-011 — ambulance
- JP-VEH-012 — city scooter

## Mumbai world and zones — JP-ZONE / JP-LAND
- JP-ZONE-001 — Marine Drive (first playable zone, P0)
- JP-ZONE-002 — South Mumbai
- JP-ZONE-003 — Bandra
- JP-ZONE-004 — Worli
- JP-ZONE-005 — Dadar
- JP-ZONE-006 — Juhu
- JP-ZONE-007 — Andheri
- JP-ZONE-008 — Powai
- JP-LAND-001 — Gateway of India landmark
- JP-LAND-002 — Bandra-Worli Sea Link landmark
- JP-LAND-003 — Marine Drive / Queen's Necklace skyline set
- JP-LAND-004 — Haji Ali landmark
- JP-LAND-005 — Siddhivinayak-area landmark set

Landmark recreations must be checked for accuracy and any applicable usage restrictions. Generic zone dressing should not be mistaken for an exact landmark model.

## Environment — JP-ROAD / JP-BLD / JP-PROP
- JP-ROAD-001 — urban asphalt road kit (P0)
- JP-ROAD-002 — lane markings and road decals
- JP-ROAD-003 — junction and intersection kit
- JP-ROAD-004 — flyover and bridge modules
- JP-ROAD-005 — footpath and kerb kit
- JP-BLD-001 — low-rise shopfronts
- JP-BLD-002 — apartment blocks
- JP-BLD-003 — office buildings
- JP-BLD-004 — restaurant / café fronts
- JP-BLD-005 — petrol pump
- JP-PROP-001 — traffic signal and street sign kit (P0)
- JP-PROP-002 — streetlights
- JP-PROP-003 — barriers and cones
- JP-PROP-004 — bus stops and benches
- JP-PROP-005 — bins, poles and utility boxes
- JP-PROP-006 — roadside stalls and kiosks
- JP-ENV-001 — trees and coastal vegetation
- JP-ENV-002 — day/night lighting setup
- JP-ENV-003 — rain and wet-road environment

## Missions — JP-MISS
- JP-MISS-001 — insulated delivery backpack (P0)
- JP-MISS-002 — food delivery parcel
- JP-MISS-003 — courier package
- JP-MISS-004 — pickup/drop-off marker
- JP-MISS-005 — mission destination marker
- JP-MISS-006 — VIP / fragile delivery package

## UI — JP-UI
- JP-UI-001 — JP RIDER logo and app icon
- JP-UI-002 — main menu and loading screen
- JP-UI-003 — garage and bike selection
- JP-UI-004 — in-game HUD
- JP-UI-005 — minimap and navigation markers
- JP-UI-006 — mission briefing and results
- JP-UI-007 — player profile and progression
- JP-UI-008 — wallet / coins / rewards display
- JP-UI-009 — settings and accessibility icons

## Effects — JP-FX
- JP-FX-001 — Mumbai atmosphere effects (rain, wet-road response, coastal haze, sunset grade and dust)
- JP-FX-002 — dust and road debris
- JP-FX-003 — rain and water spray
- JP-FX-004 — boost trail
- JP-FX-005 — sparks and collision feedback
- JP-FX-006 — pickup and reward feedback

## Audio — JP-AUD
- JP-AUD-001 — motorcycle engine idle / rev / acceleration
- JP-AUD-002 — motorcycle braking / skid
- JP-AUD-003 — horns
- JP-AUD-004 — Mumbai traffic ambience
- JP-AUD-005 — coastal / city ambience
- JP-AUD-006 — UI and mission feedback
- JP-AUD-007 — original menu / gameplay music

## Required metadata for every asset
Each asset must have an `asset.json` manifest containing: stable ID, name, category, version, status, formats, target platform, game uses, zone scope, source/creator, licence and attribution, dependencies, technical metrics, and change history. See the naming and versioning guides before creating files.

## Delivery order
1. P0 starter motorcycle, rider/gear, auto, taxi, backpack, road kit and Marine Drive blockout.
2. Traffic variety, street props and first mission assets.
3. Remaining Mumbai zones and landmarks.
4. Garage/UI polish, effects, audio and additional motorcycles.


## Master asset catalogue

- [JP RIDER Asset Master Sheet (CSV)](./_registry/JP_RIDER_ASSET_MASTER.csv)
- [Master sheet guide and link rules](./_registry/MASTER_SHEET_README.md)

The catalogue records component IDs, batches, versions, statuses, direct public raw-file URLs and GitHub file pages. The working asset links currently point to the public `chore/asset-library-foundation` branch, not the deployed `main` branch.


## Catalogue accuracy checkpoint — 2026-12-25

The canonical JP-UI-001 logo folder is `ui/logo/JP-UI-001-jp-rider-logo`. The former duplicate `ui/logos/JP-UI-001-jp-rider-logo` folder was removed. The logo/wordmark and app-icon are separate output files under the same component ID; the app-icon file is tracked separately in the File Register to avoid duplicate component IDs. The asset master CSV and link register are the source of truth for exported file URLs and per-component references.

The production tracker distinguishes `Exported` from `Integrated` and `QA approved`. A runtime export existing does not imply that it has been visually inspected or used by the game. See [Asset QA checkpoint](./ASSET_QA_CHECKPOINT.md) before starting the next batch.


## BATCH-VEH-001 — Mumbai traffic vehicle pack
- JP-VEH-003 — Mumbai city bus
- JP-VEH-004 — Compact hatchback
- JP-VEH-005 — Mumbai sedan
- JP-VEH-006 — Urban SUV
- JP-VEH-007 — Delivery van
- JP-VEH-008 — Light goods truck
- JP-VEH-009 — Heavy goods truck
- JP-VEH-010 — Mumbai police vehicle
- JP-VEH-011 — City ambulance
- JP-VEH-012 — City scooter

All ten are exported as named roots in one self-contained low-poly glTF pack. They are blockouts pending silhouette review, scale/pivot and collision checks, integration and mobile QA. No real-world branding is included.


## BATCH-BIKE-001 — Player motorcycle fleet
- JP-BIKE-002 — Performance superbike
- JP-BIKE-003 — Naked street motorcycle
- JP-BIKE-004 — Adventure motorcycle
- JP-BIKE-005 — Commuter motorcycle
- JP-BIKE-006 — Urban scooter

Five additional motorcycle classes exported in one self-contained low-poly glTF pack. JP-BIKE-001 remains separate and in review. New models require silhouette, rider-fit, scale/pivot, integration and mobile QA review.


## BATCH-ZONE-001 — Marine Drive starter zone
- ZN-MUM-001A — Coastal road segment
- ZN-MUM-001B — Promenade paving module
- ZN-MUM-001C — Marine sea wall module
- ZN-MUM-001D — Promenade railing module
- ZN-MUM-001E — Coastal palm tree
- ZN-MUM-001F — Coastal planter and shrubs
- ZN-MUM-001G — Mumbai skyline block cluster
- ZN-MUM-001H — Arabian Sea water plane

Eight original modular components exported in one self-contained low-poly glTF, plus provisional zone layout JSON. Fictional Marine Drive-inspired blockout; not a surveyed map. Renderer integration, route tuning and mobile QA pending.


## BATCH-LAND-001 — Mumbai landmark architecture
- JP-LAND-001A — Gateway of India inspired arch
- JP-LAND-001B — Rajabai Clock Tower inspired landmark
- JP-LAND-001C — Mumbai Art Deco facade module
- JP-LAND-001D — Marine Drive apartment frontage
- JP-LAND-001E — Nariman Point skyline cluster

Five original landmark-inspired architectural blockouts exported in one self-contained glTF. These are simplified interpretations, not exact replicas; detail refinement, placement and mobile QA pending.


## BATCH-STREET-001 — Mumbai street life kit
- JP-STREET-001A — Mumbai neighbourhood shopfront
- JP-STREET-001B — City bus shelter
- JP-STREET-001C — Local bus stop pole and sign
- JP-STREET-001D — Street vendor handcart
- JP-STREET-001E — Compact roadside chai stall
- JP-STREET-001F — Street utility cabinet
- JP-STREET-001G — Residential building entrance

Seven original generic street-detail blockouts exported in one self-contained GLTF; placement, refinement and mobile QA pending.


## BATCH-ROAD-001 — Mumbai road infrastructure kit
- JP-ROAD-001A — Two-lane asphalt road segment
- JP-ROAD-001B — Painted lane divider markings
- JP-ROAD-001C — Zebra pedestrian crossing
- JP-ROAD-001D — Raised speed breaker
- JP-ROAD-001E — Traffic signal assembly
- JP-ROAD-001F — Street lamp pole
- JP-ROAD-001G — Roadside curb and drain module
- JP-ROAD-001H — Concrete median divider

Eight original road infrastructure blockouts in one self-contained GLTF; alignment, collision, integration and mobile QA pending.


## BATCH-TRAFFIC-001 — Mumbai traffic identity kit
- JP-TRAFFIC-001A — Mumbai black-and-yellow taxi
- JP-TRAFFIC-001B — Mumbai auto-rickshaw
- JP-TRAFFIC-001C — Red-band city bus identity variant
- JP-TRAFFIC-001D — Traffic police roadside booth
- JP-TRAFFIC-001E — Taxi stand signpost
- JP-TRAFFIC-001F — Public parking signpost
- JP-TRAFFIC-001G — Flexible roadside bollard

Seven original traffic identity and roadside civic blockouts in one self-contained GLTF; generic branding only, refinement and mobile QA pending.


## BATCH-FX-001 — Mumbai atmosphere effects
- JP-FX-001A — Wet road and puddle response shader
- JP-FX-001B — Coastal distance haze shader
- JP-FX-001C — Golden-hour color grade shader
- JP-FX-001D — Monsoon rain streak shader
- JP-FX-001E — Airborne dust speck shader
- JP-FX-001F — Atmosphere presets and particle helpers

Five procedural GLSL fragments, five weather/time presets and JS helpers; texture-free and dependency-free. Renderer integration and mobile QA pending.


## BATCH-MISS-001 — Mission gameplay props
- JP-MISS-003A — Racing checkpoint gate
- JP-MISS-003B — Race finish gate
- JP-MISS-003C — Coin pickup token
- JP-MISS-003D — Reward star token
- JP-MISS-003E — Delivery timer marker
- JP-MISS-003F — Combo streak emblem
- JP-MISS-003G — Mission rank badge
- JP-MISS-003H — Delivery streak marker

Eight standalone SVG graphics for race checkpoints/finish, pickups and mission progression. Gates are 2D billboard concepts, not 3D meshes. Integration and mobile QA pending.


## BATCH-RACE-001 — Modular racing road kit
- JP-RACE-001A — Left 90-degree road curve
- JP-RACE-001B — Right 90-degree road curve
- JP-RACE-001C — Chicane S-curve connector
- JP-RACE-001D — 180-degree hairpin curve
- JP-RACE-001E — Straight road transition connector

Five original, texture-free road-surface blockout meshes in one self-contained glTF 2.0 package. Nominal road width 10 m; provisional dimensions only. Visual review, route assembly, alignment, collision setup, renderer integration and mobile QA pending.


## BATCH-RACE-002 — Racing safety barrier kit
- JP-RACE-002A — Concrete racing barrier
- JP-RACE-002B — Stacked tyre barrier
- JP-RACE-002C — Metal guardrail
- JP-RACE-002D — Barrier end cap and corner protector

Four original, texture-free barrier blockouts in one self-contained glTF 2.0 package. Collision setup, visual review, scale/pivot checks, renderer integration and mobile QA pending.


## BATCH-RACE-003 — Race start and finish kit
- JP-RACE-003A — 3D race starting gantry
- JP-RACE-003B — Race starting light assembly
- JP-RACE-003C — Lap counter and timing board
- JP-RACE-003D — Starting grid floor markings

Four original start/finish blockout meshes in one self-contained glTF 2.0 package. Reuses existing JP-MISS-003A/B 2D billboard graphics. Visual review, event wiring, renderer integration and mobile QA pending.
