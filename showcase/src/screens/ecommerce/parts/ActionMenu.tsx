import { DropdownMenu } from "@ds";
import { Icon } from "@/components/Icon";
import { ToneButton } from "./ToneButton";

export type ActionMenuProps = {
  label: string;
  /** Ícone antes do rótulo. */
  icon?: string;
  items: readonly string[];
  onSelect?: (item: string) => void;
};

/** Botão claro com seta que abre uma lista de ações (Export, View All...). */
export function ActionMenu({ label, icon, items, onSelect }: ActionMenuProps) {
  return (
    <DropdownMenu
      trigger={
        <ToneButton tone="light" icon={icon} iconEnd="tabler:chevron-down" className="text-ds-ink!">
          {label}
        </ToneButton>
      }
      items={items.map((item) => ({ id: item, label: item, onSelect: () => onSelect?.(item) }))}
    />
  );
}

const EXPORT_FORMATS = ["Export as PDF", "Export as CSV", "Export as Excel"] as const;

/** Menu "Export" com os três formatos do Paces. */
export function ExportMenu() {
  return <ActionMenu label="Export" icon="tabler:download" items={EXPORT_FORMATS} />;
}

/** Ícone de "mais opções" usado nas linhas. */
export function MoreIcon() {
  return <Icon name="tabler:dots-vertical" />;
}
