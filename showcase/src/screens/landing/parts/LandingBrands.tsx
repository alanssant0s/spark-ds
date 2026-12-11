import { useState } from "react";
import {
  Badge,
  Button,
  Chip,
  DS_BRANDS,
  ProgressBar,
  StatCard,
  Switch,
  TextField,
  type DsBrand,
  type DsTheme,
} from "@ds";
import { Icon } from "@/components/Icon";
import { brandAccentStyle } from "../lib";
import { Section, SectionHeading } from "./Section";

const INITIAL_BRAND: DsBrand = "paces";
const SPARKLINE_POINTS = [12, 18, 14, 26, 22, 34, 30, 42];
const PLAN_PROGRESS = 72;

/**
 * Seletor ao vivo: o wrapper recebe `data-ds-brand` / `data-ds-theme`, então só ele troca de marca
 * (o restante da landing continua no Paces).
 */
export function LandingBrands() {
  const [brand, setBrand] = useState<DsBrand>(INITIAL_BRAND);
  const [dark, setDark] = useState(false);
  const [notify, setNotify] = useState(true);

  const current = DS_BRANDS.find((item) => item.id === brand) ?? DS_BRANDS[0];
  const theme: DsTheme = dark ? "dark" : "light";

  return (
    <Section id="brands" className="bg-ds-canvas">
      <SectionHeading
        eyebrow="Multi-brand"
        title={`One system, ${DS_BRANDS.length} identities`}
        description="Pick a brand and watch fonts, colors, radii and shadows change — the components are exactly the same."
      />
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Brand">
        {DS_BRANDS.map((item) => (
          <Chip key={item.id} size="dense" selected={item.id === brand} onClick={() => setBrand(item.id)}>
            {item.label}
          </Chip>
        ))}
      </div>
      <div
        data-ds-brand={brand}
        data-ds-theme={theme}
        style={brandAccentStyle(brand, theme)}
        className="rounded-ds-lg border border-ds-hairline bg-ds-canvas-parchment p-6 font-ds-text text-ds-ink transition-colors md:p-10"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 className="font-ds-display text-2xl font-bold text-ds-ink">{current.label}</h3>
            <p className="mt-1 text-ds-body text-ds-ink-muted-80">{current.blurb}</p>
          </div>
          <Switch checked={dark} onCheckedChange={setDark} label="Dark mode" />
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          <StatCard
            label="Monthly revenue"
            value="$48,290"
            delta="+12.4%"
            deltaTone="up"
            icon={<Icon name="tabler:currency-dollar" />}
            sparkline={SPARKLINE_POINTS}
          />
          <div className="rounded-ds-lg border border-ds-hairline bg-ds-canvas p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-ds-body font-semibold text-ds-ink">Plan usage</span>
              <Badge tone="success">Healthy</Badge>
            </div>
            <ProgressBar value={PLAN_PROGRESS} label="Plan usage" />
            <p className="mt-3 text-ds-caption text-ds-ink-muted-80">{PLAN_PROGRESS}% of your monthly quota</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Badge tone="primary">Primary</Badge>
              <Badge tone="info">Info</Badge>
              <Badge tone="warning">Warning</Badge>
              <Badge tone="danger">Danger</Badge>
            </div>
          </div>
          <div className="rounded-ds-lg border border-ds-hairline bg-ds-canvas p-5">
            <TextField label="Work email" placeholder="you@company.com" />
            <div className="mt-4 flex items-center justify-between">
              <Switch checked={notify} onCheckedChange={setNotify} label="Email me updates" />
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button size="sm">Save</Button>
              <Button size="sm" variant="secondary">
                Cancel
              </Button>
              <Button size="sm" variant="ghost">
                Skip
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
