import { DropdownMenu } from "@ds";
import { Icon } from "@/components/Icon";
import { ToolbarButton } from "../ToolbarButton";
import type { DataTableApi } from "./types";
import { useExportActions } from "./useExportActions";

export interface ExportToolbarProps<T> {
  api: DataTableApi<T>;
  /** Nome base do arquivo baixado (sem extensão). */
  fileName: string;
  title: string;
}

/** Botões Copy · CSV · Print · PDF. PDF abre o diálogo de impressão (salvar como PDF). */
export function ExportButtons<T>({ api, fileName, title }: ExportToolbarProps<T>) {
  const actions = useExportActions(api.getExportData, fileName, title);
  return (
    <div className="flex flex-wrap items-center gap-1">
      <ToolbarButton tone="secondary" onClick={actions.copy}>
        Copy
      </ToolbarButton>
      <ToolbarButton tone="secondary-soft" onClick={actions.csv}>
        CSV
      </ToolbarButton>
      <ToolbarButton tone="secondary" onClick={actions.print}>
        Print
      </ToolbarButton>
      <ToolbarButton tone="secondary-soft" onClick={actions.print}>
        PDF
      </ToolbarButton>
      <span role="status" className="ml-2 font-ds-text text-ds-fine-print text-ds-ink-muted-80">
        {actions.notice}
      </span>
    </div>
  );
}

/** Menu "Export" com Copy · CSV · Excel · Print · PDF. */
export function ExportDropdown<T>({ api, fileName, title }: ExportToolbarProps<T>) {
  const actions = useExportActions(api.getExportData, fileName, title);
  return (
    <div className="flex items-center gap-2">
      <DropdownMenu
        align="left"
        trigger={
          <ToolbarButton tone="secondary" aria-haspopup="menu">
            <Icon name="tabler:download" className="size-4" />
            Export
            <Icon name="tabler:caret-down-filled" className="size-3" />
          </ToolbarButton>
        }
        items={[
          { id: "copy", label: "Copy", onSelect: () => void actions.copy() },
          { id: "csv", label: "CSV", onSelect: actions.csv },
          { id: "excel", label: "Excel", onSelect: actions.excel },
          { id: "print", label: "Print", onSelect: actions.print },
          { id: "pdf", label: "PDF", onSelect: actions.print },
        ]}
      />
      <span role="status" className="font-ds-text text-ds-fine-print text-ds-ink-muted-80">
        {actions.notice}
      </span>
    </div>
  );
}
