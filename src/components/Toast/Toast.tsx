import { useEffect } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { CloseGlyph } from "../../lib/icons";
import { Text } from "../Text";
import { FeedbackIcon } from "../feedback/FeedbackIcon";
import { toastSurfaceClass, type AlertTone } from "../feedback/tones";

export type ToastProps = {
  open: boolean;
  message: string;
  title?: string;
  tone?: AlertTone;
  onClose: () => void;
  durationMs?: number;
  /** `bottom-right` default; `top-right` evita colidir com FABs. */
  placement?: "bottom-right" | "top-right";
  className?: string;
};

export function Toast({
  open,
  message,
  title,
  tone = "info",
  onClose,
  durationMs = 3200,
  placement = "bottom-right",
  className,
}: ToastProps) {
  useEffect(() => {
    if (!open || durationMs <= 0) return;
    const timer = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timer);
  }, [open, onClose, durationMs, message]);

  if (!open || typeof document === "undefined") return null;

  const placementClass =
    placement === "top-right" ? "top-4 right-4" : "right-4 bottom-4";

  return createPortal(
    <div
      role={tone === "error" ? "alert" : "status"}
      aria-live={tone === "error" ? "assertive" : "polite"}
      data-ds-floating=""
      className={cn(
        "fixed z-[320] flex w-[min(100vw-2rem,22rem)] gap-3 rounded-ds-lg border border-ds-hairline bg-ds-canvas p-3.5 text-ds-ink shadow-[0_8px_28px_rgba(0,0,0,0.12)]",
        placementClass,
        toastSurfaceClass[tone],
        className,
      )}
    >
      <FeedbackIcon tone={tone} className="mt-0.5" />
      <div className="min-w-0 flex-1">
        {title ? (
          <Text variant="caption-strong" as="p" className="mb-0.5 text-ds-ink">
            {title}
          </Text>
        ) : null}
        <Text variant="caption" className="text-ds-ink">
          {message}
        </Text>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Fechar notificação"
        className="inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-ds-md text-ds-ink-muted-80 transition-colors hover:bg-ds-surface-pearl hover:text-ds-ink"
      >
        <CloseGlyph className="size-3.5" />
      </button>
    </div>,
    document.body,
  );
}
