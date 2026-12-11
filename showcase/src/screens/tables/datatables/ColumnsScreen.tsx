import { STOCK_ROWS, type StockRow } from "@/data/tables/stocks";
import { ColumnVisibilityMenu, DataTable } from "../parts/dataTable";
import { TablePanel } from "../parts/TablePanel";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

const COLUMNS = buildStockColumns<StockRow>();

export default function ColumnsScreen() {
  return (
    <TablePanel title="Example">
      <DataTable
        rows={STOCK_ROWS}
        columns={COLUMNS}
        getRowKey={stockKey}
        lengthPlacement="bottom"
        showInfo={false}
        toolbarStart={(api) => <ColumnVisibilityMenu api={api} />}
      />
    </TablePanel>
  );
}
