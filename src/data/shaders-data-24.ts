import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer77, CommunityRenderer78, CommunityRenderer79, CommunityRenderer80, CommunityRenderer81, CommunityRenderer82 } from "./shaders-lazy";

export const READY_SHADERS_24: readonly ReadyShader[] = [
{ ...{
    "id": "logic-core",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "isometric",
      "platform",
      "nodes",
      "lighting",
      "core",
      "technology"
    ],
    "category": "Three.js",
    "label": "Logic Core",
    "thumbnail": "https://threeui.com/thumbnails/logic-core.jpg",
    "description": "The exact isometric platform, logic core, orbiting nodes, and source lighting without its card copy.",
    "runtime": "Three.js r136",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 d10a151ba858",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/platform-core.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 Three.js scene pass",
    "interaction": "Authored orbital motion + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "LogicCoreField",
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
  }, component: CommunityRenderer77 },
{ ...{
    "id": "dimensional-field",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "glsl",
      "shader",
      "shadermaterial",
      "architecture",
      "background",
      "abstract"
    ],
    "category": "Three.js",
    "label": "Dimensional Field",
    "thumbnail": "https://threeui.com/thumbnails/dimensional-field.jpg",
    "description": "The exact dimensional architecture background with both authored ShaderMaterials and complete Three.js scene.",
    "runtime": "Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 04043ca75f25",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/vanguard-dimensional.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "2 ShaderMaterials in 1 scene pass",
    "interaction": "Pointer-responsive scene + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "DimensionalField",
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
  }, component: CommunityRenderer78 },
{ ...{
    "id": "data-field",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "data",
      "visualization",
      "global",
      "dashboard",
      "network",
      "background"
    ],
    "category": "Three.js",
    "label": "Data Field",
    "thumbnail": "https://threeui.com/thumbnails/data-field.jpg",
    "description": "The exact global-data Three.js visual isolated from its dashboard frame and text content.",
    "runtime": "Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 c03bd8acda07",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/vertex-9.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 Three.js scene pass",
    "interaction": "Authored scene motion + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "DataField",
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
  }, component: CommunityRenderer79 },
{ ...{
    "id": "topology-field",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "graph",
      "network",
      "nodes",
      "connections",
      "topology",
      "pulse",
      "data visualization"
    ],
    "category": "Three.js",
    "label": "Topology Field",
    "thumbnail": "https://threeui.com/thumbnails/topology-field.jpg",
    "description": "The exact rotating topology graph, connections, and point pulse system from the selected source.",
    "runtime": "Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 2cf632d75ed5",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/nexus-topology.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 Three.js topology pass",
    "interaction": "Authored rotation and node pulse + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "TopologyField",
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
  }, component: CommunityRenderer80 },
{ ...{
    "id": "halftone-flow",
    "variantOf": "predictive-arc",
    "tags": [
      "webgl",
      "glsl",
      "shader",
      "background",
      "halftone",
      "dots",
      "flow field",
      "orange",
      "red",
      "animated"
    ],
    "category": "Backgrounds",
    "label": "Halftone Flow",
    "thumbnail": "https://threeui.com/thumbnails/halftone-flow.jpg",
    "description": "The exact red-orange raw-WebGL flow field resolved through its authored six-pixel halftone matrix.",
    "runtime": "Raw WebGL",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 fa1a015ae407",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/nexus-unified-flow.html",
      "src/shaders/neuform-isolated/NeuformCraftEffects.tsx"
    ],
    "passes": "1 raw-WebGL halftone flow pass",
    "interaction": "Authored flow animation + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "HalftoneFlow",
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
  }, component: CommunityRenderer81 },
{ ...{
    "id": "neon-sign",
    "variantOf": "article-headings",
    "tags": [
      "canvas",
      "canvas2d",
      "typography",
      "neon",
      "sign",
      "lettering",
      "bloom",
      "flicker",
      "glow",
      "tubing",
      "animated"
    ],
    "category": "Text Animation",
    "label": "Neon Typography",
    "thumbnail": "https://threeui.com/thumbnails/neon-sign.jpg",
    "description": "Hand-shaped neon lettering animated with a slow typographic breath and recurring electrical flicker — tubing geometry, electrodes, and bloom on a neutral field.",
    "runtime": "Canvas 2D",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 1545c354af8d",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/glassblown-neon.html",
      "src/shaders/neuform-isolated/NeuformCraftEffects.tsx"
    ],
    "passes": "1 layered Canvas 2D neon composition",
    "interaction": "Continuous typographic breath + recurring electrical flicker + synchronized monochrome dark/light mode",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "NeonTypography",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact Neuform HTML"
      },
      {
        "name": "focus",
        "type": "host",
        "value": "Centered typography sandbox"
      },
      {
        "name": "mode",
        "type": "optional",
        "value": "dark | light"
      },
      {
        "name": "appearance",
        "type": "fixed",
        "value": "Monochrome"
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
        "key": "brightness",
        "label": "Brightness",
        "min": 0.7,
        "max": 1.3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      }
    ]
  }, component: CommunityRenderer82 }
];
