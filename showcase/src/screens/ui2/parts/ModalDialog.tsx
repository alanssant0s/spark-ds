import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { IconButton } from "@ds";
import { cn } from "@ds/lib/cn";
import { useBodyScrollLock } from "@ds/lib/useBodyScrollLock";
import { Icon } from "@/components/Icon";
import type { FullscreenBelow } from "@/data/ui2/modals";

export type ModalWidth = "sm" | "md" | "full";
export type ModalPosition = "top" | "center" | "bottom";

const widthClass: Record<ModalWidth, string> = {
  sm: "max-w-xs",
  md: "max-w-lg",
  full: "max-w-full",
};

const positionClass: Record<ModalPosition, string> = {
  top: "items-start",
  center: "items-center",
  bottom: "items-end",
};

/** Abaixo do breakpoint o modal ocupa a tela; a partir dele volta a `max-w-lg`. */
const fullscreenBelowClass: Record<FullscreenBelow, string> = {
  sm: "h-full max-h-full max-w-full sm:h-auto sm:max-h-none sm:max-w-lg",
  md: "h-full max-h-full max-w-full md:h-auto md:max-h-none md:max-w-lg",
  lg: "h-full max-h-full max-w-full lg:h-auto lg:max-h-none lg:max-w-lg",
  xl: "h-full max-h-full max-w-full xl:h-auto xl:max-h-none xl:max-w-lg",
  xxl: "h-full max-h-full max-w-full xl:h-auto xl:max-h-none xl:max-w-lg",
};

export type ModalDialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  width?: ModalWidth;
  position?: ModalPosition;
  /** Ocupa a viewport inteira (`Fullscreen Modal`). */
  fullscreen?: boolean;
  /** Tela cheia só abaixo do breakpoint (`Full Screen Below ...`). */
  fullscreenBelow?: FullscreenBelow;
  /** Clique no fundo e Escape não fecham. */
  staticBackdrop?: boolean;
};

/**
 * Variantes de modal do Spark que o `Modal` do DS não cobre
 * (largura pequena/total, topo/base, tela cheia, fundo estático).
 */
export function ModalDialog({
  open,
  onClose,
  title,
  children,
  footer,
  width = "md",
  position = "top",
  fullscreen = false,
  fullscreenBelow,
  staticBackdrop = false,
}: ModalDialogProps) {
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open || staticBackdrop) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, staticBackdrop, onClose]);

  if (!open || typeof document === "undefined") return null;

  const fullscreenClass = fullscreen
    ? "h-full max-h-full max-w-full"
    : resolveSizing(width, fullscreenBelow);

  return createPortal(
    <div className={cn("fixed inset-0 z-50 flex justify-center overflow-y-auto p-3", positionClass[position])}>
      <button
        type="button"
        aria-label="Fechar"
        tabIndex={-1}
        className="fixed inset-0 cursor-default bg-ds-surface-black/40 backdrop-blur-[2px]"
        onClick={staticBackdrop ? undefined : onClose}
      />
      <div
        role="dialog"
        aria-modal
        aria-label={title}
        className={cn(
          "relative z-50 flex w-full flex-col overflow-hidden rounded-ds-md border border-ds-hairline bg-ds-canvas shadow-[0_8px_40px_rgba(0,0,0,0.16)]",
          fullscreenClass,
        )}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-ds-hairline p-6">
          <h3 className="m-0 font-ds-text text-ds-body font-semibold text-ds-ink">{title}</h3>
          <IconButton label="Close" onClick={onClose}>
            <Icon name="tabler:x" className="size-5" />
          </IconButton>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-5 font-ds-text text-ds-body text-ds-ink-muted-80">
          {children}
        </div>
        {footer ? (
          <div className="flex shrink-0 items-center justify-end gap-1 border-t border-ds-hairline p-4">{footer}</div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}

function resolveSizing(width: ModalWidth, below?: FullscreenBelow): string {
  return below ? fullscreenBelowClass[below] : widthClass[width];
}
