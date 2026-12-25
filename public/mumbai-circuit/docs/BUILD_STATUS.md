# Mumbai Circuit — Build Status

**Branch:** feature/mumbai-circuit  
**Prototype version:** 0.2 short-circuit iteration
**Regression repeat policy:** three fresh browser iterations per test scenario
**Automated QA:** Playwright desktop/mobile regression suite wired into GitHub Actions (Ubuntu 24.04 runner); mobile project explicitly uses Chromium so CI does not request an uninstalled WebKit binary
**Track target:** approximately 520 m, 10 m road width
**Street dressing:** procedural Mumbai-inspired shopfronts, chai stalls, auto-rickshaws, black-yellow taxis, bus stop, streetlights, utility poles and cones  
**Visual direction:** realistic motorcycle/environment, night lighting  
**Build validation:** Vite production build passed in GitHub Actions. Browser regression previously failed because the iPhone device preset selected WebKit while CI installed only Chromium. The project is now pinned to Chromium; a fresh run is required before calling the suite green.

## CI evidence

- Workflow: [Mumbai Circuit CI](https://github.com/JayMishra7/cautious-potato/actions/runs/51746399123)
- Result: success
- Completed steps: dependency install, Vite build, built entry point check and bundle check.
- The built site output is generated at `dist/mumbai-circuit/`.
- GitHub Pages deploy assembles the old root game plus the built Mumbai Circuit folder. The deploy workflow only runs from `main`.

## Implemented in prototype 0.3

- Separate project folder: `public/mumbai-circuit/`.
- Three.js + Vite with pinned dependencies.
- Night-time urban scene, fog, city blockout, streetlights and trackside barriers.
- Compact approximately 520 m circuit target for a faster first race.
- Procedural Mumbai-inspired street-life set dressing around the circuit.
- Closed-loop track geometry scaled to an approximately 520 m target.
- Six visible checkpoint arches and six-sector progress HUD.
- Procedural sportbike and two AI rivals following the circuit path.
- Third-person chase camera.
- Keyboard and mobile touch controls for steering, throttle and brake.
- Countdown, pause, one-lap finish, race results and local best-time save.
- Responsive premium-styled menu and briefing screens.

## First medicine challenge implementation
- Rider name entry is stored locally.
- First story briefing launches the shared circuit with the basic procedural bike.
- Rookie medicine race target is 420 m and finish logic supports partial laps.
- Beginner AI pace is reduced and first-completion coins/XP are saved locally once.
- Shared JP-STREET-001, JP-PROP-002 and JP-LAND-001 glTF packs are requested by the runtime as optional trackside dressing.

## Remaining story challenges (not yet playable)
- Three short fictional story introductions are defined in src/missions.js.
- Stories configure challenges on the same 520 m circuit; no separate maps or delivery routes.
- Mission targets: 420 m medicine, 5,000 m food, 518 m essential documents.
- The race director is intended to end at the exact configured distance, including partial laps.
- Beginner is the default and must be winnable for new players; difficulty presets adjust AI pace, time allowance and rewards.
- Challenge board, selectable bike/difficulty UI, distance-based finish integration, reward persistence and repeated browser tests remain to be implemented.

## Not yet complete / not yet accepted

- Browser regression suite is being added; passing automation does not replace visual review on real iOS/Android devices.
- No live public preview has been deployed from this branch.
- Track dimensions, joins, checkpoint positions and road-edge behaviour need visual playtesting.
- Bike and rider are procedural greybox geometry, not production models.
- AI currently follows a simple path at fixed target speeds; no sophisticated overtaking or collision avoidance.
- Physics are arcade-style; no full tyre grip, suspension or gear simulation yet.
- Track collision, off-track recovery and respawn are not implemented.
- Audio is not implemented; the UI labels it as in development.
- Five-level race progression, delivery mission selection, coins/XP rewards and unlock garage are not implemented yet.
- Shared asset-library GLBs and SVGs are not yet loaded by this prototype.
- iOS Safari, Android Chrome, low-end device and landscape QA remain open.

## Next development priorities

1. Run repeated desktop/mobile browser regression and inspect the track from race camera and menu camera.
2. Tune track route shape, measured distance, road surface and six section boundaries.
3. Add track-edge collision, off-track recovery and respawn.
4. Improve bike model, rider fit, steering/lean animation and handling.
5. Add AI braking points and race position/finish consistency.
6. Integrate selected shared asset models only after scale, pivot and visual validation.
7. Add audio, progression, garage and graphics settings.
8. Test mobile performance and accessibility before merging/deploying.
