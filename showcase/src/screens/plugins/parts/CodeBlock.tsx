import { cn } from "@ds/lib/cn";
import { highlightCode, type CodeLanguage } from "./highlightCode";

type CodeBlockProps = {
  children: string;
  /** Linguagem do realce de sintaxe; sem ela o código sai sem cores. */
  language?: CodeLanguage;
  className?: string;
};

/** Pilha monoespaçada do tema Prism do Paces. */
const PRISM_FONT = "font-[family-name:Consolas,Monaco,'Andale_Mono','Ubuntu_Mono',monospace]";

/** Bloco `<pre><code>` tracejado do Paces (`bg-light/15 border-dashed`). */
export function CodeBlock({ children, language, className }: CodeBlockProps) {
  return (
    <pre
      className={cn(
        "overflow-x-auto rounded-ds-xs border border-dashed border-ds-hairline bg-ds-surface-pearl/15 p-3.25 text-xs text-ds-ink",
        PRISM_FONT,
        className,
      )}
    >
      <code className="[font-family:inherit]">{language ? highlightCode(children, language) : children}</code>
    </pre>
  );
}

/** `<code>` inline, usado nas descrições (`<code>nested-sortable</code>`). */
export function InlineCode({ children }: { children: string }) {
  return <code className="font-mono text-ds-danger">{children}</code>;
}
