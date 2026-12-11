import { Icon } from "@/components/Icon";

type ActionIconProps = {
  label: string;
  icon: string;
  onClick?: () => void;
};

/** Botão quadrado com borda, como as ações de linha do Paces. */
export function ActionIcon({ label, icon, onClick }: ActionIconProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="inline-flex size-7.5 shrink-0 cursor-pointer items-center justify-center rounded-ds-xs border border-ds-hairline bg-ds-canvas p-0 text-ds-ink transition-colors hover:border-ds-ink-muted-48 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
    >
      <Icon name={icon} className="size-4" />
    </button>
  );
}

export type RowActionsProps = {
  /** Nome do registro, usado nos `aria-label`. */
  subject: string;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  /** Esconde "ver" (categorias só têm editar e excluir). */
  hideView?: boolean;
};

/** Ver / editar / excluir. */
export function RowActions({ subject, onView, onEdit, onDelete, hideView = false }: RowActionsProps) {
  return (
    <div className="flex justify-center gap-1.25">
      {hideView ? null : <ActionIcon label={`View ${subject}`} icon="tabler:eye" onClick={onView} />}
      <ActionIcon label={`Edit ${subject}`} icon="tabler:edit" onClick={onEdit} />
      <ActionIcon label={`Delete ${subject}`} icon="tabler:trash" onClick={onDelete} />
    </div>
  );
}
