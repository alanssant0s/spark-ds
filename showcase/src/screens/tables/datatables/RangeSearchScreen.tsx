import { useCallback, useState } from "react";
import { STOCK_ROWS, type StockRow } from "@/data/tables/stocks";
import { DataTable, compactControlClass, parseDisplayNumber } from "../parts/dataTable";
import { TablePanel } from "../parts/TablePanel";
import { buildStockColumns, stockKey } from "../parts/stockColumns";

const COLUMNS = buildStockColumns<StockRow>();

/** Interpreta o campo digitado; vazio ou inválido significa "sem limite". */
function parseBound(text: string): number | null {
  const value = Number.parseFloat(text);
  return Number.isNaN(value) ? null : value;
}

export default function RangeSearchScreen() {
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const inPriceRange = useCallback(
    (row: StockRow) => {
      const price = parseDisplayNumber(row.price);
      const lower = parseBound(min);
      const upper = parseBound(max);
      return (lower === null || lower <= price) && (upper === null || price <= upper);
    },
    [min, max],
  );

  return (
    <TablePanel title="Example">
      <DataTable
        rows={STOCK_ROWS}
        columns={COLUMNS}
        getRowKey={stockKey}
        showLength={false}
        rowFilter={inPriceRange}
        toolbarStart={
          <div className="flex items-center gap-2 font-ds-text text-ds-body font-semibold text-ds-body">
            <label htmlFor="price-min">Price:</label>
            <input
              id="price-min"
              type="text"
              inputMode="decimal"
              placeholder="Min"
              value={min}
              onChange={(event) => setMin(event.target.value)}
              className={`${compactControlClass} w-38`}
            />
            <input
              id="price-max"
              type="text"
              inputMode="decimal"
              placeholder="Max"
              aria-label="Price maximum"
              value={max}
              onChange={(event) => setMax(event.target.value)}
              className={`${compactControlClass} w-38`}
            />
          </div>
        }
      />
    </TablePanel>
  );
}
