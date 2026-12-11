import { takeStocks, type StockRow } from "@/data/tables/stocks";
import { ALL_ROWS, DataTable, type SelectionMode } from "../parts/dataTable";
import { PanelStack, TablePanel } from "../parts/TablePanel";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

const COLUMNS = buildStockColumns<StockRow>();
const ROWS = takeStocks(16);
const PAGE_SIZE = 7;
const LENGTH_MENU: readonly number[] = [PAGE_SIZE, 10, 25, 50, ALL_ROWS];
const SELECT_DOCS_URL = "https://datatables.net/reference/option/select";

interface SelectExample {
  title: string;
  selection: SelectionMode;
  showPluginNote: boolean;
}

const EXAMPLES: readonly SelectExample[] = [
  { title: "Single Item Select", selection: "row-single", showPluginNote: true },
  { title: "Multi Item Selection", selection: "row-multi", showPluginNote: false },
  { title: "Cell Selection", selection: "cell", showPluginNote: false },
];

export default function SelectScreen() {
  return (
    <PanelStack>
      {EXAMPLES.map((example) => (
        <TablePanel
          key={example.title}
          title={example.title}
          docsUrl={SELECT_DOCS_URL}
          showPluginNote={example.showPluginNote}
        >
          <DataTable
            rows={ROWS}
            columns={COLUMNS}
            getRowKey={stockKey}
            appearance="plain"
            entityLabel="Companies"
            pageSize={PAGE_SIZE}
            lengthMenu={LENGTH_MENU}
            selection={example.selection}
          />
        </TablePanel>
      ))}
    </PanelStack>
  );
}
