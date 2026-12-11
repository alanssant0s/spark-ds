import type { ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import type { Tone } from "@/data/crm/types";
import { TONE_SOFT, TONE_SOLID, TONE_TINT } from "./tone";

/** Spark `.badge`: 10.5px / 600, raio 4px. */
const BADGE_BASE =
  "inline-flex items-center whitespace-nowrap rounded-ds-xs font-ds-text leading-normal font-semibold";

/** `.badge` puro = 1.575px 5.25px; `.badge-label` = 2px 8.4px. */
const PLAIN_PADDING = "px-1.25 py-[1.5px]";
const LABEL_PADDING = "px-[8.4px] py-0.5";

const VARIANT_CLASS = { soft: TONE_SOFT, tint: TONE_TINT, solid: TONE_SOLID } as const;

export type ToneBadgeProps = {
  tone: Tone;
  /** `soft` = fundo a 15% (status), `tint` = fundo a 10% (tags), `solid` = fundo cheio (prioridade, perfil). */
  variant?: "soft" | "tint" | "solid";
  /** `sm` = 10.5px (padrão do `.badge`), `md` = 13px (`text-xs`, usado nos status das tabelas). */
  size?: "sm" | "md";
  /** `label` = `.badge-label` (mais folgado), `plain` = `.badge`. Padrão: `plain` em `tint`, `label` nas demais. */
  padding?: "label" | "plain";
  children: ReactNode;
  className?: string;
};

/** Badge do Spark com os seis tons semânticos (o `Badge` do DS cobre só cinco). */
export function ToneBadge({ tone, variant = "soft", padding, size = "sm", children, className }: ToneBadgeProps) {
  return (
    <span
      className={cn(
        BADGE_BASE,
        size === "md" ? "text-xs" : "text-[10.5px]",
        (padding ?? (variant === "tint" ? "plain" : "label")) === "label" ? LABEL_PADDING : PLAIN_PADDING,
        VARIANT_CLASS[variant][tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
