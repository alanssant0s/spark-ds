import { STOCK_ROWS, type StockRow } from "@/data/tables/stocks";
import { DataTable, type HeaderGroup } from "../parts/dataTable";
import { PanelStack, TablePanel } from "../parts/TablePanel";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

const COLUMNS = buildStockColumns<StockRow>();

const COMPLEX_HEADER_GROUPS: readonly HeaderGroup[] = [
  { label: "Company Info", span: 2 },
  { label: "Rate", span: 2 },
  { label: "More", span: 2 },
  { label: "Other", span: 2 },
];

export default function BasicScreen() {
  return (
    <PanelStack>
      <TablePanel
        title="Basic DataTable"
        docsUrl="https://datatables.net/examples/basic_init/zero_configuration.html"
        showPluginNote
      >
        <DataTable rows={STOCK_ROWS} columns={COLUMNS} getRowKey={stockKey} />
      </TablePanel>
      <TablePanel
        title="Complex Header"
        docsUrl="https://datatables.net/examples/advanced_init/complex_header.html"
      >
        <DataTable
          rows={STOCK_ROWS}
          columns={COLUMNS}
          getRowKey={stockKey}
          appearance="bordered"
          headerGroups={COMPLEX_HEADER_GROUPS}
        />
      </TablePanel>
    </PanelStack>
  );
}
