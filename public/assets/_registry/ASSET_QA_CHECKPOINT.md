# JP RIDER — Asset QA Checkpoint

Date: 2026-12-25  
Repository: [JayMishra7/cautious-potato](https://github.com/JayMishra7/cautious-potato)  
Branch: `chore/asset-library-foundation`

## Scope and honesty of status

This checkpoint records a structural inspection of the committed files and a catalogue cleanup. It is **not** a visual approval or a glTF validator certification. No asset in this report is being upgraded to `QA approved`.

## Findings

| Asset | Structural findings | Remaining QA |
|---|---|---|
| JP-RIDER-001 | glTF 2.0; 13 scene nodes/meshes; 4 materials; embedded geometry; no external dependencies | Current model is cube-based blockout. Check silhouette, rider posture, seat/handlebar/footpeg alignment, proportions and fit to JP-BIKE-001. No skeleton or animation. |
| JP-GEAR-002 | glTF 2.0; 6 named nodes/meshes; 6 materials; 12 accessors; embedded geometry | Check each component silhouette, scale, orientation and fit on the rider. Current meshes are low-poly blockout geometry. |
| JP-PROP-002 | glTF 2.0; 7 named nodes/meshes; 7 materials; 14 accessors; embedded geometry | Check mesh appearance, pivots, real-world scale, collision bounds and draw-call/performance budget in target renderer. |
| JP-BIKE-001 | Compressed GLB export is present; manifest identifies 732 polygons and 21 meshes | Decompress gzip, validate GLB, preview from multiple angles, inspect wheel/steering geometry, scale and player-camera fit. Keep status Review until done. |
| JP-ENV-001 | One SVG export contains 12 named road-sign/marking symbols | Inspect the contact sheet and decide whether separate standalone SVG files are needed for runtime use. Sign art is stylized, not official regulatory artwork. |
| JP-MISS-002 | One SVG export contains 8 delivery-prop symbols | Inspect the contact sheet and decide whether separate standalone SVG files are needed for runtime use. |

## Catalogue cleanup completed

- Removed the stale duplicate folder `public/assets/ui/logos/JP-UI-001-jp-rider-logo/`.
- Kept `public/assets/ui/logo/JP-UI-001-jp-rider-logo/` as the canonical logo folder because it contains the current wordmark and app-icon exports.
- Added the JP-UI-001 app-icon export as a separate direct-link row in the master CSV.
- The master inventory must be treated as a file/component catalogue: multiple components may intentionally point to one shared sprite sheet or one multi-mesh glTF scene.

## Required next checks

1. Generate preview images for rider, gear, props and bike using a glTF-capable renderer.
2. Run the Khronos glTF Validator on all glTF/GLB files.
3. Check scale, pivots, orientation and component separation in the game renderer.
4. Test loading/performance on mobile browsers.
5. Mark `Integrated` only after actual game wiring; mark `QA approved` only after visual and device checks.

## Status decision

Batch 007 (main rider) is exported, but its visual QA and integration remain pending. Do not begin Batch 008 until the visual review checkpoint is closed or explicitly accepted as a known limitation.
