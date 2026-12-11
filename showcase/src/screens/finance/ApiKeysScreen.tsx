import type { TableColumn } from "@ds";
import { API_KEY_FORM } from "@/data/finance/forms";
import {
  API_KEY_ROWS,
  API_KEY_STATUSES,
  REGION_OPTIONS,
  type ApiKeyRow,
  type ApiKeyStatus,
  type RegionCode,
} from "@/data/finance/api-keys";
import { ApiKeyField } from "./parts/ApiKeyField";
import { generateApiKey } from "./parts/apiKey";
import { FinanceListCard, type ListFilter } from "./parts/FinanceListCard";
import { dateSortValue, flagEmoji, formatDate } from "./parts/format";
import { toLocalDate } from "./parts/ids";
import { PersonCell } from "./parts/PersonAvatar";
import { RecordFormModal, type FormValues } from "./parts/RecordFormModal";
import { ToneBadge } from "./parts/ToneBadge";
import { API_KEY_STATUS_TONE } from "./parts/tones";
import { useFormModal } from "./parts/useFormModal";
import { useRecords } from "./parts/useRecords";

const DATE_TEMPLATE = "MMM d, yyyy";
const DEFAULT_LIMIT = 1000;
const GENERATORS = { key: generateApiKey };

const apiKeyId = (row: ApiKeyRow) => row.id;

const columns: TableColumn<ApiKeyRow>[] = [
  { key: "name", header: "Name", sortable: true, sortValue: (row) => row.name, render: (row) => <span className="font-medium">{row.name}</span> },
  { key: "createdBy", header: "Created By", sortable: true, sortValue: (row) => row.createdBy, render: (row) => <PersonCell name={row.createdBy} nameStyle="heading" /> },
  { key: "key", header: "API Key", render: (row) => <ApiKeyField name={row.name} value={row.key} /> },
  {
    key: "status",
    header: "Status",
    sortable: true,
    sortValue: (row) => row.status,
    render: (row) => <ToneBadge tone={API_KEY_STATUS_TONE[row.status]}>{row.status}</ToneBadge>,
  },
  { key: "usage", header: "Usage", render: (row) => <>{`${row.used} / ${row.limit}`}</> },
  {
    key: "created",
    header: "Created",
    sortable: true,
    sortValue: (row) => dateSortValue(row.createdOn),
    render: (row) => <>{formatDate(row.createdOn, DATE_TEMPLATE)}</>,
  },
  {
    key: "expires",
    header: "Expires",
    sortable: true,
    sortValue: (row) => dateSortValue(row.expiresOn),
    render: (row) => <>{formatDate(row.expiresOn, DATE_TEMPLATE)}</>,
  },
  {
    key: "region",
    header: "Region",
    sortable: true,
    sortValue: (row) => row.region,
    render: (row) => (
      <span className="inline-flex items-center gap-1.5 font-bold">
        <span aria-hidden>{flagEmoji(row.region)}</span>
        {row.region}
      </span>
    ),
  },
];

const filters: ListFilter<ApiKeyRow>[] = [
  {
    id: "status",
    label: "Status",
    options: API_KEY_STATUSES.map((status) => ({ value: status, label: status })),
    matches: (row, value) => row.status === value,
    width: "w-37.5",
  },
  {
    id: "region",
    label: "Region",
    options: REGION_OPTIONS,
    matches: (row, value) => row.region === value,
    width: "w-34.25",
  },
];

const searchText = (row: ApiKeyRow) => `${row.name} ${row.createdBy} ${row.region}`;

export default function ApiKeysScreen() {
  const records = useRecords(API_KEY_ROWS, apiKeyId);
  const modal = useFormModal();

  const addApiKey = (values: FormValues) => {
    const key = values.key ?? generateApiKey();
    const today = toLocalDate(new Date());
    records.add({
      id: key,
      name: values.name ?? "",
      createdBy: values.createdBy ?? "",
      key,
      status: (values.status as ApiKeyStatus) || "Active",
      used: 0,
      limit: Number(values.limit) || DEFAULT_LIMIT,
      createdOn: values.createdOn || today,
      expiresOn: values.expiresOn || today,
      region: (values.region as RegionCode) || "US",
    });
  };

  return (
    <>
      <FinanceListCard
        rows={records.rows}
        rowKey={apiKeyId}
        rowLabel={(row) => row.name}
        columns={columns}
        searchPlaceholder="Search API clients..."
        searchText={searchText}
        noun="apis"
        shrinkActions={false}
        filters={filters}
        addAction={{ label: "Add API key", tone: "secondary", shape: "icon", onClick: modal.show }}
        onDeleteRows={records.removeKeys}
      />
      <RecordFormModal form={API_KEY_FORM} open={modal.open} onClose={modal.hide} onSubmit={addApiKey} generators={GENERATORS} />
    </>
  );
}
