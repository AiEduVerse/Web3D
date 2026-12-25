import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer37, CommunityRenderer38, CommunityRenderer39, CommunityRenderer40, CommunityRenderer41 } from "./shaders-lazy";

export const READY_SHADERS_13: readonly ReadyShader[] = [
{ ...{
    "id": "plasma-button",
    "variantOf": "star-portal",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "button",
      "cta",
      "plasma",
      "glow",
      "blue",
      "luminous",
      "interactive"
    ],
    "category": "Buttons",
    "label": "Plasma Button",
    "thumbnail": "https://threeui.com/thumbnails/plasma-button.jpg",
    "description": "The exact deep-blue laboratory field and luminous plasma button with its complete authored shader pair.",
    "runtime": "Raw WebGL",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 eea617fe0e37",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/aetheris-labs.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "2 raw-WebGL passes",
    "interaction": "Pointer-responsive plasma button + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "PlasmaButton",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact Neuform HTML"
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
  }, component: CommunityRenderer37 },
{ ...{
    "id": "tactile-button",
    "variantOf": "star-portal",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "canvas",
      "canvas2d",
      "button",
      "cta",
      "fluid",
      "tactile",
      "interactive"
    ],
    "category": "Buttons",
    "label": "Tactile Button",
    "thumbnail": "https://threeui.com/thumbnails/tactile-button.jpg",
    "description": "The exact fluidic ambient background and tactile raw-WebGL button, isolated from page content.",
    "runtime": "Raw WebGL + Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 1811a6408fb0",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/nexus-tactile.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 ambient pass + 1 button shader pass",
    "interaction": "Pointer-responsive fluid button + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "TactileButton",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact Neuform HTML"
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
  }, component: CommunityRenderer38 },
{ ...{
    "id": "uploading-button",
    "variantOf": "star-portal",
    "tags": [
      "canvas",
      "canvas2d",
      "button",
      "loading",
      "uploading",
      "thinking",
      "progress",
      "orbit",
      "trace",
      "blue",
      "animated"
    ],
    "category": "Buttons",
    "label": "Thinking Button",
    "thumbnail": "https://threeui.com/thumbnails/uploading-button.jpg",
    "description": "A Canvas 2D thinking state with a luminous blue trace orbiting a softly raised blue button.",
    "runtime": "Canvas 2D",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 194da3529f2f",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/uploading-button.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 Canvas 2D plate, label, trace, and bloom composition",
    "interaction": "Continuous thinking trace, synchronized light/dark surfaces, and optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "ThinkingButton",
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
  }, component: CommunityRenderer39 },
{ ...{
    "id": "sliding-text-cta",
    "variantOf": "maccess-glass-button",
    "tags": [
      "css",
      "dom",
      "button",
      "cta",
      "hover",
      "typography",
      "sliding text",
      "blur",
      "pill",
      "animated"
    ],
    "category": "Buttons",
    "label": "Sliding Text CTA",
    "thumbnail": "https://threeui.com/thumbnails/sliding-text-cta.jpg",
    "description": "A dark pill CTA whose label slides, blurs, and resolves into a crisp duplicate on hover.",
    "runtime": "DOM + CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 c637d46a7ff2",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/sliding-text-cta.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 layered CSS button composition",
    "interaction": "Hover lift, sliding text swap, blur, and bottom-light reveal",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "SlidingTextCta",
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
  }, component: CommunityRenderer40 },
{ ...{
    "id": "floating-dots-cta",
    "variantOf": "maccess-glass-button",
    "tags": [
      "css",
      "dom",
      "button",
      "cta",
      "particles",
      "floating dots",
      "glass",
      "blue",
      "highlight",
      "animated"
    ],
    "category": "Buttons",
    "label": "Floating Dots CTA",
    "thumbnail": "https://threeui.com/thumbnails/floating-dots-cta.jpg",
    "description": "A saturated blue CTA with a glass highlight and a continuous stream of floating light points.",
    "runtime": "DOM + CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 19c3fff99d67",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/floating-dots-cta.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 CSS button + 10 animated point layers",
    "interaction": "Floating particles, press scale, and arrow CTA",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "FloatingDotsCta",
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
  }, component: CommunityRenderer41 }
];
