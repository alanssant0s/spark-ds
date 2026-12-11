import type { ReactNode } from "react";
import { Card } from "@ds";

export type InvoicePageLayoutProps = {
  /** Folha da fatura (3/4 da largura). */
  sheet: ReactNode;
  /** Botões de ação (1/4). Oculto na impressão. */
  actions: ReactNode;
  /** Padding do cartão da folha (detalhes: `px-7.5 py-5`; criação: `p-7.5`). */
  cardBodyClassName?: string;
};

/** Moldura das telas de fatura: folha à esquerda e cartão de ações à direita, centralizados em 10/12. */
export function InvoicePageLayout({ sheet, actions, cardBodyClassName = "px-7.5 py-5" }: InvoicePageLayoutProps) {
  return (
    <div className="mx-auto w-full lg:w-10/12">
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-4">
        <Card className="lg:col-span-3" bodyClassName={cardBodyClassName}>
          {sheet}
        </Card>
        <div className="print:hidden lg:sticky lg:top-25">
          <Card bodyClassName="p-5">
            <div className="flex flex-col justify-center gap-2.5">{actions}</div>
          </Card>
        </div>
      </div>
    </div>
  );
}
