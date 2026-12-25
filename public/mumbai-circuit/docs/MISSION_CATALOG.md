# JP RIDER — Story Challenge Catalogue

**Project:** JP RIDER / Mumbai Circuit  
**Status:** Narrative concepts and race challenge configuration defined; challenge board and configurable finish system not yet implemented.

## Core rule

The story is only a short emotional introduction. It gives the player a reason to ride; it does not define a separate gameplay system. Every challenge uses the same Mumbai night circuit, selected motorcycle, third-person camera, riding physics, controls and race HUD. The game system configures target distance, time limit, difficulty, finish condition and reward.

The race director measures distance travelled along the existing circuit. The challenge ends as soon as the target distance is reached, even partway through a lap. Longer targets reuse the same circuit for as many laps/segments as needed; no separate mission map or route geometry is created.

## Story challenges

| Challenge | Human story | Distance | Beginner time | Base reward |
|---|---|---:|---:|---:|
| Medicine — Two Blocks Away | Rohan makes a quick ride to help a neighbour with a routine pharmacy refill. | 420 m | 95 sec | 100 coins + 40 XP |
| Food — Dinner Before It Gets Cold | Sana is taking dinner to a family waiting at home. | 5,000 m | 720 sec | 250 coins + 100 XP |
| Essentials — The 518 Metre Handover | Meera has important documents to deliver before a night handover. | 518 m | 115 sec | 125 coins + 50 XP |

Stories are fictional, relatable and concise. They are not route descriptions or instructions to perform a real delivery.

## Difficulty progression

| Difficulty | Availability | AI pace | Time allowance | Reward multiplier |
|---|---|---:|---:|---:|
| Beginner / Rookie | Available from first session | 0.72× | 1.50× | 1.00× |
| Easy | Available from first session | 0.82× | 1.30× | 1.15× |
| Standard | Level 2 | 1.00× | 1.12× | 1.40× |
| Pro | Level 3 | 1.12× | 1.00× | 1.80× |
| Expert | Level 4 | 1.24× | 0.92× | 2.40× |

Beginner is deliberately forgiving so a first-time player can win, learn the controls and earn an early reward. Challenge should rise gradually; do not make the first mission a punitive test.

## Player flow

1. Select a story card and read the short introduction.
2. Select an owned motorcycle.
3. Select an unlocked difficulty (Beginner is the default).
4. Start the normal race countdown.
5. Ride the same circuit with the normal controls.
6. Finish automatically when measured distance reaches the configured target; time-out is a loss.
7. Show result, coins, XP, best distance/time and next unlock progress.
8. Allow replay or return to the challenge board.

## Race-system configuration

The mission record supplies targetDistanceMeters, suggestedTimeSeconds, startingDifficulty, baseRewardCoins and baseRewardXp. The race director applies a difficulty preset and computes the effective time limit, AI speed factor and reward. It must not spawn a different map or switch to delivery-specific vehicle controls.

For a target that is not an exact multiple of the circuit length, finish at the exact target distance partway through the final lap. For example, 420 m and 518 m both finish before a full 520 m circuit; 5,000 m continues over repeated circuit laps and ends exactly at 5,000 m.

## Acceptance tests

- Each story starts with the correct title, persona and concise intro.
- All three challenges use the same track scene and selected bike.
- Target distances are exactly 420 m, 518 m and 5,000 m in race-system units.
- Race ends at the configured distance, including partial laps.
- Time-out produces a loss and awards no win reward.
- Beginner is available immediately and is realistically winnable.
- Difficulty changes AI pace, time allowance and reward only; it does not change the track.
- Win rewards are granted once only; replay cannot duplicate a prior result.
- Pause, resume, restart and return-to-board reset race state correctly.
- Repeat each scenario at least three times per browser profile; test desktop Chromium and mobile landscape Chromium.
- All personas and situations remain fictional and respectful.

No separate delivery route, pickup/drop-off interaction, package-condition meter, package physics or randomly generated home destination is part of this design.
