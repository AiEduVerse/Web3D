import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer5, CommunityRenderer6, CommunityRenderer7 } from "./shaders-lazy";

export const READY_SHADERS_3: readonly ReadyShader[] = [
{ ...{
    "id": "meng-to-sketchbook-landing-page",
    "tags": [
      "landing page",
      "full html",
      "website",
      "meng to",
      "portfolio",
      "personal",
      "sketchbook",
      "singapore",
      "illustration",
      "editorial",
      "paper",
      "botanical",
      "page turn",
      "page curl",
      "magnifier",
      "zoom",
      "drag",
      "pointer tilt",
      "typography",
      "instrument serif",
      "newsreader",
      "local assets",
      "light mode",
      "pointer",
      "scroll",
      "keyboard",
      "interactive",
      "responsive"
    ],
    "category": "Landing Pages",
    "label": "Sketchbook",
    "thumbnail": "https://threeui.com/thumbnails/meng-to-sketchbook-landing-page.jpg",
    "description": "A tactile personal portfolio built as a Singapore sketchbook, with nine illustrated plates, curled page turns, a draggable magnifying glass, zoom controls, a botanical paper atmosphere, and an editorial index.",
    "runtime": "Full HTML + DOM/CSS + JavaScript",
    "origin": "Owner-supplied HTML Pages source",
    "sourceCommit": "SHA-256 e0330548b1ac",
    "sourceFiles": [
      "src/shaders/landing-pages/LandingPages.tsx",
      "public/landing-pages/meng-to-sketchbook.html — byte-exact complete page",
      "public/landing-pages/meng-to-sketchbook/ — 17 local image and font assets"
    ],
    "passes": "1 sandboxed full-document renderer",
    "interaction": "Original page turns, pointer tilt, draggable magnifier, zoom controls, navigation, scroll, keyboard, and responsive layout",
    "asset": "Fourteen local paper, botanical, and Singapore illustration images plus three local variable and display fonts",
    "assetCount": 17,
    "importName": "MengToSketchbookLandingPage",
    "contract": [
      {
        "name": "document",
        "type": "fixed",
        "value": "Complete original meng-to-sketchbook.html, byte-for-byte"
      },
      {
        "name": "sourceUrl",
        "type": "fixed",
        "value": "/landing-pages/meng-to-sketchbook.html"
      },
      {
        "name": "layout",
        "type": "responsive",
        "value": "Original full landing page inside the preview frame"
      },
      {
        "name": "interaction",
        "type": "original",
        "value": "Page turns + magnifier drag + zoom + pointer tilt + scroll + keyboard"
      },
      {
        "name": "assets",
        "type": "local",
        "value": "17 packaged files in public/landing-pages/meng-to-sketchbook/; no network request"
      }
    ]
  }, component: CommunityRenderer5 },
{ ...{
    "id": "predictive-arc",
    "tags": [
      "canvas",
      "canvas2d",
      "webgl",
      "threejs",
      "three.js",
      "glsl",
      "shader",
      "background",
      "pixels",
      "pixel art",
      "pixel grid",
      "arch",
      "horizon",
      "violet",
      "emerald",
      "glow",
      "signals",
      "particles",
      "network",
      "pulses",
      "override grid",
      "telemetry",
      "orange",
      "ribbon",
      "waves",
      "dot matrix",
      "cyan",
      "indigo",
      "purple",
      "void",
      "transparent",
      "halftone",
      "amber",
      "dots",
      "flow field",
      "red",
      "variants",
      "light mode",
      "dark mode",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Predictive Arc",
    "thumbnail": "https://threeui.com/thumbnails/predictive-arc.jpg",
    "description": "Eight animated arc, signal, ribbon, void, and halftone scenes collected in one Canvas 2D, raw-WebGL, and Three.js family.",
    "runtime": "Canvas 2D + Raw WebGL + Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 fa86582fc870",
    "sourceFiles": [
      "Axiom---Predictive-Search-Engine (3).html — predictive arc source",
      "Axiom-Dynamic-Data-Orchestration.html — data pixel arc source",
      "src/shaders/predictive-arc/predictiveArcRenderer.ts",
      "src/shaders/data-pixel-arc/dataPixelArcRenderer.ts",
      "src/shaders/neuform-isolated/sources/signal-particles.html",
      "src/shaders/neuform-isolated/sources/override-grid.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx",
      "src/shaders/ribbon-field/RibbonFieldBackground.tsx",
      "src/shaders/ribbon-field/ribbonFieldShaders.ts",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx",
      "src/shaders/neuform-isolated/sources/void-protocol.html",
      "src/shaders/neuform-isolated/NeuformCraftEffects.tsx",
      "src/shaders/neuform-isolated/sources/nexus-unified-flow.html",
      "src/shaders/neuform-isolated/sources/amber-halftone.html",
      "src/shaders/predictive-arc/PredictiveArcCollection.tsx",
      "src/shaders/predictive-arc/PredictiveArcCanvas.tsx"
    ],
    "passes": "1 selected Canvas 2D, raw-WebGL, or Three.js field pass",
    "interaction": "Variant selection plus customizable mode, speed, color, and brightness",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "PredictiveArcCanvas",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Canvas 2D + Raw WebGL + Three.js"
      },
      {
        "name": "variants",
        "type": "fixed",
        "value": "Predictive + Data Pixel + Signal + Override + Ribbon + Void + Halftone Flow + Amber Halftone"
      },
      {
        "name": "mode",
        "type": "optional",
        "value": "dark | light"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 2"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "None"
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
        "min": 0.4,
        "max": 1.6,
        "step": 0.01,
        "digits": 2,
        "default": 1
      }
    ],
    "variants": [
      {
        "id": "predictive",
        "label": "Predictive Arc",
        "description": "The violet predictive pixel arch with a luminous animated core.",
        "thumbnail": "https://threeui.com/thumbnails/predictive-arc.jpg",
        "preview": "https://threeui.com/previews/predictive-arc.webm",
        "props": {}
      },
      {
        "id": "data-pixel",
        "label": "Data Pixel Arc",
        "description": "An emerald pixel horizon with an organic breathing band.",
        "thumbnail": "https://threeui.com/thumbnails/data-pixel-arc.jpg",
        "preview": "https://threeui.com/previews/data-pixel-arc.webm",
        "props": {
          "variant": "data-pixel"
        }
      },
      {
        "id": "signal-particles",
        "label": "Signal Particles",
        "description": "A dark signal-particle field with soft connective pulses.",
        "thumbnail": "https://threeui.com/thumbnails/signal-particles.jpg",
        "preview": "https://threeui.com/previews/signal-particles.webm",
        "props": {
          "variant": "signal-particles"
        }
      },
      {
        "id": "override-grid",
        "label": "Override Grid",
        "description": "A block-by-block override grid with telemetry-orange accents.",
        "thumbnail": "https://threeui.com/thumbnails/override-grid.jpg",
        "preview": "https://threeui.com/previews/override-grid.webm",
        "props": {
          "variant": "override-grid",
          "size": 48,
          "gap": 2
        }
      },
      {
        "id": "ribbon-field",
        "label": "Ribbon Field",
        "description": "A cyan, indigo, and purple WebGL ribbon field resolved through an animated dot matrix.",
        "thumbnail": "https://threeui.com/thumbnails/ribbon-field.jpg",
        "preview": "https://threeui.com/previews/ribbon-field.webm",
        "props": {
          "variant": "ribbon-field"
        }
      },
      {
        "id": "void-field",
        "label": "Void Field",
        "description": "A transparent raw-WebGL void field detached from its original article composition.",
        "thumbnail": "https://threeui.com/thumbnails/void-field.jpg",
        "preview": "https://threeui.com/previews/void-field.webm",
        "props": {
          "variant": "void-field"
        }
      },
      {
        "id": "halftone-flow",
        "label": "Halftone Flow",
        "description": "A red-orange raw-WebGL flow field resolved through its authored six-pixel halftone matrix.",
        "thumbnail": "https://threeui.com/thumbnails/halftone-flow.jpg",
        "preview": "https://threeui.com/previews/halftone-flow.webm",
        "props": {
          "variant": "halftone-flow"
        }
      },
      {
        "id": "amber-halftone",
        "label": "Amber Halftone",
        "description": "An animated amber-to-white Three.js point field on a dark plane.",
        "thumbnail": "https://threeui.com/thumbnails/amber-halftone.jpg",
        "preview": "https://threeui.com/previews/amber-halftone.webm",
        "props": {
          "variant": "amber-halftone"
        }
      }
    ]
  }, component: CommunityRenderer6 },
{ ...{
    "id": "liquid-form",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "ray marching",
      "raymarching",
      "3d",
      "liquid",
      "metallic",
      "reflections",
      "pointer",
      "interactive"
    ],
    "category": "Backgrounds",
    "label": "Liquid Form",
    "thumbnail": "https://threeui.com/thumbnails/liquid-form.jpg",
    "description": "A centered silver ray-marched liquid form with authored studio reflections and pointer-responsive camera drift.",
    "runtime": "Raw WebGL",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 acc0cbacb914",
    "sourceFiles": [
      "V-E-L-O-X-Quantum-Engineered.html — WebGL background",
      "src/shaders/liquid-form/liquidFormShaders.ts",
      "src/shaders/liquid-form/LiquidFormBackground.tsx"
    ],
    "passes": "1 raw WebGL ray-march pass",
    "interaction": "Smoothed pointer look-at plus customizable material, morph, and tint",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "LiquidFormBackground",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Raw WebGL"
      },
      {
        "name": "steps",
        "type": "fixed",
        "value": "70"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 1.5"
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
        "key": "morph",
        "label": "Morph",
        "min": 0,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "noiseScale",
        "label": "Noise scale",
        "min": 0.4,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "mouseAmount",
        "label": "Pointer",
        "min": 0,
        "max": 0.4,
        "step": 0.01,
        "digits": 2,
        "default": 0.15
      },
      {
        "key": "metal",
        "label": "Metal",
        "min": 0.3,
        "max": 1.8,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "camera",
        "label": "Camera",
        "min": 4,
        "max": 7,
        "step": 0.1,
        "digits": 1,
        "default": 5.5
      },
      {
        "key": "tintHue",
        "label": "Tint hue",
        "min": 0,
        "max": 360,
        "step": 1,
        "digits": 0,
        "default": 220
      },
      {
        "key": "tintAmount",
        "label": "Tint",
        "min": 0,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 0
      }
    ]
  }, component: CommunityRenderer7 }
];
