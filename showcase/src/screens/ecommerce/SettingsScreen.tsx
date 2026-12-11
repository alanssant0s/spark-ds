import { useState } from "react";
import { Card } from "@ds";
import { Icon } from "@/components/Icon";
import { SETTINGS_SECTIONS } from "@/data/ecommerce/settings";
import { SettingsFieldControl } from "./parts/SettingsFieldControl";
import { ToneButton } from "./parts/ToneButton";

const LAST_INDEX = SETTINGS_SECTIONS.length - 1;

export default function SettingsScreen() {
  const [active, setActive] = useState(0);
  const section = SETTINGS_SECTIONS[active];

  return (
    <Card>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:grid-cols-4">
        <nav aria-label="Settings sections" className="flex flex-col gap-1.5">
          {SETTINGS_SECTIONS.map((item, index) => (
            <button
              key={item.id}
              type="button"
              aria-current={index === active ? "step" : undefined}
              className={`flex w-full cursor-pointer items-center rounded-md px-4 py-2 text-start ${index === active ? "bg-ds-canvas-parchment/50" : "hover:bg-ds-canvas-parchment/50"}`}
              onClick={() => setActive(index)}
            >
              <span aria-hidden className="inline-flex size-9 shrink-0 items-center justify-center rounded bg-ds-canvas-parchment text-ds-ink">
                <Icon name={item.icon} className="size-6" />
              </span>
              <span className="ms-2.5 flex flex-col">
                <span className="mb-0.5 text-sm leading-normal font-semibold text-ds-ink">{item.title}</span>
                <span className="text-xs leading-normal font-semibold text-ds-ink-muted-48">{item.subtitle}</span>
              </span>
            </button>
          ))}
        </nav>
        <form className="border border-dashed border-ds-hairline p-4.5 md:col-span-2 md:p-7.5 lg:col-span-3" onSubmit={(event) => event.preventDefault()}>
          <div className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {section.fields.map((field) => (
              <div key={field.id} className={`flex flex-col ${field.wide ? "lg:col-span-2" : ""}`}>
                <SettingsFieldControl field={field} />
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between">
            <ToneButton type="button" tone="secondary" icon="tabler:arrow-left" disabled={active === 0} onClick={() => setActive(active - 1)}>
              Back
            </ToneButton>
            <ToneButton type="button" tone="primary" iconEnd="tabler:arrow-right" disabled={active === LAST_INDEX} onClick={() => setActive(active + 1)}>
              Next
            </ToneButton>
          </div>
        </form>
      </div>
    </Card>
  );
}
