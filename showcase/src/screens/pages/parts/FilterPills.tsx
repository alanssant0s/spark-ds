import { cn } from "@ds";

export type FilterPillOption<T extends string> = {
  value: T;
  label: string;
};

export type FilterPillsProps<T extends string> = {
  options: readonly FilterPillOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
};

/** Botões de filtro de categoria; o ativo ganha fundo suave na cor primária. */
export function FilterPills<T extends string>({ options, value, onChange, label }: FilterPillsProps<T>) {
  return (
    <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={label}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "inline-flex h-7.5 cursor-pointer items-center rounded-ds-xs border border-transparent px-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
              active
                ? "bg-ds-primary/20 text-ds-primary"
                : "bg-transparent text-ds-primary hover:bg-ds-primary hover:text-ds-on-primary",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
