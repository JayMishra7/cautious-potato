# JP-STREET-001 — Mumbai Street Life Kit

**Batch:** BATCH-STREET-001 · **Version:** v001 · **Status:** Exported blockouts; refinement/integration/QA pending

Seven original low-poly street-detail models designed to make the first Mumbai zone feel lived-in.

## Components
- **JP-STREET-001A — Mumbai neighbourhood shopfront**
- **JP-STREET-001B — City bus shelter**
- **JP-STREET-001C — Local bus stop pole and sign**
- **JP-STREET-001D — Street vendor handcart**
- **JP-STREET-001E — Compact roadside chai stall**
- **JP-STREET-001F — Street utility cabinet**
- **JP-STREET-001G — Residential building entrance**

## Files
- `exports/v001/mumbai-street-life-v001.gltf` — self-contained glTF 2.0 pack.
- `source/v001/build-street-life.js` — source/rebuild notes.
- `asset.json` — manifest.
- `CHANGELOG.md` — version history.
- `preview/mumbai-street-life-v001.svg` — catalogue preview.

## Integration notes
Use named roots beginning `JP-STREET-001`. Place shopfronts and apartment entrances along building edges, shelter and bus-stop pole beside the curb, and vendor cart/chai stall in designated sidewalk pockets. Keep sidewalk clearance and pedestrian collision bounds in mind.

All signboards are generic placeholders. No real business branding is included. Scale, placement, collision, renderer compatibility and mobile performance require testing.
