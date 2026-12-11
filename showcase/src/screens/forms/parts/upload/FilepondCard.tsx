import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import {
  FILEPOND_EXAMPLES,
  FILEPOND_INTRO,
  FILEPOND_PROMPT,
  PROFILE_PICTURE_COPY,
  PROFILE_SHAPES,
  type FilepondExampleSpec,
  type ProfileShape,
} from "@/data/forms/uploads";
import { CardSection, FormCard } from "../layout";
import { FileList } from "./FileList";
import { useFileSelection, useObjectUrls } from "./useFileSelection";

/** Zona "Drag & Drop your files or Browse" (estilo FilePond) com a lista logo abaixo. */
function FilepondZone({ example }: { example: FilepondExampleSpec }) {
  const selection = useFileSelection();
  return (
    <div>
      <div
        {...selection.dropHandlers}
        className={cn(
          "flex min-h-18.5 items-center justify-center rounded-ds-lg border-2 border-dashed border-ds-hairline px-5 py-5 font-ds-text text-base text-ds-ink transition-colors",
          selection.dragging && "border-ds-primary bg-ds-canvas-parchment",
        )}
      >
        <input
          ref={selection.inputRef}
          type="file"
          multiple
          className="sr-only"
          aria-label={`${example.title}: choose files`}
          onChange={selection.onInputChange}
        />
        <p>
          {FILEPOND_PROMPT.before}{" "}
          <button
            type="button"
            onClick={selection.openPicker}
            className="cursor-pointer underline focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
          >
            {FILEPOND_PROMPT.action}
          </button>
        </p>
      </div>
      <FileList files={selection.files} onRemove={selection.remove} columns={example.columns} className="mt-3" />
    </div>
  );
}

const SHAPE_CLASS: Record<ProfileShape, string> = { circle: "rounded-full", square: "rounded-ds-xs" };

/** Seletor de foto de perfil: ícone de câmera que vira a imagem escolhida. */
function ProfilePicture({ shape }: { shape: ProfileShape }) {
  const selection = useFileSelection({ multiple: false, acceptPrefix: "image/" });
  const previews = useObjectUrls(selection.files);
  const preview = selection.files[0] ? previews.get(selection.files[0]) : undefined;

  return (
    <div>
      <input
        ref={selection.inputRef}
        type="file"
        accept="image/*"
        className="sr-only"
        aria-label={`Profile picture (${shape})`}
        onChange={selection.onInputChange}
      />
      <button
        type="button"
        aria-label={`Choose ${shape} profile picture`}
        onClick={selection.openPicker}
        {...selection.dropHandlers}
        className={cn(
          "flex size-19.5 items-center justify-center overflow-hidden border-2 border-dashed border-ds-hairline text-ds-ink-muted-48 transition-colors hover:border-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
          SHAPE_CLASS[shape],
          selection.dragging && "border-ds-primary",
        )}
      >
        {preview ? (
          <img src={preview} alt="" className="size-full object-cover" />
        ) : (
          <Icon name="tabler:camera" className="size-6" />
        )}
      </button>
    </div>
  );
}

/** Cartão "Filepond": três zonas de upload e as fotos de perfil. */
export function FilepondCard() {
  return (
    <FormCard title="Filepond" description={FILEPOND_INTRO} flush>
      <CardSection>
        <div className="flex flex-col gap-5">
          {FILEPOND_EXAMPLES.map((example) => (
            <div key={example.id}>
              <h5 className="mb-5 font-ds-text text-ds-body text-ds-ink">{example.title}</h5>
              <FilepondZone example={example} />
            </div>
          ))}
        </div>
      </CardSection>
      <div className="border-t border-dashed border-ds-hairline" />
      <CardSection>
        <h4 className="mb-3 font-ds-text text-ds-body font-semibold text-ds-ink">{PROFILE_PICTURE_COPY.title}</h4>
        <p className="mb-4 font-ds-text text-ds-body text-ds-ink-muted-48">{PROFILE_PICTURE_COPY.description}</p>
        <div className="grid grid-cols-2 gap-5">
          {PROFILE_SHAPES.map((shape) => (
            <ProfilePicture key={shape} shape={shape} />
          ))}
        </div>
      </CardSection>
    </FormCard>
  );
}
