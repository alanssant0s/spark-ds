import { CROPPER_COPY } from "@/data/forms/cropper";
import { CropperPanel } from "./parts/cropper/CropperPanel";
import { CardStack, FormCard } from "./parts/layout";

/** form-cropper: carregar, enquadrar e baixar um recorte de imagem. */
export default function CropperScreen() {
  return (
    <CardStack>
      <FormCard
        title={CROPPER_COPY.title}
        actions={<span className="font-ds-text text-ds-micro-legal text-ds-ink-muted-48">{CROPPER_COPY.note}</span>}
      >
        <CropperPanel />
      </FormCard>
    </CardStack>
  );
}
