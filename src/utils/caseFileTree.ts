import type { CaseFileRecord } from "../data/caseCatalog";

export type CaseTreeNode = {
  name: string;
  path: string;
  type: "folder" | "file";
  children: CaseTreeNode[];
  entry?: CaseFileRecord;
};

export type CaseTreeEntry = CaseFileRecord & { source: "own" | "shared" | "asset" };

const BINARY_IMAGE = /\.(?:png|jpe?g|webp|gif|avif|svg|ico|bmp)$/i;
const BINARY_VIDEO = /\.(?:webm|mp4|mov|ogv)$/i;
const BINARY_AUDIO = /\.(?:mp3|wav|ogg|m4a)$/i;
const BINARY_MODEL = /\.(?:glb|gltf|obj|fbx|hdr|exr)$/i;
const BINARY_FONT = /\.(?:woff2?|ttf|otf)$/i;

export function binaryKind(path: string, mimeType = ""): "image" | "video" | "audio" | "model" | "font" | null {
  if (mimeType.startsWith("image/") || BINARY_IMAGE.test(path)) return "image";
  if (mimeType.startsWith("video/") || BINARY_VIDEO.test(path)) return "video";
  if (mimeType.startsWith("audio/") || BINARY_AUDIO.test(path)) return "audio";
  if (BINARY_MODEL.test(path)) return "model";
  if (BINARY_FONT.test(path) || mimeType.startsWith("font/")) return "font";
  return null;
}

export function isTextFile(entry: Pick<CaseTreeEntry, "path" | "code" | "mimeType">): boolean {
  if (binaryKind(entry.path, entry.mimeType ?? "")) return false;
  return typeof entry.code === "string" || /\.(?:html?|css|m?js|jsx|tsx?|json|md|txt|xml|glsl|wgsl|mjs)$/i.test(entry.path);
}

export function collectCaseEntries(source: {
  files: readonly CaseFileRecord[];
  sharedFiles: readonly CaseFileRecord[];
  assets: readonly CaseFileRecord[];
}): CaseTreeEntry[] {
  const seen = new Set<string>();
  const entries: CaseTreeEntry[] = [];
  const add = (entry: CaseFileRecord, sourceKind: CaseTreeEntry["source"]) => {
    if (seen.has(entry.path)) return;
    seen.add(entry.path);
    entries.push({ ...entry, source: sourceKind });
  };
  for (const file of source.files) add(file, "own");
  for (const file of source.sharedFiles) add(file, "shared");
  for (const asset of source.assets) add(asset, "asset");
  return entries.sort((a, b) => a.path.localeCompare(b.path));
}

function insert(root: CaseTreeNode[], parts: string[], fullPath: string, entry: CaseTreeEntry) {
  const [head, ...rest] = parts;
  if (rest.length === 0) {
    const existing = root.find((node) => node.name === head && node.type === "file");
    if (existing) existing.entry = entry;
    else root.push({ name: head, path: fullPath, type: "file", children: [], entry });
    return;
  }
  let folder = root.find((node) => node.name === head && node.type === "folder");
  if (!folder) {
    folder = { name: head, path: parts.slice(0, 1).join("/"), type: "folder", children: [] };
    root.push(folder);
  }
  insert(folder.children, rest, fullPath, entry);
}

function sortNodes(nodes: CaseTreeNode[]): CaseTreeNode[] {
  for (const node of nodes) if (node.type === "folder") sortNodes(node.children);
  return nodes.sort((a, b) => {
    if (a.type !== b.type) return a.type === "folder" ? -1 : 1;
    return a.name.localeCompare(b.name);
  });
}

export function buildCaseTree(entries: readonly CaseTreeEntry[]): CaseTreeNode[] {
  const root: CaseTreeNode[] = [];
  for (const entry of entries) insert(root, entry.path.split("/").filter(Boolean), entry.path, entry);
  return sortNodes(root);
}
