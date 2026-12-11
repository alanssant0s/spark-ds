import { IconButton } from "@ds";
import { Icon } from "@/components/Icon";

export type RowAction = "view" | "edit" | "delete";

const ACTION_META: Record<RowAction, { label: string; icon: string }> = {
  view: { label: "View", icon: "tabler:eye" },
  edit: { label: "Edit", icon: "tabler:edit" },
  delete: { label: "Delete", icon: "tabler:trash" },
};

export type RowActionsProps = {
  actions: readonly RowAction[];
  /** Descrição acessível da linha, ex.: nome do registro. */
  subject: string;
  onDelete?: () => void;
};

/** Botões quadrados com borda do Paces (olho, lápis, lixeira). */
export function RowActions({ actions, subject, onDelete }: RowActionsProps) {
  return (
    <span className="inline-flex items-center justify-center gap-1">
      {actions.map((action) => (
        <IconButton
          size="sm"
          key={action}
          label={`${ACTION_META[action].label} ${subject}`}
          className="border! border-ds-hairline! hover:border-ds-ink-muted-48!"
          onClick={action === "delete" ? onDelete : undefined}
        >
          <Icon name={ACTION_META[action].icon} className="size-4" />
        </IconButton>
      ))}
    </span>
  );
}
