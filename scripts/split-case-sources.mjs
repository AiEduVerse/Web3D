import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const registry = JSON.parse(await readFile(join(root, "public", "showcase", "source-code.json"), "utf8"));
const shadersSource = await readFile(join(root, "src", "data", "shaders.tsx"), "utf8");

const catalogMeta = new Map();
const metaPattern = /\{ \.\.\.\{\s*"id": "([^"]+)"[\s\S]*?"category": "([^"]+)"[\s\S]*?"label": "([^"]+)"/g;
for (const match of shadersSource.matchAll(metaPattern)) {
  catalogMeta.set(match[1], { category: match[2], label: match[3] });
}

const outputDir = join(root, "public", "showcase", "case-sources");
await mkdir(outputDir, { recursive: true });

const sharedByPath = new Map(registry.sharedFiles.map((file) => [file.path, file]));
const index = {
  schemaVersion: 1,
  generatedAt: registry.generatedAt,
  total: registry.components.length,
  cases: [],
};

for (const component of registry.components) {
  const id = component.id;
  const meta = catalogMeta.get(id) ?? {};
  const files = component.files ?? [];
  const assets = component.assets ?? [];
  const sharedFilePaths = component.sharedFilePaths ?? [];
  const sharedFiles = sharedFilePaths.map((path) => sharedByPath.get(path)).filter(Boolean);
  const bytes = files.reduce((total, file) => total + (file.bytes ?? 0), 0);
  const hasHtml = files.some((file) => /\.html?$/i.test(file.path));
  const hasTsx = files.some((file) => /\.tsx?$/i.test(file.path));

  await writeFile(
    join(outputDir, `${id}.json`),
    `${JSON.stringify({ id, exportName: component.exportName, runtime: component.runtime, sharedFilePaths, sharedFiles, files, assets }, null, 2)}\n`,
    "utf8",
  );

  index.cases.push({
    id,
    label: meta.label ?? id,
    category: meta.category ?? "Components",
    runtime: component.runtime ?? "",
    fileCount: files.length + sharedFiles.length,
    assetCount: assets.length,
    bytes,
    hasHtml,
    hasTsx,
    previewKind: hasHtml ? "html" : "component",
  });
}

index.cases.sort((a, b) => a.id.localeCompare(b.id));
await writeFile(join(outputDir, "index.json"), `${JSON.stringify(index, null, 2)}\n`, "utf8");
console.log(`Split ${index.cases.length} cases into ${outputDir}`);
