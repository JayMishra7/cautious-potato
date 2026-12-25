# JP-VEH-003–012 — Mumbai Traffic Vehicle Pack

**Batch:** BATCH-VEH-001 · **Version:** v001 · **Status:** Exported (integration and QA pending)

Ten original, lightweight low-poly vehicle blockouts for Mumbai-inspired traffic. The pack uses one embedded geometry buffer, a shared box primitive, named vehicle nodes and simple materials. It has no external textures or runtime dependencies.

## Components
- **JP-VEH-003 — Mumbai city bus:** BEST-inspired unbranded city bus silhouette
- **JP-VEH-004 — Compact hatchback:** compact five-door hatchback
- **JP-VEH-005 — Mumbai sedan:** mid-size sedan
- **JP-VEH-006 — Urban SUV:** compact urban SUV
- **JP-VEH-007 — Delivery van:** unbranded last-mile delivery van
- **JP-VEH-008 — Light goods truck:** small open-bed goods carrier
- **JP-VEH-009 — Heavy goods truck:** medium-heavy box truck
- **JP-VEH-010 — Mumbai police vehicle:** generic unbranded police patrol vehicle
- **JP-VEH-011 — City ambulance:** generic unbranded city ambulance
- **JP-VEH-012 — City scooter:** generic urban commuter scooter

## Files
- `exports/v001/mumbai-traffic-vehicles-v001.gltf` — self-contained glTF 2.0 runtime export.
- `source/v001/build-pack.js` — source/rebuild notes.
- `asset.json` — pack manifest and technical metadata.
- `CHANGELOG.md` — version history.
- `preview/mumbai-traffic-vehicles-v001.svg` — quick visual catalogue preview.

## Integration notes
Load the glTF as a scene asset and select vehicle root nodes by their `JP-VEH-###` names. The ten models are arranged in a preview grid in the source scene; reposition or instance individual roots for traffic spawning. Confirm scale, pivots, wheel placement, collision bounds and performance on target mobile browsers before integration.

## Rights and attribution
Original generic geometry created for JP RIDER. No third-party models, textures, logos or manufacturer marks are included. The bus is only broadly inspired by the form of a Mumbai city bus; police and ambulance are generic unbranded fictional vehicles.
