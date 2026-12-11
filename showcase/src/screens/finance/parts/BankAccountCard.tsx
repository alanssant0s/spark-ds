import { cn } from "@ds";
import { Icon } from "@/components/Icon";
import type { BankAccount } from "@/data/finance/banks";
import { formatMoney } from "./format";
import { OutlineButton } from "./OutlineButton";
import { TONE_SOFT, ToneBadge } from "./ToneBadge";
import { BANK_STATUS_TONE } from "./tones";

const DETAIL_ROWS: ReadonlyArray<{ label: string; read: (bank: BankAccount) => string }> = [
  { label: "Account Holder:", read: (bank) => bank.holder },
  { label: "Account No:", read: (bank) => bank.accountNumber },
  { label: "Account Type:", read: (bank) => bank.accountType },
  { label: "Branch:", read: (bank) => bank.branch },
];

export type BankAccountCardProps = {
  bank: BankAccount;
  onDelete: (id: string) => void;
};

/** Cartão tracejado de conta bancária (ícone em círculo, saldo, dados da conta e ações). */
export function BankAccountCard({ bank, onDelete }: BankAccountCardProps) {
  return (
    <div className="flex justify-between rounded-ds-xs border border-dashed border-ds-hairline bg-ds-canvas p-5 font-ds-text text-ds-caption text-ds-ink">
      <div className="flex gap-5">
        <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-full", TONE_SOFT[bank.tone])}>
          <Icon name="tabler:building-bank" className="size-6" />
        </span>
        <div>
          <h3 className="mb-1.25 font-ds-secondary font-semibold">{bank.name}</h3>
          <p className="mb-5 text-ds-ink-muted-48">{`Balance: ${formatMoney(bank.balance)} USD`}</p>
          <ul>
            {DETAIL_ROWS.map((row) => (
              <li key={row.label}>
                <strong className="font-semibold text-ds-ink-muted-48">{row.label}</strong> {row.read(bank)}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex gap-1">
            <OutlineButton>Edit</OutlineButton>
            <OutlineButton onClick={() => onDelete(bank.id)}>Delete</OutlineButton>
          </div>
        </div>
      </div>
      <div className="shrink-0 self-start text-right">
        <ToneBadge tone={BANK_STATUS_TONE[bank.status]} variant="soft" className="mb-3">
          {bank.status}
        </ToneBadge>
      </div>
    </div>
  );
}
