import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@ds/lib/cn";
import type { MenuAutoClose, MenuEntry, MenuPlacement } from "../../../data/ui/menu";

export type { MenuAutoClose, MenuEntry, MenuPlacement };

export type MenuToggleProps = {
  "aria-haspopup": "menu";
  "aria-expanded": boolean;
  onClick: () => void;
};

export type MenuDropdownProps = {
  /** Renderiza o botão que abre o menu; recebe as props de acessibilidade e o estado. */
  renderToggle: (toggle: MenuToggleProps, open: boolean) => ReactNode;
  /** Itens padrão do menu. Ignorado se `children` for passado. */
  entries?: readonly MenuEntry[];
  /** Conteúdo livre (texto, formulário). */
  children?: ReactNode;
  placement?: MenuPlacement;
  openOn?: "click" | "hover";
  autoClose?: MenuAutoClose;
  dark?: boolean;
  /** Classes do painel (largura, padding). */
  panelClassName?: string;
};

/** Contêiner absoluto: o padding cria a "ponte" entre botão e painel para o modo hover. */
const placementClass: Record<MenuPlacement, string> = {
  "bottom-start": "top-full left-0 pt-2",
  "bottom-end": "top-full right-0 pt-2",
  bottom: "top-full left-1/2 -translate-x-1/2 pt-2",
  "top-start": "bottom-full left-0 pb-2",
  top: "bottom-full left-1/2 -translate-x-1/2 pb-2",
  "left-start": "top-0 right-full pr-2",
  "right-end": "bottom-0 left-full pl-2",
};

/**
 * Dropdown do Paces: painel posicionado por CSS ao redor do botão, itens, divisores,
 * cabeçalhos, modo hover, tema escuro e conteúdo livre.
 * O `DropdownMenu` do DS usa portal e só tem itens simples, então não cobre estes exemplos.
 */
export function MenuDropdown({
  renderToggle,
  entries = [],
  children,
  placement = "bottom-start",
  openOn = "click",
  autoClose = "default",
  dark = false,
  panelClassName,
}: MenuDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const closesOnOutside = autoClose === "default" || autoClose === "outside";

    const handlePointerDown = (event: PointerEvent) => {
      if (!closesOnOutside) return;
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, autoClose]);

  const handleMenuClick = (event: MouseEvent<HTMLDivElement>) => {
    const closesOnInside = autoClose === "default" || autoClose === "inside";
    const target = event.target as HTMLElement;
    if (closesOnInside && target.closest("[role='menuitem']:not([aria-disabled='true'])")) setOpen(false);
  };

  const hoverHandlers =
    openOn === "hover"
      ? { onMouseEnter: () => setOpen(true), onMouseLeave: () => setOpen(false) }
      : undefined;

  return (
    <div ref={rootRef} className="relative inline-flex" {...hoverHandlers}>
      {renderToggle(
        { "aria-haspopup": "menu", "aria-expanded": open, onClick: () => setOpen((current) => !current) },
        open,
      )}
      {open ? (
        <div className={cn("absolute z-30", placementClass[placement])}>
          <div
            id={menuId}
            role="menu"
            onClick={handleMenuClick}
            className={cn(
              "min-w-40 rounded-ds-sm border p-1.5 font-ds-text text-ds-body shadow-[var(--shadow-ds-product)]",
              dark
                ? "border-ds-ink bg-ds-ink text-ds-on-primary"
                : "border-ds-hairline bg-ds-canvas text-ds-body",
              panelClassName,
            )}
          >
            {children ?? entries.map((entry, index) => <MenuEntryView key={index} entry={entry} dark={dark} />)}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function MenuEntryView({ entry, dark }: { entry: MenuEntry; dark: boolean }) {
  if (entry.kind === "divider") {
    return <hr role="separator" className={cn("my-1.5 border-t", dark ? "border-white/15" : "border-ds-hairline")} />;
  }
  if (entry.kind === "header") {
    return <h6 className="px-2.75 py-2 text-ds-caption font-semibold">{entry.label}</h6>;
  }
  return (
    <MenuItem active={entry.active} disabled={entry.disabled} dark={dark}>
      {entry.label}
    </MenuItem>
  );
}

export type MenuItemProps = {
  children: ReactNode;
  active?: boolean;
  disabled?: boolean;
  dark?: boolean;
};

/** Item de menu (`.dropdown-item`). */
export function MenuItem({ children, active = false, disabled = false, dark = false }: MenuItemProps) {
  return (
    <button
      type="button"
      role="menuitem"
      aria-disabled={disabled || undefined}
      tabIndex={disabled ? -1 : 0}
      className={cn(
        "flex w-full cursor-pointer items-center gap-3 rounded-ds-xs px-3.75 py-1.5 text-start transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ds-primary-focus",
        disabled && "pointer-events-none opacity-50",
        active
          ? "bg-ds-primary text-ds-on-primary"
          : dark
            ? "text-ds-on-primary hover:bg-white/10"
            : "text-ds-body hover:bg-ds-canvas-parchment hover:text-ds-primary",
      )}
    >
      {children}
    </button>
  );
}
