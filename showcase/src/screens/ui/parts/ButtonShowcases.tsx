import { Icon } from "@/components/Icon";
import type { ButtonAppearance, ButtonRounding, IconButtonSpec } from "../../../data/ui/buttons";
import { TONE_LABEL, type ButtonTone } from "../../../data/ui/tones";
import { ExampleRow } from "./layout";
import { ToneButton } from "./ToneButton";

/** Uma linha de botões, um por tom. */
export function ToneButtonRow({
  tones,
  appearance,
  rounding,
}: {
  tones: readonly ButtonTone[];
  appearance: ButtonAppearance;
  rounding: ButtonRounding;
}) {
  return (
    <ExampleRow>
      {tones.map((tone) => (
        <ToneButton key={tone} tone={tone} appearance={appearance} rounding={rounding}>
          {TONE_LABEL[tone]}
        </ToneButton>
      ))}
    </ExampleRow>
  );
}

/** Botões só de ícone ou com ícone e rótulo. */
export function IconButtonRow({ specs }: { specs: readonly IconButtonSpec[] }) {
  return (
    <ExampleRow>
      {specs.map((spec, index) => (
        <ToneButton
          key={`${spec.ariaLabel}-${index}`}
          tone={spec.tone}
          appearance={spec.appearance}
          rounding={spec.rounding}
          size={spec.size}
          aria-label={spec.label ? undefined : spec.ariaLabel}
        >
          <Icon name={spec.icon} className={spec.iconClassName} />
          {spec.label}
        </ToneButton>
      ))}
    </ExampleRow>
  );
}
