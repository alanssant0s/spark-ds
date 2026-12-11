import { useRef, useState } from "react";
import { Checkbox } from "@ds";
import { useClickOutside } from "@ds/lib/useClickOutside";
import { ToolbarButton } from "../ToolbarButton";
import type { DataTableApi } from "./types";

export interface ColumnVisibilityMenuProps<T> {
  api: DataTableApi<T>;
}

/** Botão "Show/Hide Columns" com lista de checkboxes (mantém aberto ao marcar). */
export function ColumnVisibilityMenu<T>({ api }: ColumnVisibilityMenuProps<T>) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  useClickOutside(open, () => setOpen(false), containerRef);

  return (
    <div ref={containerRef} className="relative inline-flex">
      <ToolbarButton tone="secondary" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        Show/Hide Columns
      </ToolbarButton>
      {open ? (
        <ul
          role="menu"
          className="absolute top-full left-0 z-30 mt-1.5 flex min-w-44 flex-col gap-0.5 rounded-ds-md border border-ds-hairline bg-ds-canvas py-2 shadow-ds-product"
        >
          {api.allColumns.map((column) => (
            <li key={column.id} role="none" className="px-4 py-1">
              <Checkbox
                label={column.header}
                checked={!api.hiddenColumnIds.has(column.id)}
                onChange={(event) => api.setColumnVisible(column.id, event.target.checked)}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
