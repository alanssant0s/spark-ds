import { Select, type SelectOption } from "@ds";
import { Icon } from "@/components/Icon";

export type FilterSelectProps = {
  /** Ícone Iconify à esquerda (`tabler:arrows-shuffle`...). */
  icon: string;
  /** Texto do estado "sem filtro" (`Stage`, `Status`...). */
  placeholder: string;
  options: readonly string[] | readonly SelectOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

function toOptions(options: FilterSelectProps["options"]): SelectOption[] {
  return options.map((option) => (typeof option === "string" ? { value: option, label: option } : option));
}

/** Select de filtro com ícone, no estilo `input-icon-group` do Spark. O primeiro item limpa o filtro. */
export function FilterSelect({ icon, placeholder, options, value, onChange, className }: FilterSelectProps) {
  return (
    <div className={`relative ${className ?? "w-40"}`}>
      <Icon
        name={icon}
        className="pointer-events-none absolute top-1/2 left-3 z-[1] size-4 -translate-y-1/2 text-ds-ink-muted-48"
      />
      <Select
        aria-label={placeholder}
        controlClassName="pl-10"
        options={[{ value: "", label: placeholder }, ...toOptions(options)]}
        value={value}
        onValueChange={onChange}
      />
    </div>
  );
}
