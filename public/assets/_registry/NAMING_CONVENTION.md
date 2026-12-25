# Asset Naming Convention

## Stable IDs
Use uppercase category prefixes and a three-digit sequence:
- `JP-BIKE-001` motorcycle
- `JP-RIDER-001` rider
- `JP-GEAR-001` gear
- `JP-VEH-001` traffic vehicle
- `JP-ZONE-001` playable zone
- `JP-LAND-001` landmark
- `JP-ROAD-001` road module
- `JP-BLD-001` building
- `JP-PROP-001` street prop
- `JP-MISS-001` mission asset
- `JP-UI-001` interface asset
- `JP-FX-001` visual effect
- `JP-AUD-001` audio asset

IDs are permanent. Do not recycle an ID after an asset is retired.

## Folder names
Use lowercase kebab-case for folders. Keep the stable ID in the asset folder name:
`public/assets/vehicles/motorcycles/sport/JP-BIKE-001-street-sportbike/`

Zone-specific content lives under:
`public/assets/world/india/mumbai/zones/ZN-MUM-001-marine-drive/`

Use `ZN-MUM-###` for zone IDs to distinguish zone records from reusable asset IDs.

## File names
Use:
`<ASSET-ID>_<description>_<version>.<extension>`

Examples:
- `JP-BIKE-001_street-sportbike_v001.blend`
- `JP-BIKE-001_street-sportbike_v001.glb`
- `JP-BIKE-001_albedo_v001.webp`
- `JP-BIKE-001_normal_v001.webp`
- `JP-BIKE-001_preview-front_v001.webp`

Use lowercase extensions and avoid spaces. Keep names descriptive but concise.

## Standard asset folder
```
JP-BIKE-001-street-sportbike/
├── asset.json
├── changelog.md
├── previews/
├── source/
│   └── v001/
├── textures/
│   └── v001/
└── exports/
    └── v001/
```

## Zone folder
```
ZN-MUM-001-marine-drive/
├── zone.json
├── README.md
├── landmarks/
├── roads/
├── buildings/
├── props/
└── references/
```

## Reuse rule
A reusable asset is stored once in its category folder. Zone manifests reference its asset ID and approved version; do not copy the same auto-rickshaw, taxi, traffic signal or generic building into every zone.
