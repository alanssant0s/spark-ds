import { IconButton } from "@ds";
import { Icon } from "@/components/Icon";

export type RowActionsProps = {
  /** Nome do item, usado nos rótulos acessíveis ("View AI Analytics"). */
  subject: string;
  onView?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
};

const ICON_CLASS = "size-4";

/** Ações de linha (ver, editar, excluir) como botões de ícone com borda. */
export function RowActions({ subject, onView, onEdit, onDelete }: RowActionsProps) {
  return (
    <div className="flex items-center justify-center gap-1.5">
      <IconButton label={`View ${subject}`} bordered onClick={onView}>
        <Icon name="tabler:eye" className={ICON_CLASS} />
      </IconButton>
      <IconButton label={`Edit ${subject}`} bordered onClick={onEdit}>
        <Icon name="tabler:edit" className={ICON_CLASS} />
      </IconButton>
      <IconButton label={`Delete ${subject}`} bordered onClick={onDelete}>
        <Icon name="tabler:trash" className={ICON_CLASS} />
      </IconButton>
    </div>
  );
}
