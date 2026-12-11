import { DropdownMenu, IconButton, type DropdownItem } from "@ds";
import { Icon } from "@/components/Icon";

export type CardMenuProps = {
  /** Rótulos do menu "três pontos". O último pode ser marcado como destrutivo. */
  items: { id: string; label: string; danger?: boolean }[];
  label?: string;
};

const noop = (): void => undefined;

/** Menu "dots-vertical" do cabeçalho dos cartões. */
export function CardMenu({ items, label = "Card options" }: CardMenuProps) {
  const dropdownItems: DropdownItem[] = items.map((item) => ({ ...item, onSelect: noop }));
  return (
    <DropdownMenu
      items={dropdownItems}
      trigger={
        <IconButton label={label} size="sm" bordered>
          <Icon name="tabler:dots-vertical" />
        </IconButton>
      }
    />
  );
}
