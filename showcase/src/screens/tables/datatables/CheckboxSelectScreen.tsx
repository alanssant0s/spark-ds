import { STOCK_ROWS, type StockRow } from "@/data/tables/stocks";
import { DataTable } from "../parts/dataTable";
import { TablePanel } from "../parts/TablePanel";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

const COLUMNS = buildStockColumns<StockRow>();

export default function CheckboxSelectScreen() {
  return (
    <TablePanel title="Example" docsUrl="https://datatables.net/extensions/select/examples/checkbox/checkbox.html">
      <DataTable rows={STOCK_ROWS} columns={COLUMNS} getRowKey={stockKey} selection="checkbox" />
    </TablePanel>
  );
}
