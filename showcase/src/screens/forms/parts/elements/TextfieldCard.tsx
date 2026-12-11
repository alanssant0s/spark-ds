import { useState } from "react";
import { TextArea } from "@ds";
import { Icon } from "@/components/Icon";
import { DISCOUNT_OPTIONS, MULTI_SELECT_VALUES, SELECT_MENU_OPTIONS } from "@/data/forms/elements";
import { FormCard, FormRow, RowColumn, RowColumns, FieldLabel } from "../layout";
import { FloatingInput } from "../FloatingField";
import { InputField } from "../InputField";
import { SelectField } from "../SelectField";
import { CONTROL_SHAPE_CLASS } from "../fieldStyles";

const TEXTAREA_ROWS = 5;
const TEXTAREA_CLASS = `${CONTROL_SHAPE_CLASS} px-3! py-2!`;

/** Select nativo múltiplo ("Multiple Select"). */
function MultipleSelect({ id }: { id: string }) {
  return (
    <select
      id={id}
      multiple
      className="block h-27.5 w-full rounded-ds-xs border border-solid border-ds-hairline bg-ds-canvas px-3 font-ds-text text-ds-body text-ds-ink outline-none focus-visible:border-ds-ink-muted-48"
      defaultValue={[]}
    >
      {MULTI_SELECT_VALUES.map((value) => (
        <option key={value} value={value}>
          {value}
        </option>
      ))}
    </select>
  );
}

/** Cartão "Input Textfield Type": duas colunas de campos básicos. */
export function TextfieldCard() {
  const [discount, setDiscount] = useState("");
  return (
    <FormCard title="Input Textfield Type">
      <RowColumns>
        <RowColumn>
          <FormRow label="Simple Input" htmlFor="simpleinput">
            <InputField id="simpleinput" type="text" />
          </FormRow>
          <FormRow label="Floating Input">
            <FloatingInput id="floatingInput" label="Name" type="text" />
          </FormRow>
          <FormRow label="Valid Input" htmlFor="validInput">
            <InputField id="validInput" type="text" tone="success" required />
          </FormRow>
          <FormRow label="Rounded Input" htmlFor="example-rounded">
            <InputField id="example-rounded" type="text" placeholder="Rounded Input" pill />
          </FormRow>
          <FormRow label="Text area" htmlFor="example-textarea">
            <TextArea id="example-textarea" rows={TEXTAREA_ROWS} className={TEXTAREA_CLASS} />
          </FormRow>
          <FormRow label="Disabled" htmlFor="example-disable">
            <InputField id="example-disable" type="text" defaultValue="Disabled value" disabled />
          </FormRow>
          <FormRow label="Helping text" htmlFor="example-helping">
            <InputField id="example-helping" type="text" placeholder="Helping text" />
            <small className="mt-1 block font-ds-text text-xs text-ds-ink-muted-48">
              A block of help text that breaks onto a new line and may extend beyond one line.
            </small>
          </FormRow>
          <FormRow label="Select with Icon" htmlFor="discount">
            <div className="relative">
              <Icon
                name="tabler:discount"
                className="pointer-events-none absolute left-3 top-1/2 z-[1] size-4.5 -translate-y-1/2 text-ds-ink-muted-48"
              />
              <SelectField
                id="discount"
                options={[...DISCOUNT_OPTIONS]}
                placeholder="Choose Discount"
                value={discount}
                onValueChange={setDiscount}
                controlClassName="pl-10!"
              />
            </div>
          </FormRow>
        </RowColumn>
        <RowColumn>
          <FormRow label="Label Input">
            <FieldLabel htmlFor="labelInputInput1" className="mb-1.5 text-ds-caption">
              Label Input
            </FieldLabel>
            <InputField id="labelInputInput1" type="email" placeholder="name@example.com" />
          </FormRow>
          <FormRow label="Search Style" htmlFor="SearchInput">
            <InputField
              id="SearchInput"
              type="search"
              placeholder="Search for something..."
              leading={<Icon name="tabler:search" className="size-4.5" />}
            />
          </FormRow>
          <FormRow label="Invalid Input" htmlFor="inValidationInput">
            <InputField id="inValidationInput" type="text" tone="danger" required />
          </FormRow>
          <FormRow label="Placeholder" htmlFor="example-placeholder">
            <InputField id="example-placeholder" type="text" placeholder="placeholder" />
          </FormRow>
          <FormRow label="Readonly" htmlFor="example-readonly">
            <InputField
              id="example-readonly"
              type="text"
              defaultValue="Readonly value"
              readOnly
              controlClassName="cursor-not-allowed"
            />
          </FormRow>
          <FormRow label="Static control" htmlFor="example-static">
            <InputField id="example-static" type="text" defaultValue="email@example.com" readOnly plain />
          </FormRow>
          <FormRow label="Default Select">
            <SelectField
              aria-label="Default Select"
              options={[...SELECT_MENU_OPTIONS]}
              placeholder="Open this select menu"
            />
          </FormRow>
          <FormRow label="Multiple Select" htmlFor="example-multiselect">
            <MultipleSelect id="example-multiselect" />
          </FormRow>
        </RowColumn>
      </RowColumns>
    </FormCard>
  );
}
