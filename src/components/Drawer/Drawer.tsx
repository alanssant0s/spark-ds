import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { useBodyScrollLock } from "../../lib/useBodyScrollLock";
import { IconButton } from "../IconButton";
import { Text } from "../Text";

export type DrawerSide = "right" | "left";
export type DrawerSize = "md" | "lg" | "xl";

export type DrawerProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  side?: DrawerSide;
  size?: DrawerSize;
  className?: string;
};

const sizeClass: Record<DrawerSize, string> = {
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
};

export function Drawer({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  side = "right",
  size = "md",
  className,
}: DrawerProps) {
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
    <div className="fixed inset-0 z-50 flex">
      <button
        type="button"
        aria-label="Fechar"
        className="absolute inset-0 bg-ds-surface-black/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside
        role="dialog"
        aria-modal
        aria-labelledby="ds-drawer-title"
        className={cn(
          "relative z-50 flex h-full w-full flex-col border-ds-hairline bg-ds-canvas shadow-[0_8px_40px_rgba(0,0,0,0.18)]",
          sizeClass[size],
          side === "right" ? "ml-auto border-l" : "mr-auto border-r",
          className,
        )}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-ds-hairline px-5 py-4">
          <div className="min-w-0">
            <Text id="ds-drawer-title" variant="tagline">
              {title}
            </Text>
            {description ? (
              <Text variant="caption" tone="muted-48" className="mt-1 block">
                {description}
              </Text>
            ) : null}
          </div>
          <IconButton label="Fechar painel" onClick={onClose}>
            <CloseGlyph />
          </IconButton>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-4">{children}</div>
        {footer ? (
          <div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-ds-hairline bg-ds-canvas-parchment/40 px-5 py-3">
            {footer}
          </div>
        ) : null}
      </aside>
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
