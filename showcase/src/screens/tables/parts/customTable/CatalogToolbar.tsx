import { Icon } from "@/components/Icon";
import { CATEGORY_FILTER_OPTIONS, STATUS_FILTER_OPTIONS } from "@/data/tables/catalogProducts";
import { DATE_OPTIONS, PRICE_OPTIONS, type FilterOption } from "./catalogFilters";
import { FilterSelect, PageSizeSelect, ProductSearch } from "./controls";
import type { ProductCatalog } from "./useProductCatalog";
import type { CatalogConfig, CatalogFilterId, CatalogFilters } from "./types";

export const PAGE_SIZE_OPTIONS: readonly number[] = [5, 10, 15, 20];

const toOptions = (values: readonly string[]): FilterOption[] => values.map((value) => ({ value, label: value }));

interface FilterDefinition {
  id: CatalogFilterId;
  key: keyof CatalogFilters;
  icon: string;
  placeholder: string;
  options: readonly FilterOption[];
}

const FILTER_DEFINITIONS: readonly FilterDefinition[] = [
  { id: "category", key: "category", icon: "tabler:tag", placeholder: "Category", options: toOptions(CATEGORY_FILTER_OPTIONS) },
  { id: "status", key: "status", icon: "tabler:box", placeholder: "Status", options: toOptions(STATUS_FILTER_OPTIONS) },
  { id: "price", key: "price", icon: "tabler:currency-dollar", placeholder: "Price Range", options: PRICE_OPTIONS },
  { id: "date", key: "date", icon: "tabler:calendar", placeholder: "Date Range", options: DATE_OPTIONS },
];

export interface CatalogToolbarProps {
  catalog: ProductCatalog;
  config: CatalogConfig;
}

/** Busca, exclusão em massa, filtros ("Filter By:") e linhas por página. */
export function CatalogToolbar({ catalog, config }: CatalogToolbarProps) {
  const { table, filters, setFilter, selectedIds, deleteProducts } = catalog;
  const activeFilters = FILTER_DEFINITIONS.filter((definition) => config.filters.includes(definition.id));
  const showBulkDelete = config.deletable && selectedIds.length > 0;

  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-dashed border-ds-hairline px-5 py-3.75">
      <div className="flex gap-3">
        <ProductSearch value={table.search} onChange={table.setSearch} />
        {showBulkDelete ? (
          <button
            type="button"
            onClick={() => deleteProducts(selectedIds)}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-ds-xs border-0 bg-ds-danger px-4 font-ds-text text-ds-body font-semibold text-white transition-colors hover:bg-ds-danger/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
          >
            <Icon name="tabler:trash" className="size-4" />
            Delete ({selectedIds.length})
          </button>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-2.5 md:flex-nowrap">
        {activeFilters.length > 0 ? (
          <span className="mr-2.5 font-ds-text text-ds-body font-semibold text-nowrap text-ds-ink">Filter By:</span>
        ) : null}
        {activeFilters.map((definition) => (
          <FilterSelect
            key={definition.id}
            icon={definition.icon}
            placeholder={definition.placeholder}
            options={definition.options}
            value={filters[definition.key]}
            onChange={(value) => setFilter(definition.key, value)}
          />
        ))}
        {config.pageSize !== undefined ? (
          <PageSizeSelect value={table.pageSize} options={PAGE_SIZE_OPTIONS} onChange={table.setPageSize} />
        ) : null}
      </div>
    </div>
  );
}
