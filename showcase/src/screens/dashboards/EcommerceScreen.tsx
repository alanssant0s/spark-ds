import { ECOMMERCE_ACTIVITY_MENU, ECOMMERCE_KPIS, RECENT_ACTIVITY } from "@/data/dashboards/ecommerce";
import { KpiCard } from "./parts/KpiCard";
import { ActivityCard } from "./parts/ActivityCard";
import { RecentOrdersCard } from "./parts/ecommerce/RecentOrdersCard";
import { RevenueByLocationsCard } from "./parts/ecommerce/RevenueByLocationsCard";
import { SalesReportCard } from "./parts/ecommerce/SalesReportCard";
import { StorePerformanceCard } from "./parts/ecommerce/StorePerformanceCard";
import { TopSellingProductsCard } from "./parts/ecommerce/TopSellingProductsCard";
import { WeeklyPerformanceCard } from "./parts/ecommerce/WeeklyPerformanceCard";
import { WelcomeCard } from "./parts/ecommerce/WelcomeCard";

/** Dashboard Ecommerce (`index`). */
export default function EcommerceScreen() {
  const [orders, revenue, growth] = ECOMMERCE_KPIS;
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2 xl:col-span-5">
          <WelcomeCard name="Miguel Alves!" />
          <KpiCard {...orders} />
          <KpiCard {...revenue} />
          <KpiCard {...growth} />
        </div>
        <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2 xl:col-span-7">
          <StorePerformanceCard />
          <WeeklyPerformanceCard />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <SalesReportCard />
        <TopSellingProductsCard />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <div className="xl:col-span-5">
          <RecentOrdersCard />
        </div>
        <div className="grid h-full grid-cols-1 gap-5 xl:col-span-7 xl:grid-cols-2">
          <RevenueByLocationsCard />
          <ActivityCard items={RECENT_ACTIVITY} menuItems={ECOMMERCE_ACTIVITY_MENU} />
        </div>
      </div>
    </div>
  );
}
