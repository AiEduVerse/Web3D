import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer54, CommunityRenderer55, CommunityRenderer56, CommunityRenderer57 } from "./shaders-lazy";

export const READY_SHADERS_18: readonly ReadyShader[] = [
{ ...{
    "id": "maccess-workflow",
    "tags": [
      "css",
      "dom",
      "sections",
      "section collection",
      "cards",
      "onboarding",
      "workflow",
      "device",
      "product",
      "illustration",
      "glass",
      "responsive",
      "diagram",
      "editorial intro",
      "newsletter",
      "footer",
      "form",
      "unbranded",
      "variants"
    ],
    "category": "Sections",
    "label": "Sections",
    "thumbnail": "https://threeui.com/thumbnails/maccess-workflow.jpg",
    "description": "Three reusable dark product sections collected into one responsive family.",
    "runtime": "DOM + CSS",
    "origin": "HTML Pages — adapted with neutral copy",
    "sourceCommit": "SHA-256 91315de0cfb8",
    "sourceFiles": [
      "src/shaders/sections/SectionsCollection.tsx",
      "src/shaders/maccess-elements/MaccessElements.tsx",
      "src/shaders/maccess-elements/maccess-elements.css",
      "Original HTML — layout and motion source"
    ],
    "passes": "1 selected responsive DOM/SVG composition",
    "interaction": "Variant selection with authored motion, native form behavior, and reduced-motion fallback",
    "asset": "5 local font subsets + 6 authored SVG illustrations",
    "assetCount": 11,
    "importName": "SectionsCollection",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "React DOM + scoped CSS"
      },
      {
        "name": "source",
        "type": "fixed",
        "value": "Owner-selected reference HTML"
      },
      {
        "name": "theme",
        "type": "fixed",
        "value": "Dark"
      },
      {
        "name": "layout",
        "type": "responsive",
        "value": "Container-relative 16:9 composition"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Reduced-motion safe"
      },
      {
        "name": "assets",
        "type": "owned",
        "value": "Local fonts and illustrations"
      },
      {
        "name": "identity",
        "type": "fixed",
        "value": "Neutral, unbranded copy"
      },
      {
        "name": "variants",
        "type": "fixed",
        "value": "Onboarding Steps + Editorial Intro + Newsletter Footer"
      }
    ],
    "variants": [
      {
        "id": "maccess-workflow",
        "label": "Onboarding Steps",
        "description": "A responsive three-step workspace setup with glass cards and an orbiting connection diagram.",
        "thumbnail": "https://threeui.com/thumbnails/maccess-workflow.jpg",
        "preview": "https://threeui.com/previews/maccess-workflow.webm",
        "props": {}
      },
      {
        "id": "maccess-testimonial-intro",
        "label": "Editorial Intro",
        "description": "A centered editorial statement with a dimly lit device, circuit traces, and oversized gradient typography.",
        "thumbnail": "https://threeui.com/thumbnails/maccess-testimonial-intro.jpg",
        "preview": "https://threeui.com/previews/maccess-testimonial-intro.webm",
        "props": {
          "variant": "editorial-intro"
        }
      },
      {
        "id": "maccess-newsletter-footer",
        "label": "Newsletter Footer",
        "description": "An unbranded footer with an inline newsletter form, oversized closing phrase, and compact legal navigation.",
        "thumbnail": "https://threeui.com/thumbnails/maccess-newsletter-footer.jpg",
        "preview": "https://threeui.com/previews/maccess-newsletter-footer.webm",
        "props": {
          "variant": "newsletter-footer"
        }
      }
    ]
  }, component: CommunityRenderer54 },
{ ...{
    "id": "maccess-testimonial-intro",
    "variantOf": "maccess-workflow",
    "tags": [
      "css",
      "dom",
      "section",
      "editorial",
      "intro",
      "computer",
      "circuits",
      "typography",
      "hero",
      "gradient",
      "unbranded"
    ],
    "category": "Sections",
    "label": "Editorial Intro",
    "thumbnail": "https://threeui.com/thumbnails/maccess-testimonial-intro.jpg",
    "description": "A centered editorial intro built around a dimly lit device illustration, circuit traces, and oversized gradient typography.",
    "runtime": "DOM + CSS",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 91315de0cfb8",
    "sourceFiles": [
      "Original HTML — editorial heading and illustration",
      "src/shaders/maccess-elements/MaccessElements.tsx",
      "src/shaders/maccess-elements/maccess-elements.css"
    ],
    "passes": "1 layered DOM/SVG composition",
    "interaction": "Subtle device float and circuit drift with reduced-motion fallback",
    "asset": "5 local font subsets + 3 authored SVG illustration layers",
    "assetCount": 8,
    "importName": "EditorialIntroSection",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "React DOM + scoped CSS"
      },
      {
        "name": "source",
        "type": "fixed",
        "value": "Owner-selected reference HTML"
      },
      {
        "name": "theme",
        "type": "fixed",
        "value": "Dark"
      },
      {
        "name": "layout",
        "type": "responsive",
        "value": "Container-relative 16:9 composition"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Reduced-motion safe"
      },
      {
        "name": "assets",
        "type": "owned",
        "value": "Local fonts and illustrations"
      }
    ]
  }, component: CommunityRenderer55 },
{ ...{
    "id": "maccess-newsletter-footer",
    "variantOf": "maccess-workflow",
    "tags": [
      "css",
      "dom",
      "section",
      "footer",
      "form",
      "newsletter",
      "navigation",
      "closing phrase",
      "product",
      "dark",
      "unbranded"
    ],
    "category": "Sections",
    "label": "Newsletter Footer",
    "thumbnail": "https://threeui.com/thumbnails/maccess-newsletter-footer.jpg",
    "description": "A dark unbranded product footer with an inline newsletter form, oversized closing phrase, and compact legal navigation.",
    "runtime": "DOM + CSS",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 91315de0cfb8",
    "sourceFiles": [
      "Original HTML — newsletter footer",
      "src/shaders/maccess-elements/MaccessElements.tsx",
      "src/shaders/maccess-elements/maccess-elements.css"
    ],
    "passes": "1 responsive DOM/CSS composition",
    "interaction": "Email validation and animated inline success state",
    "asset": "5 local font subsets + DOM-rendered marker and closing phrase",
    "assetCount": 5,
    "importName": "NewsletterFooterSection",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "React DOM + scoped CSS"
      },
      {
        "name": "source",
        "type": "fixed",
        "value": "Owner-selected reference HTML"
      },
      {
        "name": "theme",
        "type": "fixed",
        "value": "Dark"
      },
      {
        "name": "layout",
        "type": "responsive",
        "value": "Container-relative 16:9 composition"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Reduced-motion safe"
      },
      {
        "name": "assets",
        "type": "owned",
        "value": "Local fonts and illustrations"
      }
    ]
  }, component: CommunityRenderer56 },
{ ...{
    "id": "character-carousel",
    "tags": [
      "css",
      "dom",
      "ui",
      "carousel",
      "filmstrip",
      "wave",
      "cards",
      "portraits",
      "characters",
      "profiles",
      "editorial",
      "perspective",
      "3d",
      "light mode",
      "dark mode",
      "pointer",
      "wheel",
      "keyboard",
      "responsive",
      "interactive",
      "animated",
      "variants"
    ],
    "category": "UI Elements",
    "label": "Character Carousel",
    "thumbnail": "https://threeui.com/thumbnails/character-carousel.jpg",
    "description": "Two authored editorial character-card carousels collected as a light filmstrip and a dark responsive wave.",
    "runtime": "DOM + CSS",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 4c98939e0e2b",
    "sourceFiles": [
      "character-filmstrip.html — complete authored light filmstrip",
      "character-wave.html — complete authored dark wave",
      "src/shaders/character-carousel/sources/character-filmstrip.html",
      "src/shaders/character-carousel/sources/character-wave.html",
      "src/shaders/character-carousel/CharacterCarousel.tsx"
    ],
    "passes": "1 selected responsive DOM/CSS card composition",
    "interaction": "Pointer focus, wheel and arrow navigation, card selection, idle drift, responsive orientation, scale, speed, opacity, and palette",
    "asset": "4 embedded authored portrait JPEGs shared by both exact source documents",
    "assetCount": 4,
    "importName": "CharacterCarousel",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Sandboxed authored DOM/CSS documents"
      },
      {
        "name": "variant",
        "type": "prop",
        "value": "\"filmstrip\" | \"wave\""
      },
      {
        "name": "interaction",
        "type": "input",
        "value": "pointer + wheel + keyboard + card focus"
      },
      {
        "name": "lifecycle",
        "type": "host",
        "value": "responsive + visibility-aware + reduced motion"
      }
    ],
    "controls": [
      {
        "key": "speed",
        "label": "Speed",
        "min": 0,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "scale",
        "label": "Scale",
        "min": 0.7,
        "max": 1.3,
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
        "min": 0.35,
        "max": 1.65,
        "step": 0.01,
        "digits": 2,
        "default": 1
      }
    ],
    "variants": [
      {
        "id": "character-filmstrip",
        "label": "Filmstrip",
        "description": "A warm editorial card deck with framed portraits, numbered identity footers, paper grain, and a deep looping perspective rail.",
        "thumbnail": "https://threeui.com/thumbnails/character-filmstrip.jpg",
        "preview": "https://threeui.com/previews/character-filmstrip.webm",
        "props": {
          "variant": "filmstrip"
        }
      },
      {
        "id": "character-wave",
        "label": "Wave",
        "description": "A dark dimensional card wave with colored profile tiles, responsive horizontal-to-vertical motion, and orientation toggling.",
        "thumbnail": "https://threeui.com/thumbnails/character-wave.jpg",
        "preview": "https://threeui.com/previews/character-wave.webm",
        "props": {
          "variant": "wave"
        }
      }
    ]
  }, component: CommunityRenderer57 }
];
