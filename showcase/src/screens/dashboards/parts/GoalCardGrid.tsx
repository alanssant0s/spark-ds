import { Icon } from "@/components/Icon";
import type { GoalCardData } from "@/data/dashboards/types";
import { SOLID_BG } from "./tones";

/** Grade de cartões coloridos "kicker / título / valor" (metas do Finance e dos widgets). */
export function GoalCardGrid({ goals }: { goals: GoalCardData[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3 xl:grid-cols-5">
      {goals.map((goal) => (
        <article key={goal.id} className={`rounded-ds-xs bg-linear-to-b from-white/30 to-white/0 p-5 ${SOLID_BG[goal.tone]}`}>
          <Icon name={goal.icon} className="block text-4xl" />
          <p className="mb-1.25 text-white/75 uppercase">{goal.kicker}</p>
          <h3 className="mb-2.5 font-ds-secondary text-xl leading-normal font-semibold">{goal.title}</h3>
          <h4 className="mb-1.25 font-ds-secondary text-base leading-normal font-medium">{goal.amount}</h4>
        </article>
      ))}
    </div>
  );
}
