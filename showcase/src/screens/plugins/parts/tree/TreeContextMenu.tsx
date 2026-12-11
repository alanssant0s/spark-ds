import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";

export type TreeMenuAction = "create" | "rename" | "delete" | "cut" | "copy" | "paste";

type MenuItem = { action: TreeMenuAction; label: string; icon: string; separatorBefore?: boolean };

const MENU_ITEMS: MenuItem[] = [
  { action: "create", label: "Create", icon: "tabler:plus" },
  { action: "rename", label: "Rename", icon: "tabler:edit" },
  { action: "delete", label: "Delete", icon: "tabler:trash" },
  { action: "cut", label: "Cut", icon: "tabler:cut", separatorBefore: true },
  { action: "copy", label: "Copy", icon: "tabler:copy" },
  { action: "paste", label: "Paste", icon: "tabler:clipboard" },
];

type TreeContextMenuProps = {
  x: number;
  y: number;
  canPaste: boolean;
  onAction: (action: TreeMenuAction) => void;
  onClose: () => void;
};

/** Menu de contexto (botão direito) com Create/Rename/Delete/Cut/Copy/Paste. */
export function TreeContextMenu({ x, y, canPaste, onAction, onClose }: TreeContextMenuProps) {
  useEffect(() => {
    const close = () => onClose();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("pointerdown", close);
    window.addEventListener("scroll", close, true);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", close);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <ul
      role="menu"
      aria-label="Tree node actions"
      style={{ left: x, top: y }}
      onPointerDown={(event) => event.stopPropagation()}
      className="fixed z-[330] min-w-40 rounded-ds-md border border-ds-hairline bg-ds-canvas py-1 shadow-ds-product"
    >
      {MENU_ITEMS.map((item) => {
        const disabled = item.action === "paste" && !canPaste;
        return (
          <li key={item.action} role="none" className={cn(item.separatorBefore && "mt-1 border-t border-ds-hairline pt-1")}>
            <button
              type="button"
              role="menuitem"
              disabled={disabled}
              onClick={() => onAction(item.action)}
              className="flex w-full cursor-pointer items-center gap-2 px-3 py-1.5 text-start font-ds-text text-ds-caption text-ds-ink hover:bg-ds-surface-pearl focus-visible:bg-ds-surface-pearl focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Icon name={item.icon} className="text-ds-ink-muted-80" />
              {item.label}
            </button>
          </li>
        );
      })}
    </ul>,
    document.body,
  );
}
