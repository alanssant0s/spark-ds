import { useMemo, useState, type ReactNode } from "react";
import { Checkbox, Select, Text, type SelectOption, type TableColumn } from "@ds";
import { Icon } from "@/components/Icon";

/** Opções do seletor "registros por página" (iguais às do tema). */
const PAGE_SIZES: number[] = [5, 10, 15, 20];

/** Inclui o tamanho inicial da tela mesmo quando não está na lista padrão (ex.: Departments usa 8). */
function pageSizeOptions(initial: number): SelectOption[] {
  const sizes = PAGE_SIZES.includes(initial) ? PAGE_SIZES : [...PAGE_SIZES, initial].sort((a, b) => a - b);
  return sizes.map((size) => ({ value: String(size), label: String(size) }));
}

/** Largura padrão do filtro (o tema dimensiona cada select pelo conteúdo; passe `widthClass` para igualar). */
const FILTER_WIDTH_CLASS = "w-48.5";
const PAGE_SIZE_WIDTH_CLASS = "w-17";

/** Estado + controle do seletor de tamanho de página; repasse `pageSize` ao `DataTableCard`. */
export function usePageSize(initial: number): { pageSize: number; control: ReactNode } {
  const [pageSize, setPageSize] = useState(initial);
  const options = useMemo(() => pageSizeOptions(initial), [initial]);
  const control = (
    <Select
      size="sm"
      aria-label="Records per page"
      value={String(pageSize)}
      className={PAGE_SIZE_WIDTH_CLASS}
      options={options}
      onValueChange={(next) => setPageSize(Number(next))}
    />
  );
  return { pageSize, control };
}

export type FilterSelectProps = {
  /** Nome Iconify do ícone à esquerda. */
  icon: string;
  /** Rótulo da opção "todos" (ex.: "Department"). */
  label: string;
  options: Array<string | SelectOption>;
  value: string;
  onChange: (value: string) => void;
  /** Classe de largura Tailwind (ex.: `w-51`); o padrão é `w-48.5`. */
  widthClass?: string;
};

/** Select de filtro com ícone: a primeira opção (valor vazio) funciona como placeholder. */
export function FilterSelect({ icon, label, options, value, onChange, widthClass = FILTER_WIDTH_CLASS }: FilterSelectProps) {
  const normalized: SelectOption[] = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );
  return (
    <div className={`relative ${widthClass}`}>
      <span className="pointer-events-none absolute inset-y-0 left-3 z-[1] flex items-center text-ds-ink-muted-48">
        <Icon name={icon} className="size-4.5" />
      </span>
      <Select
        size="sm"
        aria-label={label}
        value={value}
        controlClassName="pl-10"
        options={[{ value: "", label }, ...normalized]}
        onValueChange={onChange}
      />
    </div>
  );
}

/** Texto "Filter By:" que antecede os filtros. */
export function FilterLabel() {
  return (
    <Text variant="caption-strong" as="span" className="mr-2.5 whitespace-nowrap">
      Filter By:
    </Text>
  );
}

/** Coluna de checkbox por linha (o `Table` do DS só aceita cabeçalho em texto). */
export function selectionColumn<T>(rowLabel: (row: T) => string): TableColumn<T> {
  return {
    key: "select",
    header: "",
    width: "2.5rem",
    render: (row) => <Checkbox aria-label={`Select ${rowLabel(row)}`} />,
  };
}

/** `true` quando o filtro está vazio ("todos") ou igual ao valor da linha. */
export function matchesFilter(filter: string, value: string): boolean {
  return filter === "" || filter === value;
}
