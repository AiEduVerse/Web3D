import { useEffect, useRef } from "react";
import { EditorState, type Extension } from "@codemirror/state";
import {
	EditorView,
	drawSelection,
	highlightActiveLine,
	highlightActiveLineGutter,
	keymap,
	lineNumbers,
} from "@codemirror/view";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { HighlightStyle, bracketMatching, indentOnInput, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from "@codemirror/autocomplete";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript } from "@codemirror/lang-javascript";
import { tags } from "@lezer/highlight";

type CaseCodeEditorProps = {
	value: string;
	filePath: string;
	onChange: (value: string) => void;
};

const labHighlight = HighlightStyle.define([
	{ tag: tags.comment, color: "var(--code-comment)", fontStyle: "italic" },
	{ tag: [tags.keyword, tags.operatorKeyword, tags.modifier], color: "var(--code-keyword)" },
	{ tag: [tags.string, tags.special(tags.string)], color: "var(--code-string)" },
	{ tag: [tags.number, tags.bool, tags.null], color: "var(--code-number)" },
	{ tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: "var(--code-function)" },
	{ tag: [tags.typeName, tags.className, tags.tagName], color: "var(--code-type)" },
	{ tag: [tags.propertyName, tags.attributeName], color: "var(--code-property)" },
	{ tag: tags.operator, color: "var(--code-operator)" },
	{ tag: [tags.atom, tags.standard(tags.name)], color: "var(--code-builtin)" },
	{ tag: tags.meta, color: "var(--code-preprocessor)" },
]);

const labTheme = EditorView.theme({
	"&": {
		height: "100%",
		backgroundColor: "var(--content-bg)",
		color: "var(--code-fg)",
		fontSize: "12px",
	},
	".cm-scroller": {
		fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
		lineHeight: "1.55",
		overflow: "auto",
	},
	".cm-content": { padding: "12px 0" },
	".cm-gutters": {
		backgroundColor: "var(--surface)",
		color: "var(--foreground-muted)",
		borderRight: "1px solid var(--border)",
	},
	".cm-activeLine": { backgroundColor: "var(--tint)" },
	".cm-activeLineGutter": { backgroundColor: "var(--tint)" },
	".cm-selectionBackground, &.cm-focused .cm-selectionBackground": { backgroundColor: "var(--selection-bg)" },
	".cm-cursor": { borderLeftColor: "var(--foreground)" },
	".cm-matchingBracket": { backgroundColor: "var(--tint)", outline: "1px solid var(--line-3)" },
	"&.cm-focused": { outline: "none" },
}, { dark: false });

function languageFor(filePath: string): Extension {
	if (/\.css$/i.test(filePath)) return css();
	if (/\.(tsx|ts)$/i.test(filePath)) return javascript({ typescript: true, jsx: /\.tsx$/i.test(filePath) });
	if (/\.(m?js|jsx|json)$/i.test(filePath)) return javascript();
	return html();
}

export function CaseCodeEditor({ value, filePath, onChange }: CaseCodeEditorProps) {
	const hostRef = useRef<HTMLDivElement>(null);
	const viewRef = useRef<EditorView | null>(null);
	const onChangeRef = useRef(onChange);
	onChangeRef.current = onChange;

	useEffect(() => {
		const host = hostRef.current;
		if (!host) return;
		const extensions: Extension[] = [
			lineNumbers(),
			highlightActiveLineGutter(),
			highlightActiveLine(),
			drawSelection(),
			history(),
			indentOnInput(),
			indentUnit.of("  "),
			bracketMatching(),
			closeBrackets(),
			autocompletion(),
			keymap.of([
				...closeBracketsKeymap,
				...defaultKeymap,
				...historyKeymap,
				...completionKeymap,
				indentWithTab,
			]),
			languageFor(filePath),
			syntaxHighlighting(labHighlight),
			labTheme,
			EditorView.updateListener.of((update) => {
				if (update.docChanged) onChangeRef.current(update.state.doc.toString());
			}),
		];
		const view = new EditorView({
			state: EditorState.create({ doc: value, extensions }),
			parent: host,
		});
		viewRef.current = view;
		return () => {
			view.destroy();
			viewRef.current = null;
		};
	}, [filePath]);

	useEffect(() => {
		const view = viewRef.current;
		if (!view) return;
		const current = view.state.doc.toString();
		if (current === value) return;
		view.dispatch({ changes: { from: 0, to: current.length, insert: value } });
	}, [value]);

	return <div className="lab-cm-host" ref={hostRef} />;
}
