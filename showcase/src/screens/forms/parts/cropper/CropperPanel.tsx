import { useEffect, useId, useRef } from "react";
import { Icon } from "@/components/Icon";
import {
  ASPECT_OPTIONS,
  CROPPER_COPY,
  DOWNLOAD_FILE_NAME,
  PREVIEW_WIDTH_PX,
} from "@/data/forms/cropper";
import { cn } from "@ds/lib/cn";
import { FILE_INPUT_CLASS, FIELD_FRAME_CLASS, CONTROL_SIZE_CLASS, FOCUS_RING_CLASS } from "../fieldStyles";
import { SelectField } from "../SelectField";
import { ToneButton } from "../ToneButton";
import { CropStage } from "./CropStage";
import { useCropper } from "./useCropper";

const LABEL_CLASS = "mb-2 block font-ds-text text-ds-body text-ds-ink";

function LivePreview({ cropper }: { cropper: ReturnType<typeof useCropper> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { draw } = cropper;
  useEffect(() => {
    if (canvasRef.current) draw(canvasRef.current, PREVIEW_WIDTH_PX);
  }, [draw]);
  return (
    <canvas
      ref={canvasRef}
      aria-label="Live preview of the cropped area"
      style={{ width: PREVIEW_WIDTH_PX }}
      className="block max-w-full rounded-ds-xs bg-ds-canvas-parchment"
    />
  );
}

/** Corpo do cartão: seleção de arquivo, palco de corte, controles e pré-visualização. */
export function CropperPanel() {
  const cropper = useCropper();
  const fileId = useId();
  const aspectId = useId();
  const fileRef = useRef<HTMLInputElement>(null);

  return (
    <div className="flex flex-col gap-7.5">
      <div className="grid grid-cols-1 items-end gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <label htmlFor={fileId} className={LABEL_CLASS}>
            {CROPPER_COPY.chooseLabel}
          </label>
          <input
            ref={fileRef}
            id={fileId}
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) cropper.loadFile(file);
            }}
            className={cn(
              FIELD_FRAME_CLASS,
              CONTROL_SIZE_CLASS.md,
              FILE_INPUT_CLASS,
              FOCUS_RING_CLASS,
              "block w-full font-ds-text",
            )}
          />
        </div>
        <div className="flex flex-col gap-3">
          <ToneButton tone="secondary" appearance="outline" onClick={cropper.loadDemo}>
            {CROPPER_COPY.useDemo}
          </ToneButton>
          <ToneButton
            tone="light"
            className="bg-transparent!"
            onClick={() => {
              if (fileRef.current) fileRef.current.value = "";
              cropper.loadDemo();
            }}
          >
            {CROPPER_COPY.clearInput}
          </ToneButton>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <CropStage cropper={cropper} />
        </div>
        <div>
          <div className="flex flex-wrap gap-3">
            <ToneButton appearance="outline" onClick={cropper.zoomIn}>
              Zoom In
            </ToneButton>
            <ToneButton appearance="outline" onClick={cropper.zoomOut}>
              Zoom Out
            </ToneButton>
            <ToneButton appearance="outline" onClick={() => cropper.rotateBy(-1)}>
              Rotate -45°
            </ToneButton>
            <ToneButton appearance="outline" onClick={() => cropper.rotateBy(1)}>
              Rotate +45°
            </ToneButton>
            <ToneButton tone="secondary" appearance="outline" onClick={cropper.reset}>
              Reset
            </ToneButton>
            <div className="ms-auto flex items-center gap-3">
              <label htmlFor={aspectId} className="font-ds-text text-ds-body text-ds-ink">
                Aspect:
              </label>
              <SelectField
                id={aspectId}
                className="w-24"
                options={ASPECT_OPTIONS.map((option) => ({ value: option.id, label: option.label }))}
                value={cropper.aspectId}
                onValueChange={cropper.setAspect}
              />
            </div>
          </div>
          <p className="mb-4 mt-7.5 font-ds-text text-ds-body font-semibold text-ds-ink">{CROPPER_COPY.livePreview}</p>
          <LivePreview cropper={cropper} />
          {cropper.output ? (
            <div className="mt-7.5">
              <p className="mb-3 font-ds-text text-ds-body font-semibold text-ds-ink">{CROPPER_COPY.croppedOutput}</p>
              <img
                src={cropper.output}
                alt="Cropped output"
                className="inline-block max-w-full rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas-parchment p-1"
              />
            </div>
          ) : null}
          <div className="mt-4 grid grid-cols-1 gap-3">
            <ToneButton onClick={cropper.cropAndPreview}>{CROPPER_COPY.cropAndPreview}</ToneButton>
            {cropper.output ? (
              <a
                href={cropper.output}
                download={DOWNLOAD_FILE_NAME}
                className="inline-flex h-9.25 items-center justify-center gap-2 rounded-ds-xs border border-solid border-ds-secondary bg-transparent px-4 font-ds-text text-ds-body font-medium text-ds-secondary hover:bg-ds-secondary hover:text-ds-on-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
              >
                <Icon name="tabler:download" className="size-4" />
                {CROPPER_COPY.download}
              </a>
            ) : (
              <ToneButton tone="secondary" appearance="outline" disabled>
                {CROPPER_COPY.download}
              </ToneButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
