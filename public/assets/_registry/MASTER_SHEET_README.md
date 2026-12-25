# JP RIDER Asset Master Sheet

Inventory snapshot: 25 December 2026  
Repository: https://github.com/JayMishra7/cautious-potato  
Branch: chore/asset-library-foundation (public branch; not yet merged into main)  
Rows: 70 catalogue rows, including a separate JP-UI-001 app-icon file entry; the inventory covers exported components, one review-state bike and planned manifest-only entries.

## How to use
- Use the Direct public asset URL for loading assets from the public GitHub branch.
- Use the GitHub file page to inspect source, history and file details.
- SVG sprite/contact sheets are shared by multiple component rows. The sheet does not claim those symbols are separate standalone SVG files.
- Auto-rickshaw, taxi, road kit, street furniture, delivery backpack and Marine Drive zone have manifests only; they are not exported game-ready models.
- Exported means a runtime file exists, not that it is integrated or mobile QA-approved.
- Branch raw URLs are publicly accessible because the repository is public. GitHub Pages still deploys from main, so these files are not yet part of the live game deployment.

## Inventory CSV
See [JP-RIDER Asset Inventory CSV](./JP_RIDER_ASSET_MASTER.csv).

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
