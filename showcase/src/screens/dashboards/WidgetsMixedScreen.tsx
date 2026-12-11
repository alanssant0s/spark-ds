import { MIXED_GOALS, PROFILES } from "@/data/dashboards/widgetsMixed";
import { GoalCardGrid } from "./parts/GoalCardGrid";
import { TotalSubscribersCard } from "./parts/analytics/TotalSubscribersCard";
import { TotalVisitorsCard } from "./parts/analytics/TotalVisitorsCard";
import { ChannelsCard } from "./parts/mixed/ChannelsCard";
import { ChatCard } from "./parts/mixed/ChatCard";
import { ContactCard } from "./parts/mixed/ContactCard";
import { ProfileCard } from "./parts/mixed/ProfileCard";
import { PromoBannerRow } from "./parts/mixed/PromoBannerRow";
import { SearchCard } from "./parts/mixed/SearchCard";
import { ApprovalCard, ProjectNudgeCard } from "./parts/mixed/TeamUpdateCards";
import { TopCountriesCard } from "./parts/mixed/TopCountriesCard";
import { TopTrafficSourcesGrid } from "./parts/mixed/TopTrafficSourcesGrid";
import { TrafficSourcesCard } from "./parts/mixed/TrafficSourcesCard";

/** Widgets → Mixed (`widgets-mixed`): coletânea de cartões de uso geral. */
export default function WidgetsMixedScreen() {
  return (
    <div className="space-y-5">
      <GoalCardGrid goals={MIXED_GOALS} />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <TotalVisitorsCard />
        <TotalSubscribersCard />
        <TopTrafficSourcesGrid />
      </div>

      <PromoBannerRow />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {PROFILES.map((profile) => (
          <ProfileCard key={profile.id} profile={profile} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <ChatCard />
        <TrafficSourcesCard />
        <TopCountriesCard />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-7">
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <div className="flex flex-col gap-5">
              <ChannelsCard />
              <ContactCard />
            </div>
            <div className="flex flex-col gap-5">
              <ProjectNudgeCard />
              <ApprovalCard />
            </div>
          </div>
        </div>
        <div className="xl:col-span-5">
          <SearchCard />
        </div>
      </div>
    </div>
  );
}
