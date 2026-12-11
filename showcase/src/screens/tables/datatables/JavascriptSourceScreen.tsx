import { JAVASCRIPT_SOURCE_ROWS, type JavascriptSourceRow } from "@/data/tables/stocksJavascript";
import { DataTable } from "../parts/dataTable";
import { TablePanel } from "../parts/TablePanel";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

/** Os títulos vêm crus do array do original (`company`, `market_cap`...). */
const COLUMNS = buildStockColumns<JavascriptSourceRow>({
  company: "company",
  symbol: "symbol",
  price: "price",
  change: "change",
  volume: "volume",
  marketCap: "market_cap",
  rating: "rating",
  status: "status",
});

export default function JavascriptSourceScreen() {
  return (
    <TablePanel
      title="Example"
      docsUrl="https://datatables.net/examples/data_sources/js_array.html"
      showPluginNote
    >
      <DataTable rows={JAVASCRIPT_SOURCE_ROWS} columns={COLUMNS} getRowKey={stockKey} entityLabel="Companies" />
    </TablePanel>
  );
}
