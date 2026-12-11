export type CatalogColumnId =
  | "product"
  | "sku"
  | "category"
  | "stock"
  | "price"
  | "orders"
  | "rating"
  | "status"
  | "published";

export type CatalogFilterId = "category" | "status" | "price" | "date";

/** Recursos ligados em cada exemplo da página "Custom". */
export interface CatalogConfig {
  /** Quantos produtos do catálogo entram na tabela. */
  rowCount: number;
  /** Coluna de checkbox com "selecionar tudo". */
  selectable: boolean;
  /** Botão de excluir por linha e exclusão em massa. */
  deletable: boolean;
  /** Linhas por página inicial; sem valor, a tabela não pagina. */
  pageSize?: number;
  /** Mostra "Showing x to y of z products" no rodapé. */
  paginationInfo: boolean;
  filters: readonly CatalogFilterId[];
  sortableColumns: readonly CatalogColumnId[];
}

export interface CatalogFilters {
  category: string;
  status: string;
  price: string;
  date: string;
}

export const EMPTY_FILTERS: CatalogFilters = { category: "", status: "", price: "", date: "" };
