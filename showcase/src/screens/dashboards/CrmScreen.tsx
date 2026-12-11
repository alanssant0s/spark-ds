import { CRM_ACTIVITY, CRM_ACTIVITY_MENU } from "@/data/dashboards/crm";
import { ActivityCard } from "./parts/ActivityCard";
import { CrmKpiRow } from "./parts/crm/CrmKpiRow";
import { DealStatusCard } from "./parts/crm/DealStatusCard";
import { LeadSourceCard } from "./parts/crm/LeadSourceCard";
import { LocationBySessionCard } from "./parts/crm/LocationBySessionCard";
import { OverviewCard } from "./parts/crm/OverviewCard";
import { TopPerformingCard } from "./parts/crm/TopPerformingCard";

/** Dashboard CRM (`dashboard-crm`). */
export default function CrmScreen() {
  return (
    <div className="space-y-5">
      <CrmKpiRow />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <OverviewCard />
        </div>
        <LeadSourceCard />
      </div>

      <DealStatusCard />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <TopPerformingCard />
        <LocationBySessionCard />
        <ActivityCard items={CRM_ACTIVITY} menuItems={CRM_ACTIVITY_MENU} />
      </div>
    </div>
  );
}
