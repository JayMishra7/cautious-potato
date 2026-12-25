# Mumbai Circuit — QA and Release Checklist

This checklist defines the “nothing important left behind” standard. Items remain open until evidence is recorded.

## Automated browser regression (required on every change)
- [ ] Chromium desktop: menu, briefing, countdown, race, pause/resume and finish flow pass.
- [ ] Mobile landscape viewport: HUD and touch controls remain visible and usable.
- [ ] No uncaught page errors or failed local module requests.
- [ ] Full race can be completed repeatedly without stale state or duplicate rewards.
- [ ] Capture trace/screenshots on failure; attach them to the GitHub Actions run.

## Iteration and defect protocol
1. Run the focused test for the changed feature.
2. Run the complete browser suite after the fix.
3. Repeat the affected scenario at least three times (fresh page/context each run).
4. Record each defect with ID, severity (P0–P3), build SHA, device/browser, exact steps, expected/actual result, evidence and owner.
5. A fix is not closed until the original reproduction fails no longer and regression tests pass.
6. P0/P1 defects block deployment; P2/P3 are documented and triaged.

## Product and design
- [ ] Premium visual direction approved with an in-game screenshot, not only a concept sheet.
- [ ] First-time user flow is understandable.
- [ ] Game title, logo, typography and colour system are consistent.
- [ ] Menu, garage, race briefing, HUD, pause, results and settings are complete.
- [ ] No placeholder copy, debug labels or missing icons in release build.

## Delivery story mode
- [ ] Mode board clearly separates Circuit Race from Delivery Stories.
- [ ] Medicine mission route is measured; approximately two blocks is a design cue, not a real-world address.
- [ ] Medicine parcel remains sealed; no real medical advice or patient information appears.
- [ ] Food route measures 5 km and ends at one of several authored fictional homes.
- [ ] Random destination selection is deterministic in tests and never generates a real residential address.
- [ ] 518 m essentials/document route has correct start, destination, sealed envelope and handoff confirmation.
- [ ] Each mission has a distinct persona, short story, objective, route identity and replayable result.
- [ ] Mission timers and rewards encourage safe, controlled riding; no reward requires reckless driving.
- [ ] Re-run each mission at least three times on desktop and mobile; log route, delivery, restart and persistence defects.

## Track and world
- [ ] Circuit is a continuous closed loop.
- [ ] Measured route length is close to the 520 m target and recorded.
- [ ] Road width is consistent near the 10 m target.
- [ ] All six planned sections are present and drivable.
- [ ] Road meshes join without holes, overlaps, z-fighting or visible seams.
- [ ] Barriers, kerbs, shoulders and run-off are correctly placed.
- [ ] Start grid, gantry, start lights and finish line are aligned.
- [ ] Checkpoints are ordered, correctly oriented and cannot be skipped unfairly.
- [ ] Lap counter cannot advance by driving backwards or cutting the route.
- [ ] Off-track detection, collision and respawn work at every section.
- [ ] Reverse direction has correct checkpoint order and start grid.
- [ ] Minimap route matches the actual circuit.

## Vehicle, camera and handling
- [ ] Player bike model loads and has correct scale/orientation.
- [ ] Rider fits seat, handlebars, footpegs and tank.
- [ ] Wheels rotate around correct pivots.
- [ ] Steering, lean, suspension and rider pose respond to input.
- [ ] Acceleration, braking, grip and speed are tunable and consistent.
- [ ] Chase camera does not clip through rider, road, buildings or barriers.
- [ ] Camera follow, look-ahead and lean are smooth without excessive shake.
- [ ] Touch steering is responsive and forgiving.
- [ ] Keyboard controls work on desktop.

## AI and race rules
- [ ] AI follows the correct route and handles all six sections.
- [ ] AI brakes before corners and does not oscillate or get stuck.
- [ ] AI collision/avoidance does not launch bikes or block the whole track.
- [ ] Race starts from a synchronized countdown.
- [ ] First release starts with two AI opponents.
- [ ] Position/rank updates are stable.
- [ ] Lap timing, best lap, total time and finish state are correct.
- [ ] Results screen and restart work.
- [ ] Level 1–5 lap/opponent/reverse/difficulty settings match the design table.
- [ ] XP, coins and unlocks are awarded once per valid finish.

## Mobile, browser and accessibility
- [ ] Portrait mode shows a helpful rotate-device screen or a deliberate portrait layout.
- [ ] Landscape gameplay respects iOS/Android safe areas and browser chrome.
- [ ] Touch controls have large hit targets and do not conflict with page scrolling.
- [ ] No accidental double-tap zoom or text selection during play.
- [ ] Audio starts only after user interaction and can be muted.
- [ ] Pause/resume works when tab is hidden or phone call interrupts.
- [ ] Test on iOS Safari and Android Chrome.
- [ ] Test at least one lower-powered mobile device and one desktop browser.
- [ ] Reduced effects/quality mode is available.
- [ ] Text contrast, labels and control accessibility are checked.

## Performance and reliability
- [ ] Target and minimum acceptable frame rates are defined.
- [ ] No memory leak after repeated races/restarts.
- [ ] Geometry/material/texture budgets are measured.
- [ ] Shadows, reflections, particles and post-processing scale by device profile.
- [ ] Loading screen reports progress and handles failed assets.
- [ ] No uncaught runtime errors during a full race.
- [ ] Local save survives refresh and malformed save data is handled safely.
- [ ] Build output has no broken asset paths under GitHub Pages project subpath.
- [ ] No unnecessary network calls or paid service dependency.
- [ ] Performance profile and known limitations are recorded.

## Legal, privacy and release
- [ ] All models, textures, fonts, sounds and music have documented source and license.
- [ ] No unlicensed manufacturer marks, logos, branded liveries or copyrighted music.
- [ ] Landmark-inspired models are identified as interpretations, not official reproductions.
- [ ] No personal data is collected beyond local game profile/preferences.
- [ ] No payment, cash redemption or real-money reward feature is present.
- [ ] README has controls, supported devices and known limitations.
- [ ] GitHub Actions validates the build before Pages deployment.
- [ ] Existing root game still works after circuit deployment.
- [ ] Release tested at the final GitHub Pages URL.

## Release blockers
Any broken route, missed checkpoint, incorrect lap/finish, non-responsive touch control, camera clipping, major mobile frame drop, missing critical asset, license uncertainty or broken Pages URL blocks release.
