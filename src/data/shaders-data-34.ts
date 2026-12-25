import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer109 } from "./shaders-lazy";

export const READY_SHADERS_34: readonly ReadyShader[] = [
{ ...{
    "id": "brand-orbs",
    "tags": [
      "canvas",
      "canvas2d",
      "ui",
      "loading",
      "loader",
      "status",
      "spinner",
      "agent",
      "thinking",
      "orb",
      "dots",
      "particles",
      "brand",
      "logo",
      "claude",
      "anthropic",
      "openai",
      "chatgpt",
      "codex",
      "cursor",
      "gemini",
      "google",
      "figma",
      "framer",
      "react",
      "swift",
      "apple",
      "designcode",
      "aura",
      "dreamcut",
      "ux",
      "css",
      "ios",
      "neuform",
      "github",
      "x",
      "twitter",
      "instagram",
      "threads",
      "meta",
      "linkedin",
      "email",
      "small",
      "20px",
      "medium",
      "56px",
      "light mode",
      "dark mode",
      "dark default",
      "reduced motion",
      "animated",
      "variants"
    ],
    "category": "UI Elements",
    "label": "Brand Orbs",
    "thumbnail": "https://threeui.com/thumbnails/brand-orbs.jpg",
    "description": "Twenty-three animated brand marks rebuilt as small and medium dimensional dot orbs for AI status, product activity, and compact loading states.",
    "runtime": "Canvas 2D",
    "origin": "HTML Pages — inspired by Thinking Orbs",
    "sourceCommit": "SHA-256 c2733de8cf7b",
    "sourceFiles": [
      "brand-orbs-v2.html — complete authored specimen library",
      "src/shaders/brand-orbs/sources/brand-orbs-v2.html",
      "src/shaders/brand-orbs/BrandOrbs.tsx"
    ],
    "passes": "1 transparent Canvas 2D dot-lattice pass",
    "interaction": "Twenty-three variants, small and medium presets, dark-first theme, speed, pause, reduced motion, visibility pause, and deterministic restart",
    "asset": "Embedded vector paths and procedural geometry; no external runtime assets",
    "assetCount": 0,
    "importName": "BrandOrbs",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Sandboxed authored Canvas 2D engine"
      },
      {
        "name": "variants",
        "type": "fixed",
        "value": "23 brand marks"
      },
      {
        "name": "size",
        "type": "fixed",
        "value": "Small 20px | Medium 56px (default)"
      },
      {
        "name": "theme",
        "type": "adaptive",
        "value": "Dark (default) | Light"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Speed | Pause | Reduced motion | Visibility"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "Vector paths + procedural dots"
      }
    ],
    "controls": [
      {
        "kind": "choice",
        "key": "size",
        "label": "Size",
        "default": "medium",
        "options": [
          {
            "value": "small",
            "label": "Small"
          },
          {
            "value": "medium",
            "label": "Medium"
          }
        ]
      },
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
        "key": "speed",
        "label": "Speed",
        "min": 0.25,
        "max": 2,
        "step": 0.05,
        "digits": 2,
        "default": 1
      }
    ],
    "variants": [
      {
        "id": "claude",
        "label": "Claude Code",
        "description": "A warm radial spark burst that expands and contracts around a bright core.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs.jpg",
        "preview": "https://threeui.com/previews/brand-orbs.webm",
        "props": {}
      },
      {
        "id": "openai",
        "label": "OpenAI",
        "description": "An interlocking six-loop bloom traced as a rotating monochrome dot lattice.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-openai.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-openai.webm",
        "props": {
          "variant": "openai"
        }
      },
      {
        "id": "codex",
        "label": "Codex",
        "description": "A rounded command-prompt mark that breathes as a dimensional prompt blob.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-codex.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-codex.webm",
        "props": {
          "variant": "codex"
        }
      },
      {
        "id": "cursor",
        "label": "Cursor",
        "description": "The Cursor arrow and frame resolved in dots with a timed click ripple.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-cursor.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-cursor.webm",
        "props": {
          "variant": "cursor"
        }
      },
      {
        "id": "gemini",
        "label": "Gemini",
        "description": "A four-point Gemini twinkle with orbiting light and a soft central pulse.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-gemini.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-gemini.webm",
        "props": {
          "variant": "gemini"
        }
      },
      {
        "id": "figma",
        "label": "Figma",
        "description": "Five dot swatches morph through the familiar stacked Figma silhouette.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-figma.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-figma.webm",
        "props": {
          "variant": "figma"
        }
      },
      {
        "id": "framer",
        "label": "Framer",
        "description": "The folded Framer F rendered as shifting blue dot bands.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-framer.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-framer.webm",
        "props": {
          "variant": "framer"
        }
      },
      {
        "id": "react",
        "label": "React",
        "description": "Three luminous electron ellipses orbit a bright React nucleus.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-react.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-react.webm",
        "props": {
          "variant": "react"
        }
      },
      {
        "id": "swift",
        "label": "Swift",
        "description": "The Swift bird silhouette sweeps through a warm coral dot field.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-swift.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-swift.webm",
        "props": {
          "variant": "swift"
        }
      },
      {
        "id": "designcode",
        "label": "DesignCode",
        "description": "The DesignCode monogram travels through a dense spherical dot field.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-designcode.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-designcode.webm",
        "props": {
          "variant": "designcode"
        }
      },
      {
        "id": "aura",
        "label": "Aura",
        "description": "Aura's native asymmetric dot field carries an expanding halo of light.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-aura.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-aura.webm",
        "props": {
          "variant": "aura"
        }
      },
      {
        "id": "dreamcut",
        "label": "DreamCut",
        "description": "Six tapered petals open, breathe, and rotate as a DreamCut bloom.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-dreamcut.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-dreamcut.webm",
        "props": {
          "variant": "dreamcut"
        }
      },
      {
        "id": "ui",
        "label": "UI",
        "description": "A paneled interface window assembles from cool blue dot segments.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-ui.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-ui.webm",
        "props": {
          "variant": "ui"
        }
      },
      {
        "id": "ux",
        "label": "UX",
        "description": "A warm journey curve connects three pulsing experience nodes.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-ux.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-ux.webm",
        "props": {
          "variant": "ux"
        }
      },
      {
        "id": "css",
        "label": "CSS",
        "description": "The CSS lettermark emerges as a purple scan moving through a rounded field.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-css.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-css.webm",
        "props": {
          "variant": "css"
        }
      },
      {
        "id": "ios",
        "label": "iOS",
        "description": "The iOS wordmark is sampled into an even monochrome dot matrix.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-ios.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-ios.webm",
        "props": {
          "variant": "ios"
        }
      },
      {
        "id": "neuform",
        "label": "Neuform",
        "description": "Eight directional Neuform chevrons rotate around a precise center.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-neuform.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-neuform.webm",
        "props": {
          "variant": "neuform"
        }
      },
      {
        "id": "github",
        "label": "GitHub",
        "description": "The Octocat silhouette appears as negative space inside a luminous orb.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-github.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-github.webm",
        "props": {
          "variant": "github"
        }
      },
      {
        "id": "x",
        "label": "X",
        "description": "The X mark is swept by a rotating highlight around its diagonal strokes.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-x.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-x.webm",
        "props": {
          "variant": "x"
        }
      },
      {
        "id": "instagram",
        "label": "Instagram",
        "description": "The Instagram camera mark glows through a violet-to-orange dot gradient.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-instagram.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-instagram.webm",
        "props": {
          "variant": "instagram"
        }
      },
      {
        "id": "threads",
        "label": "Threads",
        "description": "The Threads loop is traced by an angular highlight sweep.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-threads.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-threads.webm",
        "props": {
          "variant": "threads"
        }
      },
      {
        "id": "linkedin",
        "label": "LinkedIn",
        "description": "The LinkedIn mark scans across a blue rounded-square field.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-linkedin.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-linkedin.webm",
        "props": {
          "variant": "linkedin"
        }
      },
      {
        "id": "email",
        "label": "Email",
        "description": "A dimensional dotted envelope opens and sends a traveling signal.",
        "thumbnail": "https://threeui.com/thumbnails/brand-orbs-email.jpg",
        "preview": "https://threeui.com/previews/brand-orbs-email.webm",
        "props": {
          "variant": "email"
        }
      }
    ]
  }, component: CommunityRenderer109 }
];
