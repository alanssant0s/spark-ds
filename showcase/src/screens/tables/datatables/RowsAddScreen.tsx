import { useCallback, useState } from "react";
import { buildGeneratedStock } from "@/data/tables/generatedStocks";
import { takeStocks, type StockRow } from "@/data/tables/stocks";
import { DataTable } from "../parts/dataTable";
import { TablePanel } from "../parts/TablePanel";
import { ToolbarButton } from "../parts/ToolbarButton";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

const COLUMNS = buildStockColumns<StockRow>();
const INITIAL_ROW_COUNT = 5;
const FIRST_GENERATED_SEQUENCE = 1;

export default function RowsAddScreen() {
  const [rows, setRows] = useState<readonly StockRow[]>(() => takeStocks(INITIAL_ROW_COUNT));
  const [sequence, setSequence] = useState(FIRST_GENERATED_SEQUENCE);

  const addRow = useCallback(() => {
    setRows((current) => [...current, buildGeneratedStock(sequence)]);
    setSequence((current) => current + 1);
  }, [sequence]);

  return (
    <TablePanel title="Example">
      <DataTable
        rows={rows}
        columns={COLUMNS}
        getRowKey={stockKey}
        showLength={false}
        toolbarStart={<ToolbarButton onClick={addRow}>Add Row</ToolbarButton>}
      />
    </TablePanel>
  );
}
