import { Suspense } from "react";
import { VISIBLE_READY_SHADERS } from "../data/publicShaders";

export function CasePreview({ id }: { id: string }) {
	const shader = VISIBLE_READY_SHADERS.find((entry) => entry.id === id);
	const Component = shader?.component;
	if (!Component) {
		return <main className="case-preview-shell"><p>未找到案例组件：{id}</p></main>;
	}
	return (
		<main className="case-preview-shell" aria-label={`${shader?.label ?? id} preview`}>
			<Suspense fallback={<p className="case-preview-loading">Loading {id}…</p>}>
				<Component />
			</Suspense>
		</main>
	);
}
