import type { ReadyShader } from "./shaders-types";
import { CommunityRenderer68, CommunityRenderer69, CommunityRenderer70 } from "./shaders-lazy";

export const READY_SHADERS_21: readonly ReadyShader[] = [
{ ...{
    "id": "landscape",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "shader",
      "landscape",
      "terrain",
      "heightfield",
      "polar grid",
      "grass",
      "stones",
      "sky",
      "stars",
      "time of day",
      "sunrise",
      "noon",
      "sunset",
      "night",
      "weather",
      "clear",
      "rain",
      "storm",
      "lightning",
      "snow",
      "blizzard",
      "fog",
      "procedural",
      "pointer",
      "orbit",
      "interactive",
      "variants"
    ],
    "category": "Three.js",
    "label": "Landscape",
    "thumbnail": "https://threeui.com/thumbnails/landscape-sunrise.jpg",
    "description": "A tower-free procedural terrain whose light, sky, fog, stars, rain, lightning, snow, grass, and stones move through seven authored environment states.",
    "runtime": "Three.js r149",
    "origin": "MengTo/towers",
    "sourceCommit": "e8aab488464bcd44471c390cf309597c6f3adb05",
    "sourceFiles": [
      "src/shaders/japanese-tower/Towers.html — exact upstream self-contained source",
      "scripts/generate-landscape.mjs — deterministic tower-free presentation adapter",
      "src/shaders/landscape/LandscapeScene.tsx",
      "public/landscape.html — generated scene-only package asset"
    ],
    "passes": "1 live Three.js render with a polar heightfield, instanced grass and stones, gradient sky, stars, and layered weather",
    "interaction": "Pointer parallax, drag-to-orbit, wheel and pinch zoom, with cross-fading time and weather systems",
    "asset": "No external scene assets — the exact self-contained source carries its runtime and procedural systems",
    "assetCount": 0,
    "importName": "LandscapeScene",
    "contract": [
      {
        "name": "renderer",
        "type": "sandbox",
        "value": "Three.js r149"
      },
      {
        "name": "variant",
        "type": "choice",
        "value": "Sunrise / Noon / Sunset / Night / Rain / Storm / Snow"
      },
      {
        "name": "structure",
        "type": "fixed",
        "value": "Tower-free terrain, grass, stones, sky, stars, and weather"
      },
      {
        "name": "time",
        "type": "choice",
        "value": "Morning / Noon / Sunset / Night"
      },
      {
        "name": "weather",
        "type": "choice",
        "value": "Clear / Rain / Storm / Snow"
      },
      {
        "name": "camera",
        "type": "pointer",
        "value": "Orbit + parallax + zoom"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 2"
      },
      {
        "name": "assets",
        "type": "fixed",
        "value": "No external scene assets"
      }
    ],
    "variants": [
      {
        "id": "sunrise",
        "label": "Sunrise",
        "description": "Low amber light crossing the grass and distant ridges under the source's warm morning sky.",
        "thumbnail": "https://threeui.com/thumbnails/landscape-sunrise.jpg",
        "preview": "https://threeui.com/previews/landscape-sunrise.webm",
        "props": {
          "variant": "sunrise"
        }
      },
      {
        "id": "noon",
        "label": "Noon",
        "description": "Clear cool daylight with the terrain, moisture colours, stones, and grass at their most legible.",
        "thumbnail": "https://threeui.com/thumbnails/landscape-noon.jpg",
        "preview": "https://threeui.com/previews/landscape-noon.webm",
        "props": {
          "variant": "noon"
        }
      },
      {
        "id": "sunset",
        "label": "Sunset",
        "description": "The ridges and grass settle into long warm light beneath a deepening six-stop sky.",
        "thumbnail": "https://threeui.com/thumbnails/landscape-sunset.jpg",
        "preview": "https://threeui.com/previews/landscape-sunset.webm",
        "props": {
          "variant": "sunset"
        }
      },
      {
        "id": "night",
        "label": "Night",
        "description": "Moonlit terrain beneath 39,200 stars constrained to the landscape camera's visible band.",
        "thumbnail": "https://threeui.com/thumbnails/landscape-night.jpg",
        "preview": "https://threeui.com/previews/landscape-night.webm",
        "props": {
          "variant": "night"
        }
      },
      {
        "id": "rain",
        "label": "Rain",
        "description": "Rain draws in the fog, darkens the ground into puddles, and throws small splashes across the field.",
        "thumbnail": "https://threeui.com/thumbnails/landscape-rain.jpg",
        "preview": "https://threeui.com/previews/landscape-rain.webm",
        "props": {
          "variant": "rain"
        }
      },
      {
        "id": "storm",
        "label": "Storm",
        "description": "A dense sideways downpour over sunset light, with close fog and multi-stroke lightning flashes.",
        "thumbnail": "https://threeui.com/thumbnails/landscape-storm.jpg",
        "preview": "https://threeui.com/previews/landscape-storm.webm",
        "props": {
          "variant": "storm"
        }
      },
      {
        "id": "snow",
        "label": "Snow",
        "description": "Wind-driven snow settles across the terrain, stones, and grass while a blizzard tightens the horizon.",
        "thumbnail": "https://threeui.com/thumbnails/landscape-snow.jpg",
        "preview": "https://threeui.com/previews/landscape-snow.webm",
        "props": {
          "variant": "snow"
        }
      }
    ]
  }, component: CommunityRenderer68 },
{ ...{
    "id": "japanese-tower",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "shader",
      "canvas",
      "canvas2d",
      "landscape",
      "architecture",
      "tower",
      "procedural",
      "japanese",
      "chinese",
      "vietnamese",
      "thai",
      "khmer",
      "ottoman",
      "japan",
      "china",
      "vietnam",
      "thailand",
      "cambodia",
      "turkey",
      "pagoda",
      "tenshu",
      "prang",
      "prasat",
      "mosque"
    ],
    "category": "Three.js",
    "label": "Country Towers",
    "thumbnail": "https://threeui.com/thumbnails/japanese-tower.jpg",
    "description": "Six country-specific towers assembling above a procedural landscape: Japanese, Chinese, Vietnamese, Thai, Khmer, and Ottoman.",
    "runtime": "Three.js r149 + Canvas 2D",
    "origin": "MengTo/towers",
    "sourceCommit": "SHA-256 7810e7163c02",
    "sourceFiles": [
      "Towers.html — complete self-contained Three.js tower and landscape scene",
      "src/shaders/japanese-tower/Towers.html",
      "src/shaders/japanese-tower/JapaneseTowerLandscape.tsx",
      "public/japanese-tower.html — generated scene-only package asset"
    ],
    "passes": "1 live Three.js scene render with six authored architecture builders and procedural CanvasTexture generation",
    "interaction": "Country selection, automatic 4.4-second construction, pointer orbit, hover parallax, pinch and wheel zoom, and camera reset",
    "asset": "1 exact self-contained authored HTML scene with six country architectures, embedded Three.js runtime, procedural landscape, and texture set",
    "assetCount": 1,
    "importName": "JapaneseTowerLandscape",
    "contract": [
      {
        "name": "renderer",
        "type": "sandbox",
        "value": "Three.js r149"
      },
      {
        "name": "country",
        "type": "variant",
        "value": "Japan / China / Vietnam / Thailand / Cambodia / Turkey"
      },
      {
        "name": "structure",
        "type": "fixed",
        "value": "Six authored procedural architectures"
      },
      {
        "name": "landscape",
        "type": "fixed",
        "value": "Terrain + mountains + grass + stones"
      },
      {
        "name": "camera",
        "type": "pointer",
        "value": "Orbit + parallax + zoom"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 2"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "Runtime + texture set"
      }
    ],
    "variants": [
      {
        "id": "japan",
        "label": "Japan",
        "description": "A Japanese tenshu with an ishigaki stone base, plastered storeys, and flying tiled eaves.",
        "thumbnail": "https://threeui.com/thumbnails/japanese-tower.jpg",
        "preview": "https://threeui.com/previews/japanese-tower.webm",
        "props": {
          "country": "japan"
        }
      },
      {
        "id": "china",
        "label": "China",
        "description": "A Chinese pagoda in vermilion lacquer and green glaze beneath a gilt finial.",
        "thumbnail": "https://threeui.com/thumbnails/tower-china.jpg",
        "preview": "https://threeui.com/previews/tower-china.webm",
        "props": {
          "country": "china"
        }
      },
      {
        "id": "vietnam",
        "label": "Vietnam",
        "description": "A Vietnamese tháp with seven octagonal Huế lime-wash storeys and lifted tiled eaves.",
        "thumbnail": "https://threeui.com/thumbnails/tower-vietnam.jpg",
        "preview": "https://threeui.com/previews/tower-vietnam.webm",
        "props": {
          "country": "vietnam"
        }
      },
      {
        "id": "thailand",
        "label": "Thailand",
        "description": "A Thai prang rising from a stepped plinth into a richly detailed gold spire.",
        "thumbnail": "https://threeui.com/thumbnails/tower-thailand.jpg",
        "preview": "https://threeui.com/previews/tower-thailand.webm",
        "props": {
          "country": "thailand"
        }
      },
      {
        "id": "cambodia",
        "label": "Cambodia",
        "description": "A Khmer prasat on laterite terraces with a redented sanctuary and diminishing sandstone tiers.",
        "thumbnail": "https://threeui.com/thumbnails/tower-cambodia.jpg",
        "preview": "https://threeui.com/previews/tower-cambodia.webm",
        "props": {
          "country": "cambodia"
        }
      },
      {
        "id": "turkey",
        "label": "Turkey",
        "description": "An Ottoman mosque with limestone ashlar, İznik tile, a lead dome, and twin pencil minarets.",
        "thumbnail": "https://threeui.com/thumbnails/tower-turkey.jpg",
        "preview": "https://threeui.com/previews/tower-turkey.webm",
        "props": {
          "country": "turkey"
        }
      }
    ]
  }, component: CommunityRenderer69 },
{ ...{
    "id": "bookshelf",
    "tags": [
      "threejs",
      "three.js",
      "3d",
      "webgl",
      "books",
      "bookshelf",
      "carousel",
      "room",
      "interaction",
      "page turn",
      "covers",
      "product showcase"
    ],
    "category": "Three.js",
    "label": "Bookshelf",
    "thumbnail": "https://threeui.com/thumbnails/bookshelf.jpg",
    "description": "The exact seven-volume Bookshelf collection with its authored room, carousel shelf, individual cover artwork, foil, pages, inspection, opening, and page-turn system.",
    "runtime": "Three.js r165",
    "origin": "The Bookshelf",
    "sourceCommit": "6ef16625e670b0285bb689bdebffc1d728c6deb1",
    "sourceFiles": [
      "complete-shelf/index.html — exact seven volumes, seven cover crops, and complete renderer",
      "src/shaders/bookshelf/bookshelfRenderer.js",
      "src/shaders/bookshelf/BookshelfScene.tsx"
    ],
    "passes": "1 live scene render + PMREM environment bake",
    "interaction": "Shelf navigation, volume selection, click-to-inspect, cover drag, paginated leaf drag, orbit, pan, and reset",
    "asset": "2 exact embedded owned atlases — cover artwork and walnut texture",
    "assetCount": 2,
    "importName": "BookshelfScene",
    "contract": [
      {
        "name": "renderer",
        "type": "host",
        "value": "Three.js r165"
      },
      {
        "name": "collection",
        "type": "fixed",
        "value": "7 authored volumes"
      },
      {
        "name": "environment",
        "type": "precompute",
        "value": "PMREM room"
      },
      {
        "name": "interaction",
        "type": "pointer",
        "value": "Inspect + cover + pages"
      },
      {
        "name": "pixelRatio",
        "type": "adaptive",
        "value": "≤ 2"
      },
      {
        "name": "assets",
        "type": "embedded",
        "value": "2 exact owned atlases"
      }
    ]
  }, component: CommunityRenderer70 }
];
