import { useState } from "react";
import { Card } from "@ds";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { Company } from "@/data/crm/companies";
import { BrandLogo } from "./BrandLogo";
import { ToneBadge } from "./ToneBadge";
import { PlainLink } from "./PlainLink";

const MAX_STARS = 5;

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <h5 className="font-bold">{value}</h5>
      <small className="text-ds-ink-muted-48">{label}</small>
    </div>
  );
}

/** Cartão de empresa: logo, Follow (alterna), selos, descrição, indicadores, nota e link de perfil. */
export function CompanyCard({ company }: { company: Company }) {
  const [following, setFollowing] = useState(false);

  return (
    <Card>
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="flex items-center gap-4">
          <BrandLogo brand={company.brand} variant="tile" />
          <div>
            <h4 className="mb-1.25 text-lg font-bold">{company.name}</h4>
            <a
              href={`https://${company.website}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-ds-ink-muted-48 hover:text-ds-primary"
            >
              {company.website}
            </a>
          </div>
        </div>
        <button
          type="button"
          aria-pressed={following}
          onClick={() => setFollowing((current) => !current)}
          className={cn(
            "inline-flex cursor-pointer items-center gap-2 h-8 rounded-ds-xs border border-ds-danger px-3 font-ds-text text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus",
            following ? "bg-ds-danger text-white" : "bg-transparent text-ds-danger hover:bg-ds-danger hover:text-white",
          )}
        >
          <Icon name={following ? "tabler:heart-filled" : "tabler:heart"} className="size-4" />
          {following ? "Following" : "Follow"}
        </button>
      </div>
      <div className="mb-5 flex flex-wrap items-center gap-2.5">
        <ToneBadge tone="primary" padding="plain" className="rounded-ds-full px-2.5 py-1.25 font-semibold">
          {company.location}
        </ToneBadge>
        <ToneBadge tone="success" padding="plain" className="rounded-ds-full px-2.5 py-1.25 font-semibold">
          {company.industry}
        </ToneBadge>
        <ToneBadge tone="info" padding="plain" className="rounded-ds-full px-2.5 py-1.25 font-semibold">
          {`Founded: ${company.founded}`}
        </ToneBadge>
      </div>
      <p className="mb-7.5 text-ds-ink-muted-48">{company.description}</p>
      <div className="mb-7.5 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat value={company.employees} label="Employees" />
        <Stat value={company.revenue} label="Revenue" />
        <Stat value={company.ceo} label="CEO" />
        <Stat value={company.ticker.symbol} label={company.ticker.exchange} />
      </div>
      <div className="flex items-center justify-between">
        <span className="flex gap-1 text-ds-warning" role="img" aria-label={`${company.rating} of ${MAX_STARS} stars`}>
          {Array.from({ length: MAX_STARS }, (_, index) => (
            <Icon key={index} name={index < company.rating ? "tabler:star-filled" : "tabler:star"} className="size-4" />
          ))}
        </span>
        <PlainLink className="inline-flex h-8 items-center rounded-ds-xs bg-ds-primary px-3 font-ds-text text-xs text-white hover:text-white hover:opacity-90">
          Visit Company Profile
        </PlainLink>
      </div>
    </Card>
  );
}
