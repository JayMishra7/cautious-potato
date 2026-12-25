# JP RIDER Asset Master Sheet

Inventory snapshot: 25 December 2026  
Repository: https://github.com/JayMishra7/cautious-potato  
Canonical asset branch: chore/asset-library-foundation (public branch; not yet merged into main). The same registry snapshot is copied to feature/mumbai-circuit for the game feature review.  
Inventory: 153 CSV records (150 existing records plus 3 runtime-pack records added on 25 December 2026), spanning 21 production/design batches. Status snapshot after reconciliation: 119 Exported, 22 Integrated, 2 Review and 10 Planned.

## How to use
- Use the Direct public asset URL for loading assets from the public GitHub branch.
- Use the GitHub file page to inspect source, history and file details.
- SVG sprite/contact sheets are shared by multiple component rows. The sheet does not claim those symbols are separate standalone SVG files.
- Some planned starter packs (including the auto-rickshaw, taxi, street furniture and delivery backpack) remain manifest-only; check each CSV status and manifest before treating it as a runtime export.
- Exported means a runtime file exists, not that it is integrated or mobile QA-approved.
- Branch raw URLs are publicly accessible because the repository is public. GitHub Pages still deploys from main, so these files are not yet part of the live game deployment.

## Batch register
The repository [Asset Tracker](./ASSET_TRACKER.md) lists all 21 production/design batches, their current gates and runtime integration evidence. The CSV is the committed master inventory; no .xlsx workbook is currently present in this repository.

## Inventory CSV
See [JP RIDER Asset Inventory CSV](./JP_RIDER_ASSET_MASTER.csv). It includes pack-level rows for the three Mumbai Circuit runtime-loaded assets.

## Registry references
- [Asset tracker](./ASSET_TRACKER.md)
- [Master asset index](./ASSET_INDEX.md)
- [Licence register](./LICENSE_REGISTER.md)


## QA checkpoint
See [Asset QA checkpoint](./ASSET_QA_CHECKPOINT.md) for structural inspection findings and unresolved visual QA. The canonical JP-UI-001 logo folder is `ui/logo/`; the duplicate `ui/logos/` folder was removed. The CSV includes separate direct links for the wordmark and app-icon SVG exports.

## Visual preview links
- [Main rider preview](./previews/rider-v001-preview.svg)
- [Rider equipment preview](./previews/gear-v001-preview.svg)
- [Roadside props preview](./previews/props-v001-preview.svg)

The CSV now includes a Preview image URL column. SVG assets link to their own export; the 3D assets link to generated isometric previews.
