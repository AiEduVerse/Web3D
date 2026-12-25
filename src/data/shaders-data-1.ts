import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer1, CommunityRenderer2 } from "./shaders-lazy";

export const READY_SHADERS_1: readonly ReadyShader[] = [
{ ...{
    "id": "kage-landing-page",
    "tags": [
      "landing page",
      "full html",
      "website",
      "kage",
      "japanese",
      "temple",
      "garden",
      "cinematic",
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "scroll",
      "night",
      "lanterns",
      "sakura",
      "interactive",
      "responsive",
      "dark mode"
    ],
    "category": "Landing Pages",
    "label": "Kage",
    "thumbnail": "https://threeui.com/thumbnails/kage-landing-page.jpg",
    "description": "The complete authored Kage temple experience, preserved as an interactive full-page document with its original navigation, scroll scenes, and local Three.js world.",
    "runtime": "Full HTML + DOM/CSS + Three.js",
    "origin": "Owner-supplied HTML Pages source",
    "sourceCommit": "SHA-256 c8e06b90397a",
    "sourceFiles": [
      "src/shaders/landing-pages/LandingPages.tsx",
      "public/landing-pages/kage.html — complete page with audio removed",
      "public/landing-pages/secret-pathways-assets/fonts.css",
      "public/landing-pages/secret-pathways-assets/three.min.js"
    ],
    "passes": "1 sandboxed full-document renderer",
    "interaction": "Original pointer, keyboard, scroll, and navigation interactions",
    "asset": "Fourteen local WebP scene layers",
    "assetCount": 14,
    "importName": "KageLandingPage",
    "controls": [
      {
        "kind": "checkpoint",
        "key": "headingFont",
        "label": "Heading font",
        "default": "onest",
        "options": [
          {
            "value": "onest",
            "label": "Onest"
          },
          {
            "value": "instrument-serif",
            "label": "Instrument Serif"
          },
          {
            "value": "newsreader",
            "label": "Newsreader"
          },
          {
            "value": "geist",
            "label": "Geist"
          }
        ]
      },
      {
        "kind": "checkpoint",
        "key": "bodyFont",
        "label": "Body font",
        "default": "onest",
        "options": [
          {
            "value": "onest",
            "label": "Onest"
          },
          {
            "value": "geist",
            "label": "Geist"
          },
          {
            "value": "newsreader",
            "label": "Newsreader"
          },
          {
            "value": "instrument-serif",
            "label": "Instrument Serif"
          }
        ]
      },
      {
        "kind": "checkpoint",
        "key": "headingWeight",
        "label": "Heading weight",
        "default": "400",
        "options": [
          {
            "value": "400",
            "label": "Regular · 400"
          },
          {
            "value": "500",
            "label": "Medium · 500"
          },
          {
            "value": "600",
            "label": "Semibold · 600"
          },
          {
            "value": "700",
            "label": "Bold · 700"
          }
        ]
      },
      {
        "kind": "checkpoint",
        "key": "bodyWeight",
        "label": "Body weight",
        "default": "300",
        "options": [
          {
            "value": "300",
            "label": "Light · 300"
          },
          {
            "value": "400",
            "label": "Regular · 400"
          },
          {
            "value": "500",
            "label": "Medium · 500"
          },
          {
            "value": "600",
            "label": "Semibold · 600"
          }
        ]
      },
      {
        "kind": "color",
        "key": "primaryColor",
        "label": "Primary color",
        "default": "#e0231c"
      },
      {
        "key": "headingSize",
        "label": "Heading size",
        "min": 30,
        "max": 72,
        "step": 1,
        "digits": 0,
        "default": 46
      },
      {
        "key": "bodySize",
        "label": "Body size",
        "min": 13,
        "max": 24,
        "step": 1,
        "digits": 0,
        "default": 17
      },
      {
        "key": "headingLetterSpacing",
        "label": "Heading tracking",
        "min": -0.06,
        "max": 0.12,
        "step": 0.001,
        "digits": 3,
        "default": -0.012
      }
    ],
    "contract": [
      {
        "name": "document",
        "type": "fixed",
        "value": "Complete packaged kage.html with audio removed"
      },
      {
        "name": "sourceUrl",
        "type": "fixed",
        "value": "/landing-pages/kage.html"
      },
      {
        "name": "headingFont",
        "type": "optional",
        "value": "Onest | Instrument Serif | Newsreader | Geist"
      },
      {
        "name": "bodyFont",
        "type": "optional",
        "value": "Onest | Geist | Newsreader | Instrument Serif"
      },
      {
        "name": "headingWeight",
        "type": "optional",
        "value": "400 | 500 | 600 | 700"
      },
      {
        "name": "bodyWeight",
        "type": "optional",
        "value": "300 | 400 | 500 | 600"
      },
      {
        "name": "primaryColor",
        "type": "optional",
        "value": "Hex color — the vermilion accent and the ember tint it drives"
      },
      {
        "name": "typography",
        "type": "optional",
        "value": "Heading size 30–72px ceiling + body size + heading tracking"
      },
      {
        "name": "layout",
        "type": "responsive",
        "value": "Original full landing page inside the preview frame"
      },
      {
        "name": "interaction",
        "type": "original",
        "value": "Scroll + pointer + keyboard"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "14 local binary assets + local fonts and Three.js runtime"
      }
    ]
  }, component: CommunityRenderer1 },
{ ...{
    "id": "complete-shelf-landing-page",
    "tags": [
      "landing page",
      "full html",
      "website",
      "hero",
      "bookshelf",
      "books",
      "working volumes",
      "editorial",
      "portfolio",
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "tools",
      "carousel",
      "interactive",
      "responsive"
    ],
    "category": "Hero",
    "label": "Complete Shelf",
    "thumbnail": "https://threeui.com/thumbnails/complete-shelf-landing-page.jpg",
    "description": "The complete Working Volumes bookshelf page, preserved unchanged with all seven tools, its responsive editorial interface, and authored Three.js presentation.",
    "runtime": "Full HTML + DOM/CSS + Three.js r165",
    "origin": "Owner-supplied HTML Pages source",
    "sourceCommit": "SHA-256 53fe658f794d",
    "sourceFiles": [
      "src/shaders/landing-pages/LandingPages.tsx",
      "public/landing-pages/complete-shelf-v2.html — byte-exact complete page"
    ],
    "passes": "1 sandboxed full-document renderer",
    "interaction": "Original pointer, keyboard, scroll, navigation, and book interactions",
    "asset": "All visual and media data remains embedded in the original HTML",
    "assetCount": 0,
    "importName": "CompleteShelfLandingPage",
    "controls": [
      {
        "kind": "checkpoint",
        "key": "headingFont",
        "label": "Heading font",
        "default": "iowan-old-style",
        "options": [
          {
            "value": "iowan-old-style",
            "label": "Iowan Old Style"
          },
          {
            "value": "instrument-serif",
            "label": "Instrument Serif"
          },
          {
            "value": "newsreader",
            "label": "Newsreader"
          },
          {
            "value": "geist",
            "label": "Geist"
          }
        ]
      },
      {
        "kind": "checkpoint",
        "key": "bodyFont",
        "label": "Body font",
        "default": "inter",
        "options": [
          {
            "value": "inter",
            "label": "Inter"
          },
          {
            "value": "geist",
            "label": "Geist"
          },
          {
            "value": "newsreader",
            "label": "Newsreader"
          },
          {
            "value": "instrument-serif",
            "label": "Instrument Serif"
          }
        ]
      },
      {
        "kind": "checkpoint",
        "key": "headingWeight",
        "label": "Heading weight",
        "default": "400",
        "options": [
          {
            "value": "400",
            "label": "Regular · 400"
          },
          {
            "value": "500",
            "label": "Medium · 500"
          },
          {
            "value": "600",
            "label": "Semibold · 600"
          }
        ]
      },
      {
        "kind": "checkpoint",
        "key": "bodyWeight",
        "label": "Body weight",
        "default": "400",
        "options": [
          {
            "value": "400",
            "label": "Regular · 400"
          },
          {
            "value": "500",
            "label": "Medium · 500"
          },
          {
            "value": "600",
            "label": "Semibold · 600"
          }
        ]
      },
      {
        "kind": "color",
        "key": "primaryColor",
        "label": "Primary color",
        "default": "#c87046"
      },
      {
        "key": "headingSize",
        "label": "Heading size",
        "min": 32,
        "max": 88,
        "step": 1,
        "digits": 0,
        "default": 60
      },
      {
        "key": "bodySize",
        "label": "Body size",
        "min": 10,
        "max": 18,
        "step": 1,
        "digits": 0,
        "default": 12
      },
      {
        "key": "headingLetterSpacing",
        "label": "Heading tracking",
        "min": -0.1,
        "max": 0.08,
        "step": 0.001,
        "digits": 3,
        "default": -0.055
      }
    ],
    "contract": [
      {
        "name": "document",
        "type": "fixed",
        "value": "Complete original complete-shelf-v2.html, byte-for-byte"
      },
      {
        "name": "sourceUrl",
        "type": "fixed",
        "value": "/landing-pages/complete-shelf-v2.html"
      },
      {
        "name": "headingFont",
        "type": "optional",
        "value": "Iowan Old Style | Instrument Serif | Newsreader | Geist"
      },
      {
        "name": "bodyFont",
        "type": "optional",
        "value": "Inter | Geist | Newsreader | Instrument Serif"
      },
      {
        "name": "headingWeight",
        "type": "optional",
        "value": "400 | 500 | 600"
      },
      {
        "name": "bodyWeight",
        "type": "optional",
        "value": "400 | 500 | 600"
      },
      {
        "name": "primaryColor",
        "type": "optional",
        "value": "Hex color"
      },
      {
        "name": "typography",
        "type": "optional",
        "value": "Heading size + body size + heading letter spacing"
      },
      {
        "name": "layout",
        "type": "responsive",
        "value": "Original full landing page inside the preview frame"
      },
      {
        "name": "interaction",
        "type": "original",
        "value": "Scroll + pointer + keyboard + book controls"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "Original embedded media"
      }
    ]
  }, component: CommunityRenderer2 }
];
