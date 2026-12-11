import { GOALS } from "@/data/dashboards/finance";
import { GoalCardGrid } from "../GoalCardGrid";

const GOAL_KICKER = "Goal";
const GOAL_ITEMS = GOALS.map((goal) => ({ ...goal, kicker: GOAL_KICKER, amount: goal.target }));

/** "My Targets & Goals": cinco cartões coloridos com meta e valor. */
export function GoalsSection() {
  return (
    <section aria-labelledby="goals-title">
      <div className="mt-2.5 mb-5 flex items-center justify-between">
        <h4 id="goals-title" className="mb-2 font-ds-secondary text-ds-card-title leading-normal font-bold text-ds-ink">
          My Targets &amp; Goals
        </h4>
        <a href="#dashboard-finance" className="font-semibold text-ds-ink underline underline-offset-4">
          See All
        </a>
      </div>
      <GoalCardGrid goals={GOAL_ITEMS} />
    </section>
  );
}
