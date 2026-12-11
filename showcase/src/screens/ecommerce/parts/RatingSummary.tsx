import { Icon } from "@/components/Icon";
import { REVIEW_SUMMARY } from "@/data/ecommerce/reviews";
import { ReviewsTrendChart } from "./ReviewsTrendChart";
import { ToneBadge } from "./ToneBadge";

/** Resumo de avaliações: nota média à esquerda e a distribuição por estrelas à direita. */
export function RatingSummary({ withTrend = false, embedded = false }: { withTrend?: boolean; embedded?: boolean }) {
  const half = "col-span-12 lg:col-span-7";
  const other = "col-span-12 lg:col-span-5";
  const summary = (
    <div className="grid grid-cols-12">
      <div className={`${half} flex ${embedded ? "flex-wrap" : ""} items-center gap-7.5 p-7.5`}>
        <img src={`${import.meta.env.BASE_URL}images/ratings.svg`} alt="Ratings" className="h-20" />
        <div className="flex flex-col gap-y-2.5">
          <h3 className="flex items-center gap-2.5 font-ds-text text-xl leading-normal font-bold text-ds-ink">
            {REVIEW_SUMMARY.average}
            <Icon name="tabler:star-filled" className="size-5 text-xl text-ds-warning" />
          </h3>
          <p className="font-ds-text leading-normal text-ds-ink">{REVIEW_SUMMARY.basedOn}</p>
          <h6 className="font-ds-secondary text-xs leading-normal font-medium text-ds-ink-muted-48">{REVIEW_SUMMARY.caption}</h6>
          <div>
            {embedded ? (
              <ToneBadge tone="success" size="sm" className="bg-ds-success! text-ds-on-primary!">{REVIEW_SUMMARY.recent}</ToneBadge>
            ) : (
              <ToneBadge tone="success" size="sm">{REVIEW_SUMMARY.recent}</ToneBadge>
            )}
          </div>
        </div>
      </div>
      <div className={`${other} flex flex-col ${embedded ? "gap-2.5 p-7.5" : "mt-2 gap-2.5 p-5"}`}>
        {REVIEW_SUMMARY.breakdown.map((row) => (
          <div key={row.stars} className={`flex items-center ${embedded ? "gap-2" : "gap-2.5"}`}>
            <p className="min-w-12.5 font-ds-text text-sm leading-normal whitespace-nowrap text-ds-ink">{row.stars} Star</p>
            <div className="h-2 w-full overflow-hidden rounded-full bg-ds-canvas-parchment" role="progressbar" aria-label={`${row.stars} star reviews`} aria-valuenow={row.percent} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full rounded-s-full bg-ds-primary" style={{ width: `${row.percent}%` }} />
            </div>
            <span className="rounded-sm bg-ds-canvas-parchment px-[5.25px] py-[1.575px] font-ds-text text-[10.5px] leading-normal font-semibold text-ds-ink">{row.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
  if (!withTrend) return summary;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2">
      <div className="border-ds-hairline lg:border-e lg:border-dashed">{summary}</div>
      <div className="ps-1.5 pe-6">
        <ReviewsTrendChart />
      </div>
    </div>
  );
}
