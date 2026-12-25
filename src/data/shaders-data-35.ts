import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer110 } from "./shaders-lazy";

export const READY_SHADERS_35: readonly ReadyShader[] = [
{ ...{
    "id": "energy-orb",
    "tags": [
      "canvas",
      "canvas2d",
      "webgl",
      "background",
      "energy",
      "orb",
      "glow",
      "stars",
      "particles",
      "space",
      "cosmic",
      "hero",
      "interactive",
      "responsive"
    ],
    "category": "Backgrounds",
    "label": "Energy Orb",
    "thumbnail": "https://threeui.com/thumbnails/energy-orb.jpg",
    "description": "Energy nebula orb with glowing particles and star dust layer. Adjustable glow, star density, and smoke strength for cosmic Hero backgrounds.",
    "runtime": "Canvas 2D + WebGL",
    "origin": "ThreeUI Community",
    "sourceCommit": "SHA-256 energy-orb",
    "sourceFiles": [
      "src/shaders/energy-orb/EnergyOrb.tsx",
      "src/shaders/energy-orb/energyOrbShaders.ts"
    ],
    "passes": "1 Canvas 2D starfield + 1 WebGL shader pass",
    "interaction": "ResizeObserver auto-fit, IntersectionObserver pause, prefers-reduced-motion",
    "asset": "No external assets",
    "assetCount": 0,
    "importName": "EnergyOrb",
    "controls": [
      {
        "kind": "range",
        "key": "speed",
        "label": "Speed",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "kind": "range",
        "key": "glow",
        "label": "Glow",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "kind": "range",
        "key": "starDensity",
        "label": "Star Density",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "kind": "range",
        "key": "smokeStrength",
        "label": "Smoke Strength",
        "min": 0,
        "max": 3,
        "step": 0.01,
        "digits": 2,
        "default": 1
      },
      {
        "kind": "range",
        "key": "hue",
        "label": "Hue",
        "min": -180,
        "max": 180,
        "step": 1,
        "digits": 0,
        "default": 0
      }
    ],
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Canvas 2D + WebGL"
      },
      {
        "name": "responsiveness",
        "type": "fixed",
        "value": "ResizeObserver + IntersectionObserver"
      }
    ]
  }, component: CommunityRenderer110 }
];
