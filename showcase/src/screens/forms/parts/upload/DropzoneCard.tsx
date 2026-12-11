import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import { DROPZONE_COPY, DROPZONE_INTRO } from "@/data/forms/uploads";
import { FormCard } from "../layout";
import { FileList } from "./FileList";
import { useFileSelection } from "./useFileSelection";

/** Cartão "Dropzone": área de arrastar-e-soltar com pré-visualização dos arquivos. */
export function DropzoneCard() {
  const selection = useFileSelection({ acceptPrefix: "image/" });

  return (
    <FormCard title="Dropzone" description={DROPZONE_INTRO}>
      <div
        {...selection.dropHandlers}
        onClick={selection.openPicker}
        className={cn(
          "min-h-37.5 cursor-pointer rounded-ds-lg border-2 border-dashed border-ds-hairline p-5 transition-colors",
          selection.dragging && "border-ds-primary bg-ds-canvas-parchment",
        )}
      >
        <input
          ref={selection.inputRef}
          type="file"
          accept="image/*"
          multiple
          className="sr-only"
          aria-label="Choose images to upload"
          onChange={selection.onInputChange}
          onClick={(event) => event.stopPropagation()}
        />
        <div className="my-8 text-center font-ds-text">
          <span className="mx-auto mb-5 flex size-11 items-center justify-center rounded-full bg-ds-info-soft text-ds-info">
            <Icon name="tabler:cloud-upload" className="size-6" />
          </span>
          <h4 className="mb-3 text-lg text-ds-ink">{DROPZONE_COPY.title}</h4>
          <p className="mb-5 text-ds-body italic text-ds-ink-muted-48">{DROPZONE_COPY.hint}</p>
          <button
            type="button"
            className="h-7.5 rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas px-3 text-ds-caption text-ds-ink shadow-sm hover:bg-ds-canvas-parchment focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
          >
            {DROPZONE_COPY.browse}
          </button>
        </div>
      </div>
      <FileList files={selection.files} onRemove={selection.remove} className="mt-5" />
    </FormCard>
  );
}
