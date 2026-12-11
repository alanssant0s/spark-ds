import type { ReactNode } from "react";
import type { OptionDef } from "@/appearance/options";

type OptionGridProps<T extends string> = {
  /** Título do grupo, no estilo "Layout", "Color Scheme" do customizer do Velzon. */
  title: string;
  hint?: string;
  options: readonly OptionDef<T>[];
  value: T;
  onChange: (value: T) => void;
  /** Miniatura ou amostra de cor da opção. */
  renderPreview: (option: OptionDef<T>) => ReactNode;
  columns?: 2 | 3 | 4;
};

const COLUMNS = {
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
} as const;

/** Grupo de opções excludentes, cada uma como cartão com prévia. */
export function OptionGrid<T extends string>({
  title,
  hint,
  options,
  value,
  onChange,
  renderPreview,
  columns = 3,
}: OptionGridProps<T>) {
  return (
    <section aria-label={title}>
      <h3 className="m-0 font-ds-text text-ds-caption font-semibold tracking-[0.08em] text-ds-ink-muted-48 uppercase">
        {title}
      </h3>
      {hint ? (
        <p className="mt-1 mb-0 font-ds-text text-ds-fine-print text-ds-ink-muted-48">
          {hint}
        </p>
      ) : null}
      <div
        className={`mt-3 grid gap-2.5 ${COLUMNS[columns]}`}
        role="radiogroup"
        aria-label={title}
      >
        {options.map((option) => {
          const selected = option.id === value;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(option.id)}
              className="group flex cursor-pointer flex-col gap-1.5 border-0 bg-transparent p-0 text-center"
            >
              <span
                className={`block rounded-ds-sm border-2 p-1 transition-colors ${
                  selected
                    ? "border-ds-primary"
                    : "border-ds-hairline group-hover:border-ds-primary/50"
                }`}
              >
                {renderPreview(option)}
              </span>
              <span
                className={`font-ds-text text-ds-fine-print ${
                  selected
                    ? "font-semibold text-ds-ink"
                    : "text-ds-ink-muted-80"
                }`}
              >
                {option.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
