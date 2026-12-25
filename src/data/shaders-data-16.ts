import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer50 } from "./shaders-lazy";

export const READY_SHADERS_16: readonly ReadyShader[] = [
{ ...{
    "id": "maccess-glass-button",
    "tags": [
      "css",
      "dom",
      "button",
      "cta",
      "rectangle",
      "rectangular",
      "glass",
      "glassmorphism",
      "dark glass",
      "dot border",
      "technical outline",
      "launch",
      "amber",
      "tactile",
      "hover",
      "focus",
      "press",
      "light mode",
      "dark mode",
      "animated",
      "variants",
      "dark pill legacy"
    ],
    "category": "Buttons",
    "label": "Rectangle Buttons",
    "thumbnail": "https://threeui.com/thumbnails/maccess-glass-button.jpg",
    "description": "Thirteen authored rectangle-button and animated CTA treatments collected into one family.",
    "runtime": "DOM + CSS",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 91315de0cfb8",
    "sourceFiles": [
      "src/shaders/rectangle-buttons/RectangleButtons.tsx",
      "maccess.html — shared button treatment",
      "src/shaders/maccess-elements/MaccessElements.tsx",
      "src/shaders/maccess-elements/maccess-elements.css",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx",
      "src/shaders/neuform-isolated/sources/launch-button.html",
      "src/shaders/neuform-isolated/sources/dot-border-button.html",
      "src/shaders/neuform-isolated/sources/floating-dots-cta.html",
      "src/shaders/neuform-isolated/sources/sliding-text-cta.html",
      "src/shaders/neuform-isolated/sources/gradient-beam-cta.html",
      "src/shaders/neuform-isolated/sources/gradient-pill-button.html",
      "src/shaders/neuform-isolated/sources/generate-button.html",
      "src/shaders/neuform-isolated/sources/glassmorphism-cta.html",
      "src/shaders/neuform-isolated/sources/spinning-border-button.html",
      "src/shaders/neuform-isolated/sources/gradient-cta.html",
      "src/shaders/lumen-cta/LumenCta.tsx",
      "src/shaders/lumen-cta/lumen-cta.css",
      "src/shaders/lumen-cta/sources/lumen.html"
    ],
    "passes": "1 selected DOM/CSS button composition",
    "interaction": "Variant selection with authored hover, focus, motion, and palette behavior",
    "asset": "5 local SF Pro font subsets + 1 authored remote portrait reference",
    "assetCount": 6,
    "importName": "RectangleButtons",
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
        "name": "variants",
        "type": "fixed",
        "value": "Dark Glass + Launch + Dot Border + Floating Dots + Sliding Text + Gradient Beam + Gradient Pill + Generate + Glassmorphism + Spinning Border + Gradient + Lumen CTA + Lumen CTA Ghost"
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
        "id": "dark-pill",
        "label": "Dark Glass",
        "description": "A deep charcoal glass rectangle with a softly revolving inner highlight and restrained metallic type.",
        "thumbnail": "https://threeui.com/thumbnails/maccess-glass-button.jpg",
        "preview": "https://threeui.com/previews/maccess-glass-button.webm",
        "props": {}
      },
      {
        "id": "launch-button",
        "label": "Launch Button",
        "description": "A warm amber launch control with tactile depth, a soft aura, and a compact lightning icon.",
        "thumbnail": "https://threeui.com/thumbnails/launch-button.jpg",
        "preview": "https://threeui.com/previews/launch-button.webm",
        "props": {
          "variant": "launch-button"
        }
      },
      {
        "id": "dot-border-button",
        "label": "Dot Border Button",
        "description": "A bright creation CTA framed by four corner dots and sequentially drawn dashed border segments.",
        "thumbnail": "https://threeui.com/thumbnails/dot-border-button.jpg",
        "preview": "https://threeui.com/previews/dot-border-button.webm",
        "props": {
          "variant": "dot-border-button"
        }
      },
      {
        "id": "floating-dots-cta",
        "label": "Floating Dots CTA",
        "description": "A saturated blue CTA with a glass highlight and a continuous stream of floating light points.",
        "thumbnail": "https://threeui.com/thumbnails/floating-dots-cta.jpg",
        "preview": "https://threeui.com/previews/floating-dots-cta.webm",
        "props": {
          "variant": "floating-dots-cta"
        }
      },
      {
        "id": "sliding-text-cta",
        "label": "Sliding Text CTA",
        "description": "A dark rectangle CTA whose label slides, blurs, and resolves into a crisp duplicate on hover.",
        "thumbnail": "https://threeui.com/thumbnails/sliding-text-cta.jpg",
        "preview": "https://threeui.com/previews/sliding-text-cta.webm",
        "props": {
          "variant": "sliding-text-cta"
        }
      },
      {
        "id": "gradient-beam-cta",
        "label": "Gradient Beam CTA",
        "description": "A dark builder CTA with a rotating orange edge beam, drifting dot texture, and responsive glow.",
        "thumbnail": "https://threeui.com/thumbnails/gradient-beam-cta.jpg",
        "preview": "https://threeui.com/previews/gradient-beam-cta.webm",
        "props": {
          "variant": "gradient-beam-cta"
        }
      },
      {
        "id": "gradient-pill-button",
        "label": "Gradient Pill Button",
        "description": "A restrained metallic lesson control with a masked gradient edge, soft elevation, and arrow icon.",
        "thumbnail": "https://threeui.com/thumbnails/gradient-pill-button.jpg",
        "preview": "https://threeui.com/previews/gradient-pill-button.webm",
        "props": {
          "variant": "gradient-pill-button"
        }
      },
      {
        "id": "generate-button",
        "label": "Generate Button",
        "description": "A glossy generate control with prismatic borders, animated lettering, and an illuminated sparkle icon.",
        "thumbnail": "https://threeui.com/thumbnails/generate-button.jpg",
        "preview": "https://threeui.com/previews/generate-button.webm",
        "props": {
          "variant": "generate-button"
        }
      },
      {
        "id": "glassmorphism-cta",
        "label": "Glassmorphism CTA",
        "description": "A glass CTA with a revolving highlight, advisor portrait, and a glowing generative-action icon.",
        "thumbnail": "https://threeui.com/thumbnails/glassmorphism-cta.jpg",
        "preview": "https://threeui.com/previews/glassmorphism-cta.webm",
        "props": {
          "variant": "glassmorphism-cta"
        }
      },
      {
        "id": "spinning-border-button",
        "label": "Spinning Border Button",
        "description": "A compact graphite CTA that replaces its static edge with a rotating white border beam on hover.",
        "thumbnail": "https://threeui.com/thumbnails/spinning-border-button.jpg",
        "preview": "https://threeui.com/previews/spinning-border-button.webm",
        "props": {
          "variant": "spinning-border-button"
        }
      },
      {
        "id": "gradient-cta",
        "label": "Gradient CTA",
        "description": "A sunlit amber CTA with inset highlights, deep elevation, and a rising hover sheen.",
        "thumbnail": "https://threeui.com/thumbnails/gradient-cta.jpg",
        "preview": "https://threeui.com/previews/gradient-cta.webm",
        "props": {
          "variant": "gradient-cta"
        }
      },
      {
        "id": "lumen-cta",
        "label": "Lumen CTA",
        "description": "The authored six-stop violet gradient pill with its inner highlight, cast glow, and trailing open ring.",
        "thumbnail": "https://threeui.com/thumbnails/lumen-cta.jpg",
        "preview": "https://threeui.com/previews/lumen-cta.webm",
        "props": {
          "variant": "lumen-cta"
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
        "id": "lumen-cta-ghost",
        "label": "Lumen CTA Ghost",
        "description": "The authored sibling pill with the same geometry, a blurred glass fill, and a hairline outline.",
        "thumbnail": "https://threeui.com/thumbnails/lumen-cta-ghost.jpg",
        "preview": "https://threeui.com/previews/lumen-cta-ghost.webm",
        "props": {
          "variant": "lumen-cta-ghost"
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
  }, component: CommunityRenderer50 }
];
