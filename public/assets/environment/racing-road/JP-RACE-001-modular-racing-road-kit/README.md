# JP-RACE-001 — Modular Racing Road Kit

Batch: BATCH-RACE-001 · Version: v001 · Status: Exported

Five lightweight, texture-free glTF road modules for assembling the Mumbai Urban Circuit. Nominal road width is 10 m. Geometry is a low-poly flat road-surface blockout; it is not a finished road material or collision system.

## Components
- **JP-RACE-001A** — Left 90-degree road curve
- **JP-RACE-001B** — Right 90-degree road curve
- **JP-RACE-001C** — Chicane S-curve connector
- **JP-RACE-001D** — 180-degree hairpin curve
- **JP-RACE-001E** — Straight road transition connector

## Technical notes
- Single self-contained glTF 2.0 file with embedded geometry.
- Road surface is 10 m wide; curve and hairpin dimensions are provisional game-design values.
- Reuse JP-ROAD-001A/B/G/H for straight, markings, curb/drain and median dressing.
- No textures, external dependencies or licensed branding.

## QA gates
Visual inspection, coordinate/pivot review, module-end alignment, collision setup, renderer integration and mobile-browser performance are pending. Exported does not mean integrated or QA approved.
