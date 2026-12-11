import { STOCK_ROWS, type StockRow } from "@/data/tables/stocks";
import { DataTable } from "../parts/dataTable";
import { TablePanel } from "../parts/TablePanel";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

const COLUMNS = buildStockColumns<StockRow>();

export default function ColumnSearchingScreen() {
  return (
    <TablePanel title="Example">
      <DataTable rows={STOCK_ROWS} columns={COLUMNS} getRowKey={stockKey} appearance="plain" columnSearch />
    </TablePanel>
  );
}
