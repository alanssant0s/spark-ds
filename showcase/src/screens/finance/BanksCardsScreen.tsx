import { useState } from "react";
import { Card } from "@ds";
import {
  BANK_ACCOUNTS,
  BANK_CARDS,
  type BankAccount,
  type BankCard,
  type BankStatus,
  type CardStatus,
} from "@/data/finance/banks";
import { BANK_FORM, CARD_FORM } from "@/data/finance/forms";
import { BankAccountCard } from "./parts/BankAccountCard";
import { nextSequentialId } from "./parts/ids";
import { PaymentCardTile } from "./parts/PaymentCardTile";
import { RecordFormModal, type FormValues } from "./parts/RecordFormModal";
import { ToneButton } from "./parts/ToneButton";
import { useFormModal } from "./parts/useFormModal";

const CARD_DIGITS_SHOWN = 4;
const NON_DIGITS = /\D/g;

type SectionHeaderProps = {
  title: string;
  actionLabel: string;
  onAction: () => void;
};

function SectionHeader({ title, actionLabel, onAction }: SectionHeaderProps) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className="font-ds-secondary text-ds-caption font-semibold text-ds-ink-muted-48 uppercase">{title}</h2>
      <ToneButton tone="primary" size="sm" icon="tabler:plus" onClick={onAction}>
        {actionLabel}
      </ToneButton>
    </div>
  );
}

export default function BanksCardsScreen() {
  const [banks, setBanks] = useState<BankAccount[]>(BANK_ACCOUNTS);
  const [cards, setCards] = useState<BankCard[]>(BANK_CARDS);
  const [defaultCardId, setDefaultCardId] = useState<string | null>(null);
  const bankModal = useFormModal();
  const cardModal = useFormModal();

  const addBank = (values: FormValues) =>
    setBanks((current) => [
      ...current,
      {
        id: nextSequentialId("bank-", current.map((bank) => bank.id)),
        name: values.name ?? "",
        balance: Number(values.balance) || 0,
        holder: values.holder ?? "",
        accountNumber: values.accountNumber ?? "",
        accountType: values.accountType ?? "",
        branch: values.branch ?? "",
        status: (values.status as BankStatus) || "Active",
        tone: "primary",
      },
    ]);

  const addCard = (values: FormValues) =>
    setCards((current) => [
      ...current,
      {
        id: nextSequentialId("card-", current.map((card) => card.id)),
        brand: "visa",
        last4: (values.number ?? "").replace(NON_DIGITS, "").slice(-CARD_DIGITS_SHOWN),
        expiry: values.expiry ?? "",
        holder: values.holder ?? "",
        status: (values.status as CardStatus) || "Active",
      },
    ]);

  return (
    <Card bodyClassName="p-5">
      <section className="mb-7.5">
        <SectionHeader title="Bank Accounts" actionLabel="Add Bank" onAction={bankModal.show} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {banks.map((bank) => (
            <BankAccountCard key={bank.id} bank={bank} onDelete={(id) => setBanks((current) => current.filter((item) => item.id !== id))} />
          ))}
        </div>
      </section>

      <section>
        <SectionHeader title="Cards" actionLabel="Add card" onAction={cardModal.show} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <PaymentCardTile
              key={card.id}
              card={card}
              isDefault={defaultCardId === card.id}
              onSetDefault={setDefaultCardId}
              onDelete={(id) => setCards((current) => current.filter((item) => item.id !== id))}
            />
          ))}
        </div>
      </section>

      <RecordFormModal form={BANK_FORM} open={bankModal.open} onClose={bankModal.hide} onSubmit={addBank} />
      <RecordFormModal form={CARD_FORM} open={cardModal.open} onClose={cardModal.hide} onSubmit={addCard} />
    </Card>
  );
}
