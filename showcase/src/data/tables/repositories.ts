import { AJAX_STOCK_RECORDS, type AjaxStockRecord } from "./stocksAjax";
import { EMPLOYEE_ROWS, type EmployeeRow } from "./employees";

/** Latência simulada das requisições `ajax` do original. */
const SIMULATED_LATENCY_MS = 250;

function respondWith<T>(payload: readonly T[]): Promise<readonly T[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(payload), SIMULATED_LATENCY_MS);
  });
}

/** Equivale a `data/datatables.json`. */
export function fetchAjaxStocks(): Promise<readonly AjaxStockRecord[]> {
  return respondWith(AJAX_STOCK_RECORDS);
}

/** Equivale a `data/datatables-rendering.json`. */
export function fetchEmployees(): Promise<readonly EmployeeRow[]> {
  return respondWith(EMPLOYEE_ROWS);
}
