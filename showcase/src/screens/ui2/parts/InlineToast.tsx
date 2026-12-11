import { useState, type ReactNode } from "react";
import { LumenMark } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";

/**
 * `brand`: cabeçalho com marca + horário e corpo à parte;
 * `message`: só a mensagem no cabeçalho, com o fechar ao lado;
 * `actions`: mensagem + botões de ação abaixo.
 */
export type InlineToastVariant = "brand" | "message" | "primary" | "actions";

export type InlineToastProps = {
  variant?: InlineToastVariant;
  /** Nome e horário do cabeçalho (variante `brand`). */
  brand?: { name: string; time: string };
  message: ReactNode;
  /** Largura (`max-w-xs`, `w-60 md:w-80`...). */
  widthClassName?: string;
  /** Botões de ação abaixo da mensagem (variante `actions`). */
  actions?: (onClose: () => void) => ReactNode;
  className?: string;
};

const HEADER_BORDER = "border-b border-ds-hairline";
const MUTED_BRAND_TEXT = "text-ds-body-muted";

const surfaceClass: Record<InlineToastVariant, string> = {
  brand: "border-ds-hairline bg-ds-canvas-parchment shadow-[var(--shadow-ds-product)]",
  message: "border-ds-hairline bg-ds-canvas-parchment shadow-[var(--shadow-ds-product)]",
  primary: "border-ds-primary bg-ds-primary text-ds-on-primary",
  actions: "border-ds-hairline bg-ds-canvas-parchment p-3",
};

/**
 * Toast estático do Paces (renderizado na página, não flutuante) com botão de fechar.
 * O `Toast` do DS é um portal fixo na tela, então os exemplos de catálogo usam este.
 */
export function InlineToast({
  variant = "brand",
  brand,
  message,
  widthClassName = "max-w-xs",
  actions,
  className,
}: InlineToastProps) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  const close = () => setVisible(false);
  const onPrimary = variant === "primary";

  const closeButton = (
    <button
      type="button"
      aria-label="Close"
      onClick={close}
      className={cn(
        "inline-flex cursor-pointer appearance-none items-center justify-center border-0 bg-transparent p-0 opacity-50 transition-opacity hover:opacity-100 focus:opacity-100 focus-visible:outline-2 focus-visible:outline-ds-primary-focus",
        onPrimary ? "text-ds-on-primary" : "text-ds-ink",
      )}
    >
      <Icon name="tabler:x" className="size-6" />
    </button>
  );

  return (
    <div
      role="alert"
      className={cn(
        "rounded-ds-sm border font-ds-text text-ds-body",
        surfaceClass[variant],
        widthClassName,
        className,
      )}
    >
      {variant === "brand" && brand ? (
        <>
          <div className={cn("flex items-center px-3 py-2", HEADER_BORDER)}>
            <span className={cn("flex items-center gap-1.5 text-ds-body", MUTED_BRAND_TEXT)}>
              <LumenMark variant="mono" className="size-4" />
              <strong className="font-semibold">{brand.name}</strong>
            </span>
            <div className="ms-auto flex items-center gap-2">
              <span className="text-xs text-ds-ink-muted-48">{brand.time}</span>
              {closeButton}
            </div>
          </div>
          <div className="p-3">{message}</div>
        </>
      ) : null}

      {variant === "message" || variant === "primary" ? (
        <div className={cn("flex items-center p-3", HEADER_BORDER, variant === "message" && MUTED_BRAND_TEXT)}>
          <p className="m-0">{message}</p>
          <div className="ms-auto flex items-center">{closeButton}</div>
        </div>
      ) : null}

      {variant === "actions" ? (
        <>
          <p className={cn("m-0 pb-3", HEADER_BORDER, MUTED_BRAND_TEXT)}>{message}</p>
          <div className="mt-3 flex items-center gap-1">{actions?.(close)}</div>
        </>
      ) : null}
    </div>
  );
}
