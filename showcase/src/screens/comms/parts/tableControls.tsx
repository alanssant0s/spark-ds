import { useMemo, useState, type ReactNode } from "react";
import { Select, type SelectOption } from "@ds";

/** Opções do seletor "registros por página" (as do tema, mais o tamanho inicial da tela). */
const BASE_PAGE_SIZES: readonly number[] = [5, 10, 15, 20];
const PAGE_SIZE_WIDTH_CLASS = "w-18";
const FILTER_WIDTH_CLASS = "w-36";

/** Estado + controle do seletor de tamanho de página. */
export function usePageSize(initial: number): { pageSize: number; control: ReactNode } {
  const [pageSize, setPageSize] = useState(initial);
  const options = useMemo<SelectOption[]>(() => {
    const sizes = BASE_PAGE_SIZES.includes(initial) ? [...BASE_PAGE_SIZES] : [...BASE_PAGE_SIZES, initial].sort((a, b) => a - b);
    return sizes.map((size) => ({ value: String(size), label: String(size) }));
  }, [initial]);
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
  /** Rótulo da opção "todos"; também é o texto exibido sem filtro. */
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
};

/** Select de filtro: a primeira opção (valor vazio) faz o papel de placeholder. */
export function FilterSelect({ label, options, value, onChange }: FilterSelectProps) {
  const normalized: SelectOption[] = [{ value: "", label }, ...options.map((option) => ({ value: option, label: option }))];
  return <Select size="sm" aria-label={label} value={value} className={FILTER_WIDTH_CLASS} options={normalized} onValueChange={onChange} />;
}
