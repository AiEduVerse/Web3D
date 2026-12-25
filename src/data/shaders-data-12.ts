import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer33, CommunityRenderer34, CommunityRenderer35, CommunityRenderer36 } from "./shaders-lazy";

export const READY_SHADERS_12: readonly ReadyShader[] = [
{ ...{
    "id": "star-portal",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "canvas",
      "canvas2d",
      "css",
      "button",
      "shader buttons",
      "cta",
      "particles",
      "stars",
      "pill",
      "holographic",
      "ignition",
      "induction",
      "plasma",
      "tactile",
      "thinking",
      "uploading",
      "interactive",
      "animated",
      "variants"
    ],
    "category": "Buttons",
    "label": "Shader Buttons",
    "thumbnail": "https://threeui.com/thumbnails/star-portal.jpg",
    "description": "Six authored shader and canvas button treatments collected into one interactive family.",
    "runtime": "Raw WebGL + Canvas 2D + CSS",
    "origin": "Neuform + owner-selected HTML",
    "sourceCommit": "SHA-256 002199215e12",
    "sourceFiles": [
      "src/shaders/shader-buttons/ShaderButtons.tsx",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx",
      "src/shaders/neuform-isolated/sources/imaginie-starfield.html",
      "src/shaders/neuform-isolated/sources/ignition-terminal.html",
      "src/shaders/neuform-isolated/sources/valence-core.html",
      "src/shaders/neuform-isolated/sources/aetheris-labs.html",
      "src/shaders/neuform-isolated/sources/nexus-tactile.html",
      "src/shaders/neuform-isolated/sources/uploading-button.html"
    ],
    "passes": "1 selected shader, canvas, and CSS button composition",
    "interaction": "Variant selection with authored pointer, hover, motion, and palette behavior",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "ShaderButtons",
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
      },
      {
        "name": "variants",
        "type": "fixed",
        "value": "Star Portal + Ignition + Induction + Plasma + Tactile + Thinking"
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
        "id": "star-portal",
        "label": "Star Portal",
        "description": "Two drifting Canvas 2D star fields with an authored holographic pill button.",
        "thumbnail": "https://threeui.com/thumbnails/star-portal.jpg",
        "preview": "https://threeui.com/previews/star-portal.webm",
        "props": {}
      },
      {
        "id": "ignition-button",
        "label": "Ignition",
        "description": "A raw-WebGL ambient field with a tactile ignition control.",
        "thumbnail": "https://threeui.com/thumbnails/ignition-button.jpg",
        "preview": "https://threeui.com/previews/ignition-button.webm",
        "props": {
          "variant": "ignition-button"
        }
      },
      {
        "id": "induction-button",
        "label": "Induction",
        "description": "A kinetic ambient field paired with a raw-WebGL induction button.",
        "thumbnail": "https://threeui.com/thumbnails/induction-button.jpg",
        "preview": "https://threeui.com/previews/induction-button.webm",
        "props": {
          "variant": "induction-button"
        }
      },
      {
        "id": "plasma-button",
        "label": "Plasma",
        "description": "A deep-blue laboratory field with a luminous plasma control.",
        "thumbnail": "https://threeui.com/thumbnails/plasma-button.jpg",
        "preview": "https://threeui.com/previews/plasma-button.webm",
        "props": {
          "variant": "plasma-button"
        }
      },
      {
        "id": "tactile-button",
        "label": "Tactile",
        "description": "A fluid ambient background with a tactile raw-WebGL button.",
        "thumbnail": "https://threeui.com/thumbnails/tactile-button.jpg",
        "preview": "https://threeui.com/previews/tactile-button.webm",
        "props": {
          "variant": "tactile-button"
        }
      },
      {
        "id": "uploading-button",
        "label": "Thinking",
        "description": "A luminous Canvas 2D trace orbiting a softly raised blue button.",
        "thumbnail": "https://threeui.com/thumbnails/uploading-button.jpg",
        "preview": "https://threeui.com/previews/uploading-button.webm",
        "props": {
          "variant": "uploading-button"
        }
      }
    ]
  }, component: CommunityRenderer33 },
{ ...{
    "id": "particle-orb",
    "tags": [
      "canvas",
      "canvas2d",
      "particles",
      "orb",
      "sphere",
      "network",
      "nodes",
      "background",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Particle Orb",
    "thumbnail": "https://threeui.com/thumbnails/particle-orb.jpg",
    "description": "The exact autonomous-system particle orb and connective field isolated from its source page.",
    "runtime": "Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 4acc5f965c2c",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/synthesis-orb.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 Canvas 2D particle-network pass",
    "interaction": "Autonomous particle motion + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "ParticleOrbField",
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
  }, component: CommunityRenderer34 },
{ ...{
    "id": "ignition-button",
    "variantOf": "star-portal",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "css",
      "button",
      "cta",
      "tactile",
      "glow",
      "ambient",
      "interactive"
    ],
    "category": "Buttons",
    "label": "Ignition Button",
    "thumbnail": "https://threeui.com/thumbnails/ignition-button.jpg",
    "description": "The exact raw-WebGL ambient field and tactile ignition button, without the surrounding terminal page.",
    "runtime": "Raw WebGL + CSS",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 dd2a59a9f93f",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/ignition-terminal.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "2 raw-WebGL passes",
    "interaction": "Pointer-responsive shader button + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "IgnitionButton",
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
  }, component: CommunityRenderer35 },
{ ...{
    "id": "induction-button",
    "variantOf": "star-portal",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "canvas",
      "canvas2d",
      "button",
      "cta",
      "kinetic",
      "glow",
      "interactive"
    ],
    "category": "Buttons",
    "label": "Induction Button",
    "thumbnail": "https://threeui.com/thumbnails/induction-button.jpg",
    "description": "The exact kinetic induction background and raw-WebGL button isolated as one interactive effect.",
    "runtime": "Raw WebGL + Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 26b21d497280",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/valence-core.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 ambient pass + 1 button shader pass",
    "interaction": "Pointer-driven kinetic button + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "InductionButton",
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
  }, component: CommunityRenderer36 }
];
