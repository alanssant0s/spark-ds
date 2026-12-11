import { Icon } from "@/components/Icon";
import { INPUTMASK_INTRO, MASK_ROWS, maskDescription } from "@/data/forms/inputMasks";
import { TOUCHSPIN_BADGE, TOUCHSPIN_ROWS, VERTICAL_SPINS, type TouchspinRowSpec } from "@/data/forms/touchspin";
import {
  TYPEAHEAD_INTRO,
  TYPEAHEAD_LINK_LABEL,
  TYPEAHEAD_LINK_URL,
  TYPEAHEAD_ROWS,
} from "@/data/forms/typeahead";
import { DocText } from "../DocText";
import { CardSection, DocRow, DocRows, FormCard } from "../layout";
import { MaskedInput } from "./MaskedInput";
import { Touchspin, VerticalTouchspin } from "./Touchspin";
import { TypeaheadField } from "./TypeaheadField";

export function InputMaskCard() {
  return (
    <FormCard title="Form Inputmask" description={INPUTMASK_INTRO}>
      <DocRows>
        {MASK_ROWS.map((row) => (
          <DocRow key={row.id} title={row.title} description={<DocText segments={maskDescription(row)} />}>
            <MaskedInput format={row.format} reverse={row.reverse} label={row.title} />
          </DocRow>
        ))}
      </DocRows>
    </FormCard>
  );
}

export function TypeaheadCard() {
  return (
    <FormCard title="Typeahead" flush>
      <CardSection className="pb-0">
        <p className="mb-3 font-ds-text text-ds-body text-ds-ink-muted-48">{TYPEAHEAD_INTRO}</p>
        <a
          href={TYPEAHEAD_LINK_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-ds-text text-ds-body font-semibold text-ds-primary"
        >
          {TYPEAHEAD_LINK_LABEL}
          <Icon name="tabler:chevron-right" className="size-4" />
        </a>
      </CardSection>
      <CardSection>
        <DocRows>
          {TYPEAHEAD_ROWS.map((row) => (
            <DocRow key={row.id} title={row.title}>
              <TypeaheadField row={row.id} placeholder={row.placeholder} label={row.title} />
            </DocRow>
          ))}
        </DocRows>
      </CardSection>
    </FormCard>
  );
}

function TouchspinRowControl({ row }: { row: TouchspinRowSpec }) {
  if (row.kind === "vertical") {
    return (
      <div className="flex flex-col gap-2">
        {VERTICAL_SPINS.map((spec, index) => (
          <VerticalTouchspin key={index} spec={spec} label={`${row.title} ${index + 1}`} />
        ))}
      </div>
    );
  }
  if (row.kind === "state") {
    return (
      <Touchspin
        spec={{ layout: "split", tone: "light", appearance: "solid" }}
        label={row.title}
        readOnly={row.state === "readonly"}
        disabled={row.state === "disabled"}
      />
    );
  }
  return (
    <div className={row.gap === "md" ? "flex flex-col gap-3" : "flex flex-col gap-2"}>
      {row.spins.map((spin, index) => (
        <Touchspin key={index} spec={spin} label={`${row.title} ${index + 1}`} />
      ))}
    </div>
  );
}

export function TouchspinCard() {
  return (
    <FormCard
      title="Input Touchspin"
      actions={
        <span className="rounded-ds-xs bg-ds-success-soft px-2 py-0.5 font-ds-text text-ds-micro-legal text-ds-success">
          {TOUCHSPIN_BADGE}
        </span>
      }
    >
      <DocRows>
        {TOUCHSPIN_ROWS.map((row) => (
          <DocRow key={row.id} title={row.title}>
            <TouchspinRowControl row={row} />
          </DocRow>
        ))}
      </DocRows>
    </FormCard>
  );
}
