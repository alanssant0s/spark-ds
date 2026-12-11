import { STOCK_ROWS, type StockRow } from "@/data/tables/stocks";
import { DataTable, ExportButtons, ExportDropdown } from "../parts/dataTable";
import { PanelStack, TablePanel } from "../parts/TablePanel";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

const COLUMNS = buildStockColumns<StockRow>();
const EXPORT_FILE_NAME = "stocks";
const EXPORT_TITLE = "Stocks";

export default function ExportDataScreen() {
  return (
    <PanelStack>
      <TablePanel title="Export Data with Buttons" showPluginNote>
        <DataTable
          rows={STOCK_ROWS}
          columns={COLUMNS}
          getRowKey={stockKey}
          showLength={false}
          toolbarStart={(api) => <ExportButtons api={api} fileName={EXPORT_FILE_NAME} title={EXPORT_TITLE} />}
        />
      </TablePanel>
      <TablePanel title="Export Data with Dropdowns">
        <DataTable
          rows={STOCK_ROWS}
          columns={COLUMNS}
          getRowKey={stockKey}
          showLength={false}
          toolbarStart={(api) => <ExportDropdown api={api} fileName={EXPORT_FILE_NAME} title={EXPORT_TITLE} />}
        />
      </TablePanel>
    </PanelStack>
  );
}
