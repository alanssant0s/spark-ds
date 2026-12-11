import { useCallback, useEffect, useRef, useState } from "react";
import { copyToClipboard, downloadCsv, downloadExcel, printTable } from "./exportTable";
import type { ExportData } from "./types";

const NOTICE_DURATION_MS = 2500;

export interface ExportActions {
  copy: () => Promise<void>;
  csv: () => void;
  excel: () => void;
  /** Imprime a tabela; no diálogo do navegador é possível salvar como PDF. */
  print: () => void;
  notice: string;
}

/** Ações de exportação sobre os dados atuais (filtrados, ordenados, colunas visíveis). */
export function useExportActions(getData: () => ExportData, fileName: string, title: string): ExportActions {
  const [notice, setNotice] = useState("");
  const timer = useRef<number>(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const announce = useCallback((message: string) => {
    setNotice(message);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setNotice(""), NOTICE_DURATION_MS);
  }, []);

  const copy = useCallback(async () => {
    const data = getData();
    const copied = await copyToClipboard(data);
    announce(copied ? `Copied ${data.rows.length} rows to clipboard` : "Copy failed: clipboard unavailable");
  }, [getData, announce]);

  const csv = useCallback(() => downloadCsv(getData(), fileName), [getData, fileName]);
  const excel = useCallback(() => downloadExcel(getData(), fileName), [getData, fileName]);
  const print = useCallback(() => printTable(getData(), title), [getData, title]);

  return { copy, csv, excel, print, notice };
}
