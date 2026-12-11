import { StatusBadge } from "./StatusBadge";
import { parseDisplayNumber, type DataTableColumn } from "./dataTable";

/** Campos comuns a todas as tabelas de ações das páginas DataTables. */
export interface StockFields {
  company: string;
  symbol: string;
  price: string;
  change: string;
  volume: string;
  marketCap: string;
  rating: string;
  status: string;
}

/** Ordena numericamente quando o texto é um número formatado (`$1.88T`, `4.7 ★`), senão alfabeticamente. */
function sortKey(text: string): number | string {
  const numeric = parseDisplayNumber(text);
  return Number.isFinite(numeric) ? numeric : text;
}

function numericColumn<T extends StockFields>(id: keyof StockFields, header: string): DataTableColumn<T> {
  return { id, header, value: (row) => row[id], sortValue: (row) => sortKey(row[id]) };
}

/** Colunas padrão: Company · Symbol · Price · Change · Volume · Market Cap · Rating · Status. */
export function buildStockColumns<T extends StockFields>(
  overrides: Partial<Record<keyof StockFields, string>> = {},
): DataTableColumn<T>[] {
  const title = (id: keyof StockFields, fallback: string) => overrides[id] ?? fallback;
  return [
    { id: "company", header: title("company", "Company"), value: (row) => row.company },
    { id: "symbol", header: title("symbol", "Symbol"), value: (row) => row.symbol },
    numericColumn<T>("price", title("price", "Price")),
    numericColumn<T>("change", title("change", "Change")),
    numericColumn<T>("volume", title("volume", "Volume")),
    numericColumn<T>("marketCap", title("marketCap", "Market Cap")),
    numericColumn<T>("rating", title("rating", "Rating")),
    {
      id: "status",
      header: title("status", "Status"),
      value: (row) => row.status,
      render: (row) => <StatusBadge status={row.status} />,
    },
  ];
}

/** Identificador estável de linha (o símbolo se repete em alguns dados). */
export function stockKey(row: StockFields): string {
  return `${row.symbol}|${row.company}|${row.price}`;
}
