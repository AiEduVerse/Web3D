import type { ComponentType } from "react";

export type ContractRow = { name: string; type: string; value: string };

export type RangeControl = { kind?: "range"; key: string; label: string; min: number; max: number; step: number; digits: number; default: number };

export type ChoiceControl = { kind: "choice"; key: string; label: string; options: readonly { value: string; label: string }[]; default: string };

export type CheckpointControl = { kind: "checkpoint"; key: string; label: string; options: readonly { value: string; label: string }[]; default: string };

export type ColorControl = { kind: "color"; key: string; label: string; default: `#${string}` };

export type TextControl = { kind: "text"; key: string; label: string; default: string; maxLength?: number; placeholder?: string };

export type ShaderControl = RangeControl | ChoiceControl | CheckpointControl | ColorControl | TextControl;

export type ShaderVariant = { id: string; label: string; description: string; thumbnail: string; preview: string; props: Readonly<Record<string, boolean | number | string>>; controls?: readonly ShaderControl[] };

export const READY_SHADER_CATEGORIES = ["Landing Pages", "Hero", "Three.js", "Motion Design", "Sections", "Backgrounds", "Buttons", "Text Animation", "UI Elements", "CSS"] as const;

export type ReadyShaderCategory = (typeof READY_SHADER_CATEGORIES)[number];

export type ReadyShader = {
  id: string;
  variantOf?: string;
  variantAliases?: Readonly<Record<string, string>>;
  category: ReadyShaderCategory;
  label: string;
  thumbnail: string;
  preview?: string;
  tags: readonly string[];
  description: string;
  runtime: string;
  component?: ComponentType<any>;
  origin: string;
  sourceCommit: string;
  sourceFiles: string[];
  passes: string;
  interaction: string;
  asset: string;
  assetCount: number;
  importName: string;
  contract: readonly ContractRow[];
  controls?: readonly ShaderControl[];
  variants?: readonly ShaderVariant[];
};
