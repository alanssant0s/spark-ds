import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/cn";
import { useClickOutside } from "../../lib/useClickOutside";

export type DropdownItem = {
  id: string;
  label: string;
  onSelect: () => void;
  danger?: boolean;
};

export type DropdownMenuProps = {
  trigger: ReactNode;
  items: DropdownItem[];
  align?: "left" | "right";
  /** `bottom` default; `right` = flyout Legis (sidebar colapsada). */
  side?: "bottom" | "right";
  /** Título no topo do menu (popout colapsado). */
  header?: string;
  className?: string;
};

type MenuCoords = {
  top: number;
  left: number;
};

/**
 * Portals the menu to `document.body` so table overflow / sticky cells
 * cannot clip or stack over it (Legis row-actions pattern).
 */
export function DropdownMenu({
  trigger,
  items,
  align = "right",
  side = "bottom",
  header,
  className,
}: DropdownMenuProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState<MenuCoords | null>(null);
  const [ready, setReady] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    const menuEl = menuRef.current;
    if (!triggerEl || !menuEl) return false;

    const rect = triggerEl.getBoundingClientRect();
    const menuWidth = Math.max(menuEl.offsetWidth, 180);
    const menuHeight = Math.max(menuEl.offsetHeight, 1);
    const gap = 6;
    const viewportPadding = 8;

    let left: number;
    let top: number;

    if (side === "right") {
      left = rect.right + gap;
      top = rect.top;
      if (left + menuWidth > window.innerWidth - viewportPadding) {
        left = Math.max(viewportPadding, rect.left - gap - menuWidth);
      }
      if (top + menuHeight > window.innerHeight - viewportPadding) {
        top = Math.max(
          viewportPadding,
          window.innerHeight - menuHeight - viewportPadding,
        );
      }
    } else {
      left = align === "right" ? rect.right - menuWidth : rect.left;
      left = Math.min(
        Math.max(viewportPadding, left),
        window.innerWidth - menuWidth - viewportPadding,
      );
      const below = rect.bottom + gap;
      const above = rect.top - gap - menuHeight;
      const fitsBelow =
        below + menuHeight <= window.innerHeight - viewportPadding;
      top = fitsBelow || above < viewportPadding ? below : above;
    }

    setCoords({ top, left });
    return true;
  }, [align, side]);

  useLayoutEffect(() => {
    if (!open) {
      setCoords(null);
      setReady(false);
      return;
    }

    // Mede depois do paint do portal (altura real do menu).
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      updatePosition();
      raf2 = window.requestAnimationFrame(() => {
        updatePosition();
        setReady(true);
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
    };
  }, [open, updatePosition, items.length, header]);

  useEffect(() => {
    if (!open) return;
    const onReposition = () => updatePosition();
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
  }, [open, updatePosition]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useClickOutside(open, () => setOpen(false), triggerRef, menuRef);

  return (
    <div className={cn("inline-flex", className)}>
      <div
        ref={triggerRef}
        className="inline-flex"
        onClick={() => setOpen((value) => !value)}
      >
        {trigger}
      </div>
      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              ref={menuRef}
              role="menu"
              data-ds-floating=""
              style={{
                position: "fixed",
                top: coords?.top ?? 0,
                left: coords?.left ?? 0,
                // Opaco de verdade — evita ver a grade da tabela por baixo.
                backgroundColor: "var(--color-ds-canvas, #ffffff)",
                color: "var(--color-ds-ink, #1d1d1f)",
                opacity: ready ? 1 : 0,
                pointerEvents: ready ? "auto" : "none",
              }}
              className="z-[400] min-w-[200px] overflow-hidden rounded-ds-lg border border-ds-hairline py-1 shadow-[0_8px_28px_rgba(0,0,0,0.18)]"
            >
              {header ? (
                <div className="border-b border-ds-hairline px-4 pb-2 pt-2.5 font-ds-text text-[13px] font-semibold tracking-[-0.02em]">
                  {header}
                </div>
              ) : null}
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  className={cn(
                    "block w-full cursor-pointer appearance-none border-0 bg-transparent px-4 py-2.5 text-left font-ds-text text-ds-caption tracking-[-0.224px] transition-colors hover:bg-ds-surface-pearl",
                    item.danger ? "text-ds-primary" : "text-ds-ink",
                  )}
                  onClick={() => {
                    item.onSelect();
                    setOpen(false);
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
