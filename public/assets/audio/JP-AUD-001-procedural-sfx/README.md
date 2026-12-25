# JP-AUD-001 — JP RIDER Procedural Sound Effects

Original procedural sound effects for the JP RIDER browser game. This pack uses the Web Audio API to synthesize sounds at runtime, avoiding external audio files and third-party sample licences.

## Included sounds
1. Motorcycle engine idle/start
2. Motorcycle acceleration/rev
3. Motorcycle braking/skid
4. Motorcycle horn
5. Auto-rickshaw horn
6. Mumbai traffic ambience
7. Delivery completed
8. Coin collection
9. Mission failed
10. UI button click
11. Rain ambience
12. Countdown beep

## Integration
Load `exports/v001/jp-rider-audio-v001.js` with a script tag. After a user gesture, call `JPRiderAudio.init()`. Use the exposed methods to trigger effects. Call `JPRiderAudio.setMuted(true)` to mute.

Browser autoplay policies require audio initialization/resume from a user interaction. No audio is automatically played on page load.

**Status:** Exported; game event integration and mobile-device listening QA pending.
