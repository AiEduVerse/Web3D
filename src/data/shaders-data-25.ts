import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer83, CommunityRenderer84, CommunityRenderer85, CommunityRenderer86, CommunityRenderer87 } from "./shaders-lazy";

export const READY_SHADERS_25: readonly ReadyShader[] = [
{ ...{
    "id": "engraved-certificate",
    "tags": [
      "canvas",
      "canvas2d",
      "css",
      "dom",
      "ui",
      "certificate",
      "guilloche",
      "engraving",
      "rosette",
      "vintage",
      "responsive"
    ],
    "category": "UI Elements",
    "label": "Engraved Certificate",
    "thumbnail": "https://threeui.com/thumbnails/engraved-certificate.jpg",
    "description": "A responsive engraved certificate: plate field, dual guilloche rosettes, and a drifting harmonic pass that auto-cycles through four cam states.",
    "runtime": "Canvas 2D + DOM/CSS",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 dc48266f23df",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/kinetic-lathe-certificate.html",
      "src/shaders/neuform-isolated/NeuformCraftEffects.tsx"
    ],
    "passes": "3 Canvas 2D engraving passes + DOM certificate",
    "interaction": "Auto-cycled cam configurations + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "EngravedCertificate",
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
  }, component: CommunityRenderer83 },
{ ...{
    "id": "woven-cloth",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "glsl",
      "shader",
      "cloth",
      "fabric",
      "textile",
      "typography",
      "deformation",
      "simulation",
      "procedural",
      "animated"
    ],
    "category": "Three.js",
    "label": "Woven Cloth",
    "thumbnail": "https://threeui.com/thumbnails/woven-cloth.jpg",
    "description": "A Three.js woven-cloth simulation with Woven Cloth typography printed into its procedural textile so every letter deforms with the fabric.",
    "runtime": "Three.js r160",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 9bfd56ef7579",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/lumina-weavers-cloth.html",
      "src/shaders/neuform-isolated/NeuformCraftEffects.tsx"
    ],
    "passes": "1 Three.js cloth scene pass",
    "interaction": "Typography deforms with the authored textile motion + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "WovenCloth",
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
  }, component: CommunityRenderer84 },
{ ...{
    "id": "nebula",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "glsl",
      "shader",
      "shadermaterial",
      "nebula",
      "space",
      "fbm",
      "noise",
      "pointer",
      "indigo"
    ],
    "category": "Three.js",
    "label": "Nebula",
    "thumbnail": "https://threeui.com/thumbnails/nebula.jpg",
    "description": "The exact indigo Three.js ShaderMaterial nebula with four-octave FBM, pointer drift, breathing light, and vignette.",
    "runtime": "Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 e4f3bda31a5c",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/julian-vance-nebula.html",
      "src/shaders/neuform-isolated/NeuformCraftEffects.tsx"
    ],
    "passes": "1 Three.js ShaderMaterial pass",
    "interaction": "Smoothed pointer drift + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "NebulaBackground",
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
  }, component: CommunityRenderer85 },
{ ...{
    "id": "fluid-field",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "glsl",
      "shader",
      "shadermaterial",
      "fluid",
      "blue",
      "violet",
      "background"
    ],
    "category": "Three.js",
    "label": "Fluid Field",
    "thumbnail": "https://threeui.com/thumbnails/fluid-field.jpg",
    "description": "A blue-violet fluid ShaderMaterial, isolated from the surrounding editor interface.",
    "runtime": "Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 ee863f4e0155",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/aura-ui-fluid.html",
      "src/shaders/neuform-isolated/NeuformCraftEffects.tsx"
    ],
    "passes": "1 Three.js ShaderMaterial pass",
    "interaction": "Authored fluid animation + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "FluidFieldBackground",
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
  }, component: CommunityRenderer86 },
{ ...{
    "id": "ember-storm",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "particles",
      "vortex",
      "fire",
      "heat",
      "embers",
      "orange",
      "additive",
      "animated"
    ],
    "category": "Three.js",
    "label": "Ember Storm",
    "thumbnail": "https://threeui.com/thumbnails/ember-storm.jpg",
    "description": "The exact 12,000-particle Three.js ember vortex with additive heat grading, flicker, and visibility-aware lifecycle.",
    "runtime": "Three.js r160",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 e3badd0308b5",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/aeonix-ember-storm.html",
      "src/shaders/neuform-isolated/NeuformCraftEffects.tsx"
    ],
    "passes": "1 Three.js particle ShaderMaterial pass",
    "interaction": "Authored vortex motion + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "EmberStorm",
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
  }, component: CommunityRenderer87 }
];
