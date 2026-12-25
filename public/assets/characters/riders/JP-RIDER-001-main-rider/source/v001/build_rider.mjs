// JP-RIDER-001 v001 — procedural seated rider blockout source.
// Coordinate convention: Y up, +Z forward. Character is posed for a motorcycle seat.
export const riderParts = [
  [
    "helmet",
    [
      0,
      0.04,
      0.56
    ],
    [
      0.23,
      0.25,
      0.23
    ],
    0
  ],
  [
    "torso",
    [
      0,
      -0.35,
      0.02
    ],
    [
      0.34,
      0.43,
      0.25
    ],
    1
  ],
  [
    "pelvis",
    [
      0,
      -0.65,
      -0.03
    ],
    [
      0.34,
      0.2,
      0.28
    ],
    2
  ],
  [
    "left_upper_arm",
    [
      -0.25,
      -0.3,
      0.12
    ],
    [
      0.13,
      0.34,
      0.14
    ],
    1
  ],
  [
    "right_upper_arm",
    [
      0.25,
      -0.3,
      0.12
    ],
    [
      0.13,
      0.34,
      0.14
    ],
    1
  ],
  [
    "left_forearm",
    [
      -0.27,
      -0.46,
      0.38
    ],
    [
      0.11,
      0.28,
      0.12
    ],
    3
  ],
  [
    "right_forearm",
    [
      0.27,
      -0.46,
      0.38
    ],
    [
      0.11,
      0.28,
      0.12
    ],
    3
  ],
  [
    "left_thigh",
    [
      -0.16,
      -0.68,
      0.27
    ],
    [
      0.16,
      0.18,
      0.48
    ],
    2
  ],
  [
    "right_thigh",
    [
      0.16,
      -0.68,
      0.27
    ],
    [
      0.16,
      0.18,
      0.48
    ],
    2
  ],
  [
    "left_shin",
    [
      -0.16,
      -0.83,
      0.02
    ],
    [
      0.14,
      0.32,
      0.15
    ],
    2
  ],
  [
    "right_shin",
    [
      0.16,
      -0.83,
      0.02
    ],
    [
      0.14,
      0.32,
      0.15
    ],
    2
  ],
  [
    "left_boot",
    [
      -0.16,
      -0.99,
      0.12
    ],
    [
      0.17,
      0.13,
      0.25
    ],
    3
  ],
  [
    "right_boot",
    [
      0.16,
      -0.99,
      0.12
    ],
    [
      0.17,
      0.13,
      0.25
    ],
    3
  ]
];
export const materials = [
  {
    "name": "Helmet - graphite",
    "pbrMetallicRoughness": {
      "baseColorFactor": [
        0.08,
        0.1,
        0.13,
        1
      ],
      "metallicFactor": 0.65,
      "roughnessFactor": 0.28
    }
  },
  {
    "name": "Riding jacket - charcoal",
    "pbrMetallicRoughness": {
      "baseColorFactor": [
        0.12,
        0.15,
        0.18,
        1
      ],
      "metallicFactor": 0.05,
      "roughnessFactor": 0.82
    }
  },
  {
    "name": "Trousers - dark denim",
    "pbrMetallicRoughness": {
      "baseColorFactor": [
        0.035,
        0.055,
        0.09,
        1
      ],
      "metallicFactor": 0,
      "roughnessFactor": 0.9
    }
  },
  {
    "name": "Gloves and boots - black",
    "pbrMetallicRoughness": {
      "baseColorFactor": [
        0.025,
        0.03,
        0.035,
        1
      ],
      "metallicFactor": 0,
      "roughnessFactor": 0.75
    }
  },
  {
    "name": "Visor - smoked",
    "pbrMetallicRoughness": {
      "baseColorFactor": [
        0.025,
        0.1,
        0.14,
        1
      ],
      "metallicFactor": 0.5,
      "roughnessFactor": 0.18
    }
  }
];
