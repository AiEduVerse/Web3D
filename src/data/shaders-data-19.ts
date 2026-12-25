import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer58, CommunityRenderer59, CommunityRenderer60, CommunityRenderer61, CommunityRenderer62 } from "./shaders-lazy";

export const READY_SHADERS_19: readonly ReadyShader[] = [
{ ...{
    "id": "character-filmstrip",
    "variantOf": "character-carousel",
    "tags": [
      "css",
      "dom",
      "ui",
      "carousel",
      "filmstrip",
      "cards",
      "portraits",
      "characters",
      "profiles",
      "editorial",
      "paper",
      "grain",
      "beige",
      "perspective",
      "3d",
      "light mode",
      "pointer",
      "wheel",
      "keyboard",
      "responsive",
      "interactive",
      "animated"
    ],
    "category": "UI Elements",
    "label": "Character Filmstrip",
    "thumbnail": "https://threeui.com/thumbnails/character-filmstrip.jpg",
    "description": "A warm editorial character filmstrip with framed portraits, numbered identity footers, paper grain, and a looping perspective rail.",
    "runtime": "DOM + CSS",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 4c98939e0e2b",
    "sourceFiles": [
      "character-filmstrip.html — complete authored source",
      "src/shaders/character-carousel/sources/character-filmstrip.html",
      "src/shaders/character-carousel/CharacterCarousel.tsx"
    ],
    "passes": "1 responsive DOM/CSS card composition",
    "interaction": "Pointer focus, wheel and arrow navigation, card selection, idle drift, scale, speed, opacity, and palette",
    "asset": "4 embedded authored portrait JPEGs",
    "assetCount": 4,
    "importName": "CharacterFilmstrip",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Sandboxed authored light filmstrip"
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
    ]
  }, component: CommunityRenderer58 },
{ ...{
    "id": "character-wave",
    "variantOf": "character-carousel",
    "tags": [
      "css",
      "dom",
      "ui",
      "carousel",
      "wave",
      "cards",
      "portraits",
      "characters",
      "profiles",
      "editorial",
      "perspective",
      "3d",
      "dark mode",
      "orientation",
      "pointer",
      "wheel",
      "keyboard",
      "responsive",
      "interactive",
      "animated"
    ],
    "category": "UI Elements",
    "label": "Character Wave",
    "thumbnail": "https://threeui.com/thumbnails/character-wave.jpg",
    "description": "A dark dimensional character-card wave with colored tiles, responsive horizontal-to-vertical motion, and orientation toggling.",
    "runtime": "DOM + CSS",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 6726cf0db527",
    "sourceFiles": [
      "character-wave.html — complete authored source",
      "src/shaders/character-carousel/sources/character-wave.html",
      "src/shaders/character-carousel/CharacterCarousel.tsx"
    ],
    "passes": "1 responsive DOM/CSS card composition",
    "interaction": "Pointer focus, wheel and arrow navigation, card selection, double-click/Space orientation, idle drift, scale, speed, opacity, and palette",
    "asset": "4 embedded authored portrait JPEGs",
    "assetCount": 4,
    "importName": "CharacterWave",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Sandboxed authored dark wave"
      },
      {
        "name": "interaction",
        "type": "input",
        "value": "pointer + wheel + keyboard + card focus + orientation toggle"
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
    ]
  }, component: CommunityRenderer59 },
{ ...{
    "id": "gallery",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "ui",
      "gallery",
      "carousel",
      "image ribbon",
      "cylindrical",
      "spiral",
      "editorial",
      "portraits",
      "light mode",
      "paper",
      "grid",
      "responsive",
      "reduced motion",
      "animated"
    ],
    "category": "UI Elements",
    "label": "Gallery",
    "thumbnail": "https://threeui.com/thumbnails/gallery.jpg",
    "description": "The isolated Vantrix hero image ribbon: sixteen curved editorial panels orbiting a vertical cylindrical rail on a quiet paper grid.",
    "runtime": "Three.js r149",
    "origin": "Aura local HTML",
    "sourceCommit": "SHA-256 f7a576d4db08",
    "sourceFiles": [
      "Vantrix Studio Landing Page Template.html — hero carousel only",
      "src/shaders/gallery/Gallery.tsx",
      "src/shaders/gallery/gallery.css",
      "src/shaders/gallery/assets/gallery-1.webp",
      "src/shaders/gallery/assets/gallery-2.webp",
      "src/shaders/gallery/assets/gallery-3.webp",
      "src/shaders/gallery/assets/gallery-4.webp",
      "src/shaders/gallery/assets/gallery-5.webp"
    ],
    "passes": "1 live Three.js scene with 16 textured cylindrical panels",
    "interaction": "Automatic rotation and vertical drift, responsive DPR-capped resize, reduced-motion still frame, and visibility-aware lifecycle",
    "asset": "5 locally optimized authored gallery images",
    "assetCount": 5,
    "importName": "Gallery",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Extracted hero carousel only"
      },
      {
        "name": "geometry",
        "type": "fixed",
        "value": "16 curved cylindrical image panels"
      },
      {
        "name": "motion",
        "type": "prop",
        "value": "speed + scale"
      },
      {
        "name": "lifecycle",
        "type": "host",
        "value": "responsive + visibility-aware + reduced motion"
      },
      {
        "name": "assets",
        "type": "local",
        "value": "5 authored WebP textures"
      }
    ],
    "controls": [
      {
        "key": "speed",
        "label": "Speed",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "scale",
        "label": "Scale",
        "min": 0.7,
        "max": 1.35,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "min": 0.05,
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
    ]
  }, component: CommunityRenderer60 },
{ ...{
    "id": "genie-dock",
    "tags": [
      "css",
      "dom",
      "svg",
      "ui",
      "dock",
      "macos",
      "genie effect",
      "window",
      "minimize",
      "restore",
      "live dom",
      "slices",
      "curve",
      "funnel",
      "drag",
      "scrub",
      "traffic lights",
      "glass",
      "responsive",
      "interactive",
      "reduced motion",
      "animated"
    ],
    "category": "UI Elements",
    "label": "Genie Dock",
    "thumbnail": "https://threeui.com/thumbnails/genie-dock.jpg",
    "description": "A macOS-inspired application dock where live windows bend into their icons along a measured Genie curve, then restore without flattening their DOM content.",
    "runtime": "DOM + SVG + CSS",
    "origin": "HTML Pages",
    "sourceCommit": "SHA-256 721030e1dbf0",
    "sourceFiles": [
      "genie-effect.html — complete authored dock and window source",
      "src/shaders/genie-dock/sources/genie-effect.html",
      "src/shaders/genie-dock/GenieDock.tsx"
    ],
    "passes": "20–64 live DOM slices per moving window + 1 SVG silhouette",
    "interaction": "Click dock icons or traffic lights to minimize and restore, drag titlebars downward to scrub the curve, move and zoom windows, and edit live form controls mid-flight",
    "asset": "1 embedded Lexend variable font + 1 embedded authored fjord image",
    "assetCount": 2,
    "importName": "GenieDock",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Sandboxed authored DOM/SVG document"
      },
      {
        "name": "motion",
        "type": "fixed",
        "value": "Measured Genie funnel with live DOM slices"
      },
      {
        "name": "interaction",
        "type": "input",
        "value": "dock + traffic lights + pointer drag + form controls"
      },
      {
        "name": "lifecycle",
        "type": "host",
        "value": "responsive + visibility-aware + reduced motion"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "Lexend variable font + fjord image"
      }
    ]
  }, component: CommunityRenderer61 },
{ ...{
    "id": "cloud-field",
    "variantOf": "portal-field",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "background",
      "clouds",
      "fluid",
      "migration",
      "atmosphere",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Cloud Field",
    "thumbnail": "https://threeui.com/thumbnails/cloud-field.jpg",
    "description": "The complete raw-WebGL cloud migration background isolated at its exact source renderer boundary.",
    "runtime": "Raw WebGL",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 c5a8085b413d",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/strata-cloud.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 raw-WebGL cloud-field pass",
    "interaction": "Authored continuous simulation + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "CloudField",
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
  }, component: CommunityRenderer62 }
];
