# JP RIDER Asset Library

This directory is the canonical home for game assets.

## Two asset layers
- `_source/` — editable source files, original textures, working files and high-resolution previews. These are not loaded by the game.
- Runtime folders — optimized files referenced by the browser game (GLB/glTF, WebP, KTX2, SVG, OGG/MP3, etc.).

## Folder rules
- Keep reusable vehicles and characters in their category folders. Do not duplicate them inside city zones.
- Keep zone-specific buildings, landmarks, road modules and props under `world/india/mumbai/zones/`.
- Use stable asset IDs and versioned asset directories. Never overwrite an approved version.
- Every asset folder should contain an `asset.json` manifest and a `changelog.md`.
- Record source, creator, licence and attribution before an asset is approved for release.

## Registry
See `_registry/ASSET_INDEX.md`, `NAMING_CONVENTION.md`, `VERSIONING.md` and `LICENSE_REGISTER.md`.

## Mobile-web targets
Prefer optimized geometry, compressed textures, sensible texture dimensions, baked lighting where appropriate, and lazy loading by zone. Keep source files separate from runtime exports.


## Master asset catalogue

- [JP RIDER Asset Master Sheet (CSV)](./_registry/JP_RIDER_ASSET_MASTER.csv)
- [Master sheet guide and link rules](./_registry/MASTER_SHEET_README.md)

The catalogue records component IDs, batches, versions, statuses, direct public raw-file URLs and GitHub file pages. The working asset links currently point to the public `chore/asset-library-foundation` branch, not the deployed `main` branch.
