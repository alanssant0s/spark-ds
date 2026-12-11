import { cn } from "@ds/lib/cn";
import {
  COLOR_BACKGROUND_ROWS,
  DARK_OPACITY_ROWS,
  OPACITY_BUTTONS,
  PRIMARY_OPACITY_ROWS,
  TEXT_OPACITY_ROWS,
  UTILITY_COPY,
  type SwatchRow,
} from "@/data/ui2/utilities";
import { toneBg } from "./tones";
import { UiCard } from "./UiCard";

const BLOCK = "p-3 font-ds-text text-ds-body";

function OpacityStack({ rows, className }: { rows: readonly SwatchRow[]; className?: string }) {
  return (
    <div className={className}>
      {rows.map(({ key, label, className: rowClass }) => (
        <div key={key} className={cn(BLOCK, rowClass)}>
          {label}
        </div>
      ))}
    </div>
  );
}

export function ColorBackgroundCard() {
  return (
    <UiCard title="Color & Background" description={UTILITY_COPY.colorBackground}>
      <div className="flex flex-col gap-y-2">
        {COLOR_BACKGROUND_ROWS.map(({ tone, label }) => (
          <div
            key={tone}
            className={cn(BLOCK, tone === "light" ? "bg-ds-hairline text-ds-ink-muted-80" : cn(toneBg[tone], "text-ds-on-primary"))}
          >
            {label}
          </div>
        ))}
      </div>
    </UiCard>
  );
}

export function BackgroundOpacityCard() {
  return (
    <UiCard title="Background Opacity" description={UTILITY_COPY.backgroundOpacity}>
      <div className="flex flex-col">
        <OpacityStack rows={PRIMARY_OPACITY_ROWS} />
        <OpacityStack rows={DARK_OPACITY_ROWS} className="mt-7.5" />
      </div>
    </UiCard>
  );
}

export function TextOpacityCard() {
  return (
    <UiCard title="Text Opacity Color" description={UTILITY_COPY.textOpacity}>
      {TEXT_OPACITY_ROWS.map(({ key, label, className }) => (
        <div key={key} className={cn("font-ds-text text-ds-body", className)}>
          {label}
        </div>
      ))}
    </UiCard>
  );
}

export function OpacityCard() {
  return (
    <UiCard title="Opacity" description={UTILITY_COPY.opacity}>
      <div className="flex items-center gap-x-3">
        {OPACITY_BUTTONS.map(({ key, label, className }) => (
          <div
            key={key}
            className={cn(
              "flex items-center justify-center rounded-ds-xs border border-ds-primary bg-ds-primary p-3 font-ds-text text-ds-body font-bold text-ds-on-primary",
              className,
            )}
          >
            {label}
          </div>
        ))}
      </div>
    </UiCard>
  );
}
