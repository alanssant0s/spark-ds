import type { ReactNode } from "react";
import { Radio } from "@ds";

export type ChoiceCardProps = {
  name: string;
  value: string;
  selected: boolean;
  onSelect: (value: string) => void;
  title: ReactNode;
  description?: ReactNode;
  /** Conteúdo extra mostrado quando a opção está selecionada (ex.: campos do cartão). */
  children?: ReactNode;
  /** Conteúdo alinhado à direita do título (logos de pagamento). */
  aside?: ReactNode;
};

/** Opção de rádio em formato de cartão: borda destacada quando selecionada. */
export function ChoiceCard({ name, value, selected, onSelect, title, description, children, aside }: ChoiceCardProps) {
  return (
    <div className={`rounded-ds-sm border p-4 ${selected ? "border-ds-primary bg-ds-primary-soft" : "border-ds-hairline"}`}>
      <div className="flex items-center justify-between gap-4">
      <Radio
        name={name}
        value={value}
        checked={selected}
        onChange={() => onSelect(value)}
        label={
          <span className="flex flex-col gap-0.5">
            <span className="font-medium text-ds-ink">{title}</span>
            {description ? <span className="text-ds-fine-print text-ds-ink-muted-48">{description}</span> : null}
          </span>
        }
      />
      {aside ? <div className="flex shrink-0">{aside}</div> : null}
      </div>
      {selected && children ? <div className="mt-4 ps-7">{children}</div> : null}
    </div>
  );
}
