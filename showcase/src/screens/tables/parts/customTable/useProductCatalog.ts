import { useCallback, useMemo, useState } from "react";
import { CATALOG_PRODUCTS, CATALOG_REFERENCE_DATE, type CatalogProduct } from "@/data/tables/catalogProducts";
import { useDataTable } from "../dataTable";
import { buildCatalogColumns } from "./catalogColumns";
import { buildProductFilter } from "./catalogFilters";
import { EMPTY_FILTERS, type CatalogConfig, type CatalogFilters } from "./types";

const SEARCH_COLUMNS: readonly string[] = ["product"];
const REFERENCE_NOW = new Date(CATALOG_REFERENCE_DATE);

/**
 * Estado de um cartão da página "Custom": produtos (excluíveis), filtros e a tabela
 * (busca por nome, ordenação, paginação e seleção) sobre o `useDataTable`.
 */
export function useProductCatalog(config: CatalogConfig) {
  const [products, setProducts] = useState<readonly CatalogProduct[]>(() =>
    CATALOG_PRODUCTS.slice(0, config.rowCount),
  );
  const [filters, setFilters] = useState<CatalogFilters>(EMPTY_FILTERS);

  const columns = useMemo(() => buildCatalogColumns(config.sortableColumns), [config.sortableColumns]);
  const rowFilter = useMemo(() => buildProductFilter(filters, REFERENCE_NOW), [filters]);

  const table = useDataTable<CatalogProduct>({
    rows: products,
    columns,
    getRowKey: (product) => product.id,
    pageSize: config.pageSize,
    paging: config.pageSize !== undefined,
    defaultSort: null,
    rowFilter,
    selection: "row-multi",
    searchColumnIds: SEARCH_COLUMNS,
  });

  const { selectedRows, clearSelection, setRowsSelected, pageRows } = table;

  const selectedIds = useMemo(
    () => products.filter((product) => selectedRows.has(product.id)).map((product) => product.id),
    [products, selectedRows],
  );
  const pageIds = useMemo(() => pageRows.map((product) => product.id), [pageRows]);
  const pageFullySelected = pageIds.length > 0 && pageIds.every((id) => selectedRows.has(id));

  const setFilter = useCallback(
    (key: keyof CatalogFilters, value: string) => {
      setFilters((current) => ({ ...current, [key]: value }));
      table.setPageIndex(0);
    },
    [table],
  );

  const deleteProducts = useCallback(
    (ids: readonly string[]) => {
      setProducts((current) => current.filter((product) => !ids.includes(product.id)));
      clearSelection();
    },
    [clearSelection],
  );

  const toggleSelectPage = useCallback(
    () => setRowsSelected(pageIds, !pageFullySelected),
    [setRowsSelected, pageIds, pageFullySelected],
  );

  return {
    table,
    filters,
    setFilter,
    selectedIds,
    pageFullySelected,
    toggleSelectPage,
    deleteProducts,
  };
}

export type ProductCatalog = ReturnType<typeof useProductCatalog>;
