# Asset Licence and Attribution Register

Every imported or externally sourced asset must be recorded here before it is used in a public build.

## Rules
- Prefer original JP RIDER-created assets.
- Record creator, source URL, licence name/version, attribution text, commercial-use permission, modification permission and proof/reference.
- Do not assume that an asset found online is free for commercial use.
- Do not use branded motorcycle logos, vehicle marks, copyrighted music, photographs or distinctive third-party designs without documented rights.
- If licence terms are unclear, mark the asset `blocked` and do not ship it.
- Keep the original licence file or a stable evidence link where permitted.

## Register
| Asset ID | Creator / source | Licence | Commercial use | Attribution | Status |
|---|---|---|---|---|---|
| — | — | — | — | — | No third-party assets registered yet |

## Per-asset manifest fields
```json
{
  "license": {
    "type": "original",
    "creator": "JP RIDER",
    "source_url": null,
    "license_name": "Original work",
    "commercial_use": true,
    "modifications_allowed": true,
    "attribution_required": false,
    "attribution_text": null,
    "evidence": null,
    "review_status": "pending"
  }
}
```

Only mark commercial use as approved when the creator owns the rights or the applicable licence clearly permits it.
