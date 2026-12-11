import { DropdownMenu, IconButton } from "@ds";
import { STRONG_INK_CLASS } from "./cells";
import { Icon } from "@/components/Icon";
import type { BankCard } from "@/data/finance/banks";
import { PaymentBrandIcon } from "./PaymentBrandIcon";
import { ToneBadge } from "./ToneBadge";
import { CARD_STATUS_TONE } from "./tones";

const MASKED_PREFIX = "**** **** ****";

export type PaymentCardTileProps = {
  card: BankCard;
  isDefault: boolean;
  onSetDefault: (id: string) => void;
  onDelete: (id: string) => void;
};

/** Cartão tracejado de cartão de pagamento: bandeira, status, número mascarado, validade, titular e menu. */
export function PaymentCardTile({ card, isDefault, onSetDefault, onDelete }: PaymentCardTileProps) {
  return (
    <div className="rounded-ds-xs border border-dashed border-ds-hairline bg-ds-canvas p-5">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <PaymentBrandIcon brand={card.brand} className="h-9 w-12 shrink-0" />
        <span className="flex items-center gap-1.5">
          {isDefault ? <ToneBadge tone="primary" variant="soft">Default</ToneBadge> : null}
          <ToneBadge tone={CARD_STATUS_TONE[card.status]} variant="soft">{card.status}</ToneBadge>
        </span>
      </div>
      <h4 className="mt-5 mb-2 font-ds-secondary text-lg font-semibold text-ds-ink">{`${MASKED_PREFIX} ${card.last4}`}</h4>
      <p className="font-ds-text text-ds-caption text-ds-ink-muted-48">{`Exp: ${card.expiry}`}</p>
      <div className="mt-5 flex items-center justify-between gap-2">
        <span className={"font-ds-text text-ds-caption font-medium " + STRONG_INK_CLASS}>{card.holder}</span>
        <DropdownMenu
          trigger={
            <IconButton label={`Options for card ending ${card.last4}`} className="rounded-full bg-ds-canvas-parchment">
              <Icon name="tabler:dots-vertical" className="size-4" />
            </IconButton>
          }
          items={[
            { id: "default", label: "Set as default", onSelect: () => onSetDefault(card.id) },
            { id: "edit", label: "Edit", onSelect: () => undefined },
            { id: "delete", label: "Delete", danger: true, onSelect: () => onDelete(card.id) },
          ]}
        />
      </div>
    </div>
  );
}
