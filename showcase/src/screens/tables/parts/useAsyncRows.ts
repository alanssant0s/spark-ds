import { useEffect, useState } from "react";

export interface AsyncRows<T> {
  rows: readonly T[];
  loading: boolean;
}

const NO_ROWS: readonly never[] = [];

/** Carrega linhas de forma assíncrona (equivalente ao `ajax` do DataTables) e expõe o estado "Processing...". */
export function useAsyncRows<T>(load: () => Promise<readonly T[]>): AsyncRows<T> {
  const [state, setState] = useState<AsyncRows<T>>({ rows: NO_ROWS, loading: true });

  useEffect(() => {
    let cancelled = false;
    load().then((rows) => {
      if (!cancelled) setState({ rows, loading: false });
    });
    return () => {
      cancelled = true;
    };
  }, [load]);

  return state;
}
