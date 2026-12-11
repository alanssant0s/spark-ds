import { Select, type SelectOption } from "@ds";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";

export type FilterSelectProps = {
  /** Texto do primeiro item (valor vazio), ex.: "Status". */
  placeholder: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  /** Ícone Iconify à esquerda, como nos filtros do tema. */
  icon?: string;
  /** Sem o item vazio inicial (ex.: tamanho de página, que sempre tem valor). */
  required?: boolean;
  className?: string;
};

/** Select de filtro de toolbar: primeiro item "limpa" o filtro e um ícone opcional fica à esquerda. */
export function FilterSelect({ placeholder, options, value, onChange, icon, required = false, className }: FilterSelectProps) {
  const choices = options.map((option) => ({ value: option, label: option }));
  const items: SelectOption[] = required ? choices : [{ value: "", label: placeholder }, ...choices];

  return (
    <div className={cn("relative", className)}>
      {icon ? (
        <Icon
          name={icon}
          className="pointer-events-none absolute left-3 top-1/2 z-[1] size-4.5 -translate-y-1/2 text-ds-ink-muted-48"
        />
      ) : null}
      <Select
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        options={items}
        controlClassName={icon ? "pl-10" : undefined}
        onValueChange={onChange}
      />
    </div>
  );
}
