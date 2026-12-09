import { useEffect } from "react";
import { cn } from "../../lib/cn";
import { Text } from "../Text";
import type { AlertTone } from "../Alert";

export type ToastProps = {
  open: boolean;
  message: string;
  tone?: AlertTone;
  onClose: () => void;
  durationMs?: number;
  className?: string;
};

const toneClass: Record<AlertTone, string> = {
  info: "border-ds-primary/30 bg-ds-canvas",
  success: "border-[#28c840]/40 bg-ds-canvas",
  error: "border-ds-primary/40 bg-ds-canvas",
  warning: "border-[#febc2e]/50 bg-ds-canvas",
};

export function Toast({
  open,
  message,
  tone = "info",
  onClose,
  durationMs = 2800,
  className,
}: ToastProps) {
  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(onClose, durationMs);
    return () => window.clearTimeout(timer);
  }, [open, onClose, durationMs]);

  if (!open) return null;

  return (
    <div
      role="status"
      className={cn(
        "fixed right-4 bottom-4 z-[120] max-w-sm rounded-ds-lg border px-4 py-3 shadow-ds-product",
        toneClass[tone],
        className,
      )}
    >
      <Text variant="body">{message}</Text>
    </div>
  );
}
