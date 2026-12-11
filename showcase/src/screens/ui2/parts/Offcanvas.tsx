import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { IconButton } from "@ds";
import { cn } from "@ds/lib/cn";
import { useBodyScrollLock } from "@ds/lib/useBodyScrollLock";
import { Icon } from "@/components/Icon";
import type { OffcanvasSide } from "@/data/ui2/offcanvas";
import "./ui2.css";

const panelClass: Record<OffcanvasSide, string> = {
  left: "inset-y-0 left-0 h-full w-full max-w-sm border-r ui2-slide-left",
  right: "inset-y-0 right-0 h-full w-full max-w-sm border-l ui2-slide-right",
  top: "inset-x-0 top-0 max-h-60 w-full border-b ui2-slide-top",
  bottom: "inset-x-0 bottom-0 max-h-60 w-full border-t ui2-slide-bottom",
};

export type OffcanvasProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: OffcanvasSide;
  /** Fundo escurecido que fecha ao clicar. */
  backdrop?: boolean;
  /** `false` trava a rolagem do `<body>`. */
  bodyScroll?: boolean;
  dark?: boolean;
  children: ReactNode;
};

/**
 * Offcanvas do Spark nas quatro direções, com opção de sem fundo, rolagem do body e tema escuro.
 * O `Drawer` do DS só cobre esquerda/direita com fundo.
 */
export function Offcanvas({
  open,
  onClose,
  title,
  side = "left",
  backdrop = true,
  bodyScroll = false,
  dark = false,
  children,
}: OffcanvasProps) {
  useBodyScrollLock(open && !bodyScroll);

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
    <div className="pointer-events-none fixed inset-0 z-50">
      {backdrop ? (
        <button
          type="button"
          aria-label="Fechar"
          tabIndex={-1}
          className="pointer-events-auto absolute inset-0 cursor-default bg-ds-surface-black/40"
          onClick={onClose}
        />
      ) : null}
      <aside
        role="dialog"
        aria-label={title}
        className={cn(
          "pointer-events-auto absolute flex flex-col overflow-y-auto border-ds-hairline shadow-[0_8px_40px_rgba(0,0,0,0.18)]",
          dark ? "border-ds-surface-tile-3 bg-ds-surface-tile-1 text-ds-on-dark" : "bg-ds-canvas text-ds-ink-muted-80",
          panelClass[side],
        )}
      >
        <div className="flex shrink-0 items-center justify-between p-5">
          <h3 className={cn("m-0 font-ds-text text-ds-body font-semibold", dark ? "text-ds-on-dark" : "text-ds-ink")}>
            {title}
          </h3>
          <IconButton label="Close" onClick={onClose} className={dark ? "text-ds-on-dark hover:text-ds-on-dark" : undefined}>
            <Icon name="tabler:x" className="size-5" />
          </IconButton>
        </div>
        <div className={cn("p-5 pt-0 font-ds-text text-ds-body", dark ? "text-ds-on-dark" : "text-ds-ink-muted-80")}>
          {children}
        </div>
      </aside>
    </div>,
    document.body,
  );
}
