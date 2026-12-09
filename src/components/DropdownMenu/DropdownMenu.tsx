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
  const triggerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback(() => {
    const triggerEl = triggerRef.current;
    const menuEl = menuRef.current;
    if (!triggerEl) return;

    const rect = triggerEl.getBoundingClientRect();
    const menuWidth = menuEl?.offsetWidth ?? 200;
    const menuHeight = menuEl?.offsetHeight ?? 0;
    const gap = 8;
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
  }, [align, side]);

  useLayoutEffect(() => {
    if (!open) {
      setCoords(null);
      return;
    }
    updatePosition();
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
              style={
                coords
                  ? {
                      position: "fixed",
                      top: coords.top,
                      left: coords.left,
                    }
                  : {
                      position: "fixed",
                      top: 0,
                      left: 0,
                      visibility: "hidden",
                    }
              }
              data-ds-floating=""
              className="z-[300] min-w-[200px] overflow-hidden rounded-ds-lg border border-ds-hairline bg-ds-canvas py-1 text-ds-ink shadow-[0_8px_28px_rgba(0,0,0,0.14)]"
            >
              {header ? (
                <div className="border-b border-ds-hairline px-4 pb-2 pt-2.5 font-ds-text text-[13px] font-semibold tracking-[-0.02em] text-ds-ink">
                  {header}
                </div>
              ) : null}
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="menuitem"
                  className={cn(
                    "block w-full px-4 py-2.5 text-left font-ds-text text-ds-caption tracking-[-0.224px] text-ds-ink hover:bg-ds-surface-pearl",
                    item.danger && "text-ds-primary",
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
