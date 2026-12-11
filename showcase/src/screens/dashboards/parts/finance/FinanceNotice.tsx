import { useState } from "react";
import { Icon } from "@/components/Icon";
import { FINANCE_NOTICE } from "@/data/dashboards/finance";

/** Aviso dispensável no topo do dashboard Finance (réplica do alert `bg-primary/10` do Spark). */
export function FinanceNotice() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div role="alert" className="flex flex-wrap items-center gap-1.25 rounded-ds-xs bg-ds-primary/10 py-0.5 ps-4 pe-0 text-sm text-ds-primary">
      <div className="flex items-start gap-1.25 lg:items-center">
        <Icon name="tabler:lifebuoy" className="block text-2xl" />
        <div className="leading-normal font-medium">
          <b className="font-semibold">{FINANCE_NOTICE.lead}</b> {FINANCE_NOTICE.message}
        </div>
      </div>
      <div className="ms-auto flex items-center">
        <a href="#dashboard-finance" className="font-semibold underline underline-offset-4">
          {FINANCE_NOTICE.action}
        </a>
        <button type="button" aria-label="Dismiss" onClick={() => setOpen(false)} className="flex size-11.5 items-center justify-center">
          <Icon name="tabler:x" className="text-lg" />
        </button>
      </div>
    </div>
  );
}
