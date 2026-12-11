import { useState } from "react";
import { Button, Card } from "@ds";
import { Icon } from "@/components/Icon";
import { BALANCE, BALANCE_MENU } from "@/data/dashboards/finance";
import { CardMenu } from "../CardMenu";

const DEBIT_CARD_IMAGE = `${import.meta.env.BASE_URL}images/finance/debit-card.png`;
const ACTION_GRADIENT = "bg-linear-to-b from-white/30 to-white/0 text-white";

/** "Total Balance": saldo com botão mostrar/ocultar, cartão vinculado e ações Transfer / Request. */
export function TotalBalanceCard() {
  const [visible, setVisible] = useState(true);
  return (
    <Card className="h-full" flush>
      <header className="flex items-center justify-between px-5 py-3.75">
        <h2 className="font-ds-secondary text-ds-card-title font-medium text-[color:var(--color-ds-body)]">Total Balance</h2>
        <CardMenu items={BALANCE_MENU} />
      </header>
      <div className="px-5 pb-5">
        <h2 className="relative mb-2 font-ds-secondary text-2xl leading-normal font-bold text-ds-ink">
          <span>{visible ? BALANCE.total : BALANCE.hiddenMask}</span>
          <button
            type="button"
            aria-label={visible ? "Hide balance" : "Show balance"}
            aria-pressed={!visible}
            onClick={() => setVisible((current) => !current)}
            className="ms-2 inline-flex cursor-pointer appearance-none border-0 bg-transparent p-0 align-middle text-xl text-ds-warning"
          >
            <Icon name={visible ? "tabler:eye" : "tabler:eye-off"} />
          </button>
        </h2>
        <div className="mt-5 flex items-center gap-2.5 rounded-ds-xs bg-ds-surface-pearl/50 p-2.5">
          <img src={DEBIT_CARD_IMAGE} alt="" className="me-1.25 h-9 rounded-ds-xs" />
          <div>
            <p className="text-sm leading-normal font-semibold">{BALANCE.cardAmount}</p>
            <p className="text-xs text-ds-ink-muted-48">{BALANCE.cardNumber}</p>
          </div>
          <a href="#dashboard-finance" className="ms-auto px-3 font-medium underline underline-offset-4">
            Details
          </a>
        </div>
        <div className="mt-7.5 grid grid-cols-2 gap-2.5">
          <Button className={`w-full bg-ds-secondary hover:bg-ds-secondary ${ACTION_GRADIENT}`}>
            <Icon name="tabler:coin" /> Transfer
          </Button>
          <Button className={`w-full bg-ds-info hover:bg-ds-info ${ACTION_GRADIENT}`}>
            <Icon name="tabler:coin" /> Request
          </Button>
        </div>
      </div>
    </Card>
  );
}
