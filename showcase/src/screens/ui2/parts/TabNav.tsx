import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { TabDisplay, TabItemData, TabVariant } from "@/data/ui2/tabs";
import { toneBorderColor, toneHoverText, toneText, toneSolid, type Tone } from "./tones";

const BASE =
  "inline-flex cursor-pointer items-center justify-center gap-1.5 px-4 py-2 font-ds-text text-ds-body font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ds-primary-focus disabled:pointer-events-none disabled:opacity-50";

/** Abas "levantadas": a ativa ganha borda e abre a linha de baixo. */
function liftedClass(active: boolean, tone: Tone): string {
  return active
    ? cn("rounded-t-ds-xs border border-ds-hairline border-b-transparent bg-ds-canvas", toneText[tone])
    : cn("rounded-t-ds-xs border border-transparent border-b-ds-hairline text-ds-ink", toneHoverText[tone]);
}

function pillClass(active: boolean, tone: Tone): string {
  return active
    ? cn("w-full justify-start rounded-ds-xs", toneSolid[tone])
    : cn("w-full justify-start rounded-ds-xs text-ds-ink", toneHoverText[tone]);
}

/** Linha sublinhada; `-mb-px` sobrepõe a borda da barra. */
function underlineClass(active: boolean, tone: Tone): string {
  return active
    ? cn("-mb-px border-b border-solid", toneBorderColor[tone], toneText[tone])
    : cn("-mb-px border-b border-transparent text-ds-ink", toneHoverText[tone]);
}

const variantClass: Record<TabVariant, (active: boolean, tone: Tone) => string> = {
  lifted: liftedClass,
  pill: pillClass,
  underline: underlineClass,
};

const navClass: Record<TabVariant, string> = {
  lifted: "flex flex-wrap",
  pill: "flex flex-col gap-0.5",
  underline: "flex flex-wrap border-b border-ds-hairline",
};

function TabLabel({ item, display }: { item: TabItemData; display: TabDisplay }) {
  const icon = item.icon ? <Icon name={item.icon} className="size-5 shrink-0" /> : null;
  const label = <span>{item.label}</span>;
  switch (display) {
    case "icon":
      return icon ?? label;
    case "icon-label-md":
      return (
        <>
          {icon}
          <span className="hidden md:block">{item.label}</span>
        </>
      );
    case "icon-mobile":
      return (
        <>
          {icon ? <span className="md:hidden">{icon}</span> : null}
          <span className="hidden md:block">{item.label}</span>
        </>
      );
    default:
      return label;
  }
}

export type TabNavProps = {
  items: readonly TabItemData[];
  activeId: string;
  onSelect: (id: string) => void;
  variant: TabVariant;
  tone?: Tone;
  display?: TabDisplay;
  /** Abas ocupam toda a largura disponível (a partir de `md`). */
  justified?: boolean;
  orientation?: "horizontal" | "vertical";
  idPrefix: string;
  className?: string;
};

export const tabId = (prefix: string, id: string): string => `${prefix}-tab-${id}`;
export const panelId = (prefix: string, id: string): string => `${prefix}-panel-${id}`;

/** Lista de abas acessível (`tablist`) com quatro aparências do Spark. */
export function TabNav({
  items,
  activeId,
  onSelect,
  variant,
  tone = "primary",
  display = "label",
  justified = false,
  orientation = variant === "pill" ? "vertical" : "horizontal",
  idPrefix,
  className,
}: TabNavProps) {
  return (
    <div role="tablist" aria-orientation={orientation} className={cn(navClass[variant], className)}>
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={tabId(idPrefix, item.id)}
            aria-selected={active}
            aria-controls={panelId(idPrefix, item.id)}
            aria-label={display === "icon" ? item.label : undefined}
            tabIndex={active ? 0 : -1}
            disabled={item.disabled}
            onClick={() => onSelect(item.id)}
            className={cn(BASE, justified && "md:flex-1", variantClass[variant](active, tone))}
          >
            <TabLabel item={item} display={display} />
          </button>
        );
      })}
    </div>
  );
}

