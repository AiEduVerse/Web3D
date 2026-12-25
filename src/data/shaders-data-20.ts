import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer63, CommunityRenderer64, CommunityRenderer65, CommunityRenderer66, CommunityRenderer67 } from "./shaders-lazy";

export const READY_SHADERS_20: readonly ReadyShader[] = [
{ ...{
    "id": "void-field",
    "variantOf": "predictive-arc",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "background",
      "transparent",
      "abstract",
      "void",
      "field",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Void Field",
    "thumbnail": "https://threeui.com/thumbnails/void-field.jpg",
    "description": "The exact transparent raw-WebGL void field, detached from the article and typography around it.",
    "runtime": "Raw WebGL",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 5238d91eda85",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/void-protocol.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 raw-WebGL field pass",
    "interaction": "Authored continuous simulation + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "VoidField",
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
  }, component: CommunityRenderer63 },
{ ...{
    "id": "recursive-erosion",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "canvas",
      "canvas2d",
      "particles",
      "sphere",
      "erosion",
      "holes",
      "trails",
      "generative",
      "loop",
      "orange",
      "amber",
      "transparent",
      "light mode",
      "dark mode",
      "responsive"
    ],
    "category": "Backgrounds",
    "label": "Recursive Erosion",
    "thumbnail": "https://threeui.com/thumbnails/recursive-erosion.jpg",
    "description": "A looping particle sphere that recursively erodes into holes while luminous trails crawl across its surface.",
    "runtime": "Raw WebGL + Canvas 2D",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 2f407d606658",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/recursive-erosion.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "3 WebGL particle passes + 1 Canvas 2D grain composite",
    "interaction": "Authored four-second seamless loop + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "RecursiveErosionBackground",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact owner-selected HTML"
      },
      {
        "name": "focus",
        "type": "host",
        "value": "Effect-only sandbox"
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
  }, component: CommunityRenderer64 },
{ ...{
    "id": "quantera-trading-background",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "glsl",
      "shader",
      "background",
      "trading",
      "finance",
      "green",
      "volumetric",
      "light shafts",
      "equations",
      "chalk",
      "particles",
      "sparkles",
      "bloom",
      "parallax",
      "pointer",
      "interactive",
      "dark",
      "animated",
      "responsive",
      "reduced motion"
    ],
    "category": "Backgrounds",
    "label": "Quantera Trading Background",
    "thumbnail": "https://threeui.com/thumbnails/quantera-trading-background.jpg",
    "description": "A deep green trading field with volumetric light shafts, drifting chalk equations, sparkling dust, subtle bloom, and pointer parallax.",
    "runtime": "Three.js r165 + postprocessing",
    "origin": "Owner-selected HTML Pages background",
    "sourceCommit": "SHA-256 ed0989b5f8f5",
    "sourceFiles": [
      "src/shaders/quantera-trading-background/QuanteraTradingBackground.tsx",
      "src/shaders/quantera-trading-background/sources/quantera-trading-hero.html"
    ],
    "passes": "1 Three.js scene render + UnrealBloom postprocessing",
    "interaction": "Pointer-driven light, equation, particle, and camera-space parallax",
    "asset": "No binary scene assets — procedural ShaderMaterials, CanvasTextures, and CDN Three.js r165 modules",
    "assetCount": 0,
    "importName": "QuanteraTradingBackground",
    "contract": [
      {
        "name": "renderer",
        "type": "sandbox",
        "value": "Three.js r165 + bloom"
      },
      {
        "name": "presentation",
        "type": "fixed",
        "value": "Background only; page UI hidden"
      },
      {
        "name": "layers",
        "type": "fixed",
        "value": "Light shafts + equations + particles"
      },
      {
        "name": "interaction",
        "type": "pointer",
        "value": "Parallax + light response"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Visibility + reduced motion"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 1.75"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "No binary scene assets"
      }
    ]
  }, component: CommunityRenderer65 },
{ ...{
    "id": "sylva-living-world",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "glsl",
      "shader",
      "procedural",
      "moss",
      "roots",
      "arch",
      "ridge",
      "forest",
      "nature",
      "green",
      "ferns",
      "flowers",
      "sakura",
      "cherry blossom",
      "cherry tree",
      "tree",
      "branches",
      "bark",
      "grove",
      "silhouette",
      "backlit",
      "petals",
      "falling petals",
      "maple",
      "autumn",
      "fall",
      "leaves",
      "red",
      "amber",
      "sequoia",
      "redwood",
      "conifer",
      "needles",
      "fog",
      "mist",
      "sunset",
      "sky",
      "pink",
      "peach",
      "pollen",
      "butterfly",
      "instancing",
      "canvas texture",
      "pointer",
      "parallax",
      "interactive",
      "scan light",
      "scene only",
      "responsive",
      "reduced motion",
      "variants"
    ],
    "category": "Three.js",
    "label": "Sylva Living World",
    "thumbnail": "https://threeui.com/thumbnails/sylva-living-world.jpg",
    "description": "The original procedural moss-root world with pale flowers, ferns, drifting pollen, scan light, and a landing butterfly.",
    "runtime": "Three.js r149",
    "origin": "Owner-selected HTML Pages scene",
    "sourceCommit": "SHA-256 fd922291297d",
    "sourceFiles": [
      "src/shaders/sylva-living-world/SylvaLivingWorldScene.tsx",
      "src/shaders/sylva-living-world/sources/inner-green-3d.html",
      "src/shaders/sylva-living-world/sources/inner-green-assets/three.min.js"
    ],
    "passes": "1 live Three.js scene render with procedural ShaderMaterials, CanvasTextures, and instancing",
    "interaction": "Pointer-driven moss parting, camera parallax, pollen trails, scan-light entrance, and butterfly flight",
    "asset": "No binary assets — the canonical HTML and local MIT Three.js runtime are carried as source",
    "assetCount": 0,
    "importName": "SylvaLivingWorldScene",
    "contract": [
      {
        "name": "renderer",
        "type": "sandbox",
        "value": "Three.js r149"
      },
      {
        "name": "variant",
        "type": "fixed",
        "value": "Living Green"
      },
      {
        "name": "scene",
        "type": "fixed",
        "value": "Moss roots"
      },
      {
        "name": "presentation",
        "type": "fixed",
        "value": "Scene only; source page UI removed"
      },
      {
        "name": "interaction",
        "type": "pointer",
        "value": "Moss response + pollen + parallax"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Visibility + reduced motion"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 2"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "No binary scene assets"
      }
    ],
    "variants": [
      {
        "id": "living-green",
        "label": "Living Green",
        "description": "The original procedural moss-root world with pale flowers, ferns, drifting pollen, scan light, and a landing butterfly.",
        "thumbnail": "https://threeui.com/thumbnails/sylva-living-world.jpg",
        "preview": "https://threeui.com/previews/sylva-living-world.webm",
        "props": {
          "variant": "living-green"
        }
      }
    ]
  }, component: CommunityRenderer66 },
{ ...{
    "id": "temple-night",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "shader",
      "architecture",
      "japanese",
      "temple",
      "rain",
      "mist",
      "bloom",
      "landscape",
      "procedural"
    ],
    "category": "Three.js",
    "label": "Temple Night",
    "thumbnail": "https://threeui.com/thumbnails/temple-night.jpg",
    "description": "Kage’s procedural Kyoto mountain temple after dark, with the exact authored architecture, rain, mist, leaves, pointer wisps, camera composition, and bloom pipeline.",
    "runtime": "Three.js r149",
    "origin": "HTML Pages",
    "sourceCommit": "4399487d2fb42bce39c7b032fbbb50d230bf4f0b",
    "sourceFiles": [
      "kage-github/index.html — procedural Three.js world",
      "src/shaders/temple-night/templeNightRenderer.js",
      "src/shaders/temple-night/TempleNightScene.tsx"
    ],
    "passes": "17 — scene + 16-pass bloom/composite pipeline",
    "interaction": "Pointer parallax and world-space cursor wisps",
    "asset": "No external scene assets",
    "assetCount": 0,
    "importName": "TempleNightScene",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Three.js r149"
      },
      {
        "name": "variant",
        "type": "fixed",
        "value": "temple-night"
      },
      {
        "name": "scene",
        "type": "fixed",
        "value": "Procedural Kyoto mountain temple world"
      },
      {
        "name": "post",
        "type": "fixed",
        "value": "16 authored passes"
      },
      {
        "name": "interaction",
        "type": "pointer",
        "value": "Parallax + motes"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 1.8"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "None"
      }
    ],
    "variants": [
      {
        "id": "temple-night",
        "label": "Temple Night",
        "description": "Kage’s procedural Kyoto mountain temple after dark, with the exact authored architecture, rain, mist, leaves, pointer wisps, camera composition, and bloom pipeline.",
        "thumbnail": "https://threeui.com/thumbnails/temple-night.jpg",
        "preview": "https://threeui.com/previews/temple-night.webm",
        "props": {
          "variant": "temple-night"
        }
      }
    ]
  }, component: CommunityRenderer67 }
];
