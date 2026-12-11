import { useCallback, useMemo, useState, type DragEvent } from "react";
import { Card, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { PIPELINE_DEALS, PIPELINE_STAGES, type PipelineDeal, type PipelineStage, type PipelineStageId } from "@/data/crm/pipeline";
import { FilterSelect } from "./parts/FilterSelect";
import { FormModal, type FormFieldSpec } from "./parts/FormModal";
import { CLOSING_FILTERS, matchesClosing, moveDeal, type ClosingFilter } from "./parts/pipeline/pipelineBoard";
import { PipelineColumn } from "./parts/pipeline/PipelineColumn";
import { ToneButton } from "./parts/ToneButton";

const STAGE_TITLES = PIPELINE_STAGES.map((stage) => stage.title);

const ADD_FIELDS: readonly FormFieldSpec[] = [
  { id: "title", label: "Deal Title", placeholder: "Enter deal title", wide: true },
  { id: "company", label: "Company", placeholder: "Enter company" },
  { id: "owner", label: "Owner", placeholder: "Enter owner" },
  { id: "value", label: "Value (USD)", type: "number", placeholder: "0.00" },
  { id: "dueDate", label: "Closing Date", type: "date" },
  { id: "stage", label: "Stage", type: "select", placeholder: "Select stage", options: STAGE_TITLES },
];

const DEFAULT_OWNER = "Unassigned";
const DEFAULT_DUE_DATE = "2025-07-31";

function isClosingFilter(value: string): value is ClosingFilter {
  return CLOSING_FILTERS.some((filter) => filter === value);
}

/** Pipeline: colunas por estágio com arrastar e soltar nativo (HTML5), busca e filtros. */
export default function PipelineScreen() {
  const [deals, setDeals] = useState<PipelineDeal[]>(PIPELINE_DEALS);
  const [query, setQuery] = useState("");
  const [stageFilter, setStageFilter] = useState("");
  const [closingFilter, setClosingFilter] = useState("");
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [overStage, setOverStage] = useState<PipelineStageId | null>(null);
  const [adding, setAdding] = useState<PipelineStage | null>(null);
  const [nextDealNumber, setNextDealNumber] = useState(PIPELINE_DEALS.length + 1);

  const visibleStages = useMemo(
    () => PIPELINE_STAGES.filter((stage) => stageFilter === "" || stage.title === stageFilter),
    [stageFilter],
  );

  const visibleDeals = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return deals.filter((deal) => {
      const matchesQuery = needle === "" || `${deal.title} ${deal.company} ${deal.owner}`.toLowerCase().includes(needle);
      const matchesDate = !isClosingFilter(closingFilter) || matchesClosing(deal.dueDate, closingFilter);
      return matchesQuery && matchesDate;
    });
  }, [deals, query, closingFilter]);

  const handleDragStart = useCallback((event: DragEvent<HTMLDivElement>, dealId: string) => {
    event.dataTransfer.setData("text/plain", dealId);
    event.dataTransfer.effectAllowed = "move";
    setDraggingId(dealId);
  }, []);

  const handleDragEnd = useCallback(() => {
    setDraggingId(null);
    setOverStage(null);
  }, []);

  const handleDrop = useCallback(
    (event: DragEvent<HTMLElement>, stage: PipelineStage, beforeId?: string) => {
      event.preventDefault();
      const dealId = event.dataTransfer.getData("text/plain") || draggingId;
      if (dealId) setDeals((current) => moveDeal(current, dealId, stage.id, beforeId));
      handleDragEnd();
    },
    [draggingId, handleDragEnd],
  );

  const handleMove = useCallback((dealId: string, stage: PipelineStage) => {
    setDeals((current) => moveDeal(current, dealId, stage.id));
  }, []);

  const handleDelete = useCallback((dealId: string) => {
    setDeals((current) => current.filter((deal) => deal.id !== dealId));
  }, []);

  const handleAdd = (values: Record<string, string>) => {
    const stage = PIPELINE_STAGES.find((candidate) => candidate.title === values.stage) ?? adding ?? PIPELINE_STAGES[0];
    if (!stage) return;
    const deal: PipelineDeal = {
      id: `pipe-${String(nextDealNumber).padStart(2, "0")}`,
      stage: stage.id,
      title: values.title?.trim() || "Untitled deal",
      company: values.company?.trim() || "—",
      owner: values.owner?.trim() || DEFAULT_OWNER,
      dueDate: values.dueDate || DEFAULT_DUE_DATE,
      value: Number(values.value) || 0,
    };
    setNextDealNumber((current) => current + 1);
    setDeals((current) => [...current, deal]);
  };

  return (
    <>
      <Card flush>
        <div className="flex flex-wrap items-center justify-between gap-5 px-5 py-3.75">
          <div className="flex flex-wrap items-center gap-5">
            <TextField
              type="search"
              value={query}
              placeholder="Search deals..."
              aria-label="Search deals"
              leading={<Icon name="tabler:search" className="size-4" />}
              className="w-52"
              onChange={(event) => setQuery(event.target.value)}
            />
            <div className="flex items-center gap-2.5">
              <FilterSelect icon="tabler:arrows-shuffle" placeholder="Stage" options={STAGE_TITLES} value={stageFilter} onChange={setStageFilter} className="w-42" />
              <FilterSelect icon="tabler:calendar" placeholder="Closing Date" options={CLOSING_FILTERS} value={closingFilter} onChange={setClosingFilter} className="w-40.25" />
            </div>
          </div>
          <ToneButton tone="secondary" onClick={() => setAdding(PIPELINE_STAGES[0] ?? null)}>
            <Icon name="tabler:plus" />
            Add New Deal
          </ToneButton>
        </div>
        <div className="flex items-stretch overflow-x-auto border-t border-dashed border-ds-hairline">
          {visibleStages.map((stage) => (
            <PipelineColumn
              key={stage.id}
              stage={stage}
              stages={PIPELINE_STAGES}
              deals={visibleDeals.filter((deal) => deal.stage === stage.id)}
              draggingId={draggingId}
              highlighted={overStage === stage.id && draggingId !== null}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDragOverStage={(target) => setOverStage(target.id)}
              onDropOnStage={handleDrop}
              onMove={handleMove}
              onDelete={handleDelete}
              onAdd={setAdding}
            />
          ))}
        </div>
      </Card>
      <FormModal
        key={adding?.id ?? "closed"}
        open={adding !== null}
        title={adding ? `Add Deal to ${adding.title}` : "Add New Deal"}
        fields={ADD_FIELDS}
        submitLabel="Add Deal"
        onClose={() => setAdding(null)}
        onSubmit={handleAdd}
      />
    </>
  );
}
