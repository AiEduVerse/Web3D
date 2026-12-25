import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer99, CommunityRenderer100, CommunityRenderer101 } from "./shaders-lazy";

export const READY_SHADERS_30: readonly ReadyShader[] = [
{ ...{
    "id": "amber-halftone",
    "variantOf": "predictive-arc",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "particles",
      "halftone",
      "points",
      "amber",
      "gradient",
      "plane",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Amber Halftone",
    "thumbnail": "https://threeui.com/thumbnails/amber-halftone.jpg",
    "description": "An animated amber-to-white halftone point field on a dark plane.",
    "runtime": "Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 3d9ebb64a15a",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/amber-halftone.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 isolated source pass",
    "interaction": "Customizable speed, size, length, density, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "AmberHalftone",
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
  }, component: CommunityRenderer99 },
{ ...{
    "id": "diagnostics-panel",
    "tags": [
      "canvas",
      "canvas2d",
      "ui",
      "dashboard",
      "diagnostics",
      "diagrams",
      "layers",
      "nodes",
      "cube",
      "mesh",
      "illustration"
    ],
    "category": "UI Elements",
    "label": "Diagnostics Panel",
    "thumbnail": "https://threeui.com/thumbnails/diagnostics-panel.jpg",
    "description": "Three diagnostic illustration variants — layered planes, node cubes, and a flowing mesh — each isolated without page chrome or copy.",
    "runtime": "Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 6d05694bf006",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/diagnostics-panel.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 active isolated Canvas 2D illustration",
    "interaction": "Variant selection plus customizable speed, size, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "DiagnosticsPanel",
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
        "id": "layers",
        "label": "Layered Planes",
        "description": "Five floating isometric planes with a highlighted top layer and a cropped scan-line core.",
        "thumbnail": "https://threeui.com/thumbnails/diagnostics-panel.jpg",
        "preview": "https://threeui.com/previews/diagnostics-panel.webm",
        "props": {
          "variant": "layers"
        }
      },
      {
        "id": "nodes",
        "label": "Node Cubes",
        "description": "Five synchronized wireframe cubes forming a softly animated diagnostic node cluster.",
        "thumbnail": "https://threeui.com/thumbnails/diagnostics-panel-nodes.jpg",
        "preview": "https://threeui.com/previews/diagnostics-panel-nodes.webm",
        "props": {
          "variant": "nodes"
        }
      },
      {
        "id": "flow",
        "label": "Flowing Mesh",
        "description": "An isometric wire mesh that continuously ripples around a focused central peak.",
        "thumbnail": "https://threeui.com/thumbnails/diagnostics-panel-flow.jpg",
        "preview": "https://threeui.com/previews/diagnostics-panel-flow.webm",
        "props": {
          "variant": "flow"
        }
      }
    ]
  }, component: CommunityRenderer100 },
{ ...{
    "id": "skeuomorphic-toggle",
    "tags": [
      "css",
      "dom",
      "ui",
      "toggle",
      "switch",
      "skeuomorphic",
      "light mode",
      "dark mode",
      "interactive",
      "control"
    ],
    "category": "UI Elements",
    "label": "Skeuomorphic Toggle",
    "thumbnail": "https://threeui.com/thumbnails/skeuomorphic-toggle.jpg",
    "description": "A tactile skeuomorphic toggle with a sliding on/off thumb that automatically matches light and dark appearances, isolated without the surrounding card.",
    "runtime": "DOM/CSS",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 3e19e7fec9ac",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/skeuomorphic-toggle.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 isolated source pass",
    "interaction": "Automatic site/system appearance with explicit light and dark overrides, plus customizable size, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "SkeuomorphicToggle",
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
        "value": "auto | dark | light"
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
        "default": "auto",
        "options": [
          {
            "value": "auto",
            "label": "Auto"
          },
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
        "key": "size",
        "label": "Size",
        "min": 0.35,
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
  }, component: CommunityRenderer101 }
];
