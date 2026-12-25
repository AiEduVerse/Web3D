import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer30, CommunityRenderer31, CommunityRenderer32 } from "./shaders-lazy";

export const READY_SHADERS_11: readonly ReadyShader[] = [
{ ...{
    "id": "particle-wordmark",
    "variantOf": "article-headings",
    "tags": [
      "canvas",
      "canvas2d",
      "particles",
      "wordmark",
      "logo",
      "typography",
      "dots",
      "squares",
      "light mode",
      "dark mode"
    ],
    "category": "Text Animation",
    "label": "Particle Wordmark",
    "thumbnail": "https://threeui.com/thumbnails/particle-wordmark.jpg",
    "description": "The Shaders wordmark materializes through a seeded field of drifting dots and squares, isolated from the source footer and synchronized across light and dark surfaces.",
    "runtime": "Canvas 2D",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 8d2cfccf1140",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/epilude-footer.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 Canvas 2D particle-mask wordmark pass",
    "interaction": "Seeded eight-second particle cycle with reduced-motion support, responsive sizing, and synchronized light/dark mode",
    "asset": "No external assets; the Shaders mask is supplied inline by the package host",
    "assetCount": 0,
    "importName": "ParticleWordmark",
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
  }, component: CommunityRenderer30 },
{ ...{
    "id": "audio-wordmark",
    "variantOf": "article-headings",
    "tags": [
      "canvas",
      "canvas2d",
      "css",
      "dom",
      "audio",
      "visualizer",
      "circular bars",
      "wordmark",
      "logo",
      "portrait",
      "light mode",
      "dark mode"
    ],
    "category": "Text Animation",
    "label": "Audio Wordmark",
    "thumbnail": "https://threeui.com/thumbnails/audio-wordmark.jpg",
    "description": "A portrait audio identity scene pairing two animated circular bar fields with a compact ThreeUI wordmark and icon lockup in synchronized light and dark modes.",
    "runtime": "Canvas 2D + DOM/CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 26f0d8d04494",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/audio-wordmark.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 Canvas 2D audio-bar pass + 1 DOM wordmark overlay",
    "interaction": "The first authored identity scene loops every 4.7 seconds with responsive portrait scaling and synchronized light/dark mode",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "AudioWordmark",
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
  }, component: CommunityRenderer31 },
{ ...{
    "id": "gradient-collection",
    "tags": [
      "canvas",
      "canvas2d",
      "gradient",
      "carousel",
      "tiles",
      "3d",
      "perspective",
      "typography",
      "collection",
      "light mode",
      "dark mode"
    ],
    "category": "Text Animation",
    "label": "Gradient Collection",
    "thumbnail": "https://threeui.com/thumbnails/gradient-collection.jpg",
    "description": "Four directional twelve-tile gradient carousels orbiting kinetic ThreeUI headlines, with preserved perspective, shadows, and a synchronized light/dark canvas.",
    "runtime": "Canvas 2D",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 8e42d2d5b497",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/gradient-collection.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 Canvas 2D typographic carousel",
    "interaction": "Four rising, falling, horizontal, and vertical compositions complete one orbit every 15 seconds with synchronized light/dark mode",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "GradientCollection",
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
    ],
    "variants": [
      {
        "id": "rising-diagonal",
        "label": "Rising Diagonal",
        "description": "The original ascending orbit with the New Shader Collection Added headline.",
        "thumbnail": "https://threeui.com/thumbnails/gradient-collection.jpg",
        "preview": "https://threeui.com/previews/gradient-collection.webm",
        "props": {
          "variant": "rising-diagonal"
        }
      },
      {
        "id": "falling-diagonal",
        "label": "Falling Diagonal",
        "description": "A descending counter-orbit framing the Color in Constant Motion headline.",
        "thumbnail": "https://threeui.com/thumbnails/gradient-collection-falling-diagonal.jpg",
        "preview": "https://threeui.com/previews/gradient-collection-falling-diagonal.webm",
        "props": {
          "variant": "falling-diagonal"
        }
      },
      {
        "id": "horizontal-sweep",
        "label": "Horizontal Sweep",
        "description": "A wide lateral orbit crossing the Build with Living Gradients headline.",
        "thumbnail": "https://threeui.com/thumbnails/gradient-collection-horizontal-sweep.jpg",
        "preview": "https://threeui.com/previews/gradient-collection-horizontal-sweep.webm",
        "props": {
          "variant": "horizontal-sweep"
        }
      },
      {
        "id": "vertical-loop",
        "label": "Vertical Loop",
        "description": "A tall reverse loop surrounding the Shape the Next Interface headline.",
        "thumbnail": "https://threeui.com/thumbnails/gradient-collection-vertical-loop.jpg",
        "preview": "https://threeui.com/previews/gradient-collection-vertical-loop.webm",
        "props": {
          "variant": "vertical-loop"
        }
      }
    ]
  }, component: CommunityRenderer32 }
];
