# Asset Versioning Policy

## Working versions
Use zero-padded working versions: `v001`, `v002`, `v003`.
Each version is immutable after it is approved. A revision creates a new version folder; do not silently overwrite the previous source or export.

## Release versions
Use semantic release versions for game integration:
- `0.x.y` — development / not production approved
- `1.0.0` — first approved production release
- Increment patch for fixes that do not change the asset interface.
- Increment minor for backward-compatible additions or improvements.
- Increment major for breaking changes to scale, origin, naming, rig, animation, material slots or dependencies.

The manifest must record both the working version and the approved release version where applicable.

## Per-asset structure
```
<ASSET-ID>-<slug>/
├── asset.json
├── changelog.md
├── previews/
├── source/
│   ├── v001/
│   └── v002/
├── textures/
│   ├── v001/
│   └── v002/
└── exports/
    ├── v001/
    └── v002/
```

## Approval workflow
1. Planned — inventory entry only.
2. Concept — references and design direction recorded.
3. In progress — source creation underway.
4. Review — visual, technical, mobile performance and licence checks.
5. Approved — accepted for integration; export version recorded.
6. Deprecated — no longer used for new content; retain history.

## Validation checklist
- Correct scale, origin and orientation.
- Geometry and draw calls appropriate for mobile web.
- Textures compressed and dimensions documented.
- Materials render correctly in the target browser engine.
- Required rig and animations tested.
- File size and dependencies recorded.
- Licence and attribution confirmed.
- Tested in the actual JP RIDER game before approval.

## Git storage guidance
Commit small text files, manifests, previews and reasonably sized runtime assets normally. Consider Git LFS for large editable source files or large binary assets once repository size warrants it. Never commit generated caches, temporary renders, backups or unlicensed source material.
