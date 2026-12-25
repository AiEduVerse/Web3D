import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer3, CommunityRenderer4 } from "./shaders-lazy";

export const READY_SHADERS_2: readonly ReadyShader[] = [
{ ...{
    "id": "bestsellers-book-showcase",
    "tags": [
      "landing page",
      "full html",
      "website",
      "hero",
      "books",
      "bestsellers",
      "field manuals",
      "editorial",
      "showcase",
      "typography",
      "video",
      "media",
      "scroll",
      "interactive",
      "responsive"
    ],
    "category": "Hero",
    "label": "Bestsellers Book Showcase",
    "thumbnail": "https://threeui.com/thumbnails/bestsellers-book-showcase.jpg",
    "description": "The complete Field Manuals book showcase, preserved unchanged with its editorial layout, authored motion, interactions, and embedded media.",
    "runtime": "Full HTML + DOM/CSS + embedded media",
    "origin": "Owner-supplied HTML Pages source",
    "sourceCommit": "SHA-256 7c1ed1ca4a4c",
    "sourceFiles": [
      "src/shaders/landing-pages/LandingPages.tsx",
      "public/landing-pages/bestsellers-book-showcase.html — byte-exact complete page"
    ],
    "passes": "1 sandboxed full-document renderer",
    "interaction": "Original pointer, keyboard, scroll, navigation, and showcase interactions",
    "asset": "All visual and video data remains embedded in the original HTML",
    "assetCount": 0,
    "importName": "BestsellersBookShowcase",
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
        "default": "iowan-old-style",
        "options": [
          {
            "value": "iowan-old-style",
            "label": "Iowan Old Style"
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
        "default": "500",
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
        "kind": "color",
        "key": "primaryColor",
        "label": "Primary color",
        "default": "#c3a47b"
      },
      {
        "key": "headingSize",
        "label": "Heading size",
        "min": 184,
        "max": 420,
        "step": 1,
        "digits": 0,
        "default": 325
      },
      {
        "key": "bodySize",
        "label": "Body size",
        "min": 12,
        "max": 24,
        "step": 1,
        "digits": 0,
        "default": 17
      },
      {
        "key": "headingLetterSpacing",
        "label": "Heading tracking",
        "min": -0.12,
        "max": 0.08,
        "step": 0.001,
        "digits": 3,
        "default": -0.085
      }
    ],
    "contract": [
      {
        "name": "document",
        "type": "fixed",
        "value": "Complete original bestsellers-book-showcase.html, byte-for-byte"
      },
      {
        "name": "sourceUrl",
        "type": "fixed",
        "value": "/landing-pages/bestsellers-book-showcase.html"
      },
      {
        "name": "headingFont",
        "type": "optional",
        "value": "Iowan Old Style | Instrument Serif | Newsreader | Geist"
      },
      {
        "name": "bodyFont",
        "type": "optional",
        "value": "Iowan Old Style | Geist | Newsreader | Instrument Serif"
      },
      {
        "name": "headingWeight",
        "type": "optional",
        "value": "400 | 500 | 600 | 700"
      },
      {
        "name": "bodyWeight",
        "type": "optional",
        "value": "400 | 500 | 600 | 700"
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
        "value": "Scroll + pointer + keyboard + media controls"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "Original embedded media"
      }
    ]
  }, component: CommunityRenderer3 },
{ ...{
    "id": "sylva-hero",
    "tags": [
      "landing page",
      "full html",
      "website",
      "hero",
      "sylva",
      "living world",
      "nature",
      "moss",
      "forest",
      "roots",
      "green",
      "organic",
      "growth",
      "liquid metal",
      "button",
      "cta",
      "cards",
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "glsl",
      "shader",
      "procedural",
      "dusk",
      "dark mode",
      "pointer",
      "interactive",
      "responsive"
    ],
    "category": "Hero",
    "label": "Sylva",
    "thumbnail": "https://threeui.com/thumbnails/sylva-hero.jpg",
    "description": "The complete Sylva Living Green page, preserved with its Three.js scene, local typography, card imagery, and embedded liquid-metal buttons. The authored page exactly as written: moss-root world, pale flowers, ferns, drifting pollen, and the landing butterfly behind the full hero layout.",
    "runtime": "Full HTML + DOM/CSS + local Three.js",
    "origin": "Owner-supplied HTML Pages source",
    "sourceCommit": "SHA-256 fd922291297d",
    "sourceFiles": [
      "src/shaders/landing-pages/LandingPages.tsx",
      "public/landing-pages/inner-green-3d.html — byte-exact complete page"
    ],
    "passes": "1 sandboxed full-document renderer",
    "interaction": "Original pointer, hover, scroll, and responsive scaling",
    "asset": "Six local assets are packaged at their authored relative paths; the page makes no external request",
    "assetCount": 6,
    "importName": "SylvaHero",
    "controls": [
      {
        "kind": "checkpoint",
        "key": "headingFont",
        "label": "Heading font",
        "default": "lexend",
        "options": [
          {
            "value": "lexend",
            "label": "Lexend"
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
        "default": "lexend",
        "options": [
          {
            "value": "lexend",
            "label": "Lexend"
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
        "default": "300",
        "options": [
          {
            "value": "200",
            "label": "ExtraLight · 200"
          },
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
        "kind": "checkpoint",
        "key": "bodyWeight",
        "label": "Body weight",
        "default": "300",
        "options": [
          {
            "value": "200",
            "label": "ExtraLight · 200"
          },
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
          }
        ]
      },
      {
        "kind": "color",
        "key": "primaryColor",
        "label": "Primary color",
        "default": "#ffffff"
      },
      {
        "key": "headingSize",
        "label": "Heading size",
        "min": 40,
        "max": 92,
        "step": 1,
        "digits": 0,
        "default": 63
      },
      {
        "key": "bodySize",
        "label": "Body size",
        "min": 12,
        "max": 24,
        "step": 0.1,
        "digits": 1,
        "default": 16.5
      },
      {
        "key": "headingLetterSpacing",
        "label": "Heading tracking",
        "min": -0.06,
        "max": 0.12,
        "step": 0.001,
        "digits": 3,
        "default": -0.006
      }
    ],
    "contract": [
      {
        "name": "document",
        "type": "fixed",
        "value": "Complete original inner-green-3d.html, byte-for-byte"
      },
      {
        "name": "sourceUrl",
        "type": "fixed",
        "value": "/landing-pages/inner-green-3d.html"
      },
      {
        "name": "variant",
        "type": "fixed",
        "value": "Living Green"
      },
      {
        "name": "headingFont",
        "type": "optional",
        "value": "Lexend | Instrument Serif | Newsreader | Geist"
      },
      {
        "name": "bodyFont",
        "type": "optional",
        "value": "Lexend | Geist | Newsreader | Instrument Serif"
      },
      {
        "name": "headingWeight",
        "type": "optional",
        "value": "200 | 300 | 400 | 500 | 600"
      },
      {
        "name": "bodyWeight",
        "type": "optional",
        "value": "200 | 300 | 400 | 500"
      },
      {
        "name": "primaryColor",
        "type": "optional",
        "value": "Hex color — the hero ink and the two tints derived from it"
      },
      {
        "name": "typography",
        "type": "optional",
        "value": "Heading size 40–92u + body size + heading tracking, on the page's own design unit"
      },
      {
        "name": "layout",
        "type": "responsive",
        "value": "Original full landing page inside the preview frame"
      },
      {
        "name": "interaction",
        "type": "original",
        "value": "Scroll + pointer + hover"
      },
      {
        "name": "assets",
        "type": "local",
        "value": "inner-green-assets kept at its authored relative path; no external request"
      }
    ],
    "variants": [
      {
        "id": "living-green",
        "label": "Living Green",
        "description": "The authored page exactly as written: moss-root world, pale flowers, ferns, drifting pollen, and the landing butterfly behind the full hero layout.",
        "thumbnail": "https://threeui.com/thumbnails/sylva-hero.jpg",
        "preview": "https://threeui.com/previews/sylva-hero.webm",
        "props": {
          "variant": "living-green"
        }
      }
    ]
  }, component: CommunityRenderer4 }
];
