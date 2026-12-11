import { type TableColumn } from "@ds";
import { GIFT_CARD_FORM } from "@/data/finance/forms";
import {
  GIFT_CARD_ROWS,
  GIFT_CARD_STATUSES,
  GIFT_CARD_TYPES,
  type GiftCardRow,
  type GiftCardType,
} from "@/data/finance/gift-cards";
import { FinanceListCard, type ListFilter } from "./parts/FinanceListCard";
import { dateSortValue, formatDate, formatMoney } from "./parts/format";
import { nextSequentialId, toLocalDate } from "./parts/ids";
import { RecordFormModal, type FormValues } from "./parts/RecordFormModal";
import { StatusDot, ToneBadge } from "./parts/ToneBadge";
import { GIFT_CARD_STATUS_TONE, GIFT_CARD_TYPE_TONE } from "./parts/tones";
import { useFormModal } from "./parts/useFormModal";
import { useRecords } from "./parts/useRecords";

const DATE_TEMPLATE = "d MMM yyyy";
const MONEY = { fractionDigits: 0 } as const;

const giftCardKey = (row: GiftCardRow) => row.id;

const columns: TableColumn<GiftCardRow>[] = [
  {
    key: "code",
    header: "Card Code",
    sortable: true,
    sortValue: (row) => row.code,
    render: (row) => <span className="font-ds-secondary font-medium">{row.code}</span>,
  },
  {
    key: "recipient",
    header: "Recipient",
    sortable: true,
    sortValue: (row) => row.recipient.name,
    render: (row) => (
      <>
        {row.recipient.name}
        <br />
        <small className="font-ds-text text-[11.9px] text-ds-ink-muted-48">{row.recipient.email}</small>
      </>
    ),
  },
  {
    key: "type",
    header: "Type",
    sortable: true,
    sortValue: (row) => row.type,
    render: (row) => <ToneBadge tone={GIFT_CARD_TYPE_TONE[row.type]} className="text-[11px]!">{row.type}</ToneBadge>,
  },
  { key: "value", header: "Value", sortable: true, sortValue: (row) => row.value, render: (row) => formatMoney(row.value, MONEY) },
  { key: "balance", header: "Balance", sortable: true, sortValue: (row) => row.balance, render: (row) => formatMoney(row.balance, MONEY) },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <StatusDot tone={GIFT_CARD_STATUS_TONE[row.status]} dotSize="sm">{row.status}</StatusDot>,
  },
  {
    key: "issued",
    header: "Issued On",
    sortable: true,
    sortValue: (row) => dateSortValue(row.issuedOn),
    render: (row) => <>{formatDate(row.issuedOn, DATE_TEMPLATE)}</>,
  },
  {
    key: "expires",
    header: "Expires On",
    sortable: true,
    sortValue: (row) => dateSortValue(row.expiresOn),
    render: (row) => <>{formatDate(row.expiresOn, DATE_TEMPLATE)}</>,
  },
];

const filters: ListFilter<GiftCardRow>[] = [
  {
    id: "status",
    label: "Status",
    options: GIFT_CARD_STATUSES.map((status) => ({ value: status, label: status })),
    matches: (row, value) => row.status === value,
    width: "w-36.75",
  },
  {
    id: "type",
    label: "Type",
    options: GIFT_CARD_TYPES.map((type) => ({ value: type, label: type })),
    matches: (row, value) => row.type === value,
    width: "w-32.75",
  },
];

const searchText = (row: GiftCardRow) => `${row.code} ${row.recipient.name} ${row.recipient.email}`;

export default function GiftCardsScreen() {
  const records = useRecords(GIFT_CARD_ROWS, giftCardKey);
  const modal = useFormModal();

  const addGiftCard = (values: FormValues) => {
    const value = Number(values.value) || 0;
    const today = toLocalDate(new Date());
    records.add({
      id: nextSequentialId("gift-", records.rows.map(giftCardKey)),
      code: values.code || nextSequentialId("GFT-A", records.rows.map((row) => row.code)),
      recipient: { name: values.recipientName ?? "", email: values.recipientEmail ?? "" },
      type: (values.type as GiftCardType) || "Digital",
      value,
      balance: values.balance ? Number(values.balance) : value,
      status: values.active ? "Active" : "Pending",
      issuedOn: values.issuedOn || today,
      expiresOn: values.expiresOn || today,
    });
  };

  return (
    <>
      <FinanceListCard
        rows={records.rows}
        rowKey={giftCardKey}
        rowLabel={(row) => row.code}
        columns={columns}
        searchPlaceholder="Search gift card..."
        searchText={searchText}
        noun="giftcards"
        filters={filters}
        addAction={{ label: "Add Gift Card", tone: "primary", placement: "end", onClick: modal.show }}
        onDeleteRows={records.removeKeys}
      />
      <RecordFormModal form={GIFT_CARD_FORM} open={modal.open} onClose={modal.hide} onSubmit={addGiftCard} />
    </>
  );
}
