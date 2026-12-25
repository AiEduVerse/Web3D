import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer23, CommunityRenderer24, CommunityRenderer25 } from "./shaders-lazy";

export const READY_SHADERS_9: readonly ReadyShader[] = [
{ ...{
    "id": "globe-study",
    "tags": [
      "canvas",
      "canvas2d",
      "typography",
      "text path",
      "text path studies",
      "3d",
      "globe",
      "world map",
      "sphere",
      "halftone",
      "outline",
      "morphing",
      "glyphs",
      "cloth",
      "ripple",
      "ball",
      "drag",
      "zoom",
      "markers",
      "interactive",
      "variants"
    ],
    "category": "Text Animation",
    "label": "Text Path Studies",
    "thumbnail": "https://threeui.com/thumbnails/globe-study.jpg",
    "description": "Six interactive Canvas 2D typography studies spanning a globe, flowing outlines, morphing glyphs, cloth physics, ripples, and a particle sphere.",
    "runtime": "Canvas 2D",
    "origin": "Text on a Path collection",
    "sourceCommit": "SHA-256 2e21ae3b77c3 + e5d01ff0fc47",
    "sourceFiles": [
      "text-on-a-path-ii.html — FIG 06 Globe, FIG 07 Outline Typeflow, FIG 08 Morphing Glyph Cloud, and FIG 11 Cloth",
      "text-on-a-path.html — FIG 04 Ripple and FIG 05 Ball",
      "src/shaders/text-path-studies/TextPathStudies.tsx"
    ],
    "passes": "1 selected sandboxed Canvas 2D study",
    "interaction": "Variant-specific drag, zoom, hover, click, morph, cloth, ripple, and particle interactions",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "TextPathStudies",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Six exact authored figures across two documents"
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
        "name": "variant",
        "type": "optional",
        "value": "Six text-path studies"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 2.5"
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
    ],
    "variants": [
      {
        "id": "globe-study",
        "label": "Globe Type Study",
        "description": "A typographic world sphere with drag rotation, wheel zoom, pointer lighting, and click-to-pin markers.",
        "thumbnail": "https://threeui.com/thumbnails/globe-study.jpg",
        "preview": "https://threeui.com/previews/globe-study.webm",
        "props": {}
      },
      {
        "id": "outline-typeflow",
        "label": "Outline Typeflow",
        "description": "Letters trace a multi-loop outline with hover acceleration, illumination, and click-burst particles.",
        "thumbnail": "https://threeui.com/thumbnails/outline-typeflow.jpg",
        "preview": "https://threeui.com/previews/outline-typeflow.webm",
        "props": {
          "variant": "outline-typeflow"
        }
      },
      {
        "id": "morphing-glyph-cloud",
        "label": "Morphing Glyph Cloud",
        "description": "A paired glyph field morphs between radial silhouettes with breathing motion, scatter, and pointer repulsion.",
        "thumbnail": "https://threeui.com/thumbnails/morphing-glyph-cloud.jpg",
        "preview": "https://threeui.com/previews/morphing-glyph-cloud.webm",
        "props": {
          "variant": "morphing-glyph-cloud"
        }
      },
      {
        "id": "cloth-study",
        "label": "Cloth",
        "description": "A Verlet sheet of letters responds to pointer wind and direct grabbing while its live weave deforms every glyph.",
        "thumbnail": "https://threeui.com/thumbnails/cloth-study.jpg",
        "preview": "https://threeui.com/previews/cloth-study.webm",
        "props": {
          "variant": "cloth-study"
        }
      },
      {
        "id": "ripple-study",
        "label": "Ripple",
        "description": "Clicks send overlapping weighted wavefronts through a seeded 24 × 24 typographic grid.",
        "thumbnail": "https://threeui.com/thumbnails/ripple-study.jpg",
        "preview": "https://threeui.com/previews/ripple-study.webm",
        "props": {
          "variant": "ripple-study"
        }
      },
      {
        "id": "ball-study",
        "label": "Ball",
        "description": "A depth-sorted glyph sphere accelerates on hover and sheds click-hit letters before regrowing its surface.",
        "thumbnail": "https://threeui.com/thumbnails/ball-study.jpg",
        "preview": "https://threeui.com/previews/ball-study.webm",
        "props": {
          "variant": "ball-study"
        }
      }
    ]
  }, component: CommunityRenderer23 },
{ ...{
    "id": "outline-typeflow",
    "variantOf": "globe-study",
    "tags": [
      "canvas",
      "canvas2d",
      "typography",
      "text path",
      "outline",
      "loop",
      "symbol",
      "pointer",
      "click",
      "particles",
      "interactive"
    ],
    "category": "Text Animation",
    "label": "Outline Typeflow",
    "thumbnail": "https://threeui.com/thumbnails/outline-typeflow.jpg",
    "description": "A continuous ring of letters traces a multi-loop symbol outline, accelerating under the pointer and bursting outward on click.",
    "runtime": "Canvas 2D",
    "origin": "Text on a Path II",
    "sourceCommit": "SHA-256 2e21ae3b77c3",
    "sourceFiles": [
      "text-on-a-path-ii.html — FIG 07 outline typeflow",
      "src/shaders/text-path-studies/TextPathStudies.tsx"
    ],
    "passes": "1 sandboxed Canvas 2D study",
    "interaction": "Hover acceleration and illumination, click burst, and optional outer-frame scale and palette",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "OutlineTypeflow",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact FIG 07 document"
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
        "name": "path",
        "type": "fixed",
        "value": "Multi-loop symbol outline"
      },
      {
        "name": "pixelRatio",
        "type": "high density",
        "value": "2×–2.5×"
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
  }, component: CommunityRenderer24 },
{ ...{
    "id": "morphing-glyph-cloud",
    "variantOf": "globe-study",
    "tags": [
      "canvas",
      "canvas2d",
      "typography",
      "glyphs",
      "morphing",
      "radial",
      "particles",
      "scatter",
      "pointer",
      "interactive"
    ],
    "category": "Text Animation",
    "label": "Morphing Glyph Cloud",
    "thumbnail": "https://threeui.com/thumbnails/morphing-glyph-cloud.jpg",
    "description": "A paired field of alphanumeric glyphs morphs between two radial symbol silhouettes with a lifted mid-turn scatter and pointer repulsion.",
    "runtime": "Canvas 2D",
    "origin": "Text on a Path II",
    "sourceCommit": "SHA-256 2e21ae3b77c3",
    "sourceFiles": [
      "text-on-a-path-ii.html — FIG 08 morphing glyph cloud",
      "src/shaders/text-path-studies/TextPathStudies.tsx"
    ],
    "passes": "1 sandboxed Canvas 2D study",
    "interaction": "Click to morph, pointer repulsion, autonomous glyph breathing, and optional outer-frame scale and palette",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "MorphingGlyphCloud",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact FIG 08 document"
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
        "name": "marks",
        "type": "fixed",
        "value": "Paired radial symbol silhouettes"
      },
      {
        "name": "pixelRatio",
        "type": "high density",
        "value": "2×–2.5×"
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
  }, component: CommunityRenderer25 }
];
