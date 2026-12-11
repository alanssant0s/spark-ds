import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { useBodyScrollLock } from "../../lib/useBodyScrollLock";
import { Text } from "../Text";
import { IconButton } from "../IconButton";

export type ModalSize = "md" | "lg" | "xl";

export type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
  /** `lg`/`xl` for dense operational detail (Legis detail dialog). */
  size?: ModalSize;
  description?: string;
  /** Chips / status under the title (detail dialogs). */
  meta?: ReactNode;
};

const sizeClass: Record<ModalSize, string> = {
  md: "max-w-lg max-h-[calc(100dvh-2rem)]",
  lg: "max-w-3xl max-h-[calc(100dvh-2rem)]",
  xl: "max-w-5xl max-h-[calc(100dvh-2rem)]",
};

export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  className,
  size = "md",
  description,
  meta,
}: ModalProps) {
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Fechar"
        className="absolute inset-0 bg-ds-surface-black/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal
        aria-labelledby="ds-modal-title"
        className={cn(
          "relative z-50 flex w-full min-h-0 flex-col overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas shadow-[0_8px_40px_rgba(0,0,0,0.16)]",
          sizeClass[size],
          className,
        )}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-ds-hairline px-5 py-4">
          <div className="min-w-0 flex-1">
            <Text id="ds-modal-title" variant="tagline" className="pr-2">
              {title}
            </Text>
            {description ? (
              <Text variant="caption" tone="muted-48" className="mt-1 block">
                {description}
              </Text>
            ) : null}
            {meta ? <div className="mt-2.5 flex flex-wrap items-center gap-1.5">{meta}</div> : null}
          </div>
          <IconButton label="Fechar modal" onClick={onClose}>
            <CloseGlyph />
          </IconButton>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer ? (
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-ds-hairline bg-ds-canvas-parchment/40 px-5 py-3">
            {footer}
          </div>
        ) : null}
      </div>
    </div>,
    document.body,
  );
}

function CloseGlyph() {
  return (
    <svg viewBox="0 0 16 16" width={14} height={14} fill="none" aria-hidden>
      <path
        d="M4 4 12 12M12 4 4 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
