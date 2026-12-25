# Mumbai Night Delivery Stories — Mission Catalogue

**Project:** JP RIDER / Mumbai Circuit  
**Environment:** Mumbai-inspired urban streets at night  
**Status:** Mission concepts and data configuration committed; not yet playable  
**Rule:** All people, homes, businesses, addresses and incidents are fictional composites. Never use real patient details or generated real residential addresses.

## Mode structure

The game should present two distinct choices:
1. **Circuit Race** — the existing compact 520 m closed loop.
2. **Delivery Stories** — a three-mission board with distinct routes and objectives.

Delivery missions are not race tracks. They use route corridors, navigation points, pickup/drop-off interactions and delivery-condition scoring. Do not fake the 5 km mission by repeatedly looping the short circuit.

## 1. Medicine — Two Blocks Away

- **Persona:** Rohan, a night-shift rider.
- **Situation:** A neighbour needs a routine pharmacy refill before the chemist closes.
- **Target distance:** About two city blocks; initial planning value 420 m. Validate against the authored route, because Mumbai block lengths vary.
- **Pickup:** Fictional chemist counter; sealed parcel.
- **Drop-off:** Fictional residential society gate / watchman desk.
- **Street dressing:** Chemist sign, shutters, parked scooters, speed breakers, balconies, warm apartment windows, watchman cabin, streetlights and a narrow residential lane.
- **Gameplay:** Short route, precise turns, gentle braking, parcel-care meter, correct entrance verification.
- **Tone:** Helpful, everyday, calm urgency. No real medical advice or patient information.

## 2. Food — Dinner Before It Gets Cold

- **Persona:** Sana, a local food rider.
- **Situation:** A late dinner order must reach a fictional family at a randomly selected home.
- **Target distance:** 5,000 m.
- **Pickup:** Fictional neighbourhood restaurant / takeaway counter.
- **Drop-off:** One destination selected from a finite pool of authored fictional home nodes.
- **Street dressing:** Restaurant signage, food counter, junctions, local shops, bus stop, autos, black-yellow taxis, traffic signals, apartment clusters and service roads.
- **Gameplay:** Longer route corridor, navigation choices, traffic timing, food-condition meter, destination variation.
- **Tone:** Familiar late-night delivery rhythm; friendly customer handoff.
- **Important:** Randomise only among authored fictional destination nodes. Never fabricate a real Mumbai home address.

## 3. Essentials — The 518 Metre Handover

- **Persona:** Meera, a junior office runner.
- **Situation:** A sealed set of original documents must reach a nearby night-shift reception desk before a handover window closes.
- **Target distance:** Exactly 518 m as the initial design target; measure the final route and adjust geometry to match.
- **Pickup:** Fictional local office.
- **Drop-off:** Fictional office reception / security desk.
- **Street dressing:** Office frontage, shuttered shops, society gate, security cabin, streetlights and parked motorcycles.
- **Gameplay:** Short precision route, waypoint navigation, document-care meter, destination verification and handoff confirmation.
- **Tone:** Small but meaningful responsibility; relatable workday-to-night handover.

## Shared environment language

- Wet or slightly reflective asphalt in selected zones, not every surface.
- Warm sodium/LED streetlight pools, cooler building/window fill and readable dark areas.
- Mumbai road markings, speed breakers, curb/drain edges, utility poles, shop shutters, Marathi/English fictional signboards, society gates, balconies, bus stops, taxi/auto presence and parked two-wheelers.
- Lived-in but navigable streets: enough props to feel inhabited, clear riding corridor and no clutter blocking the camera or touch controls.
- Ambient city motion is background dressing; no pedestrians or animals should become unpredictable collision hazards in the first playable version.

## Shared delivery systems to build

1. Mode selection and three-card mission board.
2. Mission briefing with persona, purpose, distance, pickup and drop-off.
3. Route graph / waypoint navigation with measured route distance.
4. Pickup interaction and package state.
5. Destination selection from authored fictional nodes.
6. Delivery-condition scoring, time window and safe-riding bonus.
7. Correct-address handoff confirmation and results summary.
8. Replay, deterministic test seed and local best records.

## Acceptance and test matrix

Each mission must be tested at least three times per browser/device profile:
- Correct pickup, route start, waypoint order and destination.
- Wrong turn / missed waypoint recovery.
- Package/document condition under braking and collision events.
- Correct destination identification and handoff.
- Timeout, pause/resume, restart and replay state.
- No duplicate completion or rewards.
- Mobile landscape touch controls and readable night contrast.
- No real names/addresses/patient data; all destination choices stay inside the fictional pool.

Record defects with ID, severity P0–P3, build SHA, browser/device, reproduction steps, expected/actual result, evidence and retest result. P0/P1 blocks release.
