import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer42, CommunityRenderer43, CommunityRenderer44, CommunityRenderer45, CommunityRenderer46 } from "./shaders-lazy";

export const READY_SHADERS_14: readonly ReadyShader[] = [
{ ...{
    "id": "launch-button",
    "variantOf": "maccess-glass-button",
    "tags": [
      "css",
      "dom",
      "button",
      "cta",
      "lightning",
      "amber",
      "tactile",
      "glow",
      "launch"
    ],
    "category": "Buttons",
    "label": "Launch Button",
    "thumbnail": "https://threeui.com/thumbnails/launch-button.jpg",
    "description": "A warm amber launch control with tactile depth, a soft aura, and a compact lightning icon.",
    "runtime": "DOM + CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 cf5af6894c44",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/launch-button.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 layered CSS button composition",
    "interaction": "Hover aura and pressed-depth response",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "LaunchButton",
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
  }, component: CommunityRenderer42 },
{ ...{
    "id": "dot-border-button",
    "variantOf": "maccess-glass-button",
    "tags": [
      "css",
      "dom",
      "button",
      "cta",
      "border",
      "dashed",
      "corner dots",
      "outline",
      "animated"
    ],
    "category": "Buttons",
    "label": "Dot Border Button",
    "thumbnail": "https://threeui.com/thumbnails/dot-border-button.jpg",
    "description": "A bright creation CTA framed by four corner dots and sequentially drawn dashed border segments.",
    "runtime": "DOM + CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 102432f7d612",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/dot-border-button.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 CSS button + 8 border detail layers",
    "interaction": "Sequenced corner-dot and border-line hover animation",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "DotBorderButton",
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
  }, component: CommunityRenderer43 },
{ ...{
    "id": "gradient-cta",
    "variantOf": "maccess-glass-button",
    "tags": [
      "css",
      "dom",
      "button",
      "cta",
      "gradient",
      "amber",
      "sheen",
      "pill",
      "elevation",
      "hover"
    ],
    "category": "Buttons",
    "label": "Gradient CTA",
    "thumbnail": "https://threeui.com/thumbnails/gradient-cta.jpg",
    "description": "A sunlit amber pill CTA with inset highlights, deep elevation, and a rising hover sheen.",
    "runtime": "DOM + CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 ccd6aec8c419",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/gradient-cta.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 layered CSS button composition",
    "interaction": "Rising highlight overlay and responsive shadow",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "GradientCta",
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
  }, component: CommunityRenderer44 },
{ ...{
    "id": "spinning-border-button",
    "variantOf": "maccess-glass-button",
    "tags": [
      "css",
      "dom",
      "button",
      "cta",
      "border",
      "beam",
      "hover",
      "graphite",
      "rotating",
      "animated"
    ],
    "category": "Buttons",
    "label": "Spinning Border Button",
    "thumbnail": "https://threeui.com/thumbnails/spinning-border-button.jpg",
    "description": "A compact graphite CTA that replaces its static edge with a rotating white border beam on hover.",
    "runtime": "DOM + CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 560e2dea081c",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/spinning-border-button.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 CSS button + rotating conic border",
    "interaction": "Hover lift, border spin, text brightening, and arrow shift",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "SpinningBorderButton",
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
  }, component: CommunityRenderer45 },
{ ...{
    "id": "glassmorphism-cta",
    "variantOf": "maccess-glass-button",
    "tags": [
      "css",
      "dom",
      "button",
      "cta",
      "glassmorphism",
      "glass",
      "portrait",
      "glow",
      "generative",
      "animated"
    ],
    "category": "Buttons",
    "label": "Glassmorphism CTA",
    "thumbnail": "https://threeui.com/thumbnails/glassmorphism-cta.jpg",
    "description": "A glass pill CTA with a revolving highlight, advisor portrait, and a glowing generative-action icon.",
    "runtime": "DOM + CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 badf81beed19",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/glassmorphism-cta.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 glass CSS button + 2 rotating highlight layers",
    "interaction": "Continuous border shimmer, hover scale, and glow",
    "asset": "1 authored remote 320w portrait reference",
    "assetCount": 1,
    "importName": "GlassmorphismCta",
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
  }, component: CommunityRenderer46 }
];
