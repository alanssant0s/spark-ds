import { fetchAjaxStocks } from "@/data/tables/repositories";
import type { AjaxStockRecord } from "@/data/tables/stocksAjax";
import { DataTable } from "../parts/dataTable";
import { TablePanel } from "../parts/TablePanel";
import { buildStockColumns } from "../parts/stockColumns";
import { useAsyncRows } from "../parts/useAsyncRows";

const COLUMNS = buildStockColumns<AjaxStockRecord>();

const getRecordKey = (record: AjaxStockRecord): string => record.id;

export default function AjaxScreen() {
  const { rows, loading } = useAsyncRows(fetchAjaxStocks);
  return (
    <TablePanel title="Example" docsUrl="https://datatables.net/examples/ajax/" showPluginNote>
      <DataTable
        rows={rows}
        columns={COLUMNS}
        getRowKey={getRecordKey}
        entityLabel="Companies"
        loading={loading}
      />
    </TablePanel>
  );
}
