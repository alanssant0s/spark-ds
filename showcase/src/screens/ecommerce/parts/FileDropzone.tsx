import { useRef } from "react";
import { Icon } from "@/components/Icon";
import { ToneButton } from "./ToneButton";

/** Área tracejada de upload: clique ou arraste imagens. */
export function FileDropzone() {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="rounded-lg border-2 border-dashed border-ds-hairline p-5">
      <div className="my-8 text-center">
        <span aria-hidden className="mx-auto mb-5 flex size-11 items-center justify-center rounded-full bg-ds-info-soft text-ds-info">
          <Icon name="tabler:cloud-upload" className="size-6" />
        </span>
        <h4 className="mb-2.5 font-ds-secondary text-lg leading-normal font-medium text-ds-ink">Drop files here or click to upload.</h4>
        <p className="mb-5 text-sm leading-normal text-ds-ink-muted-48 italic">You can drag images here, or browse files via the button below.</p>
        <input ref={inputRef} type="file" accept="image/*" multiple hidden aria-label="Product images" />
        <ToneButton type="button" tone="light" size="sm" className="border border-ds-hairline text-[13px]! text-ds-ink! shadow-sm" onClick={() => inputRef.current?.click()}>
          Browse Images
        </ToneButton>
      </div>
    </div>
  );
}
