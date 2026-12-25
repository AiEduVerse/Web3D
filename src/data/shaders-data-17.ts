import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer51, CommunityRenderer52, CommunityRenderer53 } from "./shaders-lazy";

export const READY_SHADERS_17: readonly ReadyShader[] = [
{ ...{
    "id": "circle-buttons",
    "tags": [
      "css",
      "dom",
      "button",
      "icon button",
      "circle",
      "circular",
      "round",
      "play",
      "video",
      "media control",
      "plus",
      "add",
      "create",
      "mail",
      "email",
      "send",
      "glass",
      "glassmorphism",
      "amber",
      "gold",
      "dot border",
      "dashed border",
      "tactile",
      "hover",
      "focus",
      "press",
      "disabled",
      "reduced motion",
      "light mode",
      "dark mode",
      "responsive",
      "animated",
      "variants"
    ],
    "category": "Buttons",
    "label": "Circle Buttons",
    "thumbnail": "https://threeui.com/thumbnails/circle-buttons.jpg",
    "description": "Three compact circular icon controls using the exact Dark Glass, Launch, and Dot Border material systems.",
    "runtime": "DOM + CSS",
    "origin": "ThreeUI",
    "sourceCommit": "SHA-256 2e85693f7ada",
    "sourceFiles": [
      "src/shaders/circle-buttons/CircleButtons.tsx",
      "src/shaders/circle-buttons/circle-buttons.css"
    ],
    "passes": "1 layered DOM/CSS circle composition",
    "interaction": "Source-faithful hover and press behavior, focus-visible ring, reduced-motion fallback, and adaptive light/dark palette",
    "asset": "Inline SVG icons; no external runtime assets",
    "assetCount": 0,
    "importName": "CircleButtons",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Semantic button + scoped layered CSS"
      },
      {
        "name": "variants",
        "type": "fixed",
        "value": "Play + Plus + Mail"
      },
      {
        "name": "materials",
        "type": "fixed",
        "value": "Dark Glass + Launch + Dot Border"
      },
      {
        "name": "size",
        "type": "responsive",
        "value": "56–72px diameter"
      },
      {
        "name": "theme",
        "type": "adaptive",
        "value": "Dark (default) | Light"
      },
      {
        "name": "interaction",
        "type": "adaptive",
        "value": "Hover | Focus | Press | Disabled | Reduced motion"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "Three inline SVG icons"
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
        "id": "play",
        "label": "Play",
        "description": "The Dark Glass rectangle reduced to a compact circle with its original charcoal surface, masked edge, and moving conic light.",
        "thumbnail": "https://threeui.com/thumbnails/circle-buttons.jpg",
        "preview": "https://threeui.com/previews/circle-buttons.webm",
        "props": {}
      },
      {
        "id": "plus",
        "label": "Plus",
        "description": "The Launch rectangle's exact amber gradient, 4px base, soft aura, and 2px pressed state around a centered plus glyph.",
        "thumbnail": "https://threeui.com/thumbnails/circle-buttons-plus.jpg",
        "preview": "https://threeui.com/previews/circle-buttons-plus.webm",
        "props": {
          "variant": "plus"
        }
      },
      {
        "id": "mail",
        "label": "Mail",
        "description": "The Dot Border rectangle's transparent face, blue hover fill, four moving corner dots, and sequential dashed frame around a mail glyph.",
        "thumbnail": "https://threeui.com/thumbnails/circle-buttons-mail.jpg",
        "preview": "https://threeui.com/previews/circle-buttons-mail.webm",
        "props": {
          "variant": "mail"
        }
      }
    ]
  }, component: CommunityRenderer51 },
{ ...{
    "id": "liquid-metal-button",
    "tags": [
      "webgl2",
      "webgl",
      "glsl",
      "shader",
      "button",
      "cta",
      "liquid metal",
      "metallic",
      "chromatic",
      "iridescent",
      "dispersion",
      "bloom",
      "glow",
      "ripple",
      "hover",
      "focus",
      "keyboard",
      "interactive",
      "pointer",
      "pill",
      "circle",
      "circular",
      "orb",
      "icon button",
      "plus",
      "play",
      "play button",
      "monotone",
      "colored",
      "diameter",
      "stroke",
      "custom text",
      "dark",
      "sign up",
      "reduced motion",
      "responsive",
      "variants"
    ],
    "category": "Buttons",
    "label": "Liquid Metal Button",
    "thumbnail": "https://threeui.com/thumbnails/liquid-metal-button.jpg",
    "description": "A prismatic liquid-metal control in Sign up pill, Liquid Orb, and configurable Play Circle variants, with pointer-following bloom and press ripples.",
    "runtime": "Raw WebGL 2 + DOM/CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 76624e881a3a",
    "sourceFiles": [
      "src/shaders/liquid-metal-button/liquid-metal-button.html",
      "src/shaders/liquid-metal-button/LiquidMetalButton.tsx"
    ],
    "passes": "Up to 20 — metal, crisp rim, adaptive softening, multi-radius bloom, and composite",
    "interaction": "Hover, focus, pointer-dragged metal, faceted press ripples, and Enter/Space activation",
    "asset": "1 exact authored HTML scene with remote Inter stylesheet and system-font fallback",
    "assetCount": 1,
    "importName": "LiquidMetalButton",
    "contract": [
      {
        "name": "renderer",
        "type": "sandbox",
        "value": "Raw WebGL 2 + DOM/CSS"
      },
      {
        "name": "control",
        "type": "semantic",
        "value": "Native button"
      },
      {
        "name": "variants",
        "type": "fixed",
        "value": "Sign up Pill + Liquid Orb + configurable Play Circle"
      },
      {
        "name": "geometry",
        "type": "optional",
        "value": "72–160 px circle + 1–8 px stroke"
      },
      {
        "name": "appearance",
        "type": "optional",
        "value": "Colored | monotone"
      },
      {
        "name": "content",
        "type": "optional",
        "value": "Custom accessible name"
      },
      {
        "name": "metal",
        "type": "fixed",
        "value": "Spectral dispersion field"
      },
      {
        "name": "post",
        "type": "adaptive",
        "value": "Softening + bloom"
      },
      {
        "name": "interaction",
        "type": "pointer",
        "value": "Hover + drag + ripple"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 2"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Reduced-motion freeze"
      },
      {
        "name": "assets",
        "type": "external",
        "value": "Inter stylesheet + fallback"
      }
    ],
    "variants": [
      {
        "id": "play-circle",
        "label": "Play Circle",
        "description": "A compact icon-only play control with configurable finish, diameter, outline, and accessible label.",
        "thumbnail": "https://threeui.com/thumbnails/liquid-metal-play-button.jpg",
        "preview": "",
        "props": {
          "variant": "play"
        },
        "controls": [
          {
            "kind": "choice",
            "key": "rendering",
            "label": "Rendering",
            "default": "colored",
            "options": [
              {
                "value": "colored",
                "label": "Colored"
              },
              {
                "value": "monotone",
                "label": "Monotone"
              }
            ]
          },
          {
            "key": "diameter",
            "label": "Diameter",
            "min": 72,
            "max": 160,
            "step": 1,
            "digits": 0,
            "default": 88
          },
          {
            "key": "strokeWidth",
            "label": "Stroke width",
            "min": 1,
            "max": 8,
            "step": 0.5,
            "digits": 1,
            "default": 3
          },
          {
            "kind": "text",
            "key": "text",
            "label": "Accessible label",
            "default": "Play",
            "maxLength": 24,
            "placeholder": "Play"
          }
        ]
      },
      {
        "id": "pill",
        "label": "Sign up Pill",
        "description": "The original authored liquid-metal Sign up pill with its complete spectral field, bloom, pointer well, and faceted press ripple.",
        "thumbnail": "https://threeui.com/thumbnails/liquid-metal-button.jpg",
        "preview": "https://threeui.com/previews/liquid-metal-button.webm",
        "props": {
          "variant": "pill"
        }
      },
      {
        "id": "circle",
        "label": "Liquid Orb",
        "description": "The exact liquid-metal WebGL field measured through a compact 56–72px circular plus control, preserving every original interaction and post-process pass.",
        "thumbnail": "https://threeui.com/thumbnails/liquid-metal-button-circle.jpg",
        "preview": "https://threeui.com/previews/liquid-metal-button-circle.webm",
        "props": {
          "variant": "circle"
        }
      }
    ]
  }, component: CommunityRenderer52 },
{ ...{
    "id": "lumen-cta",
    "variantOf": "maccess-glass-button",
    "tags": [
      "button",
      "cta",
      "pill",
      "gradient",
      "purple",
      "violet",
      "indigo",
      "dark",
      "glow",
      "ring",
      "dot",
      "glass",
      "glassmorphism",
      "ghost",
      "outline",
      "fintech",
      "banking",
      "card",
      "lumen",
      "dom",
      "css",
      "hover",
      "light mode",
      "dark mode",
      "variants",
      "accessible",
      "responsive"
    ],
    "category": "Buttons",
    "label": "Lumen CTA",
    "thumbnail": "https://threeui.com/thumbnails/lumen-cta.jpg",
    "description": "The Lumen call-to-action pill: a six-stop violet gradient running black to lilac, a hairline inner highlight, a soft cast glow, and the small open ring that trails the label.",
    "runtime": "DOM + CSS",
    "origin": "Owner-supplied HTML Pages source",
    "sourceCommit": "SHA-256 8992e7c0ceb4",
    "sourceFiles": [
      "src/shaders/lumen-cta/LumenCta.tsx",
      "src/shaders/lumen-cta/lumen-cta.css",
      "src/shaders/lumen-cta/sources/lumen.html"
    ],
    "passes": "1 DOM element with a gradient fill, inset highlight, and cast shadow",
    "interaction": "Hover brightness lift, focus-visible ring, and disabled state",
    "asset": "No binary assets — the pill is entirely CSS",
    "assetCount": 0,
    "importName": "LumenCta",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "DOM + CSS"
      },
      {
        "name": "variant",
        "type": "choice",
        "value": "Primary | Ghost"
      },
      {
        "name": "geometry",
        "type": "fixed",
        "value": "45px tall, 999px radius, 30px side padding, 10px gap"
      },
      {
        "name": "gradient",
        "type": "fixed",
        "value": "90deg, six authored stops from #050014 to #9470d9"
      },
      {
        "name": "ring",
        "type": "toggle",
        "value": "7px open circle at 1.3px, trailing the label"
      },
      {
        "name": "mode",
        "type": "choice",
        "value": "Dark | Light backdrop"
      },
      {
        "name": "palette",
        "type": "adjustable",
        "value": "Hue, saturation, and brightness at the boundary"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Reduced motion removes the hover transition"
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
  }, component: CommunityRenderer53 }
];
