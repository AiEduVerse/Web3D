import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer11, CommunityRenderer12, CommunityRenderer13, CommunityRenderer14 } from "./shaders-lazy";

export const READY_SHADERS_5: readonly ReadyShader[] = [
{ ...{
    "id": "hypnotic-loops",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "canvas",
      "canvas2d",
      "generative",
      "loops",
      "radial",
      "bloom",
      "particles",
      "dots",
      "lines",
      "rays",
      "typography",
      "type",
      "orange",
      "coral",
      "amber",
      "sunset",
      "morphing",
      "variants"
    ],
    "category": "Backgrounds",
    "label": "Hypnotic Loops",
    "thumbnail": "https://threeui.com/thumbnails/hypnotic-loops.jpg",
    "description": "Four supersampled loop studies—Lines, Dots, Rays, and Type—folded across a centered surface in an orange-to-sunset palette.",
    "runtime": "Raw WebGL + Canvas 2D",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 194f67d0a375",
    "sourceFiles": [
      "hypnotic-loops.html — complete self-contained WebGL composition",
      "src/shaders/hypnotic-loops/hypnotic-loops.html",
      "src/shaders/hypnotic-loops/HypnoticLoops.tsx"
    ],
    "passes": "7 — scene, brightness, four separable blur passes, composite",
    "interaction": "Live shape deformation with four authored pattern modes, custom background color, and reduced-motion support",
    "asset": "One exact self-contained authored HTML scene; no external assets",
    "assetCount": 1,
    "importName": "HypnoticLoops",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Raw WebGL + Canvas 2D"
      },
      {
        "name": "mesh",
        "type": "fixed",
        "value": "63,571 polar vertices"
      },
      {
        "name": "patterns",
        "type": "variant",
        "value": "Lines | Dots | Rays | Type"
      },
      {
        "name": "palette",
        "type": "controlled",
        "value": "Orange + Sunset"
      },
      {
        "name": "passes",
        "type": "fixed",
        "value": "7"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Visibility + reduced motion"
      }
    ],
    "controls": [
      {
        "key": "shape",
        "label": "Shape",
        "min": 0,
        "max": 1.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      }
    ],
    "variants": [
      {
        "id": "lines",
        "label": "Lines",
        "description": "The original concentric line field on a vivid solar-orange ground.",
        "thumbnail": "https://threeui.com/thumbnails/hypnotic-loops.jpg",
        "preview": "https://threeui.com/previews/hypnotic-loops-lines.mp4",
        "props": {
          "variant": "lines"
        }
      },
      {
        "id": "dots",
        "label": "Dots",
        "description": "The original polar dot lattice on a warm coral-sunset ground.",
        "thumbnail": "https://threeui.com/thumbnails/hypnotic-loops-dots.jpg",
        "preview": "https://threeui.com/previews/hypnotic-loops-dots.mp4",
        "props": {
          "variant": "dots"
        }
      },
      {
        "id": "rays",
        "label": "Rays",
        "description": "The original six-ray cutout on an amber-orange ground.",
        "thumbnail": "https://threeui.com/thumbnails/hypnotic-loops-rays.jpg",
        "preview": "https://threeui.com/previews/hypnotic-loops-rays.mp4",
        "props": {
          "variant": "rays"
        }
      },
      {
        "id": "type",
        "label": "Type",
        "description": "The original repeating EXPERIMENT bands on a deep sunset-red ground.",
        "thumbnail": "https://threeui.com/thumbnails/hypnotic-loops-type.jpg",
        "preview": "https://threeui.com/previews/hypnotic-loops-type.mp4",
        "props": {
          "variant": "type"
        }
      }
    ]
  }, component: CommunityRenderer11 },
{ ...{
    "id": "at-the-horizon",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "canvas",
      "canvas2d",
      "silhouette",
      "portrait",
      "flow field",
      "monochrome",
      "grain",
      "rain",
      "water",
      "cinematic"
    ],
    "category": "Backgrounds",
    "label": "Noise Flow",
    "thumbnail": "https://threeui.com/thumbnails/at-the-horizon.jpg",
    "description": "A traced encounter between a luminous figure and a vast dissolving profile, rendered entirely in directional threshold grain.",
    "runtime": "Raw WebGL + Canvas 2D",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 50c021b04f83",
    "sourceFiles": [
      "at-the-horizon-we-meet.html — complete self-contained procedural plate and animated threshold dither",
      "src/shaders/at-the-horizon/at-the-horizon-we-meet.html",
      "src/shaders/at-the-horizon/AtTheHorizon.tsx"
    ],
    "passes": "2 — Canvas 2D plate bake + animated WebGL threshold-dither composite",
    "interaction": "Responsive uncropped fit, 25 FPS grain drift, reduced-motion still frame, and visibility-aware preview lifecycle",
    "asset": "Embedded flow and density fields plus traced vector silhouettes; no external assets",
    "assetCount": 0,
    "importName": "AtTheHorizon",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Raw WebGL + Canvas 2D"
      },
      {
        "name": "plate",
        "type": "fixed",
        "value": "Authored figure and portrait"
      },
      {
        "name": "grain",
        "type": "fixed",
        "value": "Directional threshold dither"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "25 FPS | reduced-motion still"
      },
      {
        "name": "layout",
        "type": "responsive",
        "value": "Uncropped square center fit"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "Base64 fields + vector traces"
      }
    ]
  }, component: CommunityRenderer12 },
{ ...{
    "id": "stream-convergence",
    "variantOf": "portal-field",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "background",
      "waves",
      "wavefront",
      "fluid",
      "chromatic",
      "violet",
      "vignette"
    ],
    "category": "Backgrounds",
    "label": "Stream Convergence",
    "thumbnail": "https://threeui.com/thumbnails/stream-convergence.jpg",
    "description": "Three chromatically separated violet wavefronts crossing a rotated fluid field with the exact authored vignette.",
    "runtime": "Raw WebGL",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 f56c9d3d680d",
    "sourceFiles": [
      "Asynchronous-Stream-Convergence (1).html — shader background",
      "src/shaders/stream-convergence/streamConvergenceShaders.ts",
      "src/shaders/stream-convergence/StreamConvergenceBackground.tsx"
    ],
    "passes": "1 raw WebGL fullscreen shader pass",
    "interaction": "Customizable motion, fidelity, palette, scale, brightness, and opacity",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "StreamConvergenceBackground",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Raw WebGL adapter"
      },
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact authored GLSL"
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
        "key": "fidelity",
        "label": "Fidelity",
        "min": 0,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 0.5
      },
      {
        "key": "scale",
        "label": "Scale",
        "min": 0.7,
        "max": 1.4,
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
        "min": 0.4,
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
  }, component: CommunityRenderer13 },
{ ...{
    "id": "bell-field",
    "variantOf": "portal-field",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "canvas",
      "canvas2d",
      "chladni",
      "cymatics",
      "metal",
      "nodal",
      "rings",
      "particles",
      "embers",
      "pointer"
    ],
    "category": "Backgrounds",
    "label": "Bell Field",
    "thumbnail": "https://threeui.com/thumbnails/bell-field.jpg",
    "description": "A Chladni-inspired bell-mode field with authored nodal metal patterns, automatic strike rings, pointer drift, and rising foundry embers.",
    "runtime": "Raw WebGL + Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 b56d6a6a51f2",
    "sourceFiles": [
      "AURA-The-Frequency-of-Light.html — bell-mode and ember backgrounds",
      "src/shaders/bell-field/bellFieldShaders.ts",
      "src/shaders/bell-field/BellFieldBackground.tsx"
    ],
    "passes": "2 — raw WebGL bell field + Canvas 2D ember composite",
    "interaction": "Pointer modes, click or timed strikes, and customizable hue and ember field",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "BellFieldBackground",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Raw WebGL + Canvas 2D"
      },
      {
        "name": "embers",
        "type": "fixed",
        "value": "58 authored seeds"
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
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "pointerAmount",
        "label": "Pointer",
        "min": 0,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "strikeDuration",
        "label": "Strike",
        "min": 600,
        "max": 5000,
        "step": 50,
        "digits": 0,
        "default": 2400
      },
      {
        "key": "emberAmount",
        "label": "Embers",
        "min": 0,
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
        "min": 0.4,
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
  }, component: CommunityRenderer14 }
];
