import { useId, useState, type ReactNode } from "react";
import { Card } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { RichText } from "../../../data/ui/richText";
import { RichTextView } from "./RichTextView";

export type CatalogSectionProps = {
  title: string;
  /** Texto de apoio acima dos exemplos (aceita trechos de código). */
  description?: RichText;
  /** Ações extras à esquerda do botão de recolher. */
  actions?: ReactNode;
  /** `false` usa a cor de texto normal em vez da cinza clara (cartão "Positioned"). */
  mutedDescription?: boolean;
  /** Mostra o botão redondo que recolhe o corpo do cartão (padrão do Paces). */
  collapsible?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * Cartão de catálogo da Base UI: título, texto de apoio e exemplos.
 * Reproduz o `card` do Paces (cabeçalho com botão de recolher `data-action="card-toggle"`).
 */
export function CatalogSection({
  title,
  description,
  actions,
  mutedDescription = true,
  collapsible = true,
  className,
  children,
}: CatalogSectionProps) {
  const bodyId = useId();
  const [open, setOpen] = useState(true);

  const toggle = collapsible ? (
    <button
      type="button"
      aria-label={open ? `Recolher ${title}` : `Expandir ${title}`}
      aria-expanded={open}
      aria-controls={bodyId}
      onClick={() => setOpen((current) => !current)}
      className="inline-flex size-6 cursor-pointer items-center justify-center rounded-full bg-ds-surface-pearl text-ds-ink transition-colors hover:text-ds-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus"
    >
      <Icon name="tabler:chevron-up" className={cn("text-base transition-transform", !open && "rotate-180")} />
    </button>
  ) : null;

  return (
    <Card
      title={title}
      actions={
        <>
          {actions}
          {toggle}
        </>
      }
      flush={!open}
      className={className}
    >
      {open ? (
        <div id={bodyId}>
          {description ? (
            <p className={cn("mb-4", mutedDescription && "text-ds-ink-muted-48")}>
              <RichTextView value={description} />
            </p>
          ) : null}
          {children}
        </div>
      ) : null}
    </Card>
  );
}
