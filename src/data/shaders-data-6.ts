import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer15, CommunityRenderer16 } from "./shaders-lazy";

export const READY_SHADERS_6: readonly ReadyShader[] = [
{ ...{
    "id": "flow-field",
    "variantOf": "portal-field",
    "tags": [
      "canvas",
      "canvas2d",
      "flow field",
      "simplex noise",
      "particles",
      "particle trails",
      "amber",
      "coral",
      "gold",
      "pointer",
      "interactive",
      "dark",
      "background",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Flow Field",
    "thumbnail": "https://threeui.com/thumbnails/flow-field.jpg",
    "description": "A warm Canvas 2D flow field with 2,500 simplex-driven amber, gold, and coral particle trails plus pointer repulsion.",
    "runtime": "Canvas 2D",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 78eaf8ce3431",
    "sourceFiles": [
      "flow-field.html — complete authored Canvas 2D renderer",
      "src/shaders/neuform-isolated/sources/flow-field.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 Canvas 2D particle-trail pass",
    "interaction": "Pointer repulsion plus customizable motion, scale, density, opacity, and palette",
    "asset": "Embedded deterministic simplex-noise implementation; no external assets",
    "assetCount": 0,
    "importName": "FlowField",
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
  }, component: CommunityRenderer15 },
{ ...{
    "id": "elements",
    "tags": [
      "webgl2",
      "webgl",
      "glsl",
      "shader",
      "canvas",
      "canvas2d",
      "background",
      "elements",
      "elemental",
      "water",
      "lightning",
      "fire",
      "flame",
      "condensation",
      "tree",
      "generative",
      "branches",
      "ripples",
      "refraction",
      "electric",
      "embers",
      "particles",
      "logo",
      "mark",
      "pointer",
      "interactive",
      "variants"
    ],
    "category": "Backgrounds",
    "label": "Elements",
    "thumbnail": "https://threeui.com/thumbnails/elements.jpg",
    "description": "Water, lightning, fire, condensation, and a painterly generative tree collected as one elemental family across WebGL2 and Canvas 2D.",
    "runtime": "Raw WebGL2 + Canvas 2D",
    "origin": "Elemental Marks + HTML Pages + Neuform export",
    "sourceCommit": "SHA-256 7a6871fe99fa",
    "sourceFiles": [
      "elemental-marks.html — complete water, lightning, and fire source",
      "src/shaders/elements/sources/elemental-marks.html",
      "src/shaders/elements/ElementsBackground.tsx",
      "src/shaders/elements/ElementsCollection.tsx",
      "generative-tree.html — complete authored Canvas 2D renderer",
      "src/shaders/elements/sources/generative-tree.html",
      "src/shaders/elements/GenerativeTree.tsx",
      "src/shaders/condensation/condensationRenderer.ts",
      "src/shaders/condensation/CondensationBackground.tsx"
    ],
    "passes": "1 selected composition — up to 3 WebGL2 passes or 1 Canvas 2D pass",
    "interaction": "Variant selection, pointer-reactive marks and tree wind, speed, scale, particles, palette, and opacity",
    "asset": "Three embedded vector brand paths; no external binary assets",
    "assetCount": 0,
    "importName": "ElementsCollection",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Sandboxed WebGL2 or Canvas 2D"
      },
      {
        "name": "variants",
        "type": "fixed",
        "value": "Water + Lightning + Fire + Condensation + Generative Tree"
      },
      {
        "name": "source",
        "type": "fixed",
        "value": "Complete authored Elemental Marks + Generative Tree documents"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "Three vector mark paths; no external tree assets"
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
        "label": "Mark size",
        "min": 0.65,
        "max": 1.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "particleAmount",
        "label": "Particles",
        "min": 0,
        "max": 2,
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
        "max": 1.8,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "min": 0.1,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 1
      }
    ],
    "variants": [
      {
        "id": "elemental-water",
        "label": "Water",
        "description": "A refracted OpenAI mark beneath pointer-driven circular ripples, cyan depth, and soft suspended particles.",
        "thumbnail": "https://threeui.com/thumbnails/elemental-water.jpg",
        "preview": "https://threeui.com/previews/elemental-water.webm",
        "props": {
          "variant": "water"
        }
      },
      {
        "id": "elemental-lightning",
        "label": "Lightning",
        "description": "Violet fBm arcs crawl around the Anthropic contour while pointer proximity pulls the storm closer.",
        "thumbnail": "https://threeui.com/thumbnails/elemental-lightning.jpg",
        "preview": "https://threeui.com/previews/elemental-lightning.webm",
        "props": {
          "variant": "lightning"
        }
      },
      {
        "id": "elemental-flame",
        "label": "Fire",
        "description": "Noise-driven flame ribbons and rising embers lick upward from the Claude mark edge.",
        "thumbnail": "https://threeui.com/thumbnails/elemental-flame.jpg",
        "preview": "https://threeui.com/previews/elemental-flame.webm",
        "props": {
          "variant": "fire"
        }
      },
      {
        "id": "condensation",
        "label": "Condensation",
        "description": "Transparent droplets grow, merge, fall, and resolve into soft water splash rings.",
        "thumbnail": "https://threeui.com/thumbnails/condensation.jpg",
        "preview": "https://threeui.com/previews/condensation.webm",
        "props": {
          "variant": "condensation"
        },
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
            "key": "dropAmount",
            "label": "Drops",
            "min": 0.25,
            "max": 2,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "opacity",
            "label": "Opacity",
            "min": 0.1,
            "max": 1,
            "step": 0.01,
            "digits": 2,
            "default": 1
          }
        ]
      },
      {
        "id": "generative-tree",
        "label": "Generative Tree",
        "description": "A painterly branching tree grows from warm sienna to golden tips, sways with pointer wind, and sheds soft ambient motes.",
        "thumbnail": "https://threeui.com/thumbnails/generative-tree.jpg",
        "preview": "https://threeui.com/previews/generative-tree.webm",
        "props": {
          "variant": "generative-tree"
        },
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
            "label": "Tree size",
            "min": 0.65,
            "max": 1.5,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "particleAmount",
            "label": "Particles",
            "min": 0,
            "max": 2,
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
            "max": 1.8,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "opacity",
            "label": "Opacity",
            "min": 0.1,
            "max": 1,
            "step": 0.01,
            "digits": 2,
            "default": 1
          }
        ]
      }
    ]
  }, component: CommunityRenderer16 }
];
