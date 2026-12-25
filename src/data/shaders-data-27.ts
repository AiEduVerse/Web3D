import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer91, CommunityRenderer92, CommunityRenderer93 } from "./shaders-lazy";

export const READY_SHADERS_27: readonly ReadyShader[] = [
{ ...{
    "id": "article-headings",
    "tags": [
      "css",
      "dom",
      "canvas",
      "canvas2d",
      "typography",
      "text animation",
      "scramble",
      "decode",
      "heading",
      "noise",
      "editorial",
      "neon",
      "intro",
      "particles",
      "wordmark",
      "audio",
      "visualizer",
      "light mode",
      "dark mode",
      "animated",
      "variants"
    ],
    "category": "Text Animation",
    "label": "Article Headings",
    "thumbnail": "https://threeui.com/thumbnails/article-headings.jpg",
    "description": "Three expressive text treatments collected in one family: a chromatic intro, a particle wordmark, and an audio-reactive identity lockup.",
    "runtime": "DOM/CSS + Canvas 2D",
    "origin": "Sable V1 + owner-selected HTML + Neuform export",
    "sourceCommit": "5a736cd3c1f6f19802f61ebb10e1701b9f7aa26e / SHA-256 e14795f24ea8 / 8d2cfccf1140 / 26f0d8d04494 / 1545c354af8d",
    "sourceFiles": [
      "ascii-page-transition-v1.html — article headings and decode lifecycle",
      "src/shaders/article-headings/TextAnimationCollection.tsx",
      "src/shaders/article-headings/articleHeadingDecode.ts",
      "src/shaders/article-headings/ArticleHeadings.tsx",
      "src/shaders/neuform-isolated/sources/glassblown-neon.html",
      "src/shaders/neuform-isolated/sources/creator-studio-intro.html",
      "src/shaders/neuform-isolated/sources/epilude-footer.html",
      "src/shaders/neuform-isolated/sources/audio-wordmark.html",
      "src/shaders/neuform-isolated/NeuformCraftEffects.tsx",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx",
      "src/shaders/fonts/fragment-mono.woff2"
    ],
    "passes": "Variant-dependent DOM/CSS or one to two Canvas 2D passes",
    "interaction": "Authored text motion with responsive presentation, reduced-motion handling, and synchronized light/dark mode",
    "asset": "Exact embedded Fragment Mono font; all other sources and marks are bundled inline",
    "assetCount": 1,
    "importName": "TextAnimationCollection",
    "contract": [
      {
        "name": "renderer",
        "type": "variant",
        "value": "DOM/CSS or Canvas 2D"
      },
      {
        "name": "variants",
        "type": "fixed",
        "value": "Intro | Particle | Audio"
      },
      {
        "name": "mode",
        "type": "optional",
        "value": "dark | light"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Reduced-motion aware"
      },
      {
        "name": "assets",
        "type": "bundled",
        "value": "Fragment Mono + inline source documents"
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
        "key": "duration",
        "label": "Duration",
        "min": 150,
        "max": 1600,
        "step": 10,
        "digits": 0,
        "default": 560
      },
      {
        "key": "stagger",
        "label": "Stagger",
        "min": 0,
        "max": 500,
        "step": 10,
        "digits": 0,
        "default": 140
      },
      {
        "key": "scrambleLength",
        "label": "Scramble length",
        "min": 1,
        "max": 20,
        "step": 1,
        "digits": 0,
        "default": 10
      },
      {
        "key": "preserveChance",
        "label": "Preserve",
        "min": 0,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 0.3
      },
      {
        "key": "tailChance",
        "label": "Tail noise",
        "min": 0,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 0.18
      }
    ],
    "variants": [
      {
        "id": "threeui-intro",
        "label": "Intro Text",
        "description": "The opening chromatic ThreeUI wordmark assembly, isolated to its first authored beat.",
        "thumbnail": "https://threeui.com/thumbnails/threeui-intro.jpg",
        "preview": "https://threeui.com/previews/threeui-intro.webm",
        "props": {
          "variant": "threeui-intro"
        },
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
      },
      {
        "id": "particle-wordmark",
        "label": "Particle Wordmark",
        "description": "The Shaders wordmark materializes through a seeded field of drifting dots and squares.",
        "thumbnail": "https://threeui.com/thumbnails/particle-wordmark.jpg",
        "preview": "https://threeui.com/previews/particle-wordmark.webm",
        "props": {
          "variant": "particle-wordmark"
        },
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
      },
      {
        "id": "audio-wordmark",
        "label": "Audio Wordmark",
        "description": "Animated circular audio-bar fields paired with a compact ThreeUI wordmark and icon lockup.",
        "thumbnail": "https://threeui.com/thumbnails/audio-wordmark.jpg",
        "preview": "https://threeui.com/previews/audio-wordmark.webm",
        "props": {
          "variant": "audio-wordmark"
        },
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
      }
    ]
  }, component: CommunityRenderer91 },
{ ...{
    "id": "animated-top-dock",
    "tags": [
      "css",
      "dom",
      "ui",
      "navigation",
      "dock",
      "spring",
      "glass",
      "proximity",
      "responsive",
      "menu",
      "animated"
    ],
    "category": "CSS",
    "label": "Animated Top Dock",
    "thumbnail": "https://threeui.com/thumbnails/animated-top-dock.jpg",
    "description": "Sable’s top navigation dock with its authored downward spring expansion, proximity field, glass layers, focus behavior, and active menu state.",
    "runtime": "DOM + CSS",
    "origin": "Sable V1",
    "sourceCommit": "5a736cd3c1f6f19802f61ebb10e1701b9f7aa26e",
    "sourceFiles": [
      "ascii-page-transition-v1.html — exact top menu dock",
      "src/shaders/animated-top-dock/topDockController.ts",
      "src/shaders/animated-top-dock/AnimatedTopDock.tsx",
      "src/shaders/fonts/fragment-mono.woff2"
    ],
    "passes": "1 spring layout pass across 6 dock items",
    "interaction": "Pointer proximity, keyboard focus, active selection, reduced motion, and mobile static mode",
    "asset": "Exact embedded Fragment Mono font extracted from the authored source",
    "assetCount": 1,
    "importName": "AnimatedTopDock",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "DOM + CSS"
      },
      {
        "name": "items",
        "type": "fixed",
        "value": "1 logo + 5 menu items"
      },
      {
        "name": "proximity",
        "type": "default",
        "value": "122 px"
      },
      {
        "name": "spring",
        "type": "default",
        "value": "0.19 / 0.70"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Pointer + focus + reduced motion"
      }
    ],
    "controls": [
      {
        "key": "proximity",
        "label": "Proximity",
        "min": 60,
        "max": 220,
        "step": 1,
        "digits": 0,
        "default": 122
      },
      {
        "key": "spring",
        "label": "Spring",
        "min": 0.05,
        "max": 0.35,
        "step": 0.01,
        "digits": 2,
        "default": 0.19
      },
      {
        "key": "damping",
        "label": "Damping",
        "min": 0.4,
        "max": 0.9,
        "step": 0.01,
        "digits": 2,
        "default": 0.7
      },
      {
        "key": "widthGrowth",
        "label": "Width growth",
        "min": 4,
        "max": 32,
        "step": 1,
        "digits": 0,
        "default": 17
      },
      {
        "key": "heightGrowth",
        "label": "Height growth",
        "min": 4,
        "max": 28,
        "step": 1,
        "digits": 0,
        "default": 16
      },
      {
        "key": "drop",
        "label": "Drop",
        "min": 0,
        "max": 12,
        "step": 0.5,
        "digits": 1,
        "default": 3.5
      }
    ]
  }, component: CommunityRenderer92 },
{ ...{
    "id": "sketchbook",
    "tags": [
      "css",
      "dom",
      "css3d",
      "3d",
      "book",
      "paper",
      "page curl",
      "drag",
      "zoom",
      "illustration",
      "magnifying glass",
      "interactive"
    ],
    "category": "CSS",
    "label": "Sketchbook",
    "thumbnail": "https://threeui.com/thumbnails/sketchbook.jpg",
    "description": "The exact Singapore paper sketchbook with nested-strip page curls, direct dragging, tilt, zoom, a movable magnifying glass, and its complete authored plate set.",
    "runtime": "DOM + CSS 3D",
    "origin": "Sketchbook",
    "sourceCommit": "3938bc8def563f89ed587e52ac35ddc056c0a5f0",
    "sourceFiles": [
      "sketchbook/index.html — complete interaction source",
      "sketchbook/* — 14 artworks and 3 owned font files",
      "src/shaders/sketchbook/sketchbookDocument.js",
      "src/shaders/sketchbook/Sketchbook.tsx"
    ],
    "passes": "18 nested CSS 3D strips per turning leaf",
    "interaction": "Drag or tap pages, arrows, keyboard, cursor tilt, zoom, and draggable loupe",
    "asset": "14 exact artworks + 3 exact local font files",
    "assetCount": 17,
    "importName": "Sketchbook",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "DOM + CSS 3D"
      },
      {
        "name": "pageCurl",
        "type": "fixed",
        "value": "18 nested strips"
      },
      {
        "name": "interaction",
        "type": "pointer",
        "value": "Drag + zoom + loupe"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Reduced-motion aware"
      },
      {
        "name": "assetBaseUrl",
        "type": "string",
        "value": "/sketchbook/"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "17 exact local files"
      }
    ]
  }, component: CommunityRenderer93 }
];
