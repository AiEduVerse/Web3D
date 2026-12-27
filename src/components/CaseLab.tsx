import { useEffect, useMemo, useState } from "react";
import { LAB_CASES, type LabCase } from "../data/labCases";
import {
  loadCaseIndex,
  loadCaseSource,
  type CaseIndex,
  type CaseIndexEntry,
  type CaseSource,
} from "../data/caseCatalog";
import { appHref } from "../routes.js";
import {
  binaryKind,
  buildCaseTree,
  collectCaseEntries,
  isTextFile,
  type CaseTreeEntry,
  type CaseTreeNode,
} from "../utils/caseFileTree";
import { CaseCodeEditor } from "./CaseCodeEditor";

type LabLayout = "split" | "code" | "preview";
type ProjectFiles = Record<string, string>;
type Selection = { kind: "intro"; id: string } | { kind: "case"; id: string };

const APP_BASE = appHref("/").replace(/\/$/, "");
const STYLE_MARKER = "<!-- LAB_STYLE -->";
const SCRIPT_MARKER = "<!-- LAB_SCRIPT -->";
const PRACTICE_STUB = `// 练习模式：照着「完整源码」把这个脚本补回来\n// 1. 先查询 DOM 与初始化参数\n// 2. 再写动画或交互逻辑\n// 3. 保存后右侧预览会自动刷新\n`;

function splitProject(source: string): ProjectFiles {
	const styles: string[] = [];
	const scripts: string[] = [];
	let html = source.replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (_match, body: string) => {
		styles.push(body.replace(/^\s+|\s+$/g, ""));
		return styles.length === 1 ? STYLE_MARKER : "";
	});
	html = html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi, (match, attrs: string, body: string) => {
		if (/\bsrc\s*=/i.test(attrs) || !body.trim()) return match;
		scripts.push(body.replace(/^\s+|\s+$/g, ""));
		return scripts.length === 1 ? SCRIPT_MARKER : "";
	});
	return {
		"index.html": html,
		"styles.css": styles.join("\n\n"),
		"main.js": scripts.join("\n\n"),
	};
}

function mergeProject(files: ProjectFiles): string {
	let html = files["index.html"] ?? "";
	html = html.includes(STYLE_MARKER)
		? html.replace(STYLE_MARKER, `<style>\n${files["styles.css"] ?? ""}\n</style>`)
		: `${html}\n<style>\n${files["styles.css"] ?? ""}\n</style>`;
	html = html.includes(SCRIPT_MARKER)
		? html.replace(SCRIPT_MARKER, `<script>\n${files["main.js"] ?? ""}\n</script>`)
		: `${html}\n<script>\n${files["main.js"] ?? ""}\n</script>`;
	return html;
}

function withPracticeSkeleton(files: ProjectFiles): ProjectFiles {
	return { ...files, "main.js": PRACTICE_STUB };
}

function rewriteAssetPaths(source: string): string {
	let result = APP_BASE
		? source.replace(/(["'(])\/(landing-pages|assets|three165|threeui-mark\.svg|case-sources)/g, `$1${APP_BASE}/$2`)
		: source;
	if (/\bparams\.get\(/.test(result) && !/\b(?:const|let|var)\s+params\b/.test(result)) {
		result = result.replace(/<head\b[^>]*>/i, `$&\n<script>const params = new URLSearchParams(location.search);<\/script>`);
	}
	return result;
}

function resolveLocalPath(from: string, target: string): string {
	if (target.startsWith("/")) return target.replace(/^\/+/, "");
	const parts = from.split("/").slice(0, -1);
	for (const part of target.split("/")) {
		if (!part || part === ".") continue;
		if (part === "..") parts.pop();
		else parts.push(part);
	}
	return parts.join("/");
}

function buildCaseHtmlDocument(
	htmlPath: string,
	entries: readonly CaseTreeEntry[],
	edits: Record<string, string>,
): string {
	const byPath = new Map(entries.map((entry) => [entry.path, entry]));
	let html = edits[htmlPath] ?? byPath.get(htmlPath)?.code ?? "";
	html = html.replace(/<link\b([^>]*rel=["'][^"']*stylesheet[^"'][^>]*)>/gi, (match, attrs: string) => {
		const href = attrs.match(/href=["']([^"']+)["']/i)?.[1];
		if (!href || /^(?:https?:)?\/\//i.test(href)) return match;
		const entry = byPath.get(resolveLocalPath(htmlPath, href));
		return entry?.code !== undefined ? `<style>\n${entry.code}\n</style>` : match;
	});
	html = html.replace(/<script\b([^>]*)>\s*<\/script>/gi, (match, attrs: string) => {
		const src = attrs.match(/src=["']([^"']+)["']/i)?.[1];
		if (!src || /^(?:https?:)?\/\//i.test(src)) return match;
		const entry = byPath.get(resolveLocalPath(htmlPath, src));
		if (entry?.code === undefined) return match;
		return `<script${/\btype=["']module["']/i.test(attrs) ? ' type="module"' : ""}>\n${entry.code}\n</script>`;
	});
	const base = `<base href="${window.location.origin}${appHref("/")}">`;
	return rewriteAssetPaths(html.includes("<head") ? html.replace(/<head\b[^>]*>/i, `$&\n${base}`) : `${base}\n${html}`);
}

function downloadFile(filename: string, source: string, mimeType = "text/plain;charset=utf-8") {
	const blob = new Blob([source], { type: mimeType });
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = filename;
	link.click();
	URL.revokeObjectURL(url);
}

function downloadHtml(filename: string, source: string) {
	downloadFile(filename, source, "text/html;charset=utf-8");
}

function describeBytes(bytes?: number) {
	if (!bytes) return "";
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
	return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function TreeRow({
	node,
	depth,
	activePath,
	expandedFolders,
	onToggleFolder,
	onSelectFile,
}: {
	node: CaseTreeNode;
	depth: number;
	activePath: string;
	expandedFolders: Set<string>;
	onToggleFolder: (path: string) => void;
	onSelectFile: (path: string) => void;
}) {
	if (node.type === "folder") {
		const open = expandedFolders.has(node.path);
		return (
			<>
				<button
					type="button"
					className="lab-tree-row lab-tree-folder"
					style={{ paddingLeft: `${10 + depth * 14}px` }}
					aria-expanded={open}
					onClick={() => onToggleFolder(node.path)}
				>
					<span className="lab-tree-caret">{open ? "▾" : "▸"}</span>
					<span>{node.name}</span>
				</button>
				{open ? node.children.map((child) => (
					<TreeRow
						key={child.path}
						node={child}
						depth={depth + 1}
						activePath={activePath}
						expandedFolders={expandedFolders}
						onToggleFolder={onToggleFolder}
						onSelectFile={onSelectFile}
					/>
				)) : null}
			</>
		);
	}
	const kind = binaryKind(node.entry?.path ?? "", node.entry?.mimeType ?? "");
	return (
		<button
			type="button"
			className={`lab-tree-row lab-file${activePath === node.path ? " active" : ""}`}
			style={{ paddingLeft: `${10 + depth * 14}px` }}
			onClick={() => onSelectFile(node.path)}
			title={node.path}
		>
			<span className="lab-tree-icon">{kind ? (kind === "image" ? "▣" : kind === "video" ? "▶" : "◆") : "·"}</span>
			<span className="lab-tree-name">{node.name}</span>
			<span className="lab-file-lines">{node.entry?.lines ?? describeBytes(node.entry?.bytes)}</span>
		</button>
	);
}

export function CaseLab() {
	const [index, setIndex] = useState<CaseIndex | null>(null);
	const [indexError, setIndexError] = useState("");
	const [selection, setSelection] = useState<Selection>({ kind: "intro", id: LAB_CASES[0].id });
	const [originalFiles, setOriginalFiles] = useState<ProjectFiles>({});
	const [edits, setEdits] = useState<Record<string, string>>({});
	const [entries, setEntries] = useState<CaseTreeEntry[]>([]);
	const [activePath, setActivePath] = useState<string>("index.html");
	const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
	const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set(["入门练习"]));
	const [search, setSearch] = useState("");
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [practice, setPractice] = useState(false);
	const [layout, setLayout] = useState<LabLayout>("split");
	const [notice, setNotice] = useState("");
	const [previewSource, setPreviewSource] = useState("");
	const [previewVersion, setPreviewVersion] = useState(0);

	const introCase: LabCase | undefined = selection.kind === "intro"
		? LAB_CASES.find((entry) => entry.id === selection.id) ?? LAB_CASES[0]
		: undefined;
	const caseEntry: CaseIndexEntry | undefined = selection.kind === "case"
		? index?.cases.find((entry) => entry.id === selection.id)
		: undefined;
	const selectedTitle = introCase?.title ?? caseEntry?.label ?? selection.id;
	const previewKind = introCase ? "html" : caseEntry?.previewKind ?? "component";

	useEffect(() => {
		let active = true;
		loadCaseIndex()
			.then((data) => { if (active) setIndex(data); })
			.catch((cause: unknown) => {
				if (active) setIndexError(cause instanceof Error ? cause.message : "Failed to load case index");
			});
		return () => { active = false; };
	}, []);

	useEffect(() => {
		let active = true;
		setLoading(true);
		setError("");
		setNotice("");
		setEdits({});
		setPractice(false);
		if (introCase) {
			fetch(appHref(introCase.path))
				.then((response) => {
					if (!response.ok) throw new Error(`HTTP ${response.status}`);
					return response.text();
				})
				.then((text) => {
					if (!active) return;
					const split = splitProject(text);
					setOriginalFiles(split);
					setEdits(split);
					setEntries(Object.entries(split).map(([path, code]) => ({
						path,
						code,
						language: path.endsWith(".css") ? "css" : path.endsWith(".js") ? "javascript" : "html",
						lines: code.split("\n").length,
						source: "own" as const,
					})));
					setActivePath("index.html");
					setExpandedFolders(new Set());
					setLoading(false);
				})
				.catch((cause: unknown) => {
					if (!active) return;
					setError(cause instanceof Error ? cause.message : "Failed to load case source");
					setLoading(false);
				});
		} else if (selection.kind === "case") {
			loadCaseSource(selection.id)
				.then((source: CaseSource) => {
					if (!active) return;
					const collected = collectCaseEntries(source);
					const initial: Record<string, string> = {};
					for (const entry of collected) if (typeof entry.code === "string") initial[entry.path] = entry.code;
					setOriginalFiles(initial);
					setEdits(initial);
					setEntries(collected);
					const defaultPath = source.files.find((file) => /\.html?$/i.test(file.path))?.path
						?? source.files.find((file) => /\.tsx?$/i.test(file.path))?.path
						?? collected.find((entry) => typeof entry.code === "string")?.path
						?? collected[0]?.path
						?? "";
					setActivePath(defaultPath);
					const folders = new Set<string>();
					for (const entry of collected) {
						const parts = entry.path.split("/").slice(0, -1);
						parts.forEach((_, index) => folders.add(parts.slice(0, index + 1).join("/")));
					}
					setExpandedFolders(folders);
					setLoading(false);
					setPreviewVersion((version) => version + 1);
				})
				.catch((cause: unknown) => {
					if (!active) return;
					setError(cause instanceof Error ? cause.message : "Failed to load case source");
					setLoading(false);
				});
		}
		return () => { active = false; };
	}, [selection, introCase]);

	const tree = useMemo(() => buildCaseTree(entries), [entries]);
	const activeEntry = entries.find((entry) => entry.path === activePath);
	const activeContent = edits[activePath] ?? "";
	const activeIsText = activeEntry ? isTextFile(activeEntry) : false;
	const activeBinary = activeEntry ? binaryKind(activeEntry.path, activeEntry.mimeType ?? "") : null;

	const mergedIntro = useMemo(() => mergeProject(edits), [edits]);
	useEffect(() => {
		if (!introCase || loading || error) return;
		const timer = window.setTimeout(() => setPreviewSource(rewriteAssetPaths(mergedIntro)), 250);
		return () => window.clearTimeout(timer);
	}, [introCase, mergedIntro, loading, error]);

	const caseHtmlDocument = useMemo(() => {
		if (introCase || previewKind !== "html" || loading || error || !activePath) return "";
		const htmlPath = entries.find((entry) => entry.path === activePath && /\.html?$/i.test(entry.path))?.path
			?? entries.find((entry) => /\.html?$/i.test(entry.path))?.path;
		return htmlPath ? buildCaseHtmlDocument(htmlPath, entries, edits) : "";
	}, [introCase, previewKind, loading, error, activePath, entries, edits]);

	useEffect(() => {
		if (!notice) return;
		const timer = window.setTimeout(() => setNotice(""), 1800);
		return () => window.clearTimeout(timer);
	}, [notice]);

	const selectCase = (next: Selection) => {
		setSelection(next);
		setPreviewSource("");
	};

	const togglePractice = () => {
		if (!introCase || !originalFiles["index.html"]) return;
		const next = !practice;
		setPractice(next);
		const nextFiles = next ? withPracticeSkeleton(originalFiles) : originalFiles;
		setEdits(nextFiles);
		setActiveFile("main.js");
		setNotice(next ? "练习骨架已载入" : "完整源码已恢复");
	};

	const resetSource = () => {
		setEdits(practice && introCase ? withPracticeSkeleton(originalFiles) : originalFiles);
		setPreviewVersion((version) => version + 1);
		setNotice("已重置源码");
	};

	const setActiveFile = (path: string) => {
		setActivePath(path);
		if (introCase) return;
		if (previewKind === "html" && /\.html?$/i.test(path)) setPreviewVersion((version) => version + 1);
	};

	const updateActiveFile = (value: string) => {
		setEdits((current) => ({ ...current, [activePath]: value }));
	};

	const toggleFolder = (path: string) => {
		setExpandedFolders((current) => {
			const next = new Set(current);
			if (next.has(path)) next.delete(path);
			else next.add(path);
			return next;
		});
	};

	const toggleGroup = (name: string) => {
		setExpandedGroups((current) => {
			const next = new Set(current);
			if (next.has(name)) next.delete(name);
			else next.add(name);
			return next;
		});
	};

	const groups = useMemo(() => {
		const byCategory = new Map<string, CaseIndexEntry[]>();
		for (const entry of index?.cases ?? []) {
			const list = byCategory.get(entry.category) ?? [];
			list.push(entry);
			byCategory.set(entry.category, list);
		}
		return [...byCategory.entries()].sort((a, b) => a[0].localeCompare(b[0]));
	}, [index]);

	const match = (label: string, id: string) => !search.trim()
		|| label.toLowerCase().includes(search.trim().toLowerCase())
		|| id.toLowerCase().includes(search.trim().toLowerCase());

	const introMatches = LAB_CASES.filter((entry) => match(entry.title, entry.id));
	const isIntroSelected = selection.kind === "intro";
	const liveUrl = introCase?.liveUrl ?? (caseEntry ? `https://aieduverse.github.io/Web3D/?shader=${encodeURIComponent(caseEntry.id)}` : "");

	return (
		<main className="lab-page" aria-labelledby="lab-title">
			<header className="lab-header">
				<div>
					<span className="lab-eyebrow">Case IDE · Explore, edit, preview</span>
					<h1 id="lab-title">案例源码 IDE：左侧目录树，点击文件查看编辑，右侧实时预览</h1>
					<p className="lab-lede">
						收录 {LAB_CASES.length} 个入门练习与 {index?.total ?? 0} 个商业级案例源码。按目录树浏览真实工程文件，编辑 HTML / CSS / JS / TSX 后立即预览。
					</p>
				</div>
				{liveUrl ? (
					<a className="lab-live-link" href={liveUrl} target="_blank" rel="noopener noreferrer">
						查看线上原案例 ↗
					</a>
				) : null}
			</header>

			<div className="lab-body">
				<aside className="lab-cases" aria-label="Case tree and project files">
					<input
						className="lab-search"
						type="search"
						placeholder="搜索案例…"
						value={search}
						onChange={(event) => setSearch(event.target.value)}
						aria-label="搜索案例"
					/>
					{indexError ? <p className="lab-editor-status">案例索引加载失败：{indexError}</p> : null}
					<div className="lab-case-groups">
						{introMatches.length ? (
							<div className="lab-group">
								<button type="button" className="lab-group-head" onClick={() => toggleGroup("入门练习")}>
									<span>{expandedGroups.has("入门练习") ? "▾" : "▸"} 入门练习 ({LAB_CASES.length})</span>
								</button>
								{expandedGroups.has("入门练习") ? introMatches.map((entry) => (
									<button
										type="button"
										key={entry.id}
										className={`lab-case${selection.kind === "intro" && selection.id === entry.id ? " active" : ""}`}
										onClick={() => selectCase({ kind: "intro", id: entry.id })}
									>
										<span className="lab-case-title">{entry.title}</span>
										<span className="lab-case-meta">{entry.category} · {entry.level}</span>
									</button>
								)) : null}
							</div>
						) : null}
						{groups.map(([category, cases]) => {
							const visible = cases.filter((entry) => match(entry.label, entry.id));
							if (!visible.length) return null;
							const open = expandedGroups.has(category) || Boolean(search.trim());
							return (
								<div className="lab-group" key={category}>
									<button type="button" className="lab-group-head" onClick={() => toggleGroup(category)}>
										<span>{open ? "▾" : "▸"} {category} ({cases.length})</span>
									</button>
									{open ? visible.map((entry) => (
										<button
											type="button"
											key={entry.id}
											className={`lab-case${selection.kind === "case" && selection.id === entry.id ? " active" : ""}`}
											onClick={() => selectCase({ kind: "case", id: entry.id })}
										>
											<span className="lab-case-title">{entry.label}</span>
											<span className="lab-case-meta">{entry.fileCount} 文件 · {describeBytes(entry.bytes)}</span>
										</button>
									)) : null}
								</div>
							);
						})}
					</div>

					<div className="lab-files" aria-label="Project file tree">
						<h2>工程目录 · {selectedTitle}</h2>
						{loading ? <p className="lab-editor-status">正在载入源码…</p> : null}
						{error ? <p className="lab-editor-status">载入失败：{error}</p> : null}
						{!loading && !error ? (
							<div className="lab-tree">
								{tree.map((node) => (
									<TreeRow
										key={node.path}
										node={node}
										depth={0}
										activePath={activePath}
										expandedFolders={expandedFolders}
										onToggleFolder={toggleFolder}
										onSelectFile={setActiveFile}
									/>
								))}
							</div>
						) : null}
					</div>
				</aside>

				<section className="lab-workbench">
					<div className="lab-toolbar">
						<div className="lab-toolbar-group">
							{introCase ? (
								<button type="button" className={`lab-btn${practice ? " active" : ""}`} onClick={togglePractice} disabled={loading || Boolean(error)}>
									{practice ? "切到完整源码" : "练习模式（抽空脚本）"}
								</button>
							) : null}
							<button type="button" className="lab-btn" onClick={resetSource} disabled={loading || Boolean(error)}>重置</button>
							<button
								type="button"
								className="lab-btn"
								disabled={loading || Boolean(error) || !activeIsText}
								onClick={() => copyText(activeContent).then(() => setNotice("已复制"))}
							>
								复制当前文件
							</button>
							<button
								type="button"
								className="lab-btn"
								disabled={loading || Boolean(error) || !activeIsText}
								onClick={() => downloadFile(activePath.split("/").pop() ?? "source.txt", activeContent)}
							>
								下载源文件
							</button>
							{introCase ? (
								<button
									type="button"
									className="lab-btn"
									disabled={loading || Boolean(error)}
									onClick={() => downloadHtml(`${selection.id}.html`, mergedIntro)}
								>
									下载 HTML
								</button>
							) : null}
							{previewKind === "component" ? (
								<button
									type="button"
									className="lab-btn"
									disabled={loading || Boolean(error)}
									onClick={() => { setPreviewVersion((version) => version + 1); setNotice("已重新加载预览"); }}
								>
									重新加载预览
								</button>
							) : null}
						</div>
						<div className="lab-toolbar-group" role="group" aria-label="Layout">
							{(["split", "code", "preview"] as LabLayout[]).map((mode) => (
								<button
									type="button"
									key={mode}
									className={`lab-btn${layout === mode ? " active" : ""}`}
									aria-pressed={layout === mode}
									onClick={() => setLayout(mode)}
								>
									{mode === "split" ? "分栏" : mode === "code" ? "仅源码" : "仅预览"}
								</button>
							))}
						</div>
					</div>

					<div className={`lab-panes lab-layout-${layout}`}>
						{layout !== "preview" ? (
							<div className="lab-editor-pane">
								<div className="lab-pane-label">
									<span>{activePath}{notice ? ` · ${notice}` : ""}</span>
									<span>{activeEntry?.lines ? `${activeEntry.lines} 行` : describeBytes(activeEntry?.bytes)} · CodeMirror</span>
								</div>
								{loading ? (
									<div className="lab-editor-status">Loading case source…</div>
								) : error ? (
									<div className="lab-editor-status">Failed to load: {error}</div>
								) : activeIsText ? (
									<CaseCodeEditor value={activeContent} filePath={activePath} onChange={updateActiveFile} />
								) : activeBinary ? (
									<div className="lab-asset-view">
										<p>二进制资源 · {activeBinary}</p>
										{activeBinary === "image" ? (
											<img src={appHref(activePath)} alt={activePath} />
										) : activeBinary === "video" ? (
											<video src={appHref(activePath)} controls />
										) : activeBinary === "audio" ? (
											<audio src={appHref(activePath)} controls />
										) : (
											<a href={appHref(activePath)} target="_blank" rel="noopener noreferrer">打开资源 ↗</a>
										)}
									</div>
								) : (
									<div className="lab-editor-status">此文件没有可显示的内联源码</div>
								)}
							</div>
						) : null}
						{layout !== "code" ? (
							<div className="lab-preview-pane">
								<div className="lab-pane-label">
									<span>Live preview · {previewKind === "html" ? "HTML 实时" : "组件保真"}</span>
									<span>{previewKind === "html" ? "auto refresh" : "真实组件"}</span>
								</div>
								{previewKind === "html" ? (
									<iframe
										className="lab-preview-frame"
										title={`${selectedTitle} live preview`}
										sandbox="allow-scripts allow-same-origin"
										srcDoc={introCase ? previewSource : caseHtmlDocument}
									/>
								) : (
									<iframe
										key={previewVersion}
										className="lab-preview-frame"
										title={`${selectedTitle} component preview`}
										sandbox="allow-scripts allow-same-origin"
										src={appHref(`preview/${encodeURIComponent(selection.id)}`)}
									/>
								)}
							</div>
						) : null}
					</div>
				</section>
			</div>
		</main>
	);
}

async function copyText(text: string) {
	await navigator.clipboard.writeText(text);
}
