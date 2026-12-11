import type { ReactNode } from "react";
import { Button, Card } from "@ds";
import { Icon } from "@/components/Icon";
import type { WorkTone } from "@/data/work/types";
import { TONE_TEXT } from "./tones";
import { ToneBadge } from "./ToneBadge";

const FACT_LABEL_SIZE_CLASS = { xs: "text-ds-fine-print", "2xs": "text-[11px]" } as const;

export type DetailFact = {
  label: string;
  value: string;
  /** Destaca o valor (ex.: prazo "Today" em vermelho). */
  tone?: WorkTone;
};

export type DetailOverviewProps = {
  title: string;
  updated: string;
  status: string;
  statusTone: WorkTone;
  /** Capa à esquerda do título (projeto). */
  cover?: ReactNode;
  editLabel: string;
  descriptionTitle: string;
  paragraphs: readonly string[];
  facts: readonly DetailFact[];
  /** Tamanho do rótulo dos fatos: `xs` = 13px (projeto), `2xs` = 11px (tarefa). */
  factLabelSize?: "xs" | "2xs";
  /** Abas e conteúdo abaixo dos fatos. */
  children: ReactNode;
};

/** Cartão principal de "View Project" e "Task Details": cabeçalho, descrição, fatos e abas. */
export function DetailOverview({
  title,
  updated,
  status,
  statusTone,
  cover,
  editLabel,
  descriptionTitle,
  paragraphs,
  facts,
  factLabelSize = "xs",
  children,
}: DetailOverviewProps) {
  return (
    <Card className="h-full border-dashed lg:rounded-e-none lg:border-e" flush>
      <div className="flex flex-wrap items-start gap-5 border-b border-dashed border-ds-hairline p-7.5">
        {cover}
        <div className="min-w-0">
          <h3 className="mb-1.25 flex items-center text-lg leading-normal text-ds-ink">{title}</h3>
          <p className="mb-2.5 font-ds-text text-[11px] text-ds-ink-muted-48">{updated}</p>
          <ToneBadge tone={statusTone} label className="text-[11px]!">
            {status}
          </ToneBadge>
        </div>
        <Button variant="ghost" className="ms-auto bg-ds-surface-pearl! hover:text-ds-primary">
          <Icon name="tabler:pencil" className="me-1.5 inline size-4" />
          {editLabel}
        </Button>
      </div>

      <div className="px-7.5 py-5">
        <div className="mb-7.5">
          <h5 className="mb-2.5 text-ds-ink">{descriptionTitle}</h5>
          {paragraphs.map((paragraph) => (
            <p key={paragraph} className="mb-4 font-ds-text text-ds-body text-ds-ink-muted-48">
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="mb-7.5 grid grid-cols-2 gap-5 md:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt>
                <h6 className={`mb-1.25 ${FACT_LABEL_SIZE_CLASS[factLabelSize]} font-medium uppercase text-ds-ink-muted-48`}>{fact.label}</h6>
              </dt>
              <dd className={`font-ds-text text-ds-body font-medium ${fact.tone ? TONE_TEXT[fact.tone] : "text-ds-ink"}`}>{fact.value}</dd>
            </div>
          ))}
        </dl>

        {children}
      </div>
    </Card>
  );
}
