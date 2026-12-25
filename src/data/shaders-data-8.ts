import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer20, CommunityRenderer21, CommunityRenderer22 } from "./shaders-lazy";

export const READY_SHADERS_8: readonly ReadyShader[] = [
{ ...{
    "id": "ribbon-field",
    "variantOf": "predictive-arc",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "background",
      "ribbons",
      "waves",
      "dot matrix",
      "cyan",
      "indigo",
      "purple",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Ribbon Field",
    "thumbnail": "https://threeui.com/thumbnails/ribbon-field.jpg",
    "description": "An exact cyan, indigo, and purple WebGL ribbon field resolved through an animated seven-pixel dot matrix.",
    "runtime": "Raw WebGL",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 1367c970ac4a",
    "sourceFiles": [
      "Axiom-Technology-That-Powers.html — WebGL light field",
      "src/shaders/ribbon-field/ribbonFieldShaders.ts",
      "src/shaders/ribbon-field/RibbonFieldBackground.tsx"
    ],
    "passes": "1 raw WebGL ribbon and dot-field pass",
    "interaction": "Smoothed pointer drift plus customizable motion, palette, and contrast",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "RibbonFieldBackground",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Raw WebGL"
      },
      {
        "name": "grid",
        "type": "fixed",
        "value": "7 px authored dot matrix"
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
        "key": "pointerAmount",
        "label": "Pointer",
        "min": 0,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "smoothing",
        "label": "Smoothing",
        "min": 0.005,
        "max": 0.15,
        "step": 0.005,
        "digits": 3,
        "default": 0.035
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
  }, component: CommunityRenderer20 },
{ ...{
    "id": "typography-vortex",
    "tags": [
      "canvas",
      "canvas2d",
      "typography",
      "text",
      "vortex",
      "glyphs",
      "rings",
      "particles",
      "pointer",
      "click",
      "interactive",
      "light mode",
      "dark mode"
    ],
    "category": "Text Animation",
    "label": "Typography Vortex",
    "thumbnail": "https://threeui.com/thumbnails/typography-vortex.jpg",
    "description": "Sable’s complete rotating typography vortex with crisp prerendered rings, drifting glyphs, pointer dissolution, particle dust, and click suction — with dark and light surfaces.",
    "runtime": "Canvas 2D",
    "origin": "Sable V1",
    "sourceCommit": "5a736cd3c1f6f19802f61ebb10e1701b9f7aa26e",
    "sourceFiles": [
      "ascii-page-transition-v1.html — exact right-side typography vortex",
      "src/shaders/typography-vortex/typographyVortexRenderer.ts",
      "src/shaders/typography-vortex/TypographyVortexCanvas.tsx",
      "src/shaders/fonts/fragment-mono.woff2"
    ],
    "passes": "2 Canvas 2D passes — text layer + particle composite",
    "interaction": "Mode, pointer dissolve, ambient dust, click suction, responsive rings, and reduced motion",
    "asset": "Exact embedded Fragment Mono font extracted from the authored source",
    "assetCount": 1,
    "importName": "TypographyVortexCanvas",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Canvas 2D"
      },
      {
        "name": "mode",
        "type": "optional",
        "value": "dark | light"
      },
      {
        "name": "rings",
        "type": "seeded",
        "value": "1.21 growth"
      },
      {
        "name": "interaction",
        "type": "pointer",
        "value": "Dissolve + suction"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 2"
      },
      {
        "name": "asset",
        "type": "owned",
        "value": "Fragment Mono"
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
        "key": "ringGrowth",
        "label": "Ring growth",
        "min": 1.1,
        "max": 1.4,
        "step": 0.01,
        "digits": 2,
        "default": 1.21
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "min": 0.2,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "dissolveRadius",
        "label": "Dissolve radius",
        "min": 0.5,
        "max": 1.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "particleAmount",
        "label": "Particles",
        "min": 0.1,
        "max": 2,
        "step": 0.05,
        "digits": 2,
        "default": 1
      },
      {
        "key": "suctionDuration",
        "label": "Suction",
        "min": 300,
        "max": 1600,
        "step": 20,
        "digits": 0,
        "default": 920
      }
    ]
  }, component: CommunityRenderer21 },
{ ...{
    "id": "semantic-bloom",
    "tags": [
      "canvas",
      "canvas2d",
      "css",
      "dom",
      "typography",
      "text animation",
      "wordmark",
      "codex",
      "organic",
      "semantic",
      "liquid",
      "gooey",
      "particles",
      "network",
      "pointer",
      "interactive",
      "light mode",
      "dark mode",
      "custom text"
    ],
    "category": "Text Animation",
    "label": "Semantic Bloom",
    "thumbnail": "https://threeui.com/thumbnails/semantic-bloom.jpg",
    "description": "A customizable Codex wordmark that draws a viscous particle organism toward its letters, illuminating the text as the network searches and reconnects.",
    "runtime": "Canvas 2D + DOM/CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 0e48ec9ed2c3",
    "sourceFiles": [
      "design-f0ebbe02-7d8a-41fd-9041-a1124185c27b.html — complete Organic Semantic Explorer source",
      "src/shaders/semantic-bloom/sources/design-f0ebbe02-7d8a-41fd-9041-a1124185c27b.html",
      "src/shaders/semantic-bloom/SemanticBloom.tsx"
    ],
    "passes": "1 filtered Canvas 2D particle network over a DOM wordmark",
    "interaction": "Pointer attraction, live text and size controls, synchronized light/dark mode, visibility pausing, and reduced-motion still frame",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "SemanticBloom",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact owner-selected HTML"
      },
      {
        "name": "focus",
        "type": "host",
        "value": "Centered semantic wordmark"
      },
      {
        "name": "text",
        "type": "optional",
        "value": "Codex"
      },
      {
        "name": "mode",
        "type": "optional",
        "value": "dark | light"
      },
      {
        "name": "size",
        "type": "optional",
        "value": "0.55–1.6"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Pointer + reduced-motion still"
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
        "kind": "text",
        "key": "text",
        "label": "Text",
        "default": "Codex",
        "maxLength": 72,
        "placeholder": "Codex"
      },
      {
        "key": "size",
        "label": "Text size",
        "min": 0.55,
        "max": 1.6,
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
  }, component: CommunityRenderer22 }
];
