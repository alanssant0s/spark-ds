import { EXTENDED_STOCK_ROWS, type ExtendedStockRow } from "@/data/tables/stocksExtended";
import { DataTable, parseDisplayNumber, type DataTableColumn } from "../parts/dataTable";
import { TablePanel } from "../parts/TablePanel";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

const SCROLL_HEIGHT = 300;

type ExtraField = "sector" | "industry" | "employees" | "founded" | "peRatio" | "dividend" | "high52" | "low52" | "ceo";

function extraColumn(id: ExtraField, header: string, numeric: boolean): DataTableColumn<ExtendedStockRow> {
  return {
    id,
    header,
    value: (row) => row[id],
    sortValue: numeric ? (row) => parseDisplayNumber(row[id]) : undefined,
  };
}

/** As oito colunas padrão + as extras; só a primeira e a última ficam fixas. */
const COLUMNS: DataTableColumn<ExtendedStockRow>[] = [
  ...buildStockColumns<ExtendedStockRow>().map((column, index) =>
    index === 0 ? { ...column, fixed: "start" as const } : column,
  ),
  extraColumn("sector", "Sector", false),
  extraColumn("industry", "Industry", false),
  extraColumn("employees", "Employees", true),
  extraColumn("founded", "Founded", true),
  extraColumn("peRatio", "P/E Ratio", true),
  extraColumn("dividend", "Dividend", true),
  extraColumn("high52", "52W High", true),
  extraColumn("low52", "52W Low", true),
  { ...extraColumn("ceo", "CEO", false), fixed: "end" },
];

export default function FixedColumnsScreen() {
  return (
    <TablePanel title="Example" showPluginNote>
      <DataTable
        rows={EXTENDED_STOCK_ROWS}
        columns={COLUMNS}
        getRowKey={stockKey}
        paging={false}
        scrollX
        scrollHeight={SCROLL_HEIGHT}
      />
    </TablePanel>
  );
}
