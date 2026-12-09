export type AlertTone = "info" | "success" | "error" | "warning";

/** Cores semânticas estáveis (não dependem do accent da marca). */
export const FEEDBACK_TONE_HEX = {
  info: "#0A84FF",
  success: "#28C840",
  warning: "#FEBC2E",
  error: "#FF3B30",
} as const satisfies Record<AlertTone, string>;

export const alertSurfaceClass: Record<AlertTone, string> = {
  info: "border-[color-mix(in_srgb,#0A84FF_32%,transparent)] bg-[color-mix(in_srgb,#0A84FF_8%,var(--color-ds-canvas))] text-ds-ink",
  success:
    "border-[color-mix(in_srgb,#28C840_36%,transparent)] bg-[color-mix(in_srgb,#28C840_8%,var(--color-ds-canvas))] text-ds-ink",
  warning:
    "border-[color-mix(in_srgb,#FEBC2E_42%,transparent)] bg-[color-mix(in_srgb,#FEBC2E_12%,var(--color-ds-canvas))] text-ds-ink",
  error:
    "border-[color-mix(in_srgb,#FF3B30_36%,transparent)] bg-[color-mix(in_srgb,#FF3B30_8%,var(--color-ds-canvas))] text-ds-ink",
};

/** Fundo bem sutil — o tom vem do ícone, sem filete lateral. */
export const toastSurfaceClass: Record<AlertTone, string> = {
  info: "bg-[color-mix(in_srgb,#0A84FF_5%,var(--color-ds-canvas))]",
  success: "bg-[color-mix(in_srgb,#28C840_5%,var(--color-ds-canvas))]",
  warning: "bg-[color-mix(in_srgb,#FEBC2E_7%,var(--color-ds-canvas))]",
  error: "bg-[color-mix(in_srgb,#FF3B30_5%,var(--color-ds-canvas))]",
};

export const feedbackIconClass: Record<AlertTone, string> = {
  info: "text-[#0A84FF]",
  success: "text-[#28C840]",
  warning: "text-[#C99100]",
  error: "text-[#FF3B30]",
};
