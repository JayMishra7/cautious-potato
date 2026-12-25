# JP-MISS-003 — Mission Gameplay Props Kit

**Batch:** BATCH-MISS-001 · **Version:** v001 · **Status:** Exported; integration and QA pending

Eight standalone, original SVG gameplay graphics for race progression, mission timing and reward feedback. Files are independent exports rather than one shared sprite sheet.

## Components
- **JP-MISS-003A — Racing checkpoint gate**: `exports/v001/checkpoint-gate-v001.svg`
- **JP-MISS-003B — Race finish gate**: `exports/v001/finish-gate-v001.svg`
- **JP-MISS-003C — Coin pickup token**: `exports/v001/coin-token-v001.svg`
- **JP-MISS-003D — Reward star token**: `exports/v001/reward-star-v001.svg`
- **JP-MISS-003E — Delivery timer marker**: `exports/v001/timer-marker-v001.svg`
- **JP-MISS-003F — Combo streak emblem**: `exports/v001/combo-emblem-v001.svg`
- **JP-MISS-003G — Mission rank badge**: `exports/v001/rank-badge-v001.svg`
- **JP-MISS-003H — Delivery streak marker**: `exports/v001/streak-marker-v001.svg`

## Intended use
- Racing checkpoint and finish gate graphics: billboard sprites, HUD overlays or decal textures.
- Coin and reward tokens: collectible billboard sprites and reward UI.
- Timer, combo, rank and streak markers: HUD, mission status and results screens.

## Technical notes
- SVG vector files; no external images, fonts, libraries or network dependencies.
- Each export uses a 200 × 200 viewBox and includes a title/accessible label.
- The gate graphics are 2D visual assets, not 3D meshes. Use a camera-facing billboard or map them to a simple in-game plane.
- These are original stylised gameplay graphics, not real currency or third-party logos.

## QA gates
Review at actual mobile HUD sizes, check contrast in bright daylight and dark/monsoon scenes, test touch-safe spacing, and wire collection/checkpoint events before marking Integrated or QA approved.
