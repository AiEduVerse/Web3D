import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer17, CommunityRenderer18, CommunityRenderer19 } from "./shaders-lazy";

export const READY_SHADERS_7: readonly ReadyShader[] = [
{ ...{
    "id": "elemental-water",
    "variantOf": "elements",
    "tags": [
      "webgl2",
      "webgl",
      "glsl",
      "shader",
      "background",
      "elements",
      "water",
      "liquid",
      "ripples",
      "refraction",
      "caustic",
      "blue",
      "cyan",
      "logo",
      "openai",
      "pointer",
      "interactive"
    ],
    "category": "Backgrounds",
    "label": "Water Element",
    "thumbnail": "https://threeui.com/thumbnails/elemental-water.jpg",
    "description": "A refracted OpenAI mark beneath pointer-driven circular ripples, cyan depth, and soft suspended particles.",
    "runtime": "Raw WebGL2",
    "origin": "Elemental Marks",
    "sourceCommit": "SHA-256 7a6871fe99fa",
    "sourceFiles": [
      "elemental-marks.html — water panel",
      "src/shaders/elements/sources/elemental-marks.html",
      "src/shaders/elements/ElementsBackground.tsx"
    ],
    "passes": "3 — ping-pong wave simulation, refracted mark, and contour particles",
    "interaction": "Pointer ripples plus customizable speed, mark size, particles, palette, and opacity",
    "asset": "Embedded OpenAI vector path",
    "assetCount": 0,
    "importName": "ElementsBackground",
    "contract": [
      {
        "name": "variant",
        "type": "fixed",
        "value": "water"
      },
      {
        "name": "renderer",
        "type": "host",
        "value": "Sandboxed raw WebGL2"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "OpenAI vector path"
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
    ]
  }, component: CommunityRenderer17 },
{ ...{
    "id": "elemental-lightning",
    "variantOf": "elements",
    "tags": [
      "webgl2",
      "webgl",
      "glsl",
      "shader",
      "background",
      "elements",
      "lightning",
      "electric",
      "storm",
      "arcs",
      "contour",
      "violet",
      "logo",
      "anthropic",
      "pointer",
      "interactive"
    ],
    "category": "Backgrounds",
    "label": "Lightning Element",
    "thumbnail": "https://threeui.com/thumbnails/elemental-lightning.jpg",
    "description": "Violet fBm arcs crawl around the Anthropic contour while pointer proximity pulls the storm closer.",
    "runtime": "Raw WebGL2",
    "origin": "Elemental Marks",
    "sourceCommit": "SHA-256 7a6871fe99fa",
    "sourceFiles": [
      "elemental-marks.html — lightning panel",
      "src/shaders/elements/sources/elemental-marks.html",
      "src/shaders/elements/ElementsBackground.tsx"
    ],
    "passes": "2 — contour lightning shader and additive sparks",
    "interaction": "Pointer storm proximity plus customizable speed, mark size, particles, palette, and opacity",
    "asset": "Embedded Anthropic vector path",
    "assetCount": 0,
    "importName": "ElementsBackground",
    "contract": [
      {
        "name": "variant",
        "type": "fixed",
        "value": "lightning"
      },
      {
        "name": "renderer",
        "type": "host",
        "value": "Sandboxed raw WebGL2"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "Anthropic vector path"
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
    ]
  }, component: CommunityRenderer17 },
{ ...{
    "id": "elemental-flame",
    "variantOf": "elements",
    "tags": [
      "webgl2",
      "webgl",
      "glsl",
      "shader",
      "background",
      "elements",
      "fire",
      "flame",
      "embers",
      "heat",
      "orange",
      "logo",
      "claude",
      "pointer",
      "interactive"
    ],
    "category": "Backgrounds",
    "label": "Fire Element",
    "thumbnail": "https://threeui.com/thumbnails/elemental-flame.jpg",
    "description": "Noise-driven flame ribbons and rising embers lick upward from the Claude mark edge.",
    "runtime": "Raw WebGL2",
    "origin": "Elemental Marks",
    "sourceCommit": "SHA-256 7a6871fe99fa",
    "sourceFiles": [
      "elemental-marks.html — fire panel",
      "src/shaders/elements/sources/elemental-marks.html",
      "src/shaders/elements/ElementsBackground.tsx"
    ],
    "passes": "2 — edge-flame shader and additive ember field",
    "interaction": "Pointer stoke and wind plus customizable speed, mark size, particles, palette, and opacity",
    "asset": "Embedded Claude vector path",
    "assetCount": 0,
    "importName": "ElementsBackground",
    "contract": [
      {
        "name": "variant",
        "type": "fixed",
        "value": "fire"
      },
      {
        "name": "renderer",
        "type": "host",
        "value": "Sandboxed raw WebGL2"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "Claude vector path"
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
    ]
  }, component: CommunityRenderer17 },
{ ...{
    "id": "condensation",
    "variantOf": "elements",
    "tags": [
      "canvas",
      "canvas2d",
      "background",
      "elements",
      "elemental",
      "condensation",
      "droplets",
      "bubbles",
      "water",
      "splash",
      "rain",
      "transparent",
      "particles",
      "physics",
      "variants"
    ],
    "category": "Backgrounds",
    "label": "Condensation",
    "thumbnail": "https://threeui.com/thumbnails/condensation.jpg",
    "description": "A transparent field of growing condensation bubbles that merge, fall, and resolve into soft water splash rings.",
    "runtime": "Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 9c831fa0203c",
    "sourceFiles": [
      "AetherGrid-Atmospheric-Vapor-Harvest-Array.html — condensation canvas",
      "src/shaders/condensation/condensationRenderer.ts",
      "src/shaders/condensation/CondensationBackground.tsx"
    ],
    "passes": "1 transparent Canvas 2D water pass",
    "interaction": "Customizable speed, bubble density, and opacity",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "CondensationBackground",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Canvas 2D"
      },
      {
        "name": "drops",
        "type": "adaptive",
        "value": "80–240 authored density"
      },
      {
        "name": "background",
        "type": "fixed",
        "value": "Transparent"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "None"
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
  }, component: CommunityRenderer18 },
{ ...{
    "id": "generative-tree",
    "variantOf": "elements",
    "tags": [
      "canvas",
      "canvas2d",
      "background",
      "elements",
      "elemental",
      "generative",
      "tree",
      "branches",
      "recursive",
      "growth",
      "sienna",
      "amber",
      "gold",
      "particles",
      "pointer",
      "wind",
      "shake",
      "interactive",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Generative Tree",
    "thumbnail": "https://threeui.com/thumbnails/generative-tree.jpg",
    "description": "A painterly branching tree grows from warm sienna to golden tips, sways with pointer wind, and sheds soft ambient motes.",
    "runtime": "Canvas 2D",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 8ea51733bddf",
    "sourceFiles": [
      "generative-tree.html — complete authored Canvas 2D renderer",
      "src/shaders/elements/sources/generative-tree.html",
      "src/shaders/elements/GenerativeTree.tsx"
    ],
    "passes": "1 Canvas 2D painterly tree and particle pass",
    "interaction": "Pointer wind, click or touch shake, automatic regrowth, and customizable motion, scale, particles, palette, and opacity",
    "asset": "Procedural pre-rendered particle sprite; no external assets",
    "assetCount": 0,
    "importName": "GenerativeTree",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Sandboxed Canvas 2D"
      },
      {
        "name": "depth",
        "type": "fixed",
        "value": "10 recursive levels"
      },
      {
        "name": "cycle",
        "type": "fixed",
        "value": "Grow + hold + fade + regrow"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "None"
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
  }, component: CommunityRenderer19 }
];
