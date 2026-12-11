import { Card } from "@ds";
import { ACTIVITY_DAYS } from "@/data/crm/activities";
import { ActivityTimeline } from "./parts/ActivityTimeline";

/** Activities: linha do tempo do CRM agrupada por dia, com o rodapé "Loading..." do original. */
export default function ActivitiesScreen() {
  return (
    <div className="mx-auto w-full lg:w-3/4">
      <Card>
        <ActivityTimeline days={ACTIVITY_DAYS} />
        <div className="flex items-center justify-center gap-3 p-5" role="status">
          <strong className="font-semibold">Loading...</strong>
          <span aria-hidden className="inline-block size-4 animate-spin rounded-ds-full border-2 border-current border-t-transparent text-ds-danger" />
        </div>
      </Card>
    </div>
  );
}
