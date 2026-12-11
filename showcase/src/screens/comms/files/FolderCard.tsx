import { DropdownMenu } from "@ds";
import { Icon } from "@/components/Icon";
import type { FolderItem } from "@/data/comms/files";
import { IconTipButton } from "../parts/IconTipButton";
import { buildFileMenu } from "./fileActions";

export type FolderCardProps = { folder: FolderItem; onDelete: (id: string) => void };

/** Cartão compacto de pasta com menu de ações. */
export function FolderCard({ folder, onDelete }: FolderCardProps) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-ds-lg border border-dashed border-ds-hairline p-2.5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-ds-md bg-ds-canvas-parchment text-ds-ink-muted-48">
        <Icon name="tabler:folder" className="size-6" />
      </span>
      <div className="min-w-0 flex-1">
        <h5 className="mb-1.25 truncate text-xs">
          <a href="#apps-file-manager" className="hover:text-ds-primary">
            {folder.name}
          </a>
        </h5>
        <p className="text-xs text-ds-ink-muted-48">{folder.size}</p>
      </div>
      <DropdownMenu
        align="right"
        items={buildFileMenu(() => onDelete(folder.id))}
        trigger={<IconTipButton icon="tabler:dots-vertical" label={`${folder.name} actions`} look="plain" size="sm" />}
      />
    </div>
  );
}
