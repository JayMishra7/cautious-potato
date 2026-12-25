# JP-ROAD-001 — Mumbai Road Infrastructure Kit

**Batch:** BATCH-ROAD-001 · **Version:** v001 · **Status:** Exported blockouts; refinement/integration/QA pending

Eight original road and traffic infrastructure components for a Mumbai-inspired mobile-web game.

## Components
- **JP-ROAD-001A — Two-lane asphalt road segment**
- **JP-ROAD-001B — Painted lane divider markings**
- **JP-ROAD-001C — Zebra pedestrian crossing**
- **JP-ROAD-001D — Raised speed breaker**
- **JP-ROAD-001E — Traffic signal assembly**
- **JP-ROAD-001F — Street lamp pole**
- **JP-ROAD-001G — Roadside curb and drain module**
- **JP-ROAD-001H — Concrete median divider**

## Files
- `exports/v001/mumbai-road-infrastructure-v001.gltf` — self-contained glTF 2.0 pack.
- `source/v001/build-road-kit.js` — source/rebuild notes.
- `asset.json` — manifest.
- `CHANGELOG.md` — version history.
- `preview/mumbai-road-kit-v001.svg` — catalogue preview.

## Integration notes
Named roots start with `JP-ROAD-001`. Road and marking modules use provisional gameplay dimensions; snap lane markings to the road surface and use repeatable segments for longer routes. Place signals and lamps clear of rider paths. Keep the game traffic convention consistent with left-side traffic. These are not engineering-grade road designs or certified traffic-control assets.

Visual refinement, collision, route alignment, renderer compatibility and mobile QA remain pending.
