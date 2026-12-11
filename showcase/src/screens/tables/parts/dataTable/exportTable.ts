import type { ExportData } from "./types";

const CSV_MIME = "text/csv;charset=utf-8";
const EXCEL_MIME = "application/vnd.ms-excel;charset=utf-8";
const COLUMN_SEPARATOR = "\t";

function escapeCsvCell(cell: string): string {
  return `"${cell.replace(/"/g, '""')}"`;
}

function escapeHtml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function toCsv(data: ExportData): string {
  return [data.headers, ...data.rows]
    .map((line) => line.map(escapeCsvCell).join(","))
    .join("\n");
}

export function toTabSeparated(data: ExportData): string {
  return [data.headers, ...data.rows].map((line) => line.join(COLUMN_SEPARATOR)).join("\n");
}

export function toHtmlTable(data: ExportData): string {
  const head = data.headers.map((cell) => `<th>${escapeHtml(cell)}</th>`).join("");
  const body = data.rows
    .map((line) => `<tr>${line.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
    .join("");
  return `<table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>`;
}

function downloadFile(fileName: string, mime: string, content: string): void {
  const url = URL.createObjectURL(new Blob([content], { type: mime }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function downloadCsv(data: ExportData, baseName: string): void {
  downloadFile(`${baseName}.csv`, CSV_MIME, toCsv(data));
}

/** Excel abre tabelas HTML salvas como `.xls`; evita dependências para gerar `.xlsx`. */
export function downloadExcel(data: ExportData, baseName: string): void {
  const document_ = `<html><head><meta charset="utf-8"></head><body>${toHtmlTable(data)}</body></html>`;
  downloadFile(`${baseName}.xls`, EXCEL_MIME, document_);
}

export async function copyToClipboard(data: ExportData): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(toTabSeparated(data));
    return true;
  } catch {
    return false;
  }
}

const PRINT_STYLES =
  "body{font-family:system-ui,sans-serif;font-size:12px}table{border-collapse:collapse;width:100%}th,td{border:1px solid #ccc;padding:4px 8px;text-align:left}th{background:#f3f3f3}";

/** Abre o diálogo de impressão do navegador (também serve para "Salvar como PDF"). */
export function printTable(data: ExportData, title: string): void {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;width:0;height:0;border:0;visibility:hidden";
  frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title><style>${PRINT_STYLES}</style></head><body><h3>${escapeHtml(title)}</h3>${toHtmlTable(data)}</body></html>`;
  frame.onload = () => {
    frame.contentWindow?.focus();
    frame.contentWindow?.print();
    window.setTimeout(() => frame.remove(), 1000);
  };
  document.body.appendChild(frame);
}
