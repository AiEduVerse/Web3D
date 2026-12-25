import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer102, CommunityRenderer103, CommunityRenderer104 } from "./shaders-lazy";

export const READY_SHADERS_31: readonly ReadyShader[] = [
{ ...{
    "id": "matrix-field",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "laser",
      "beam",
      "matrix",
      "pointer",
      "reactive",
      "background",
      "grid",
      "fog",
      "halftone",
      "prism",
      "vanishing point",
      "reduced motion",
      "animated",
      "variants"
    ],
    "category": "Backgrounds",
    "label": "Laser",
    "thumbnail": "https://threeui.com/thumbnails/matrix-field.jpg",
    "description": "Four pointer-reactive laser scenes spanning a preserved matrix junction, atmospheric blade, vanishing array, and halftone relay.",
    "runtime": "Raw WebGL",
    "origin": "ThreeUI original variants + preserved Neuform export",
    "sourceCommit": "SHA-256 70cc015d5175",
    "sourceFiles": [
      "src/shaders/laser/LaserCollection.tsx",
      "src/shaders/laser/LaserVariants.tsx",
      "src/shaders/laser/laserShaders.ts",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx",
      "src/shaders/neuform-isolated/sources/matrix-field.html"
    ],
    "passes": "1 selected raw-WebGL laser pass",
    "interaction": "Variant selection, smoothed pointer response, reduced-motion stills, and customizable motion, geometry, opacity, and palette",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "LaserCollection",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Raw WebGL + preserved sandboxed WebGL"
      },
      {
        "name": "variants",
        "type": "fixed",
        "value": "Matrix Junction + Atmospheric Blade + Vanishing Array + Halftone Relay"
      },
      {
        "name": "interaction",
        "type": "pointer",
        "value": "Smoothed horizontal and vertical response"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "Capped at 1.5"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Visibility-aware + reduced-motion still"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "No external assets"
      }
    ],
    "controls": [
      {
        "key": "speed",
        "label": "Speed",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "size",
        "label": "Size",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "length",
        "label": "Length",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "density",
        "label": "Density",
        "min": 0.25,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "min": 0.05,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "hue",
        "label": "Hue",
        "min": -180,
        "max": 180,
        "step": 1,
        "digits": 0,
        "default": 0
      },
      {
        "key": "saturation",
        "label": "Saturation",
        "min": 0,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "min": 0.35,
        "max": 1.65,
        "step": 0.01,
        "digits": 2,
        "default": 1
      }
    ],
    "variants": [
      {
        "id": "matrix-field",
        "label": "Matrix Junction",
        "description": "The preserved pointer-reactive three-way matrix junction.",
        "thumbnail": "https://threeui.com/thumbnails/matrix-field.jpg",
        "preview": "https://threeui.com/previews/matrix-field.webm",
        "props": {}
      },
      {
        "id": "atmospheric-blade",
        "label": "Atmospheric Blade",
        "description": "A white-hot emerald blade cutting through layered procedural vapor and faint mirage rails.",
        "thumbnail": "https://threeui.com/thumbnails/laser-atmospheric-blade.jpg",
        "preview": "https://threeui.com/previews/laser-atmospheric-blade.webm",
        "props": {
          "variant": "atmospheric-blade"
        }
      },
      {
        "id": "vanishing-array",
        "label": "Vanishing Array",
        "description": "Violet and amber carrier rails accelerate from a pointer-steered horizon origin.",
        "thumbnail": "https://threeui.com/thumbnails/laser-vanishing-array.jpg",
        "preview": "https://threeui.com/previews/laser-vanishing-array.webm",
        "props": {
          "variant": "vanishing-array"
        }
      },
      {
        "id": "halftone-relay",
        "label": "Halftone Relay",
        "description": "An off-axis cyan relay where vapor resolves into an animated screen-space dot field.",
        "thumbnail": "https://threeui.com/thumbnails/laser-halftone-relay.jpg",
        "preview": "https://threeui.com/previews/laser-halftone-relay.webm",
        "props": {
          "variant": "halftone-relay"
        }
      }
    ]
  }, component: CommunityRenderer102 },
{ ...{
    "id": "gateway-flow",
    "variantOf": "constellation-field",
    "tags": [
      "canvas",
      "canvas2d",
      "flow field",
      "trajectories",
      "gateway",
      "black",
      "background",
      "streaming",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Gateway Flow",
    "thumbnail": "https://threeui.com/thumbnails/gateway-flow.jpg",
    "description": "A black-stage flow canvas with streaming gateway trajectories.",
    "runtime": "Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 c5a1de43138f",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/gateway-flow.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 isolated source pass",
    "interaction": "Customizable speed, size, length, density, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "GatewayFlow",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact Neuform HTML"
      },
      {
        "name": "focus",
        "type": "host",
        "value": "Effect-only sandbox"
      },
      {
        "name": "mode",
        "type": "optional",
        "value": "dark | light"
      },
      {
        "name": "speed",
        "type": "number",
        "value": "1"
      },
      {
        "name": "size",
        "type": "number",
        "value": "1"
      },
      {
        "name": "length",
        "type": "number",
        "value": "1"
      },
      {
        "name": "density",
        "type": "number",
        "value": "1"
      },
      {
        "name": "opacity",
        "type": "number",
        "value": "1"
      },
      {
        "name": "palette",
        "type": "optional",
        "value": "Final-frame grade"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "No owned binary assets"
      }
    ],
    "controls": [
      {
        "kind": "choice",
        "key": "mode",
        "label": "Mode",
        "default": "dark",
        "options": [
          {
            "value": "dark",
            "label": "Dark"
          },
          {
            "value": "light",
            "label": "Light"
          }
        ]
      },
      {
        "key": "speed",
        "label": "Speed",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "size",
        "label": "Size",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "length",
        "label": "Length",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "density",
        "label": "Density",
        "min": 0.25,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "min": 0.05,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "hue",
        "label": "Hue",
        "min": -180,
        "max": 180,
        "step": 1,
        "digits": 0,
        "default": 0
      },
      {
        "key": "saturation",
        "label": "Saturation",
        "min": 0,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "min": 0.35,
        "max": 1.65,
        "step": 0.01,
        "digits": 2,
        "default": 1
      }
    ]
  }, component: CommunityRenderer103 },
{ ...{
    "id": "connectivity-graph",
    "variantOf": "constellation-field",
    "tags": [
      "canvas",
      "canvas2d",
      "graph",
      "network",
      "nodes",
      "links",
      "light mode",
      "background",
      "data visualization",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Connectivity Graph",
    "thumbnail": "https://threeui.com/thumbnails/connectivity-graph.jpg",
    "description": "A light-mode connectivity graph canvas with animated node links.",
    "runtime": "Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 98592824dd11",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/connectivity-graph.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 isolated source pass",
    "interaction": "Customizable speed, size, length, density, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "ConnectivityGraph",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact Neuform HTML"
      },
      {
        "name": "focus",
        "type": "host",
        "value": "Effect-only sandbox"
      },
      {
        "name": "mode",
        "type": "optional",
        "value": "dark | light"
      },
      {
        "name": "speed",
        "type": "number",
        "value": "1"
      },
      {
        "name": "size",
        "type": "number",
        "value": "1"
      },
      {
        "name": "length",
        "type": "number",
        "value": "1"
      },
      {
        "name": "density",
        "type": "number",
        "value": "1"
      },
      {
        "name": "opacity",
        "type": "number",
        "value": "1"
      },
      {
        "name": "palette",
        "type": "optional",
        "value": "Final-frame grade"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "No owned binary assets"
      }
    ],
    "controls": [
      {
        "kind": "choice",
        "key": "mode",
        "label": "Mode",
        "default": "light",
        "options": [
          {
            "value": "dark",
            "label": "Dark"
          },
          {
            "value": "light",
            "label": "Light"
          }
        ]
      },
      {
        "key": "speed",
        "label": "Speed",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "size",
        "label": "Size",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 0.35
      },
      {
        "key": "length",
        "label": "Length",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1.5
      },
      {
        "key": "density",
        "label": "Density",
        "min": 0.25,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "min": 0.05,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "hue",
        "label": "Hue",
        "min": -180,
        "max": 180,
        "step": 1,
        "digits": 0,
        "default": 0
      },
      {
        "key": "saturation",
        "label": "Saturation",
        "min": 0,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "brightness",
        "label": "Brightness",
        "min": 0.35,
        "max": 1.65,
        "step": 0.01,
        "digits": 2,
        "default": 1
      }
    ]
  }, component: CommunityRenderer104 }
];
