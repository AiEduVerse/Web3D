import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer105, CommunityRenderer106, CommunityRenderer107 } from "./shaders-lazy";

export const READY_SHADERS_32: readonly ReadyShader[] = [
{ ...{
    "id": "interface-lines",
    "variantOf": "constellation-field",
    "tags": [
      "canvas",
      "canvas2d",
      "lines",
      "grid",
      "subtle",
      "background",
      "system ui",
      "interface",
      "technical"
    ],
    "category": "Backgrounds",
    "label": "Interface Lines",
    "thumbnail": "https://threeui.com/thumbnails/interface-lines.jpg",
    "description": "A faint interface line-field background for dense system UI stages.",
    "runtime": "Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 93ad384d1422",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/interface-lines.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 isolated source pass",
    "interaction": "Customizable speed, size, length, density, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "InterfaceLines",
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
        "name": "speed",
        "type": "number",
        "value": "1"
      },
      {
        "name": "size",
        "type": "number",
        "value": "1"
      },
      {
        "name": "length",
        "type": "number",
        "value": "1"
      },
      {
        "name": "density",
        "type": "number",
        "value": "1"
      },
      {
        "name": "opacity",
        "type": "number",
        "value": "1"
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
        "key": "speed",
        "label": "Speed",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "size",
        "label": "Size",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "length",
        "label": "Length",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "density",
        "label": "Density",
        "min": 0.25,
        "max": 2.5,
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
  }, component: CommunityRenderer105 },
{ ...{
    "id": "wireframe-forms",
    "tags": [
      "canvas",
      "canvas2d",
      "ui",
      "wireframe",
      "3d",
      "cube",
      "cylinders",
      "sphere",
      "rotating",
      "geometry",
      "variants"
    ],
    "category": "UI Elements",
    "label": "Wireframe Forms",
    "thumbnail": "https://threeui.com/thumbnails/wireframe-forms.jpg",
    "description": "A family of rotating wireframe forms, with the cube, crossed cylinders, and nested sphere isolated as individual variants.",
    "runtime": "Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 828c6a635b54",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/wireframe-forms.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 isolated source pass",
    "interaction": "Three selectable shape variants with customizable speed, size, length, density, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "WireframeForms",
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
        "name": "speed",
        "type": "number",
        "value": "1"
      },
      {
        "name": "size",
        "type": "number",
        "value": "1"
      },
      {
        "name": "length",
        "type": "number",
        "value": "1"
      },
      {
        "name": "density",
        "type": "number",
        "value": "1"
      },
      {
        "name": "opacity",
        "type": "number",
        "value": "1"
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
        "name": "variant",
        "type": "choice",
        "value": "Cube | Cylinders | Sphere"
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
        "key": "speed",
        "label": "Speed",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 3
      },
      {
        "key": "size",
        "label": "Size",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "length",
        "label": "Length",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "density",
        "label": "Density",
        "min": 0.25,
        "max": 2.5,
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
        "default": 0.35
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
        "id": "cube",
        "label": "Cube",
        "description": "The prismatic cube study isolated as a single rotating wireframe form.",
        "thumbnail": "https://threeui.com/thumbnails/wireframe-forms.jpg",
        "preview": "https://threeui.com/previews/wireframe-forms.webm",
        "props": {
          "variant": "cube"
        }
      },
      {
        "id": "cylinders",
        "label": "Cylinders",
        "description": "The crossed logic cylinders isolated as a single rotating wireframe form.",
        "thumbnail": "https://threeui.com/thumbnails/wireframe-forms-cylinders.jpg",
        "preview": "https://threeui.com/previews/wireframe-forms-cylinders.webm",
        "props": {
          "variant": "cylinders"
        }
      },
      {
        "id": "sphere",
        "label": "Sphere",
        "description": "The nested icosahedral sphere isolated as a single rotating wireframe form.",
        "thumbnail": "https://threeui.com/thumbnails/wireframe-forms-sphere.jpg",
        "preview": "https://threeui.com/previews/wireframe-forms-sphere.webm",
        "props": {
          "variant": "sphere"
        }
      }
    ]
  }, component: CommunityRenderer106 },
{ ...{
    "id": "defense-lines",
    "variantOf": "constellation-field",
    "tags": [
      "canvas",
      "canvas2d",
      "lines",
      "red",
      "crimson",
      "hero",
      "background",
      "high contrast",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Defense Lines",
    "thumbnail": "https://threeui.com/thumbnails/defense-lines.jpg",
    "description": "A crimson defense-line canvas field behind a high-contrast hero stage.",
    "runtime": "Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 4418b6ba7f1a",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/defense-lines.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 isolated source pass",
    "interaction": "Customizable speed, size, length, density, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "DefenseLines",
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
        "name": "speed",
        "type": "number",
        "value": "1"
      },
      {
        "name": "size",
        "type": "number",
        "value": "1"
      },
      {
        "name": "length",
        "type": "number",
        "value": "1"
      },
      {
        "name": "density",
        "type": "number",
        "value": "1"
      },
      {
        "name": "opacity",
        "type": "number",
        "value": "1"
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
        "key": "speed",
        "label": "Speed",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "size",
        "label": "Size",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "length",
        "label": "Length",
        "min": 0.35,
        "max": 2.5,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "key": "density",
        "label": "Density",
        "min": 0.25,
        "max": 2.5,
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
  }, component: CommunityRenderer107 }
];
