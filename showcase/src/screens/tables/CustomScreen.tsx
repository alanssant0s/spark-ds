import type { ReactNode } from "react";
import { SIMPLE_TABLE_ROW_COUNT, CATALOG_PRODUCTS } from "@/data/tables/catalogProducts";
import { PanelStack } from "./parts/TablePanel";
import { CatalogCard } from "./parts/customTable/CatalogCard";
import { DescriptionLines, InlineCode } from "./parts/customTable/Description";
import type { CatalogColumnId, CatalogConfig } from "./parts/customTable/types";

const FULL_ROW_COUNT = CATALOG_PRODUCTS.length;
const INITIAL_PAGE_SIZE = 5;
const NO_SORT: readonly CatalogColumnId[] = [];
const SORTABLE_COLUMNS: readonly CatalogColumnId[] = ["category", "stock", "price", "orders", "status", "published"];
const COMPLEX_SORT_COLUMNS: readonly CatalogColumnId[] = ["product", "rating"];
const ALL_SORT_COLUMNS: readonly CatalogColumnId[] = ["product", "category", "stock", "price", "orders", "rating", "status", "published"];

const SIMPLE: CatalogConfig = {
  rowCount: SIMPLE_TABLE_ROW_COUNT,
  selectable: false,
  deletable: false,
  paginationInfo: false,
  filters: [],
  sortableColumns: NO_SORT,
};

const PAGED: CatalogConfig = {
  ...SIMPLE,
  rowCount: FULL_ROW_COUNT,
  selectable: true,
  deletable: true,
  pageSize: INITIAL_PAGE_SIZE,
};

interface CatalogExample {
  title: string;
  config: CatalogConfig;
  description?: ReactNode;
}

const EXAMPLES: readonly CatalogExample[] = [
  {
    title: "Custom Table with Search",
    config: SIMPLE,
    description: (
      <DescriptionLines
        lines={[
          <>Add the <InlineCode>data-table</InlineCode> attribute to the parent container of the table and the search input container.</>,
          <>Then, add <InlineCode>data-table-search</InlineCode> to the search input element to enable search functionality.</>,
        ]}
      />
    ),
  },
  {
    title: "Custom table with checkbox select",
    config: { ...SIMPLE, selectable: true },
    description: (
      <DescriptionLines
        lines={[
          <>Add the attribute <InlineCode>data-table</InlineCode> to the parent container of the table, and use <InlineCode>data-table-select-all</InlineCode> on the checkbox input in the table header to enable select all functionality.</>,
        ]}
      />
    ),
  },
  {
    title: "Custom table with delete buttons",
    config: { ...SIMPLE, selectable: true, deletable: true },
    description: (
      <DescriptionLines
        lines={[
          <>Add the attribute <InlineCode>data-table</InlineCode> to the parent container of the table.</>,
          <>For single row deletion, add <InlineCode>data-table-delete-row</InlineCode> to the delete button inside the row.</>,
          <>For multiple row deletion, add <InlineCode>data-table-select-all</InlineCode> to the header checkbox and <InlineCode>data-table-delete-selected</InlineCode> to the bulk delete button.</>,
        ]}
      />
    ),
  },
  {
    title: "Custom table with pagination",
    config: PAGED,
    description: (
      <DescriptionLines
        lines={[
          <>Add the <InlineCode>data-table</InlineCode> attribute to the container of the table.</>,
          <>To set the number of rows per page, add <InlineCode>data-table-rows-per-page=&quot;5&quot;</InlineCode> (default 10) on the same container.</>,
          <>To enable pagination, add the <InlineCode>data-table-pagination</InlineCode> attribute to the pagination element.</>,
          <>To set rows per page dynamically, add the <InlineCode>data-table-set-rows-per-page</InlineCode> attribute to a <InlineCode>&lt;select&gt;</InlineCode> element with numeric options.</>,
        ]}
      />
    ),
  },
  {
    title: "Custom table with pagination info",
    config: { ...PAGED, paginationInfo: true },
    description: (
      <DescriptionLines
        lines={[
          <>Add the <InlineCode>data-table</InlineCode> attribute to the container of the table.</>,
          <>To set the number of rows per page, add <InlineCode>data-table-rows-per-page=&quot;5&quot;</InlineCode> to the same container (default is 10).</>,
          <>To enable pagination, add the <InlineCode>data-table-pagination</InlineCode> attribute to the pagination element.</>,
          <>To show pagination info, add the <InlineCode>data-table-pagination-info</InlineCode> attribute to the info element.</>,
          <>By default, it displays: <InlineCode>Showing 1 to ... entries</InlineCode>. You can customize it by setting <InlineCode>data-table-pagination-info=&quot;products&quot;</InlineCode> to show: <InlineCode>Showing 1 to ... products</InlineCode>.</>,
        ]}
      />
    ),
  },
  {
    title: "Custom table with filters",
    config: { ...PAGED, paginationInfo: true, filters: ["category", "status"] },
    description: (
      <DescriptionLines
        lines={[
          <>Add the <InlineCode>data-table</InlineCode> attribute to the container of the table.</>,
          <>To enable filtering, add the <InlineCode>data-table-filter=&quot;filter-name&quot;</InlineCode> attribute to a <InlineCode>&lt;select&gt;</InlineCode> element with options that match the values in the target column.</>,
          <>Also, add <InlineCode>data-column=&quot;filter-name&quot;</InlineCode> to the corresponding column header to link the filter to that column.</>,
        ]}
      />
    ),
  },
  {
    title: "Custom table with range filters",
    config: { ...PAGED, paginationInfo: true, filters: ["price", "date"] },
    description: (
      <DescriptionLines
        lines={[
          <>Add the <InlineCode>data-table</InlineCode> attribute to the container of the table.</>,
          <>To enable filtering, add the <InlineCode>data-table-range-filter=&quot;filter-name&quot;</InlineCode> attribute to a <InlineCode>&lt;select&gt;</InlineCode> element with options that match the values in the target column.</>,
          <>Also, add <InlineCode>data-column=&quot;filter-name&quot;</InlineCode> to the corresponding column header to link the filter to that column.</>,
        ]}
      />
    ),
  },
  {
    title: "Custom table with sort",
    config: { ...PAGED, paginationInfo: true, filters: ["category", "status", "price"], sortableColumns: SORTABLE_COLUMNS },
    description: (
      <DescriptionLines
        lines={[
          <>Add the <InlineCode>data-table</InlineCode> attribute to the container of the table.</>,
          <>To enable sorting, add <InlineCode>data-table-sort</InlineCode> on header of column.</>,
        ]}
      />
    ),
  },
  {
    title: "Custom table with sort (for complex cell)",
    config: { ...PAGED, paginationInfo: true, filters: ["category", "status", "price"], sortableColumns: COMPLEX_SORT_COLUMNS },
    description: (
      <DescriptionLines
        lines={[
          <>Add the <InlineCode>data-table</InlineCode> attribute to the container of the table.</>,
          <>To enable sorting, add <InlineCode>data-table-sort=&quot;sort-name&quot;</InlineCode> to the header cell of the column.</>,
          <>Also, add <InlineCode>data-sort=&quot;sort-name&quot;</InlineCode> to the element inside each corresponding table cell that should be used for sorting.</>,
        ]}
      />
    ),
  },
  {
    title: "Complete Custom Table",
    config: { ...PAGED, paginationInfo: true, filters: ["category", "status", "price"], sortableColumns: ALL_SORT_COLUMNS },
  },
];

export default function CustomScreen() {
  return (
    <PanelStack>
      {EXAMPLES.map((example) => (
        <CatalogCard key={example.title} title={example.title} description={example.description} config={example.config} />
      ))}
    </PanelStack>
  );
}
