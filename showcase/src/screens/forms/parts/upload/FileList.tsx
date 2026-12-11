import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { formatBytes, useObjectUrls } from "./useFileSelection";

export type FileListProps = {
  files: readonly File[];
  onRemove: (file: File) => void;
  /** Quantidade de colunas (grid) da lista. */
  columns?: 1 | 2 | 3;
  className?: string;
};

const COLUMNS_CLASS = { 1: "grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" } as const;

/** Cartões tracejados com miniatura, nome, tamanho e botão de remover. */
export function FileList({ files, onRemove, columns = 1, className }: FileListProps) {
  const previews = useObjectUrls(files);
  if (files.length === 0) return null;

  return (
    <ul className={cn("grid gap-2", COLUMNS_CLASS[columns], className)}>
      {files.map((file, index) => {
        const preview = previews.get(file);
        return (
          <li
            key={`${file.name}-${index}`}
            className="flex items-center gap-3 rounded-ds-xs border border-dashed border-ds-hairline bg-ds-canvas p-3"
          >
            {preview ? (
              <img src={preview} alt="" className="size-8 shrink-0 rounded-ds-xs bg-ds-canvas-parchment object-cover" />
            ) : (
              <span className="flex size-8 shrink-0 items-center justify-center rounded-ds-xs bg-ds-canvas-parchment text-ds-ink-muted-48">
                <Icon name="tabler:file" className="size-4" />
              </span>
            )}
            <div className="min-w-0 flex-1 font-ds-text text-ds-body">
              <p className="truncate font-semibold text-ds-primary">{file.name}</p>
              <p className="text-ds-ink-muted-48">{formatBytes(file.size)}</p>
            </div>
            <button
              type="button"
              aria-label={`Remove ${file.name}`}
              onClick={() => onRemove(file)}
              className="flex size-7.5 shrink-0 items-center justify-center rounded-ds-xs text-ds-danger hover:bg-ds-danger-soft focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
            >
              <Icon name="tabler:x" className="size-5" />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
