import { Icon } from "@/components/Icon";

const MIN_QUANTITY = 1;

export type QuantityStepperProps = {
  value: number;
  onChange: (next: number) => void;
  label: string;
};

/** Seletor de quantidade com botões − e + em azul e o valor ao centro. */
export function QuantityStepper({ value, onChange, label }: QuantityStepperProps) {
  const step = (delta: number) => onChange(Math.max(MIN_QUANTITY, value + delta));
  const buttonClass = "inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-sm bg-ds-primary text-ds-on-primary hover:bg-ds-primary-focus";
  return (
    <div role="group" aria-label={label} className="flex w-32.5 items-center justify-between rounded-sm border border-ds-hairline bg-ds-canvas p-1">
      <button type="button" aria-label={`Decrease ${label}`} className={buttonClass} onClick={() => step(-1)}>
        <Icon name="tabler:minus" className="size-4" />
      </button>
      <output aria-live="polite" className="flex-1 text-center font-ds-text text-sm leading-normal text-ds-ink">
        {value}
      </output>
      <button type="button" aria-label={`Increase ${label}`} className={buttonClass} onClick={() => step(1)}>
        <Icon name="tabler:plus" className="size-3.5" />
      </button>
    </div>
  );
}
