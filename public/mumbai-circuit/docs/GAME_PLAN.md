# Mumbai Circuit — Product and Technical Plan

## 1. Product promise
A premium-feeling, browser-based motorcycle circuit racer set in a stylized but recognizably Mumbai urban environment. The first milestone is one polished, complete race—not a large unfinished open world.

## 2. Confirmed design decisions
| Area | Decision |
|---|---|
| Game identity | JP RIDER — Mumbai Circuit |
| Environment | Urban Mumbai |
| Track | Mumbai Urban Circuit — compact 520 m night loop prototype |
| Game modes | Circuit Race + Story Challenges (same race system, planned) |
| Layout | Compact closed loop |
| Target distance | Approximately 520 m; design target, not surveyed geography |
| Road width | Approximately 10 m |
| Camera | Third-person chase |
| First race | 1 lap, player + 2 AI |
| Progression | Five experience levels |
| Platform | Mobile-first browser game; desktop supported |
| Hosting | GitHub Pages; no paid service initially |
| Rewards | In-game coins/XP only; no cash redemption |

## 3. Story challenges and shared race system

Stories are emotional context, not a separate delivery simulator. A short intro introduces a relatable fictional Mumbai rider and gives the challenge a human reason. After the intro, the player rides the same existing circuit, with the same selected motorcycle, camera, controls, physics and race HUD used by Circuit Race.

The mission configuration system—not the story—sets target distance in metres, time limit, difficulty preset and AI pace, finish condition, base coins/XP and unlock level. The race director measures travelled distance along the existing circuit centreline and stops the challenge exactly at the configured target, including a partial final lap. The same track hosts a 420 m quick challenge, a 518 m challenge or a 5,000 m endurance challenge; no separate route corridor or new map is created.

| Story challenge | Narrative introduction | Target distance | Starter time limit | Starting difficulty | Base reward |
|---|---|---:|---:|---|---:|
| Medicine — Two Blocks Away | Rohan makes a quick ride to help a neighbour with a routine pharmacy refill. | 420 m | 95 sec | Beginner | 100 coins / 40 XP |
| Food — Dinner Before It Gets Cold | Sana is taking dinner to a family waiting at home. | 5,000 m | 720 sec | Beginner | 250 coins / 100 XP |
| Essentials — The 518 Metre Handover | Meera has important documents to deliver before a night handover. | 518 m | 115 sec | Beginner | 125 coins / 50 XP |

**Difficulty design:** Every story challenge starts on Beginner so a new player can win early. Beginner uses slower AI and a generous time allowance. Easy, Standard, Pro and Expert progressively raise AI pace and tighten the time allowance while increasing rewards. Difficulty selection and unlocks are system settings, not story branches.

**Mission flow:** story card → choose owned bike → choose available difficulty → countdown → shared race → finish at target distance or time out → results/reward → replay or next challenge.

All personas and incidents are fictional composites. Stories contain no real addresses, patient data or medical advice. No pickup/drop-off interaction, package physics, destination routing or story-specific environment is required for the first version.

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
2. Greybox circuit: closed 520 m route, road, checkpoints, collision and respawn. Exit: one full lap with no gaps or missed checkpoints.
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
