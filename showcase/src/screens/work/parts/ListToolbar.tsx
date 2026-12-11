import type { ReactNode } from "react";
import { Button } from "@ds";
import { SearchBox } from "./SearchBox";

export type ListToolbarProps = {
  query: string;
  onQueryChange: (value: string) => void;
  searchPlaceholder: string;
  /** Quantas linhas estão marcadas; o botão "Delete" só habilita com seleção. */
  selectedCount: number;
  onDeleteSelected: () => void;
  /** Filtros ("Filter By:" + selects). */
  filters: ReactNode;
  /** Ação à direita (alternador de layout ou "Add Task"). */
  trailing?: ReactNode;
};

/** Barra de ferramentas das listas em tabela (projetos, tarefas): busca, Delete, filtros e ação. */
export function ListToolbar({
  query,
  onQueryChange,
  searchPlaceholder,
  selectedCount,
  onDeleteSelected,
  filters,
  trailing,
}: ListToolbarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-5">
      <div className="flex items-center gap-2.5">
        <SearchBox placeholder={searchPlaceholder} value={query} onChange={onQueryChange} />
        {selectedCount > 0 ? (
          <Button className="bg-ds-danger hover:bg-ds-danger" onClick={onDeleteSelected}>
            Delete
          </Button>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="me-2.5 font-ds-text text-ds-body font-semibold text-ds-ink">Filter By:</span>
        {filters}
      </div>
      {trailing}
    </div>
  );
}
