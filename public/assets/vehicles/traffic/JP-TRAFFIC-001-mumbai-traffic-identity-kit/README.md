# JP-TRAFFIC-001 — Mumbai Traffic Identity Kit

**Batch:** BATCH-TRAFFIC-001 · **Version:** v001 · **Status:** Exported blockouts; refinement/integration/QA pending

Seven original models to add recognisable Mumbai traffic identity without copying official logos or branded liveries.

## Components
- **JP-TRAFFIC-001A — Mumbai black-and-yellow taxi**
- **JP-TRAFFIC-001B — Mumbai auto-rickshaw**
- **JP-TRAFFIC-001C — Red-band city bus identity variant**
- **JP-TRAFFIC-001D — Traffic police roadside booth**
- **JP-TRAFFIC-001E — Taxi stand signpost**
- **JP-TRAFFIC-001F — Public parking signpost**
- **JP-TRAFFIC-001G — Flexible roadside bollard**

## Files
- `exports/v001/mumbai-traffic-identity-v001.gltf` — self-contained glTF 2.0 pack.
- `source/v001/build-traffic-identity.js` — source/rebuild notes.
- `asset.json` — manifest.
- `CHANGELOG.md` — version history.
- `preview/mumbai-traffic-identity-v001.svg` — catalogue preview.

## Important branding note
Taxi, auto-rickshaw and bus designs are generic original interpretations. The bus uses a simple red-band colour treatment only; it is not an official BEST reproduction. No official emblems, police seals, government marks, taxi-union marks or real company logos are included.

## Integration
Select named roots beginning `JP-TRAFFIC-001`. Check vehicle scale, wheel pivots, steering/collision bounds, traffic spawn spacing and camera framing. Keep left-side traffic behaviour consistent. The taxi and auto models are compact blockouts; do not treat them as final production vehicles.
