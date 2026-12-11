import { Button } from "@ds";
import { Icon } from "@/components/Icon";
import { PROMO_BANNERS } from "@/data/dashboards/widgetsMixed";
import { PromoBanner } from "../PromoBanner";

/** Três banners em degradê com ações translúcidas. */
export function PromoBannerRow() {
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
      {PROMO_BANNERS.map((banner) => (
        <PromoBanner key={banner.id} title={banner.title} text={banner.text} tone={banner.tone}>
          <div className="flex gap-2.5">
            {banner.actions.map((action) => (
              <Button
                key={action.icon}
                size="sm"
                aria-label={action.label ?? action.icon.replace("tabler:", "")}
                className="border border-white/40 bg-white/10 hover:bg-white/20"
              >
                <Icon name={action.icon} />
                {action.label}
              </Button>
            ))}
          </div>
        </PromoBanner>
      ))}
    </div>
  );
}
