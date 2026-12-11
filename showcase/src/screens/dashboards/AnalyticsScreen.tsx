import { AudienceInsightsCard } from "./parts/analytics/AudienceInsightsCard";
import { PageAnalyticsCard } from "./parts/analytics/PageAnalyticsCard";
import { SessionsByBrowserCard } from "./parts/analytics/SessionsByBrowserCard";
import { SessionsOverviewCard } from "./parts/analytics/SessionsOverviewCard";
import { TopTrafficSourcesCard } from "./parts/analytics/TopTrafficSourcesCard";
import { TotalOrdersCard } from "./parts/analytics/TotalOrdersCard";
import { TotalSubscribersCard } from "./parts/analytics/TotalSubscribersCard";
import { TotalVisitorsCard } from "./parts/analytics/TotalVisitorsCard";
import { UserGeographyCard } from "./parts/analytics/UserGeographyCard";

/** Dashboard Analytics (`dashboard-analytics`). */
export default function AnalyticsScreen() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        <TotalOrdersCard />
        <TotalVisitorsCard />
        <TotalSubscribersCard />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
        <div className="xl:col-span-3">
          <SessionsOverviewCard />
        </div>
        <AudienceInsightsCard />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <UserGeographyCard />
        </div>
        <div className="xl:col-span-5">
          <TopTrafficSourcesCard />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-4">
        <SessionsByBrowserCard />
        <div className="xl:col-span-3">
          <PageAnalyticsCard />
        </div>
      </div>
    </div>
  );
}
