import { fetchAjaxStocks } from "@/data/tables/repositories";
import type { AjaxStockRecord } from "@/data/tables/stocksAjax";
import { DataTable } from "../parts/dataTable";
import { StatusBadge } from "../parts/StatusBadge";
import { TablePanel } from "../parts/TablePanel";
import { buildStockColumns } from "../parts/stockColumns";
import { useAsyncRows } from "../parts/useAsyncRows";

const VISIBLE_COLUMN_IDS: readonly string[] = ["company", "symbol", "price", "change", "volume", "marketCap"];
const COLUMNS = buildStockColumns<AjaxStockRecord>().filter((column) => VISIBLE_COLUMN_IDS.includes(column.id));

const getRecordKey = (record: AjaxStockRecord): string => record.id;

function ChildRowDetails({ record }: { record: AjaxStockRecord }) {
  return (
    <div className="grid items-center gap-3 md:grid-cols-3">
      <div>
        <h5 className="mb-1 font-ds-text text-ds-caption font-semibold text-ds-ink">Rating:</h5>
        <div>{record.rating}</div>
      </div>
      <div>
        <h5 className="mb-1 font-ds-text text-ds-caption font-semibold text-ds-ink">Status:</h5>
        <StatusBadge status={record.status} />
      </div>
      <div>
        <h5 className="mb-1 font-ds-text text-ds-caption font-semibold text-ds-ink">Extra info:</h5>
        <div>And any further details here (images etc)...</div>
      </div>
    </div>
  );
}

const renderChildRow = (record: AjaxStockRecord) => <ChildRowDetails record={record} />;

export default function ChildRowsScreen() {
  const { rows, loading } = useAsyncRows(fetchAjaxStocks);
  return (
    <TablePanel title="Example">
      <DataTable
        rows={rows}
        columns={COLUMNS}
        getRowKey={getRecordKey}
        loading={loading}
        renderChildRow={renderChildRow}
      />
    </TablePanel>
  );
}
