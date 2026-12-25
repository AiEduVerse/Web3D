import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer71 } from "./shaders-lazy";

export const READY_SHADERS_22: readonly ReadyShader[] = [
{ ...{
    "id": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "shader",
      "particles",
      "dome",
      "monochrome",
      "background",
      "drift",
      "horizon",
      "orbital",
      "matrix",
      "expanse",
      "logic core",
      "dimensional",
      "data",
      "topology",
      "nebula",
      "fluid",
      "embers",
      "vortex",
      "collection",
      "variants"
    ],
    "category": "Three.js",
    "label": "Structure Flow",
    "thumbnail": "https://threeui.com/thumbnails/structure-flow.jpg",
    "description": "Thirteen authored Three.js field studies collected as one family, spanning particle domes, horizons, orbital systems, matrices, topology, fluid fields, embers, and vortexes.",
    "runtime": "Three.js r128–r160",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 40eb5bac81e3",
    "sourceFiles": [
      "src/shaders/structure-flow/StructureFlowCollection.tsx",
      "Axiom-Structure-Flow (2).html — Three.js background",
      "src/shaders/structure-flow/structureFlowRenderer.ts",
      "src/shaders/structure-flow/StructureFlowBackground.tsx",
      "src/shaders/emerald-horizon/EmeraldHorizonBackground.tsx",
      "src/shaders/orbital-sphere/OrbitalSphereBackground.tsx",
      "src/shaders/dot-matrix/DotMatrixBackground.tsx",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx",
      "src/shaders/neuform-isolated/NeuformCraftEffects.tsx",
      "src/shaders/neuform-isolated/NeuformBatchEffects.tsx"
    ],
    "passes": "1–2 Three.js scene, point-cloud, or ShaderMaterial passes",
    "interaction": "Variant-specific pointer, motion, geometry, opacity, mask, and palette controls",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "StructureFlowCollection",
    "contract": [
      {
        "name": "renderer",
        "type": "variant",
        "value": "Three.js r128–r160"
      },
      {
        "name": "variants",
        "type": "fixed",
        "value": "13 field studies"
      },
      {
        "name": "controls",
        "type": "adaptive",
        "value": "Renderer-specific"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "None"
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
        "key": "pointSize",
        "label": "Point size",
        "min": 0.02,
        "max": 0.2,
        "step": 0.005,
        "digits": 3,
        "default": 0.08
      },
      {
        "key": "opacity",
        "label": "Opacity",
        "min": 0.05,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 0.4
      },
      {
        "key": "maskStart",
        "label": "Mask start",
        "min": 0,
        "max": 0.45,
        "step": 0.01,
        "digits": 2,
        "default": 0.2
      },
      {
        "key": "maskSolid",
        "label": "Mask solid",
        "min": 0.3,
        "max": 0.8,
        "step": 0.01,
        "digits": 2,
        "default": 0.5
      }
    ],
    "variants": [
      {
        "id": "structure-flow",
        "label": "Structure Flow",
        "description": "A masked white particle dome drifting across a dark field.",
        "thumbnail": "https://threeui.com/thumbnails/structure-flow.jpg",
        "preview": "https://threeui.com/previews/structure-flow.webm",
        "props": {
          "variant": "structure-flow"
        },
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
            "key": "pointSize",
            "label": "Point size",
            "min": 0.02,
            "max": 0.2,
            "step": 0.005,
            "digits": 3,
            "default": 0.08
          },
          {
            "key": "opacity",
            "label": "Opacity",
            "min": 0.05,
            "max": 1,
            "step": 0.01,
            "digits": 2,
            "default": 0.4
          },
          {
            "key": "maskStart",
            "label": "Mask start",
            "min": 0,
            "max": 0.45,
            "step": 0.01,
            "digits": 2,
            "default": 0.2
          },
          {
            "key": "maskSolid",
            "label": "Mask solid",
            "min": 0.3,
            "max": 0.8,
            "step": 0.01,
            "digits": 2,
            "default": 0.5
          }
        ]
      },
      {
        "id": "emerald-horizon",
        "label": "Emerald Horizon",
        "description": "A deep emerald shader glow rising from an organic moving horizon.",
        "thumbnail": "https://threeui.com/thumbnails/emerald-horizon.jpg",
        "preview": "https://threeui.com/previews/emerald-horizon.webm",
        "props": {
          "variant": "emerald-horizon"
        },
        "controls": [
          {
            "key": "speed",
            "label": "Speed",
            "min": 0,
            "max": 2,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "waveScale",
            "label": "Wave scale",
            "min": 0,
            "max": 2.5,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "variation",
            "label": "Variation",
            "min": 0,
            "max": 2,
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
            "key": "glow",
            "label": "Glow",
            "min": 0.2,
            "max": 2,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "vignette",
            "label": "Vignette",
            "min": 0,
            "max": 1,
            "step": 0.01,
            "digits": 2,
            "default": 1
          }
        ]
      },
      {
        "id": "orbital-sphere",
        "label": "Orbital Sphere",
        "description": "A violet particle synthesis sphere with encrypted orbital rings and luminous data nodes.",
        "thumbnail": "https://threeui.com/thumbnails/orbital-sphere.jpg",
        "preview": "https://threeui.com/previews/orbital-sphere.webm",
        "props": {
          "variant": "orbital-sphere"
        },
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
            "key": "particleSize",
            "label": "Particle size",
            "min": 0.005,
            "max": 0.04,
            "step": 0.001,
            "digits": 3,
            "default": 0.015
          },
          {
            "key": "particleOpacity",
            "label": "Particles",
            "min": 0.1,
            "max": 1,
            "step": 0.01,
            "digits": 2,
            "default": 0.8
          },
          {
            "key": "orbitOpacity",
            "label": "Orbits",
            "min": 0,
            "max": 0.8,
            "step": 0.01,
            "digits": 2,
            "default": 0.25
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
            "key": "scale",
            "label": "Scale",
            "min": 0.6,
            "max": 1.6,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "haloOpacity",
            "label": "Halos",
            "min": 0,
            "max": 1,
            "step": 0.01,
            "digits": 2,
            "default": 0.2
          }
        ]
      },
      {
        "id": "dot-matrix",
        "label": "Dot Matrix",
        "description": "A cyan breathing dot matrix with radial depth fade and smoothed pointer drift.",
        "thumbnail": "https://threeui.com/thumbnails/dot-matrix.jpg",
        "preview": "https://threeui.com/previews/dot-matrix.webm",
        "props": {
          "variant": "dot-matrix"
        },
        "controls": [
          {
            "key": "speed",
            "label": "Speed",
            "min": 0,
            "max": 2,
            "step": 0.01,
            "digits": 2,
            "default": 1
          },
          {
            "key": "gridScale",
            "label": "Grid scale",
            "min": 20,
            "max": 100,
            "step": 1,
            "digits": 0,
            "default": 60
          },
          {
            "key": "mouseAmount",
            "label": "Pointer",
            "min": 0,
            "max": 0.12,
            "step": 0.005,
            "digits": 3,
            "default": 0.04
          },
          {
            "key": "pulseSpeed",
            "label": "Pulse",
            "min": 0,
            "max": 1.2,
            "step": 0.01,
            "digits": 2,
            "default": 0.4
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
            "key": "radius",
            "label": "Radius",
            "min": 0.03,
            "max": 0.3,
            "step": 0.005,
            "digits": 3,
            "default": 0.15
          },
          {
            "key": "opacity",
            "label": "Opacity",
            "min": 0.05,
            "max": 1,
            "step": 0.01,
            "digits": 2,
            "default": 0.35
          }
        ]
      },
      {
        "id": "expanse-field",
        "label": "Expanse Field",
        "description": "A full-screen ShaderMaterial expanse isolated from its original editorial layout.",
        "thumbnail": "https://threeui.com/thumbnails/expanse-field.jpg",
        "preview": "https://threeui.com/previews/expanse-field.webm",
        "props": {
          "variant": "expanse-field"
        },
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
      },
      {
        "id": "logic-core",
        "label": "Logic Core",
        "description": "An isometric platform, illuminated logic core, and orbiting nodes.",
        "thumbnail": "https://threeui.com/thumbnails/logic-core.jpg",
        "preview": "https://threeui.com/previews/logic-core.webm",
        "props": {
          "variant": "logic-core"
        },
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
      },
      {
        "id": "dimensional-field",
        "label": "Dimensional Field",
        "description": "Dimensional architecture composed from two authored ShaderMaterials.",
        "thumbnail": "https://threeui.com/thumbnails/dimensional-field.jpg",
        "preview": "https://threeui.com/previews/dimensional-field.webm",
        "props": {
          "variant": "dimensional-field"
        },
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
      },
      {
        "id": "data-field",
        "label": "Data Field",
        "description": "A global-data Three.js network visual isolated from its dashboard frame.",
        "thumbnail": "https://threeui.com/thumbnails/data-field.jpg",
        "preview": "https://threeui.com/previews/data-field.webm",
        "props": {
          "variant": "data-field"
        },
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
      },
      {
        "id": "topology-field",
        "label": "Topology Field",
        "description": "A rotating topology graph with connected nodes and rhythmic point pulses.",
        "thumbnail": "https://threeui.com/thumbnails/topology-field.jpg",
        "preview": "https://threeui.com/previews/topology-field.webm",
        "props": {
          "variant": "topology-field"
        },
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
      },
      {
        "id": "nebula",
        "label": "Nebula",
        "description": "An indigo FBM nebula with pointer drift, breathing light, and vignette.",
        "thumbnail": "https://threeui.com/thumbnails/nebula.jpg",
        "preview": "https://threeui.com/previews/nebula.webm",
        "props": {
          "variant": "nebula"
        },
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
      },
      {
        "id": "fluid-field",
        "label": "Fluid Field",
        "description": "A blue-violet animated fluid ShaderMaterial.",
        "thumbnail": "https://threeui.com/thumbnails/fluid-field.jpg",
        "preview": "https://threeui.com/previews/fluid-field.webm",
        "props": {
          "variant": "fluid-field"
        },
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
      },
      {
        "id": "ember-storm",
        "label": "Ember Storm",
        "description": "A 12,000-particle ember vortex with additive heat grading and flicker.",
        "thumbnail": "https://threeui.com/thumbnails/ember-storm.jpg",
        "preview": "https://threeui.com/previews/ember-storm.webm",
        "props": {
          "variant": "ember-storm"
        },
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
      },
      {
        "id": "flux-vortex",
        "label": "Flux Vortex",
        "description": "A blooming particle vortex with spiral filaments and post-process glow.",
        "thumbnail": "https://threeui.com/thumbnails/flux-vortex.jpg",
        "preview": "https://threeui.com/previews/flux-vortex.webm",
        "props": {
          "variant": "flux-vortex"
        },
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
      }
    ]
  }, component: CommunityRenderer71 }
];
