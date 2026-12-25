import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer88, CommunityRenderer89, CommunityRenderer90 } from "./shaders-lazy";

export const READY_SHADERS_26: readonly ReadyShader[] = [
{ ...{
    "id": "performance-gauges",
    "tags": [
      "css",
      "dom",
      "ui",
      "gauges",
      "dashboard",
      "diagnostics",
      "needles",
      "instruments",
      "telemetry",
      "animated",
      "variants",
      "tachometer",
      "speedometer",
      "boost",
      "ev",
      "skeuomorphic"
    ],
    "category": "CSS",
    "label": "Performance Gauges",
    "thumbnail": "https://threeui.com/thumbnails/performance-gauges.jpg",
    "description": "Four layered CSS instruments — tachometer, speedometer, turbo boost, and EV power — each isolated to one full-bleed dial with polar tick geometry, scale bands, and a self-testing needle sweep.",
    "runtime": "DOM + CSS",
    "origin": "Neuform export",
    "sourceCommit": "SHA-256 2dc25058fc85",
    "sourceFiles": [
      "src/shaders/neuform-isolated/sources/performance-gauges.html",
      "src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx"
    ],
    "passes": "4 layered CSS gauge compositions, one per variant",
    "interaction": "Self-test needle sweep, settle, and idle flutter with a counting readout + optional final-frame palette",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "PerformanceGauges",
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
    ],
    "variants": [
      {
        "id": "tachometer",
        "label": "Tachometer",
        "description": "Orange sunburst dial reading 0–7000 r/min with a redline band, a machined oil-temperature sub-dial, and a counterweighted red needle.",
        "thumbnail": "https://threeui.com/thumbnails/performance-gauges.jpg",
        "preview": "https://threeui.com/previews/performance-gauges.webm",
        "props": {
          "variant": "tachometer"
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
        "id": "speedometer",
        "label": "Speedometer",
        "description": "0–160 km/h scale whose travelled arc fills behind the needle, with a peak-hold marker, counting digital readout, and rolling odometer.",
        "thumbnail": "https://threeui.com/thumbnails/performance-gauges-speedometer.jpg",
        "preview": "https://threeui.com/previews/performance-gauges-speedometer.webm",
        "props": {
          "variant": "speedometer"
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
        "id": "boost",
        "label": "Turbo Boost",
        "description": "Navy −1.0 to 1.5 bar dial that separates the vacuum half from the pressure half and flags the wastegate threshold with a pulsing overboost lamp.",
        "thumbnail": "https://threeui.com/thumbnails/performance-gauges-boost.jpg",
        "preview": "https://threeui.com/previews/performance-gauges-boost.webm",
        "props": {
          "variant": "boost"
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
        "id": "power",
        "label": "EV Power",
        "description": "Regeneration-to-power scale that fills its track from zero, with a green charge segment, kilowatt readout, and battery state-of-charge bar.",
        "thumbnail": "https://threeui.com/thumbnails/performance-gauges-power.jpg",
        "preview": "https://threeui.com/previews/performance-gauges-power.webm",
        "props": {
          "variant": "power"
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
      }
    ]
  }, component: CommunityRenderer88 },
{ ...{
    "id": "uplink-loader",
    "tags": [
      "css",
      "dom",
      "javascript",
      "ui",
      "loading",
      "loader",
      "progress",
      "uplink",
      "telemetry",
      "technical",
      "sci-fi",
      "terminal",
      "green",
      "neon",
      "scanlines",
      "grain",
      "animated",
      "dark mode",
      "responsive"
    ],
    "category": "CSS",
    "label": "Uplink Loader",
    "thumbnail": "https://threeui.com/thumbnails/uplink-loader.jpg",
    "description": "A cinematic secure-uplink loader with stepped progress, illuminated telemetry ticks, neon readouts, technical corner markers, mirrored side rails, scanlines, and procedural grain.",
    "runtime": "DOM + CSS + JavaScript",
    "origin": "Owner-selected HTML",
    "sourceCommit": "SHA-256 f73bb2963501",
    "sourceFiles": [
      "src/shaders/uplink-loader/uplink-loader.html",
      "src/shaders/uplink-loader/UplinkLoader.tsx"
    ],
    "passes": "1 DOM/CSS loader composition",
    "interaction": "Autonomous stepped progress sequence with phase labels, completion hold, and reset glitch",
    "asset": "No owned binary assets",
    "assetCount": 0,
    "importName": "UplinkLoader",
    "contract": [
      {
        "name": "source",
        "type": "fixed",
        "value": "Exact owner-selected HTML"
      },
      {
        "name": "renderer",
        "type": "sandbox",
        "value": "DOM + CSS + JavaScript"
      },
      {
        "name": "layout",
        "type": "responsive",
        "value": "1200 × 800 stage scaled to fit"
      },
      {
        "name": "motion",
        "type": "autonomous",
        "value": "Stepped progress + completion hold + reset"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "No owned binary assets"
      }
    ]
  }, component: CommunityRenderer89 },
{ ...{
    "id": "koi-studies",
    "tags": [
      "css",
      "css3d",
      "dom",
      "canvas",
      "canvas2d",
      "webgl",
      "ui",
      "cards",
      "card stack",
      "koi",
      "japanese",
      "halftone",
      "pixel mask",
      "drag",
      "tap",
      "keyboard",
      "pointer",
      "interactive",
      "responsive",
      "dark mode",
      "animated"
    ],
    "category": "CSS",
    "label": "Koi Studies",
    "thumbnail": "https://threeui.com/thumbnails/koi-studies.jpg",
    "description": "A tactile stack of three Japanese koi studies with CSS 3D depth, pointer tilt, drag and keyboard navigation, pixel-mask reveals, and animated halftone imagery.",
    "runtime": "DOM + CSS 3D + Canvas 2D + WebGL",
    "origin": "Owner-supplied HTML Pages source",
    "sourceCommit": "SHA-256 32cf6493414a",
    "sourceFiles": [
      "public/synthralos-halftone.html — byte-exact complete source",
      "src/shaders/koi-studies/KoiStudies.tsx"
    ],
    "passes": "3 Canvas 2D halftone card faces + 1 CSS 3D stack + 1 ambient shader canvas",
    "interaction": "Drag, tap, or use the arrow keys to cycle cards, with pointer tilt, reveal trails, responsive layout, and reduced-motion behavior",
    "asset": "3 embedded JPEGs + 3 embedded MP4 clips + 1 inline halftone mask; the optional authored CDN shader has a CSS fallback",
    "assetCount": 7,
    "importName": "KoiStudies",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Sandboxed authored DOM/CSS/Canvas document"
      },
      {
        "name": "cards",
        "type": "fixed",
        "value": "Kōhaku + Shūsui + Utsuri"
      },
      {
        "name": "interaction",
        "type": "input",
        "value": "pointer drag + tap + keyboard + hover tilt"
      },
      {
        "name": "halftone",
        "type": "fixed",
        "value": "300-frame inline pixel mask at 30 fps"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "3 JPEGs + 3 MP4 clips + inline mask"
      },
      {
        "name": "fallback",
        "type": "adaptive",
        "value": "CSS field when the optional remote shader is unavailable"
      },
      {
        "name": "motion",
        "type": "adaptive",
        "value": "Reduced motion, reduced transparency, visibility, and focus aware"
      }
    ]
  }, component: CommunityRenderer90 }
];
