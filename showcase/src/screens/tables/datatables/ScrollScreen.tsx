import { STOCK_ROWS, takeStocks, type StockRow } from "@/data/tables/stocks";
import { DataTable } from "../parts/dataTable";
import { PanelStack, TablePanel } from "../parts/TablePanel";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

const COLUMNS = buildStockColumns<StockRow>();
const SCROLL_ROW_COUNT = 30;
const ROWS = takeStocks(SCROLL_ROW_COUNT);
const VERTICAL_SCROLL_HEIGHT = 250;

export default function ScrollScreen() {
  return (
    <PanelStack>
      <TablePanel
        title="Vertical Scroll"
        docsUrl="https://datatables.net/examples/basic_init/scroll_y.html"
        showPluginNote
      >
        <DataTable
          rows={ROWS}
          columns={COLUMNS}
          getRowKey={stockKey}
          paging={false}
          scrollHeight={VERTICAL_SCROLL_HEIGHT}
        />
      </TablePanel>
      <TablePanel title="Horizontal Scroll" docsUrl="https://datatables.net/examples/basic_init/scroll_x.html">
        <DataTable rows={STOCK_ROWS.slice(0, SCROLL_ROW_COUNT)} columns={COLUMNS} getRowKey={stockKey} entityLabel="Companies" scrollX />
      </TablePanel>
    </PanelStack>
  );
}
