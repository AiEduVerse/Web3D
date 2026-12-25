import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer96, CommunityRenderer97, CommunityRenderer98 } from "./shaders-lazy";

export const READY_SHADERS_29: readonly ReadyShader[] = [
{ ...{
    "id": "particle-network",
    "variantOf": "constellation-field",
    "tags": [
      "canvas",
      "canvas2d",
      "particles",
      "network",
      "lines",
      "trails",
      "retina",
      "sharp",
      "background",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Particle Network",
    "thumbnail": "https://threeui.com/thumbnails/particle-network.jpg",
    "description": "A sharp, thin-stroke particle network field with crisp retina trails.",
    "runtime": "Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 bc7bffdc48a9",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/particle-network.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 isolated source pass",
    "interaction": "Customizable speed, size, length, density, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "ParticleNetwork",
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
  }, component: CommunityRenderer96 },
{ ...{
    "id": "flux-vortex",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "particles",
      "vortex",
      "bloom",
      "post processing",
      "spiral",
      "filaments",
      "glow"
    ],
    "category": "Three.js",
    "label": "Flux Vortex",
    "thumbnail": "https://threeui.com/thumbnails/flux-vortex.jpg",
    "description": "A blooming Three.js particle vortex with spiral filaments and post-process glow.",
    "runtime": "Three.js r160",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 ec02a0cfd079",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/flux-vortex.html",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1 isolated source pass",
    "interaction": "Customizable speed, size, length, density, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "FluxVortex",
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
  }, component: CommunityRenderer97 },
{ ...{
    "id": "portal-field",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "canvas",
      "canvas2d",
      "glsl",
      "shader",
      "shadermaterial",
      "portal",
      "cloud",
      "bell",
      "chladni",
      "stream convergence",
      "flow field",
      "simplex noise",
      "particle trails",
      "wavefront",
      "pointer",
      "fringe",
      "light",
      "ambient",
      "background",
      "variants"
    ],
    "category": "Backgrounds",
    "label": "Portal Field",
    "thumbnail": "https://threeui.com/thumbnails/portal-field.jpg",
    "description": "Five ambient field backgrounds collected across Three.js, raw WebGL, and Canvas 2D renderers.",
    "runtime": "Three.js r134 + Raw WebGL + Canvas 2D",
    "origin": "Neuform export + HTML Pages",
    "sourceCommit": "SHA-256 f90e34f83d51",
    "sourceFiles": [
      "src/shaders/portal-field/PortalFieldCollection.tsx",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx",
      "src/shaders/neuform-isolated/sources/portal-field.html",
      "src/shaders/neuform-isolated/sources/flow-field.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx",
      "src/shaders/neuform-isolated/sources/strata-cloud.html",
      "src/shaders/stream-convergence/StreamConvergenceBackground.tsx",
      "src/shaders/stream-convergence/streamConvergenceShaders.ts",
      "src/shaders/bell-field/BellFieldBackground.tsx",
      "src/shaders/bell-field/bellFieldShaders.ts"
    ],
    "passes": "1 selected ambient field composition",
    "interaction": "Variant selection plus customizable motion, geometry, opacity, and palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "PortalFieldCollection",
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
        "name": "variants",
        "type": "fixed",
        "value": "Portal + Flow + Cloud + Bell + Stream Convergence"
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
    ],
    "variants": [
      {
        "id": "portal-field",
        "label": "Portal Field",
        "description": "A Three.js ShaderMaterial portal with pointer-reactive fringe light.",
        "thumbnail": "https://threeui.com/thumbnails/portal-field.jpg",
        "preview": "https://threeui.com/previews/portal-field.webm",
        "props": {}
      },
      {
        "id": "cloud-field",
        "label": "Cloud Field",
        "description": "A raw-WebGL cloud migration background isolated at its source renderer boundary.",
        "thumbnail": "https://threeui.com/thumbnails/cloud-field.jpg",
        "preview": "https://threeui.com/previews/cloud-field.webm",
        "props": {
          "variant": "cloud-field"
        }
      },
      {
        "id": "flow-field",
        "label": "Flow Field",
        "description": "Warm amber, gold, and coral particles trace a deterministic simplex-noise field.",
        "thumbnail": "https://threeui.com/thumbnails/flow-field.jpg",
        "preview": "https://threeui.com/previews/flow-field.webm",
        "props": {
          "variant": "flow-field"
        }
      },
      {
        "id": "bell-field",
        "label": "Bell Field",
        "description": "A Chladni-inspired bell field with nodal metal patterns and rising foundry embers.",
        "thumbnail": "https://threeui.com/thumbnails/bell-field.jpg",
        "preview": "https://threeui.com/previews/bell-field.webm",
        "props": {
          "variant": "bell-field"
        }
      },
      {
        "id": "stream-convergence",
        "label": "Stream Convergence",
        "description": "Three chromatically separated violet wavefronts crossing a rotated fluid field.",
        "thumbnail": "https://threeui.com/thumbnails/stream-convergence.jpg",
        "preview": "https://threeui.com/previews/stream-convergence.webm",
        "props": {
          "variant": "stream-convergence"
        }
      }
    ]
  }, component: CommunityRenderer98 }
];
