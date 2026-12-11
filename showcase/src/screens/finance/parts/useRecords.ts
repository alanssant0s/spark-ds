import { useCallback, useState } from "react";

export type Records<T> = {
  rows: T[];
  /** Insere no topo (novo registro aparece primeiro). */
  add: (row: T) => void;
  removeKeys: (keys: string[]) => void;
};

/** Estado local de uma lista de exemplo, com adicionar e excluir. */
export function useRecords<T>(initial: T[], rowKey: (row: T) => string): Records<T> {
  const [rows, setRows] = useState<T[]>(initial);
  const add = useCallback((row: T) => setRows((current) => [row, ...current]), []);
  const removeKeys = useCallback(
    (keys: string[]) => setRows((current) => current.filter((row) => !keys.includes(rowKey(row)))),
    [rowKey],
  );
  return { rows, add, removeKeys };
}
