import { useState } from "react";
import { Icon } from "@/components/Icon";
import { DEFAULT_COLOR, RANGE_INITIAL_VALUE } from "@/data/forms/elements";
import { FormCard, FormRow, RowColumn, RowColumns } from "../layout";
import { InputField } from "../InputField";
import { RangeInput } from "../RangeInput";

const COLOR_INPUT_CLASS =
  "h-9.25! cursor-pointer rounded-ds-xs! border border-solid border-ds-hairline bg-ds-canvas p-1";

/** Botão "olho" colado ao campo de senha. */
function PasswordToggle({ visible, onToggle }: { visible: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-label={visible ? "Hide password" : "Show password"}
      aria-pressed={visible}
      onClick={onToggle}
      className="flex h-9.25 w-10 -me-2 items-center justify-center rounded-e-ds-xs border border-solid border-ds-hairline bg-ds-canvas-parchment text-ds-ink focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
    >
      <Icon name={visible ? "tabler:eye-off" : "tabler:eye"} className="size-3.5" />
    </button>
  );
}

/** Cartão "Input Types": tipos nativos de input. */
export function InputTypesCard() {
  const [showPassword, setShowPassword] = useState(false);
  const [range, setRange] = useState(RANGE_INITIAL_VALUE);
  return (
    <FormCard title="Input Types">
      <RowColumns>
        <RowColumn>
          <FormRow label="Email" htmlFor="example-email">
            <InputField id="example-email" type="email" placeholder="Email" />
          </FormRow>
          <FormRow label="Show/Hide Password" htmlFor="password">
            <InputField
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              flatEnd
              trailing={<PasswordToggle visible={showPassword} onToggle={() => setShowPassword((value) => !value)} />}
            />
          </FormRow>
          <FormRow label="Time" htmlFor="example-time">
            <InputField id="example-time" type="time" />
          </FormRow>
          <FormRow label="Number" htmlFor="example-number">
            <InputField id="example-number" type="number" name="number" />
          </FormRow>
          <FormRow label="Range" htmlFor="example-range">
            <RangeInput
              id="example-range"
              min={0}
              max={100}
              value={range}
              onChange={(event) => setRange(Number(event.target.value))}
            />
          </FormRow>
        </RowColumn>
        <RowColumn>
          <FormRow label="Password" htmlFor="example-password">
            <InputField id="example-password" type="password" defaultValue="password" />
          </FormRow>
          <FormRow label="Month" htmlFor="example-month">
            <InputField id="example-month" type="month" />
          </FormRow>
          <FormRow label="Week" htmlFor="example-week">
            <InputField id="example-week" type="week" name="week" />
          </FormRow>
          <FormRow label="Color" htmlFor="example-color">
            <InputField id="example-color" type="color" defaultValue={DEFAULT_COLOR} controlClassName={COLOR_INPUT_CLASS} />
          </FormRow>
        </RowColumn>
      </RowColumns>
    </FormCard>
  );
}
