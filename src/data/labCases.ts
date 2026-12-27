export type LabCase = {
	id: string;
	title: string;
	category: string;
	level: string;
	summary: string;
	goals: readonly string[];
	/** Path relative to public/ */
	path: string;
	/** Live case on the published Showcase */
	liveUrl: string;
};

export const LAB_CASES: readonly LabCase[] = [
	{
		id: "spark-badge",
		title: "Spark Badge — 粒子徽章",
		category: "Buttons",
		level: "入门",
		summary: "零外部依赖的单文件粒子徽章，用 Canvas 与发光合成制造点击反馈。",
		goals: ["读懂 Canvas 渲染循环", "观察粒子生成与衰减的参数", "改写配色与触发方式"],
		path: "spark-badge.html",
		liveUrl: "https://aieduverse.github.io/Web3D/spark-badge.html",
	},
	{
		id: "hypnotic-loops",
		title: "Hypnotic Loops — 催眠环",
		category: "Backgrounds",
		level: "入门",
		summary: "纯前端程序化循环动画，适合练习几何变换与节奏控制。",
		goals: ["理解周期与时间驱动动画", "调整线条密度与相位", "把循环改造成自己的节奏"],
		path: "hypnotic-loops.html",
		liveUrl: "https://aieduverse.github.io/Web3D/hypnotic-loops.html",
	},
	{
		id: "vanta-expedition-button",
		title: "Vanta Rift Expedition Button",
		category: "Buttons",
		level: "入门",
		summary: "极简按钮交互案例，练习事件绑定与自定义事件派发。",
		goals: ["读懂点击事件与事件派发", "改写按钮文案与hover反馈", "接入自己的页面逻辑"],
		path: "buttons/vanta-rift-expedition-button.html",
		liveUrl: "https://aieduverse.github.io/Web3D/buttons/vanta-rift-expedition-button.html",
	},
	{
		id: "etale-numeral-plates",
		title: "Etale Numeral Plates",
		category: "Sections",
		level: "进阶",
		summary: "数字排版与滚动动效区块，演示字体、图片与脚本如何协同。",
		goals: ["观察站内字体与媒体资源引用", "拆解滚动触发与缓动", "替换文案与视觉素材"],
		path: "sections/etale-numeral-plates.html",
		liveUrl: "https://aieduverse.github.io/Web3D/sections/etale-numeral-plates.html",
	},
	{
		id: "forma-ai-faq",
		title: "Forma AI FAQ",
		category: "Sections",
		level: "进阶",
		summary: "带展开动画的问答区块，练习语义化结构与交互状态管理。",
		goals: ["梳理手风琴交互的状态", "调整过渡曲线与时序", "改写内容而不破坏动效"],
		path: "sections/section-forma-ai-faq.html",
		liveUrl: "https://aieduverse.github.io/Web3D/sections/section-forma-ai-faq.html",
	},
];
