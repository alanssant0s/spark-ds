import { FinanceKpiRow } from "./parts/finance/FinanceKpiRow";
import { FinanceNotice } from "./parts/finance/FinanceNotice";
import { FinancialOverviewCard } from "./parts/finance/FinancialOverviewCard";
import { GoalsSection } from "./parts/finance/GoalsSection";
import { InvestmentGrowthCard } from "./parts/finance/InvestmentGrowthCard";
import { QuickTransferCard } from "./parts/finance/QuickTransferCard";
import { TotalBalanceCard } from "./parts/finance/TotalBalanceCard";
import { TransactionsCard } from "./parts/finance/TransactionsCard";

/** Dashboard Finance (`dashboard-finance`). */
export default function FinanceScreen() {
  return (
    <div className="space-y-5">
      <FinanceNotice />

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <TotalBalanceCard />
        <div className="xl:col-span-2">
          <FinanceKpiRow />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <FinancialOverviewCard />
        </div>
        <div className="space-y-5">
          <InvestmentGrowthCard />
          <QuickTransferCard />
        </div>
      </div>

      <TransactionsCard />
      <GoalsSection />
    </div>
  );
}
