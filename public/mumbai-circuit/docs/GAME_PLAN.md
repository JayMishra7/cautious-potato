# Mumbai Circuit — Product and Technical Plan

## 1. Product promise
A premium-feeling, browser-based motorcycle circuit racer set in a stylized but recognizably Mumbai urban environment. The first milestone is one polished, complete race—not a large unfinished open world.

## 2. Confirmed design decisions
| Area | Decision |
|---|---|
| Game identity | JP RIDER — Mumbai Circuit |
| Environment | Urban Mumbai |
| Track | Mumbai Urban Circuit — compact 520 m night loop prototype |
| Game modes | Circuit Race + Mumbai Night Delivery Stories (planned) |
| Layout | Compact closed loop |
| Target distance | Approximately 520 m; design target, not surveyed geography |
| Road width | Approximately 10 m |
| Camera | Third-person chase |
| First race | 1 lap, player + 2 AI |
| Progression | Five experience levels |
| Platform | Mobile-first browser game; desktop supported |
| Hosting | GitHub Pages; no paid service initially |
| Rewards | In-game coins/XP only; no cash redemption |

## 3. Game modes and Mumbai delivery stories
The compact circuit remains the first race venue. Delivery is a separate mode with route-specific objectives, distance, traffic density and destination interactions; do not simply relabel laps as deliveries. All stories are fictional composites inspired by everyday Mumbai routines. No real addresses, real patient data or actual medical instructions are used.

| Mission | Persona / relatable situation | Route target | Delivery objective | Environment and gameplay | Status |
|---|---|---:|---|---|---|
| Medicine — Two Blocks Away | A night-shift rider collects a sealed pharmacy parcel for a neighbour whose family member needs a routine refill. | About 2 blocks / 420 m (approximate; route designer validates) | Reach the correct apartment entrance and hand over the sealed parcel; avoid rough braking and protect the package. | Tight residential lane, chemist sign, parked scooters, watchman desk, balconies, warm windows, speed breakers and late-night quiet. | Design / not playable yet |
| Food — Across the Suburbs | A food rider takes a late dinner order to a randomly selected fictional home. | 5 km | Follow a longer mixed-neighbourhood route and deliver to the correct building/door; maintain food condition and meet a sensible time window. | Main-road junctions, local shops, bus stop, auto/taxi traffic, signals, flyover or service road, apartment clusters and destination variation. | Design / not playable yet |
| Essentials — The 518 m Document Run | A junior office runner must get signed original documents from one local office to another before a night handover deadline. | 518 m | Deliver a sealed document envelope to the named reception/security desk and confirm handoff. | Office frontage, shuttered shops, society gate, street dogs at a distance, parked bikes, security cabin, streetlights and a clear destination marker. | Design / not playable yet |

**Persona principles:** believable ordinary people, respectful and non-stereotyped portrayals, short dialogue, small stakes with human meaning, fictional names/addresses, no unsafe riding incentives, no real medicine advice, and no requirement to break traffic rules. Random homes must be selected from authored fictional destination nodes, not generated real addresses.

**Mode selection:** the start screen will offer Circuit Race and Delivery Stories. Delivery Stories opens a three-card mission board; each card shows purpose, distance, route character, difficulty and reward. The 5 km mission uses a longer route corridor, not a 520 m loop repeated without narrative reason.

## 4. Circuit section plan
The six section lengths below are provisional proportions for the compact approximately 520 m prototype. The final route must be measured from assembled geometry.

| Order | Section | Target length | Gameplay purpose |
|---:|---|---:|---|
| 1 | Main acceleration straight | 108 m | Start, launch and top-speed opportunity |
| 2 | Sweeping turn | 65 m | Smooth braking and lean |
| 3 | Back straight | 108 m | Overtaking and speed |
| 4 | Chicane | 65 m | Direction change and precision |
| 5 | Hairpin | 65 m | Heavy braking and low-speed control |
| 6 | Final approach | 109 m | Final acceleration and finish |

Track requirements: closed-loop continuity; consistent road width; coherent banking/elevation; safe run-off; barriers outside the rideable surface; start/finish line; ordered checkpoints; collision boundaries; recovery/respawn points; minimap route; reverse-direction support.

## 5. Progression plan
| Level | Name | Laps | AI opponents | Unlock / challenge |
|---:|---|---:|---:|---|
| 1 | Rookie | 1 | 2 | Learn the circuit |
| 2 | Street Rider | 2 | 3 | Longer race |
| 3 | Pro | 3 | 4 | Faster, more consistent AI |
| 4 | Expert | 3 | 5 | Reverse circuit |
| 5 | Champion | 5 | 6 | Full challenge and highest AI skill |

Progression changes race configuration, AI behaviour, weather and rewards—not the track mesh for every level. Persist level, XP, coins, best lap and settings locally in the first release.

## 6. Premium visual direction
- Cinematic but readable composition; no cluttered arcade UI.
- Dark graphite / near-black interface surfaces, restrained warm-metal accent, crisp white typography and clear race-state colours.
- Full-screen 3D scene with a deliberate start/menu composition and clean transition into the race.
- High-quality lighting, controlled reflections, atmospheric depth and tuned exposure.
- Detailed asphalt, lane markings, kerbs, barriers, street furniture and Mumbai skyline silhouettes.
- Distinct player bike silhouette, rider posture, wheel rotation, suspension response, steering and lean.
- Premium garage presentation: bike hero view, model name/class, specs and unlock state.
- Race HUD: speed, gear, lap, position, timer, checkpoint feedback, minimap and pause.
- Responsive touch controls with generous hit areas and safe-area spacing.
- Effects and post-processing must scale down or disable on weaker devices.

Premium is an acceptance target, not a claim that current blockout assets already meet it. Existing geometry needs renderer review and refinement.

## 7. Camera and handling targets
Initial tuning targets only; validate in playtests:
- Third-person chase camera, roughly 3–4 m above and 5–7 m behind the bike.
- Approximate 65–75 degree field of view, adjusted for mobile readability.
- Smooth damped follow, look-ahead, restrained camera lean and collision-aware positioning.
- Coherent steering, lean, acceleration, braking, gear/speed response and suspension.
- Avoid camera clipping through buildings, barriers or rider.
- Include sensitivity and control settings.

## 8. Required game systems
### Core runtime
- Deterministic update loop with delta-time handling.
- Lifecycle: boot, loading, menu, garage, countdown, racing, paused and results.
- Loading progress, asset failure handling and fallback screen.
- Resize, orientation and page-visibility handling.

### Track and race
- Authored centerline and route configuration.
- Road mesh generation/assembly and continuous material/UV treatment.
- Checkpoint volumes in strict order; lap validation; finish gate.
- Track boundaries, barrier collision, off-track detection and respawn.
- Position/ranking, race timer, lap timer, best lap and results summary.
- Reverse route direction and race configuration by level.

### Bikes and AI
- Player bike loading, scale/pivot and rider fit.
- Touch-friendly arcade-simulation handling.
- AI path following, target speed per segment, braking points, overtaking and recovery.
- AI difficulty tiers and race start grid.
- Bike/rider animation: steering, lean, wheels, suspension and rider pose.

### Interface and progression
- Premium title/menu, garage, bike selection, race briefing and settings.
- Countdown, race HUD, pause, results, progression and rewards.
- Local profile, XP, levels, coins, unlocks and personal records.
- Audio controls, graphics quality, control sensitivity and accessibility options.

### Audio and atmosphere
- Original engine idle/rev/load, gear changes, braking/skid and collision feedback.
- Race countdown, UI and results sounds.
- Mumbai traffic/city ambience, optional wind/rain.
- Music only if original or appropriately licensed.
- User-gesture audio start and mute/volume controls.

## 9. Technical approach
Recommended: Three.js with a pinned version, bundled locally by Vite. This is a static frontend; GitHub Pages can host the built output for free. Use GLTFLoader for glTF/GLB. Avoid runtime dependence on unpinned third-party CDNs.

Suggested modules:
- core/Game — lifecycle and update loop
- core/config — quality and gameplay configuration
- scene/Renderer, scene/Lighting, scene/ChaseCamera
- track/TrackBuilder, track/TrackData, track/CheckpointSystem, track/Collision
- vehicles/Bike, vehicles/Handling, vehicles/Rider, vehicles/AIController
- race/RaceDirector, race/LapSystem, race/Progression
- ui/Menu, ui/Garage, ui/HUD, ui/Results
- platform/Input, platform/Storage, platform/DeviceProfile
- audio/AudioManager

Use TypeScript if it does not slow the first playable milestone; keep built output static and path-safe for /cautious-potato/mumbai-circuit/.

## 10. Milestones and exit criteria
1. Foundation: isolated folder, build pipeline, loading screen, renderer and quality settings. Exit: loads on Pages path and mobile without touching old game.
2. Greybox circuit: closed 1.2 km route, road, checkpoints, collision and respawn. Exit: one full lap with no gaps or missed checkpoints.
3. Player ride: bike/rider, camera, steering, throttle, brake and lean. Exit: stable controllable lap on touch and keyboard.
4. Race loop: countdown, two AI, positions, lap/finish/results. Exit: race can be completed and replayed.
5. Visual production: environment dressing, lighting, materials, effects, UI and audio. Exit: art direction reviewed at target device sizes.
6. Progression: five levels, XP, rewards, unlocks and local save. Exit: progression survives refresh and can be reset.
7. Release QA: performance, accessibility, browser/device matrix, build checks and Pages deployment. Exit: all P0 checks pass.

## 10. Out of scope for first release
- Online multiplayer or live matchmaking.
- Cloud accounts, cloud saves or global leaderboards.
- Cash prizes, cash redemption, payments or paid items.
- Large seamless open world and multiple cities.
- Licensed real motorcycle brands unless permission is secured.
- Real-money economy or third-party analytics requiring accounts.

These can be assessed after the offline single-player race is stable.
