import { DropdownMenu, type DropdownItem } from "@ds";
import { Icon } from "@/components/Icon";
import { ToolbarButton } from "../ToolbarButton";

/** Ações simuladas: o showcase não persiste nada, então as ações apenas existem como UI. */
const noop = (): void => undefined;

const MENU_ITEMS: readonly DropdownItem[] = [
  { id: "overview", label: "Overview", onSelect: noop, icon: <Icon name="tabler:eye" className="size-3.5" /> },
  { id: "edit", label: "Edit", onSelect: noop, icon: <Icon name="tabler:edit" className="size-3.5" /> },
  { id: "delete", label: "Delete", onSelect: noop, danger: true, icon: <Icon name="tabler:trash" className="size-3.5" /> },
];

/** Menu "⋮" com Overview / Edit / Delete. */
export function ActionsMenu() {
  return (
    <DropdownMenu
      variant="menu"
      items={[...MENU_ITEMS]}
      align="right"
      trigger={
        <button
          type="button"
          aria-label="Row actions"
          className="inline-flex h-7.5 w-11.25 cursor-pointer items-center justify-center border-0 bg-transparent text-ds-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
        >
          <Icon name="tabler:dots-vertical" className="size-5" />
        </button>
      }
    />
  );
}

/** Par de botões "Edit" e "Delete". */
export function ActionButtons() {
  return (
    <div className="flex gap-1.5">
      <ToolbarButton tone="primary" onClick={noop}>
        Edit
      </ToolbarButton>
      <ToolbarButton tone="danger" onClick={noop}>
        Delete
      </ToolbarButton>
    </div>
  );
}
