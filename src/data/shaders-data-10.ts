import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer26, CommunityRenderer27, CommunityRenderer28, CommunityRenderer29 } from "./shaders-lazy";

export const READY_SHADERS_10: readonly ReadyShader[] = [
{ ...{
    "id": "cloth-study",
    "variantOf": "globe-study",
    "tags": [
      "canvas",
      "canvas2d",
      "typography",
      "cloth",
      "fabric",
      "textile",
      "physics",
      "verlet",
      "simulation",
      "drag",
      "wind",
      "interactive"
    ],
    "category": "Text Animation",
    "label": "Cloth",
    "thumbnail": "https://threeui.com/thumbnails/cloth-study.jpg",
    "description": "A Verlet sheet of letters hangs from six pegs, shearing every glyph with the live weave while pointer wind and direct grabbing deform the cloth.",
    "runtime": "Canvas 2D",
    "origin": "Text on a Path II",
    "sourceCommit": "SHA-256 2e21ae3b77c3",
    "sourceFiles": [
      "text-on-a-path-ii.html — FIG 11 Cloth",
      "src/shaders/text-path-studies/TextPathStudies.tsx"
    ],
    "passes": "1 sandboxed Canvas 2D study",
    "interaction": "Pointer wind, direct cloth grabbing, fixed-step constraints, and optional outer-frame scale and palette",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "ClothStudy",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact FIG 11 document"
      },
      {
        "name": "renderer",
        "type": "sandbox",
        "value": "Canvas 2D Verlet cloth"
      },
      {
        "name": "mode",
        "type": "optional",
        "value": "dark | light"
      },
      {
        "name": "grid",
        "type": "fixed",
        "value": "19 × 21 glyph points"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 1.5"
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
        "key": "scale",
        "label": "Scale",
        "min": 0.65,
        "max": 1.5,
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
      }
    ]
  }, component: CommunityRenderer26 },
{ ...{
    "id": "ripple-study",
    "variantOf": "globe-study",
    "tags": [
      "canvas",
      "canvas2d",
      "typography",
      "glyphs",
      "grid",
      "ripple",
      "wave",
      "click",
      "interactive",
      "light mode",
      "dark mode"
    ],
    "category": "Text Animation",
    "label": "Ripple",
    "thumbnail": "https://threeui.com/thumbnails/ripple-study.jpg",
    "description": "A full-frame 24 × 24 glyph field where clicks send weighted typographic wavefronts through the seeded character grid on synchronized light and dark surfaces.",
    "runtime": "Canvas 2D",
    "origin": "Text on a Path",
    "sourceCommit": "SHA-256 e5d01ff0fc47",
    "sourceFiles": [
      "text-on-a-path.html — FIG 04 Ripple",
      "src/shaders/text-path-studies/TextPathStudies.tsx"
    ],
    "passes": "1 frameless sandboxed Canvas 2D study",
    "interaction": "Click-triggered overlapping ripples with optional scale and palette",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "RippleStudy",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact FIG 04 document"
      },
      {
        "name": "renderer",
        "type": "sandbox",
        "value": "Canvas 2D"
      },
      {
        "name": "mode",
        "type": "optional",
        "value": "dark | light"
      },
      {
        "name": "surface",
        "type": "presentation",
        "value": "Theme-aware, frameless, crop-safe"
      },
      {
        "name": "grid",
        "type": "fixed",
        "value": "24 × 24 seeded glyphs"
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
        "key": "scale",
        "label": "Scale",
        "min": 0.65,
        "max": 1.5,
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
      }
    ]
  }, component: CommunityRenderer27 },
{ ...{
    "id": "ball-study",
    "variantOf": "globe-study",
    "tags": [
      "canvas",
      "canvas2d",
      "typography",
      "glyphs",
      "sphere",
      "3d",
      "particles",
      "hover",
      "click",
      "physics",
      "interactive",
      "light mode",
      "dark mode"
    ],
    "category": "Text Animation",
    "label": "Ball",
    "thumbnail": "https://threeui.com/thumbnails/ball-study.jpg",
    "description": "A full-frame sphere of 1,900 depth-sorted glyphs with hover acceleration and click-hit letters that break loose, fall, and regrow on synchronized light and dark surfaces.",
    "runtime": "Canvas 2D",
    "origin": "Text on a Path",
    "sourceCommit": "SHA-256 e5d01ff0fc47",
    "sourceFiles": [
      "text-on-a-path.html — FIG 05 Ball",
      "src/shaders/text-path-studies/TextPathStudies.tsx"
    ],
    "passes": "1 frameless sandboxed Canvas 2D study",
    "interaction": "Hover acceleration, click-hit glyph particles, sphere regrowth, and optional scale and palette",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "BallStudy",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact FIG 05 document"
      },
      {
        "name": "renderer",
        "type": "sandbox",
        "value": "Canvas 2D"
      },
      {
        "name": "mode",
        "type": "optional",
        "value": "dark | light"
      },
      {
        "name": "surface",
        "type": "presentation",
        "value": "Theme-aware, frameless, crop-safe"
      },
      {
        "name": "glyphs",
        "type": "seeded",
        "value": "1,900"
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
        "key": "scale",
        "label": "Scale",
        "min": 0.65,
        "max": 1.5,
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
      }
    ]
  }, component: CommunityRenderer28 },
{ ...{
    "id": "threeui-intro",
    "variantOf": "article-headings",
    "tags": [
      "css",
      "dom",
      "typography",
      "wordmark",
      "logo",
      "chromatic",
      "intro",
      "brand",
      "text animation"
    ],
    "category": "Text Animation",
    "label": "Intro Text",
    "thumbnail": "https://threeui.com/thumbnails/threeui-intro.jpg",
    "description": "The opening chromatic wordmark assembly, reduced to its first beat and rebranded with the ThreeUI wave mark and name.",
    "runtime": "DOM + CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 e14795f24ea8",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/creator-studio-intro.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 DOM/CSS chromatic wordmark assembly",
    "interaction": "The authored opening beat loops with a short final hold + synchronized light/dark mode and optional final-frame palette",
    "asset": "ThreeUI wave mark is supplied by the package host",
    "assetCount": 0,
    "importName": "ThreeUIIntro",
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
        "name": "mode",
        "type": "optional",
        "value": "dark | light"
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
  }, component: CommunityRenderer29 }
];
