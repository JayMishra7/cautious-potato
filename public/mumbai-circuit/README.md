# JP RIDER — Mumbai Circuit

A separate premium motorcycle racing experience inside the JP RIDER repository.

**Status:** First playable greybox prototype committed; CI build passed, in-engine visual and device QA pending  
**Branch:** feature/mumbai-circuit  
**Hosting:** GitHub Pages, free static hosting  
**Entry URL after deployment:** /cautious-potato/mumbai-circuit/

This is a new game, not a reskin of the existing delivery runner. The existing game remains untouched. Shared assets may be consumed from ../assets/ after validation.

## Product direction
- Premium, realistic-feeling motorcycle circuit racing.
- Mumbai-inspired urban environment and visual identity.
- Mobile-first landscape gameplay, with desktop keyboard support.
- Third-person chase camera.
- One compact closed-loop Mumbai Urban Circuit, approximately 1.2 km.
- First playable release: one lap, player plus two AI opponents.
- Five experience levels unlock more laps, opponents, reverse direction and harder AI.
- Original fictional motorcycle designs unless brand/model rights are documented.
- In-game coins/XP only; no cash redemption or paid services initially.

## Current prototype scope
- Three.js scene and locally bundled dependencies.
- Procedural closed-loop night circuit scaled to approximately 1,200 m.
- Six sector checkpoint gates and progress HUD.
- Procedural sportbike and two AI path-following rivals.
- Third-person chase camera, throttle, brake, steering and mobile touch controls.
- Countdown, pause, one-lap finish, results and locally saved best time.
- Premium graphite/metallic-gold menu direction and night-city blockout.

This is a first playable greybox, not the final premium asset pass. Physics are arcade-style and require tuning. The current prototype does not yet include detailed collision/respawn, production motorcycle/rider animation, engine audio, full five-level progression or final mobile visual QA.

## Planned technical direction
Use a modular Three.js/WebGL renderer with a locally pinned dependency and a static build suitable for GitHub Pages. Separate rendering, track, vehicle physics, input, AI, race rules, UI, audio, persistence and performance diagnostics. No backend is required for the first local-profile prototype.

## Folder map
- src/ — application and game systems
- src/core/ — bootstrap, game loop and configuration
- src/scene/ — renderer, lighting, camera and environment
- src/track/ — route data, road assembly, checkpoints and collision
- src/vehicles/ — bike loading, handling, rider and AI
- src/race/ — countdown, laps, positions, results and progression
- src/ui/ — menu, garage, HUD, pause, results and settings
- src/audio/ — engine, environment and UI sound
- src/platform/ — input, storage and mobile/device adaptation
- assets/ — circuit-specific assets; shared library stays in ../assets/
- docs/ — design, asset map, QA and release records
- index.html — standalone entry point

## Non-negotiable quality gates
1. An asset is not integrated merely because its file exists.
2. Models need in-engine visual review, scale/pivot checks and mobile performance checks.
3. A complete lap must be playable before optional content is added.
4. Checkpoint order, lap counting, finish detection and respawn must be reliable.
5. Mobile controls, safe-area layout, orientation and low-end performance must be tested.
6. The game must work under the GitHub Pages project subpath, not only localhost root.
7. Existing root game files and the live experience must remain unaffected.

See docs/GAME_PLAN.md, docs/ASSET_INTEGRATION_MAP.md and docs/QA_CHECKLIST.md.


## Planned story challenges
JP RIDER uses short fictional Mumbai stories as emotional introductions to race challenges. Every challenge reuses the same circuit, selected motorcycle and riding controls; the game system configures target distance, time limit, difficulty and rewards. Starter targets are 420 m, 5,000 m and 518 m. Beginner difficulty is available immediately and is tuned to let new players win early. These systems are specified but the challenge board and distance-based finish integration are not yet playable. See docs/MISSION_CATALOG.md.
