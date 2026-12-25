import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer94, CommunityRenderer95 } from "./shaders-lazy";

export const READY_SHADERS_28: readonly ReadyShader[] = [
{ ...{
    "id": "constellation-field",
    "tags": [
      "canvas",
      "canvas2d",
      "particles",
      "network",
      "nodes",
      "lines",
      "stars",
      "constellation",
      "background",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Constellation Field",
    "thumbnail": "https://threeui.com/thumbnails/constellation-field.jpg",
    "description": "A family of particle networks, gateways, interface lines, defense traces, and topographic fields gathered into one configurable collection.",
    "runtime": "Canvas 2D + Raw WebGL",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 1920ad4fe34f",
    "sourceFiles": [
      "src/shaders/constellation-field/ConstellationField.tsx",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx",
      "src/shaders/neuform-isolated/sources/constellation-field.html",
      "src/shaders/neuform-isolated/sources/particle-drift.html",
      "src/shaders/neuform-isolated/sources/particle-network.html",
      "src/shaders/neuform-isolated/sources/gateway-flow.html",
      "src/shaders/neuform-isolated/sources/connectivity-graph.html",
      "src/shaders/neuform-isolated/sources/interface-lines.html",
      "src/shaders/neuform-isolated/sources/defense-lines.html",
      "src/shaders/neuform-isolated/sources/topo-field.html"
    ],
    "passes": "1 active isolated source pass",
    "interaction": "Variant selection plus customizable mode, speed, size, stroke width, length, density, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "ConstellationField",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact Neuform HTML"
      },
      {
        "name": "variants",
        "type": "fixed",
        "value": "Constellation + Drift + Network + Gateway + Connectivity + Interface + Defense + Topo"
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
        "name": "strokeWidth",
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
        "key": "strokeWidth",
        "label": "Stroke Width",
        "min": 0.25,
        "max": 4,
        "step": 0.05,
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
    ],
    "variants": [
      {
        "id": "constellation-field",
        "label": "Constellation Field",
        "description": "A drifting particle constellation network with tunable link stroke width over a deep night field.",
        "thumbnail": "https://threeui.com/thumbnails/constellation-field.jpg",
        "preview": "https://threeui.com/previews/constellation-field.webm",
        "props": {}
      },
      {
        "id": "particle-drift",
        "label": "Particle Drift",
        "description": "A soft particle drift field lifted from a compute-network hero stage.",
        "thumbnail": "https://threeui.com/thumbnails/particle-drift.jpg",
        "preview": "https://threeui.com/previews/particle-drift.webm",
        "props": {
          "variant": "particle-drift"
        }
      },
      {
        "id": "particle-network",
        "label": "Particle Network",
        "description": "A sharp, thin-stroke particle network field with crisp retina trails.",
        "thumbnail": "https://threeui.com/thumbnails/particle-network.jpg",
        "preview": "https://threeui.com/previews/particle-network.webm",
        "props": {
          "variant": "particle-network"
        }
      },
      {
        "id": "gateway-flow",
        "label": "Gateway Flow",
        "description": "A black-stage flow canvas with streaming gateway trajectories.",
        "thumbnail": "https://threeui.com/thumbnails/gateway-flow.jpg",
        "preview": "https://threeui.com/previews/gateway-flow.webm",
        "props": {
          "variant": "gateway-flow"
        }
      },
      {
        "id": "connectivity-graph",
        "label": "Connectivity Graph",
        "description": "A light-mode connectivity graph canvas with animated node links.",
        "thumbnail": "https://threeui.com/thumbnails/connectivity-graph.jpg",
        "preview": "https://threeui.com/previews/connectivity-graph.webm",
        "props": {
          "variant": "connectivity-graph"
        }
      },
      {
        "id": "interface-lines",
        "label": "Interface Lines",
        "description": "A faint interface line-field background for dense system UI stages.",
        "thumbnail": "https://threeui.com/thumbnails/interface-lines.jpg",
        "preview": "https://threeui.com/previews/interface-lines.webm",
        "props": {
          "variant": "interface-lines"
        }
      },
      {
        "id": "defense-lines",
        "label": "Defense Lines",
        "description": "A crimson defense-line canvas field behind a high-contrast hero stage.",
        "thumbnail": "https://threeui.com/thumbnails/defense-lines.jpg",
        "preview": "https://threeui.com/previews/defense-lines.webm",
        "props": {
          "variant": "defense-lines"
        }
      },
      {
        "id": "topo-field",
        "label": "Topo Field",
        "description": "A raw-WebGL topography field with flowing elevation bands.",
        "thumbnail": "https://threeui.com/thumbnails/topo-field.jpg",
        "preview": "https://threeui.com/previews/topo-field.webm",
        "props": {
          "variant": "topo-field"
        }
      }
    ]
  }, component: CommunityRenderer94 },
{ ...{
    "id": "particle-drift",
    "variantOf": "constellation-field",
    "tags": [
      "canvas",
      "canvas2d",
      "particles",
      "soft",
      "ambient",
      "drift",
      "background",
      "compute",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Particle Drift",
    "thumbnail": "https://threeui.com/thumbnails/particle-drift.jpg",
    "description": "A soft particle drift field lifted from a compute-network hero stage.",
    "runtime": "Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 7fad6cc8c54c",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/particle-drift.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 isolated source pass",
    "interaction": "Customizable speed, size, length, density, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "ParticleDrift",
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
  }, component: CommunityRenderer95 }
];
