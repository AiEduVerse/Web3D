import { appHref } from "../routes.js";

export type CaseIndexEntry = {
  id: string;
  label: string;
  category: string;
  runtime: string;
  fileCount: number;
  assetCount: number;
  bytes: number;
  hasHtml: boolean;
  hasTsx: boolean;
  previewKind: "html" | "component";
};

export type CaseIndex = {
  schemaVersion: number;
  generatedAt: string;
  total: number;
  cases: readonly CaseIndexEntry[];
};

export type CaseFileRecord = {
  path: string;
  language?: string;
  role?: string;
  bytes?: number;
  lines?: number;
  sha256?: string;
  code?: string;
  mimeType?: string;
};

export type CaseSource = {
  id: string;
  exportName?: string;
  runtime?: string;
  sharedFilePaths: readonly string[];
  sharedFiles: readonly CaseFileRecord[];
  files: readonly CaseFileRecord[];
  assets: readonly CaseFileRecord[];
};

export async function loadCaseIndex(): Promise<CaseIndex> {
  const response = await fetch(appHref("case-sources/index.json"));
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return (await response.json()) as CaseIndex;
}

export async function loadCaseSource(id: string): Promise<CaseSource> {
  const response = await fetch(appHref(`case-sources/${encodeURIComponent(id)}.json`));
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return (await response.json()) as CaseSource;
}
