import type { ReactNode } from "react";
import type { WorkTone } from "@/data/work/types";
import { cn } from "@ds/lib/cn";
import { TONE_OUTLINE, TONE_SOFT, TONE_SOLID } from "./tones";

export type ToneBadgeVariant = "soft" | "solid" | "outline";

export type ToneBadgeProps = {
  tone: WorkTone;
  variant?: ToneBadgeVariant;
  /** Formato `badge-label` do Paces: cantos retos e respiro lateral maior (0.8em). */
  label?: boolean;
  /** Selo "encorpado" do Todo (`p-1.25`: 5px em todos os lados). */
  box?: boolean;
  /** Permite quebrar o texto em várias linhas (selos de status em colunas estreitas). */
  wrap?: boolean;
  children: ReactNode;
  className?: string;
};

const VARIANT_CLASS: Record<ToneBadgeVariant, (tone: WorkTone) => string> = {
  soft: (tone) => TONE_SOFT[tone],
  solid: (tone) => TONE_SOLID[tone],
  outline: (tone) => `border bg-transparent ${TONE_OUTLINE[tone]}`,
};

/** `.badge` do Paces: 10.5px / 600, padding 0.15em 0.5em, raio 4px. */
const BASE_CLASS = "inline-flex items-center justify-center gap-1 align-middle text-[10.5px] font-semibold leading-normal";
const PILL_SHAPE = "rounded-ds-xs px-[0.5em] py-[0.15em]";
const LABEL_SHAPE = "rounded-none px-[0.8em] py-0.5";
const BOX_SHAPE = "rounded-ds-xs p-1.25";

/** Selo de status/prioridade do Paces (`soft`, `solid` ou `outline`), em qualquer tom. */
export function ToneBadge({ tone, variant = "soft", label = false, box = false, wrap = false, children, className }: ToneBadgeProps) {
  return <span className={cn(BASE_CLASS, wrap ? undefined : "whitespace-nowrap", label ? LABEL_SHAPE : box ? BOX_SHAPE : PILL_SHAPE, VARIANT_CLASS[variant](tone), className)}>{children}</span>;
}
