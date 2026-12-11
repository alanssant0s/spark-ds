import { TONES, TONE_LABEL } from "../tones";
import { BATCH_OPTIONS, CHECKBOX_TOGGLES } from "@/data/forms/elements";
import { ChoiceControl } from "../ChoiceControl";
import { FormCard, FormRow, RowColumn, RowColumns } from "../layout";
import { ToggleButtonGroup } from "../ToggleButtonGroup";

function SubHeading({ children }: { children: string }) {
  return <h5 className="mb-2 mt-5 font-ds-text text-ds-body font-semibold text-ds-ink">{children}</h5>;
}

/** Duas colunas de controles coloridos (3 + 4, como no tema). */
function ToneColumns({ kind, idPrefix }: { kind: "checkbox" | "radio" | "switch"; idPrefix: string }) {
  const half = Math.ceil(TONES.length / 2);
  const columns = [TONES.slice(0, half), TONES.slice(half)];
  return (
    <div className="col-span-1 flex flex-wrap gap-9 lg:col-span-2">
      {columns.map((tones, index) => (
        <div key={index} className="space-y-3">
          {tones.map((tone) => (
            <ChoiceControl
              key={tone}
              kind={kind}
              tone={tone}
              id={`${idPrefix}-${tone}`}
              label={TONE_LABEL[tone]}
              defaultChecked
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function CheckboxesRow() {
  return (
    <FormRow label="Checkboxes" controlClassName="space-y-3">
      <ChoiceControl id="checkDefault" label="Default Checkbox" />
      <ChoiceControl id="checkLight" label="Light Checkbox" light />
      <div className="flex items-center gap-x-4">
        <ChoiceControl id="checkInline1" label="Inline 1" defaultChecked />
        <ChoiceControl id="checkInline2" label="Inline 2" />
      </div>
      <ChoiceControl id="checkIndeterminate" label="Disabled indeterminate checkbox" indeterminate disabled />
      <ChoiceControl id="checkCheckedDisabled" label="Disabled checked checkbox" defaultChecked disabled />
      <SubHeading>Sizes</SubHeading>
      <ChoiceControl id="checkSize1" label="I'm 16px Checkbox" size="lg" defaultChecked />
      <ChoiceControl id="checkSize2" label="I'm 20px Checkbox" size="xl" tone="secondary" defaultChecked />
    </FormRow>
  );
}

function SwitchesRow() {
  return (
    <FormRow label="Switches" controlClassName="space-y-3">
      <ChoiceControl kind="switch" id="switch1" label="Enabled Switch" defaultChecked />
      <ChoiceControl kind="switch" id="switch2" label="Disabled Switch" labelClassName="text-ds-ink-muted-48" disabled />
      <SubHeading>Sizes</SubHeading>
      <ChoiceControl kind="switch" id="checkboxSize16" label="I'm 16px Switch" defaultChecked />
      <ChoiceControl kind="switch" id="checkboxSize20" label="I'm 20px Switch" size="xl" tone="secondary" defaultChecked />
    </FormRow>
  );
}

function RadiosRow() {
  return (
    <FormRow label="Radios" controlClassName="space-y-3">
      <ChoiceControl kind="radio" name="gridRadio" id="radio1" label="Option 1" defaultChecked />
      <ChoiceControl kind="radio" name="gridRadio" id="radio2" label="Option 2" />
      <div className="flex gap-x-4">
        <ChoiceControl kind="radio" name="inlineRadioOptions" id="inlineRadio1" label="Inline 1" defaultChecked />
        <ChoiceControl kind="radio" name="inlineRadioOptions" id="inlineRadio2" label="Inline 2" />
      </div>
      <ChoiceControl
        kind="radio"
        name="disabledRadioOptions"
        id="inlineRadio3"
        label="Disabled Checked Radio"
        labelClassName="text-ds-ink-muted-48"
        defaultChecked
        disabled
      />
      <SubHeading>Sizes</SubHeading>
      <div className="flex items-center gap-x-4">
        <ChoiceControl kind="radio" size="lg" name="paymentMethod" id="radioCash" label="Cash" defaultChecked />
        <ChoiceControl kind="radio" size="lg" name="paymentMethod" id="radioCard" label="Card" />
      </div>
      <div className="mt-2 flex items-center gap-x-4">
        <ChoiceControl kind="radio" size="xl" name="deliveryOption" id="radioPickup" label="Pickup" defaultChecked />
        <ChoiceControl kind="radio" size="xl" name="deliveryOption" id="radioHome" label="Home Delivery" />
      </div>
    </FormRow>
  );
}

function ReverseRow() {
  return (
    <FormRow label="Reverse" controlClassName="w-full space-y-3 lg:w-1/2">
      <ChoiceControl id="reverseCheck1" label="Reverse checkbox" reverse defaultChecked />
      <ChoiceControl kind="radio" id="reverseCheck2" name="reverseRadio" label="Disabled reverse radio" reverse disabled />
      <ChoiceControl kind="switch" id="switchCheckReverse" label="Reverse switch checkbox input" reverse defaultChecked />
    </FormRow>
  );
}

/** Cartão "Checks, Radios and Switches". */
export function ChoicesCard() {
  return (
    <FormCard title="Checks, Radios and Switches">
      <RowColumns>
        <RowColumn>
          <CheckboxesRow />
          <SwitchesRow />
          <FormRow label="Colored Checkboxes" controlClassName="col-span-1">
            <ToneColumns kind="checkbox" idPrefix="checkTone" />
          </FormRow>
          <FormRow label="Colored Switches">
            <ToneColumns kind="switch" idPrefix="switchTone" />
          </FormRow>
        </RowColumn>
        <RowColumn>
          <RadiosRow />
          <ReverseRow />
          <FormRow label="Colored Radios">
            <ToneColumns kind="radio" idPrefix="radioTone" />
          </FormRow>
          <FormRow label="Checkbox Toggle" controlClassName="space-y-3">
            <ToggleButtonGroup
              type="checkbox"
              tone="primary"
              options={[{ value: "single", label: "Single Toggle" }]}
            />
            <div>
              <ToggleButtonGroup type="checkbox" tone="primary" options={CHECKBOX_TOGGLES} />
            </div>
          </FormRow>
          <FormRow label="Radio Toggle">
            <ToggleButtonGroup
              type="radio"
              tone="secondary"
              name="radiotoggle"
              options={BATCH_OPTIONS}
              defaultChecked={["left"]}
            />
          </FormRow>
        </RowColumn>
      </RowColumns>
    </FormCard>
  );
}
