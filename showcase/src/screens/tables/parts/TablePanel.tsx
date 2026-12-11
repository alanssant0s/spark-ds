import { useState, type ReactNode } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";

const NOTE_TEXT = "This is a jQuery-based plugin, so you need to include jQuery for it to work.";

function DocsLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-1 font-ds-text text-ds-body font-semibold text-ds-primary hover:text-ds-primary-focus focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
    >
      View Docs
      <Icon name="tabler:arrow-right" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

/** Aviso dispensável que o tema mostra acima das tabelas DataTables. */
function PluginNote() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;
  return (
    <div
      role="alert"
      className="mb-5 flex items-center justify-between gap-3 rounded-ds-md bg-ds-warning/10 px-4 py-3 font-ds-text text-ds-body text-ds-warning"
    >
      <span>
        <strong className="font-semibold">Note:</strong> {NOTE_TEXT}
      </span>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => setVisible(false)}
        className="inline-flex cursor-pointer items-center border-0 bg-transparent p-0 text-ds-ink-muted-80 hover:text-ds-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
      >
        <Icon name="tabler:x" className="size-4" />
      </button>
    </div>
  );
}

export interface TablePanelProps {
  title: string;
  /** Link "View Docs" no cabeçalho. */
  docsUrl?: string;
  /** Mostra o aviso sobre o plugin jQuery. */
  showPluginNote?: boolean;
  children: ReactNode;
}

/** Cartão padrão das páginas de tabelas: título, link de documentação, aviso e corpo. */
export function TablePanel({ title, docsUrl, showPluginNote = false, children }: TablePanelProps) {
  return (
    <Card title={title} actions={docsUrl ? <DocsLink href={docsUrl} /> : undefined}>
      {showPluginNote ? <PluginNote /> : null}
      {children}
    </Card>
  );
}

/** Coluna única de cartões, com o espaçamento do `grid gap-base` do tema. */
export function PanelStack({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-5">{children}</div>;
}
