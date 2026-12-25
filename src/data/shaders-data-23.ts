import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer72, CommunityRenderer73, CommunityRenderer74, CommunityRenderer75, CommunityRenderer76 } from "./shaders-lazy";

export const READY_SHADERS_23: readonly ReadyShader[] = [
{ ...{
    "id": "emerald-horizon",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "shader",
      "glow",
      "horizon",
      "emerald",
      "green",
      "organic",
      "background"
    ],
    "category": "Three.js",
    "label": "Emerald Horizon",
    "thumbnail": "https://threeui.com/thumbnails/emerald-horizon.jpg",
    "description": "A deep emerald shader glow rising from an organic moving horizon.",
    "runtime": "Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 66211b279456",
    "sourceFiles": [
      "Lumina---Platform-Intelligence.html — Three.js shader background",
      "src/shaders/emerald-horizon/emeraldHorizonShaders.ts",
      "src/shaders/emerald-horizon/EmeraldHorizonBackground.tsx"
    ],
    "passes": "1 Three.js shader pass",
    "interaction": "Customizable motion, waves, variation, hue, glow, and vignette",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "EmeraldHorizonBackground",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Three.js r128"
      },
      {
        "name": "geometry",
        "type": "fixed",
        "value": "Fullscreen plane"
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
  }, component: CommunityRenderer72 },
{ ...{
    "id": "orbital-sphere",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "particles",
      "sphere",
      "rings",
      "data",
      "nodes",
      "orbit",
      "violet"
    ],
    "category": "Three.js",
    "label": "Orbital Sphere",
    "thumbnail": "https://threeui.com/thumbnails/orbital-sphere.jpg",
    "description": "A violet particle synthesis sphere with six encrypted orbital rings and luminous data nodes.",
    "runtime": "Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 2fde5ec9da60",
    "sourceFiles": [
      "Nexis-Dynamics-Global-Synthesis (1).html — Three.js background",
      "src/shaders/orbital-sphere/orbitalSphereRenderer.ts",
      "src/shaders/orbital-sphere/OrbitalSphereBackground.tsx"
    ],
    "passes": "1 Three.js particle-network pass",
    "interaction": "Customizable particles, rings, hue, scale, halos, and motion",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "OrbitalSphereBackground",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Three.js r128"
      },
      {
        "name": "particles",
        "type": "fixed",
        "value": "15,000 seeds"
      },
      {
        "name": "orbits",
        "type": "fixed",
        "value": "6"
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
  }, component: CommunityRenderer73 },
{ ...{
    "id": "dot-matrix",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "particles",
      "dots",
      "dot matrix",
      "grid",
      "cyan",
      "pointer",
      "depth"
    ],
    "category": "Three.js",
    "label": "Dot Matrix",
    "thumbnail": "https://threeui.com/thumbnails/dot-matrix.jpg",
    "description": "A cyan breathing dot matrix with radial depth fade and smoothed pointer drift, extracted from the exact Neuform uplink background.",
    "runtime": "Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 de2d7aded998",
    "sourceFiles": [
      "Nexus-Core-Uplink (1).html — Three.js shader background",
      "src/shaders/dot-matrix/dotMatrixShaders.ts",
      "src/shaders/dot-matrix/DotMatrixBackground.tsx"
    ],
    "passes": "1 Three.js shader pass",
    "interaction": "Smoothed pointer drift plus customizable color and grid pulse",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "DotMatrixBackground",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Three.js r128"
      },
      {
        "name": "geometry",
        "type": "fixed",
        "value": "Fullscreen plane"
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
  }, component: CommunityRenderer74 },
{ ...{
    "id": "warp-field",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "particles",
      "streaks",
      "tiles",
      "space",
      "fog",
      "emerald",
      "warp",
      "background"
    ],
    "category": "Three.js",
    "label": "Warp Field",
    "thumbnail": "https://threeui.com/thumbnails/warp-field.jpg",
    "description": "Nexus’s focused hero warp: 400 emerald additive streaks and 40 luminous tiles streaming through an authored deep-space fog field.",
    "runtime": "Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 bd7c486164d8",
    "sourceFiles": [
      "Nexus-Edge-Compute.html — hero warp scene",
      "src/shaders/warp-field/warpFieldRenderer.ts",
      "src/shaders/warp-field/WarpFieldBackground.tsx"
    ],
    "passes": "1 Three.js scene render",
    "interaction": "Customizable speed, streaks, tiles, color, camera, and brightness",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "WarpFieldBackground",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Three.js r128"
      },
      {
        "name": "streaks",
        "type": "fixed",
        "value": "400"
      },
      {
        "name": "tiles",
        "type": "fixed",
        "value": "40"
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
        "max": 40,
        "step": 0.5,
        "digits": 1,
        "default": 15
      },
      {
        "key": "streakOpacity",
        "label": "Streaks",
        "min": 0.05,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 0.6
      },
      {
        "key": "tileOpacity",
        "label": "Tiles",
        "min": 0.05,
        "max": 1,
        "step": 0.01,
        "digits": 2,
        "default": 0.9
      },
      {
        "key": "fov",
        "label": "Camera",
        "min": 45,
        "max": 110,
        "step": 1,
        "digits": 0,
        "default": 75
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
        "min": 0.4,
        "max": 2,
        "step": 0.01,
        "digits": 2,
        "default": 1
      }
    ]
  }, component: CommunityRenderer75 },
{ ...{
    "id": "expanse-field",
    "variantOf": "structure-flow",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "glsl",
      "shader",
      "shadermaterial",
      "background",
      "fullscreen",
      "abstract"
    ],
    "category": "Three.js",
    "label": "Expanse Field",
    "thumbnail": "https://threeui.com/thumbnails/expanse-field.jpg",
    "description": "The exact full-screen Three.js ShaderMaterial expanse isolated without editorial text or navigation.",
    "runtime": "Three.js r128",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 ab59bc2faa9d",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/digital-expanse.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "1 Three.js ShaderMaterial pass",
    "interaction": "Authored animation + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "ExpanseField",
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
  }, component: CommunityRenderer76 }
];
