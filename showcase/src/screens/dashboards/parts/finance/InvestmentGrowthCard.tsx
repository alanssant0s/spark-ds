import { Button } from "@ds";
import { PromoBanner } from "../PromoBanner";

/** Banner "Investment Growth" em degradê secundário. */
export function InvestmentGrowthCard() {
  return (
    <PromoBanner title="Investment Growth" text="Track performance and see where your money is heading." tone="secondary">
      <Button size="sm" className="rounded-full bg-ds-info hover:bg-ds-info">
        View Portfolio
      </Button>
    </PromoBanner>
  );
}
