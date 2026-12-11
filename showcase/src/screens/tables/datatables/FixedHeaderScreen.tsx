import { STOCK_ROWS, type StockRow } from "@/data/tables/stocks";
import { DataTable } from "../parts/dataTable";
import { TablePanel } from "../parts/TablePanel";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

const COLUMNS = buildStockColumns<StockRow>();
const PAGE_SIZE = 25;
/** O cabeçalho gruda logo abaixo da barra superior fixa do shell. */
const TOPBAR_OFFSET = "var(--ds-topbar-height)";

export default function FixedHeaderScreen() {
  return (
    <TablePanel title="Example">
      <DataTable
        rows={STOCK_ROWS}
        columns={COLUMNS}
        getRowKey={stockKey}
        pageSize={PAGE_SIZE}
        stickyHeaderTop={TOPBAR_OFFSET}
      />
    </TablePanel>
  );
}
