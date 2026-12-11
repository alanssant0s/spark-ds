import { useState } from "react";
import {
  COLOR_EXAMPLE_TITLE,
  COLOR_ROWS,
  DATE_PICKER_ROWS,
  DATE_RANGE_INTRO_TITLE,
  DATE_RANGE_ROWS,
  FLATPICKR_INTRO,
  INLINE_DATE_INITIAL,
  INLINE_DATE_ROW,
  TIME_PICKER_ROWS,
} from "@/data/forms/pickers";
import { DocText } from "../DocText";
import { CardSection, DocRow, DocRows, FormCard } from "../layout";
import { CalendarPanel } from "./CalendarPanel";
import { ColorSwatchField } from "./ColorSwatchField";
import { DatePickerField } from "./DatePickerField";
import { DateRangeField } from "./DateRangeField";
import { InlineTimePicker, TimePickerField } from "./TimePickerField";

function InlineCalendar() {
  const [dates, setDates] = useState<Date[]>([INLINE_DATE_INITIAL]);
  return <CalendarPanel mode="single" selected={dates} onSelect={setDates} initialView={INLINE_DATE_INITIAL} />;
}

/** Cartão "Flatpickr": seções Datepicker e Timepicker. */
export function FlatpickrCard() {
  return (
    <FormCard title="Flatpickr" description={FLATPICKR_INTRO} flush>
      <CardSection title="Datepicker">
        <DocRows>
          {DATE_PICKER_ROWS.map((row) => (
            <DocRow key={row.id} title={row.title} description={<DocText segments={row.description} />}>
              <DatePickerField spec={row} />
            </DocRow>
          ))}
          <DocRow title={INLINE_DATE_ROW.title} description={<DocText segments={INLINE_DATE_ROW.description} />}>
            <InlineCalendar />
          </DocRow>
        </DocRows>
      </CardSection>
      <CardSection title="Timepicker" bordered>
        <DocRows>
          {TIME_PICKER_ROWS.map((row) => (
            <DocRow key={row.id} title={row.title} description={<DocText segments={row.description} />}>
              {row.inline ? <InlineTimePicker spec={row} /> : <TimePickerField spec={row} />}
            </DocRow>
          ))}
        </DocRows>
      </CardSection>
    </FormCard>
  );
}

export function DateRangeCard() {
  return (
    <FormCard title={DATE_RANGE_INTRO_TITLE}>
      <DocRows>
        {DATE_RANGE_ROWS.map((row) => (
          <DocRow key={row.id} title={row.title} description={<DocText segments={row.description} />}>
            <DateRangeField kind={row.id} label={row.title} />
          </DocRow>
        ))}
      </DocRows>
    </FormCard>
  );
}

export function ColorpickerCard() {
  return (
    <FormCard title="Colorpicker" flush>
      <CardSection title={COLOR_EXAMPLE_TITLE}>
        <DocRows>
          {COLOR_ROWS.map((row) => (
            <DocRow key={row.id} title={row.title} description={<DocText segments={row.description} />}>
              <ColorSwatchField label={row.title} initial={row.initial} />
            </DocRow>
          ))}
        </DocRows>
      </CardSection>
    </FormCard>
  );
}
