import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer47, CommunityRenderer48, CommunityRenderer49 } from "./shaders-lazy";

export const READY_SHADERS_15: readonly ReadyShader[] = [
{ ...{
    "id": "generate-button",
    "variantOf": "maccess-glass-button",
    "tags": [
      "css",
      "dom",
      "button",
      "cta",
      "gradient",
      "prismatic",
      "typography",
      "sparkle",
      "glossy",
      "animated"
    ],
    "category": "Buttons",
    "label": "Generate Button",
    "thumbnail": "https://threeui.com/thumbnails/generate-button.jpg",
    "description": "A glossy generate control with prismatic borders, animated lettering, and an illuminated sparkle icon.",
    "runtime": "DOM + CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 58e0c07308a7",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/generate-button.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 CSS button + animated label and icon layers",
    "interaction": "Generate-to-generating text transition and hover illumination",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "GenerateButton",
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
  }, component: CommunityRenderer47 },
{ ...{
    "id": "gradient-pill-button",
    "variantOf": "maccess-glass-button",
    "tags": [
      "css",
      "dom",
      "button",
      "cta",
      "gradient",
      "metallic",
      "pill",
      "arrow",
      "elevation"
    ],
    "category": "Buttons",
    "label": "Gradient Pill Button",
    "thumbnail": "https://threeui.com/thumbnails/gradient-pill-button.jpg",
    "description": "A restrained metallic lesson pill with a masked gradient edge, soft elevation, and arrow icon.",
    "runtime": "DOM + CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 997b9491f3f3",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/gradient-pill-button.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 CSS button + masked gradient border",
    "interaction": "Subtle surface and text hover response",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "GradientPillButton",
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
  }, component: CommunityRenderer48 },
{ ...{
    "id": "gradient-beam-cta",
    "variantOf": "maccess-glass-button",
    "tags": [
      "css",
      "dom",
      "button",
      "cta",
      "gradient",
      "beam",
      "glow",
      "orange",
      "particles",
      "animated"
    ],
    "category": "Buttons",
    "label": "Gradient Beam CTA",
    "thumbnail": "https://threeui.com/thumbnails/gradient-beam-cta.jpg",
    "description": "A dark builder CTA with a rotating orange edge beam, drifting dot texture, and responsive glow.",
    "runtime": "DOM + CSS",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 b546bd6201b9",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/gradient-beam-cta.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 CSS button + animated border and dot layers",
    "interaction": "Continuous beam and dot motion with hover scale, glow, and arrow shift",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "GradientBeamCta",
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
  }, component: CommunityRenderer49 }
];
