import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer8, CommunityRenderer9, CommunityRenderer10 } from "./shaders-lazy";

export const READY_SHADERS_4: readonly ReadyShader[] = [
{ ...{
    "id": "crt",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "canvas",
      "canvas2d",
      "crt",
      "terminal",
      "matrix",
      "scanlines",
      "text texture",
      "retro",
      "screen"
    ],
    "category": "Backgrounds",
    "label": "CRT",
    "thumbnail": "https://threeui.com/thumbnails/crt.jpg",
    "description": "A complete Matrix-era boot terminal rendered to an offscreen text texture and passed through the exact authored curved CRT shader.",
    "runtime": "Raw WebGL + Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 860a1eb1d4c9",
    "sourceFiles": [
      "ZION-Construct-Initialization (1).html — complete CRT background",
      "src/shaders/crt/crtRenderer.ts",
      "src/shaders/crt/crtShaders.ts",
      "src/shaders/crt/CrtBackground.tsx"
    ],
    "passes": "2 — Canvas 2D boot texture + raw WebGL CRT composite",
    "interaction": "Customizable boot speed, CRT motion, hue, brightness, and opacity",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "CrtBackground",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Raw WebGL + Canvas 2D"
      },
      {
        "name": "boot",
        "type": "fixed",
        "value": "19 authored terminal rows"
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
        "label": "CRT speed",
        "min": 0,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "typeSpeed",
        "label": "Type speed",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "motion",
        "label": "Motion",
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
  }, component: CommunityRenderer8 },
{ ...{
    "id": "energy-orb",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "canvas",
      "canvas2d",
      "3d",
      "sphere",
      "orb",
      "globe",
      "world",
      "earth",
      "constellation",
      "network",
      "nodes",
      "arcs",
      "flight paths",
      "fbm",
      "noise",
      "smoke",
      "glow",
      "stars",
      "dusk",
      "monochrome",
      "pointer",
      "drag",
      "inertia",
      "interactive",
      "animated",
      "variants"
    ],
    "category": "Backgrounds",
    "label": "Globe",
    "thumbnail": "https://threeui.com/thumbnails/energy-orb.jpg",
    "description": "The original layered FBM energy sphere with translucent rim glow and depth-aware star field.",
    "runtime": "Raw WebGL + Canvas 2D",
    "origin": "HTML Pages + Neuform export",
    "sourceCommit": "SHA-256 03b1b8e2c440 / 3de7fdcb6239 / 7a88f26e4d8",
    "sourceFiles": [
      "NXA-Decentralized-AI-Compute-Protocol (2).html — WebGL energy orb",
      "src/shaders/globe/GlobeCollection.tsx"
    ],
    "passes": "1–2 — Canvas 2D globe or Canvas 2D stars + raw WebGL energy sphere",
    "interaction": "Pointer-responsive energy sphere with visibility-aware animation and customizable motion, scale, palette, and opacity",
    "asset": "No runtime assets",
    "assetCount": 0,
    "importName": "GlobeCollection",
    "contract": [
      {
        "name": "renderer",
        "type": "fixed",
        "value": "Raw WebGL"
      },
      {
        "name": "variant",
        "type": "fixed",
        "value": "Energy Orb"
      },
      {
        "name": "interaction",
        "type": "adaptive",
        "value": "Pointer + visibility"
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
        "label": "Orb speed",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "scale",
        "label": "Orb scale",
        "min": 0.5,
        "max": 1.8,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "smokeScale",
        "label": "Smoke scale",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "smokeStrength",
        "label": "Smoke strength",
        "min": 0,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "smokeSpeed",
        "label": "Smoke speed",
        "min": 0,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "hue",
        "label": "Orb hue",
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
        "key": "glow",
        "label": "Glow",
        "min": 0,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "starDensity",
        "label": "Star density",
        "min": 0,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "starSpeed",
        "label": "Star speed",
        "min": 0,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "starSize",
        "label": "Star size",
        "min": 0.25,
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
    ],
    "variants": [
      {
        "id": "energy-orb",
        "label": "Energy Orb",
        "description": "The original layered FBM energy sphere with translucent rim glow and depth-aware star field.",
        "thumbnail": "https://threeui.com/thumbnails/energy-orb.jpg",
        "preview": "https://threeui.com/previews/energy-orb.webm",
        "props": {
          "variant": "energy-orb"
        },
        "controls": [
          {
            "key": "speed",
            "label": "Orb speed",
            "min": 0,
            "max": 3,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "scale",
            "label": "Orb scale",
            "min": 0.5,
            "max": 1.8,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "smokeScale",
            "label": "Smoke scale",
            "min": 0.35,
            "max": 2.5,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "smokeStrength",
            "label": "Smoke strength",
            "min": 0,
            "max": 2,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "smokeSpeed",
            "label": "Smoke speed",
            "min": 0,
            "max": 2.5,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "hue",
            "label": "Orb hue",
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
            "key": "glow",
            "label": "Glow",
            "min": 0,
            "max": 2,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "starDensity",
            "label": "Star density",
            "min": 0,
            "max": 2,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "starSpeed",
            "label": "Star speed",
            "min": 0,
            "max": 2,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "starSize",
            "label": "Star size",
            "min": 0.25,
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
      }
    ]
  }, component: CommunityRenderer9 },
{ ...{
    "id": "spark-badge",
    "tags": [
      "canvas",
      "canvas2d",
      "particles",
      "badge",
      "typography",
      "rain",
      "sparks",
      "embers",
      "curl noise",
      "interactive"
    ],
    "category": "Backgrounds",
    "label": "Spark Badge",
    "thumbnail": "https://threeui.com/thumbnails/spark-badge.jpg",
    "description": "A luminous credential badge held together by curl-noise embers, carved typography, rain occlusion, waterline sparks, and an adaptive particle field.",
    "runtime": "Canvas 2D",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 b7c958b2a44a",
    "sourceFiles": [
      "spark-badge.html — complete self-contained Canvas 2D particle scene",
      "src/shaders/spark-badge/spark-badge.html",
      "src/shaders/spark-badge/SparkBadge.tsx"
    ],
    "passes": "3 — rear rain, figure embers + waterline, foreground rain",
    "interaction": "Ambient 17-second dissolve/reform cycle with reduced-motion and adaptive load governor",
    "asset": "One self-contained authored HTML badge scene; no external assets",
    "assetCount": 1,
    "importName": "SparkBadge",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Canvas 2D"
      },
      {
        "name": "particles",
        "type": "adaptive",
        "value": "17,600 + rain + water"
      },
      {
        "name": "passes",
        "type": "fixed",
        "value": "3"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Visibility + reduced motion"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "None"
      }
    ],
    "variants": [
      {
        "id": "badge",
        "label": "Badge",
        "description": "The original Codex credential assembled from luminous rain and curl-noise embers.",
        "thumbnail": "https://threeui.com/thumbnails/spark-badge.jpg",
        "preview": "https://threeui.com/previews/spark-badge.mp4",
        "props": {}
      }
    ]
  }, component: CommunityRenderer10 }
];
