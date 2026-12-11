import { Checkbox, DropdownMenu, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";
import type { FileItem } from "@/data/comms/files";
import { AvatarStack } from "../parts/AvatarStack";
import { IconTipButton } from "../parts/IconTipButton";
import { UserAvatar } from "../parts/UserAvatar";
import { buildFileMenu } from "./fileActions";

export type FileColumnsConfig = {
  selected: ReadonlySet<string>;
  starred: ReadonlySet<string>;
  onToggleSelect: (id: string) => void;
  onToggleStar: (id: string) => void;
  onDelete: (id: string) => void;
};

/** Colunas da tabela de arquivos (checkbox, nome, tipo, data, dono, compartilhado, ações). */
export function buildFileColumns({ selected, starred, onToggleSelect, onToggleStar, onDelete }: FileColumnsConfig): TableColumn<FileItem>[] {
  return [
    {
      key: "select",
      header: "",
      width: "2.875rem",
      render: (file) => <Checkbox aria-label={`Select ${file.name}`} checked={selected.has(file.id)} onChange={() => onToggleSelect(file.id)} />,
    },
    {
      key: "name",
      header: "Name",
      width: "14.5625rem",
      sortable: true,
      sortValue: (file) => file.name,
      render: (file) => (
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-ds-sm bg-ds-canvas-parchment text-ds-ink-muted-48">
            <Icon name={file.icon} className="size-5" />
          </span>
          <div>
            <h5 className="mb-1.25 text-ds-body">
              <a href="#apps-file-manager" className="hover:text-ds-primary">
                {file.name}
              </a>
            </h5>
            <p className="text-ds-fine-print text-ds-ink-muted-48">{file.size}</p>
          </div>
        </div>
      ),
    },
    { key: "type", header: "Type", sortable: true, sortValue: (file) => file.type, render: (file) => file.type },
    { key: "modified", header: "Modified", sortable: true, sortValue: (file) => new Date(file.modified).getTime(), render: (file) => file.modified },
    {
      key: "owner",
      header: "Owner",
      sortable: true,
      sortValue: (file) => file.owner,
      render: (file) => (
        <div className="flex items-center gap-2.5">
          <UserAvatar name={file.owner} size="xs" />
          <a href="#apps-file-manager" className="font-ds-secondary font-medium hover:text-ds-primary">
            {file.owner}
          </a>
        </div>
      ),
    },
    { key: "shared", header: "Shared with", render: (file) => <AvatarStack count={file.sharedCount} /> },
    {
      key: "actions",
      header: "Actions",
      align: "right",
      width: "4.75rem",
      render: (file) => (
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            aria-label={starred.has(file.id) ? `Unstar ${file.name}` : `Star ${file.name}`}
            aria-pressed={starred.has(file.id)}
            onClick={() => onToggleStar(file.id)}
            className={["cursor-pointer text-ds-body-strong", starred.has(file.id) ? "text-ds-warning" : "text-ds-ink-muted-48"].join(" ")}
          >
            <Icon name="tabler:star-filled" />
          </button>
          <DropdownMenu
            align="right"
            items={buildFileMenu(() => onDelete(file.id))}
            trigger={<IconTipButton icon="tabler:dots-vertical" label={`${file.name} actions`} look="plain" size="sm" />}
          />
        </div>
      ),
    },
  ];
}
