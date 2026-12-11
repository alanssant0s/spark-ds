import { useId, useState } from "react";
import { FORM_ROW_CITY_OPTIONS, FORM_ROW_SELECT_PLACEHOLDER, CHECK_ME_OUT_LABEL } from "@/data/forms/layout";
import { ChoiceControl } from "../ChoiceControl";
import { InputField } from "../InputField";
import { InputGroup, InputGroupText } from "../InputGroup";
import { FormCard } from "../layout";
import { SelectField } from "../SelectField";
import { ToneButton } from "../ToneButton";
import { LabeledField, MUTED_CHOICE_LABEL_CLASS } from "./LabeledField";

const preventSubmit = (event: { preventDefault: () => void }) => event.preventDefault();

export function InlineFormCard() {
  const staticId = useId();
  const passwordId = useId();
  const nameId = useId();
  const userId = useId();
  return (
    <FormCard title="Inline Form">
      <form onSubmit={preventSubmit} className="mb-5 flex flex-wrap items-center gap-6">
        <input
          id={staticId}
          aria-label="Email"
          readOnly
          value="email@example.com"
          className="bg-transparent px-3 font-ds-text text-ds-body text-ds-ink outline-none focus-visible:outline-2 focus-visible:outline-ds-primary-focus"
        />
        <InputField id={passwordId} aria-label="Password" type="password" placeholder="Password" className="w-45" />
        <ToneButton type="submit">Confirm identity</ToneButton>
      </form>
      <h6 className="mb-3 font-ds-text text-base text-ds-ink">Auto-sizing</h6>
      <form onSubmit={preventSubmit} className="flex flex-wrap items-center gap-4">
        <InputField id={nameId} aria-label="Name" type="text" placeholder="Jane Doe" className="w-45" />
        <InputGroup className="w-auto!">
          <InputGroupText side="start" className="text-ds-caption">
            @
          </InputGroupText>
          <InputField id={userId} aria-label="Username" type="text" placeholder="Username" flatStart className="w-45" />
        </InputGroup>
        <ChoiceControl label={CHECK_ME_OUT_LABEL} labelClassName={MUTED_CHOICE_LABEL_CLASS} />
        <ToneButton type="submit">Submit</ToneButton>
      </form>
    </FormCard>
  );
}

export function FormRowCard() {
  const ids = { email: useId(), password: useId(), address: useId(), address2: useId(), city: useId(), state: useId(), zip: useId() };
  const [state, setState] = useState("");
  return (
    <FormCard title="Form Row">
      <form onSubmit={preventSubmit}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          <LabeledField id={ids.email} label="Email" className="md:col-span-3">
            <InputField id={ids.email} type="email" placeholder="Email" required />
          </LabeledField>
          <LabeledField id={ids.password} label="Password" className="md:col-span-3">
            <InputField id={ids.password} type="password" placeholder="Password" required />
          </LabeledField>
          <LabeledField id={ids.address} label="Address" className="md:col-span-6">
            <InputField id={ids.address} type="text" placeholder="1234 Main St" required />
          </LabeledField>
          <LabeledField id={ids.address2} label="Address 2" className="md:col-span-6">
            <InputField id={ids.address2} type="text" placeholder="Apartment, studio, or floor" required />
          </LabeledField>
          <LabeledField id={ids.city} label="City" className="md:col-span-3">
            <InputField id={ids.city} type="text" required />
          </LabeledField>
          <LabeledField id={ids.state} label="City" className="md:col-span-2">
            <SelectField
              id={ids.state}
              options={FORM_ROW_CITY_OPTIONS.map((option) => ({ ...option }))}
              placeholder={FORM_ROW_SELECT_PLACEHOLDER}
              value={state}
              onValueChange={setState}
            />
          </LabeledField>
          <LabeledField id={ids.zip} label="Zip" className="md:col-span-1">
            <InputField id={ids.zip} type="text" required />
          </LabeledField>
          <div className="md:col-span-6">
            <ChoiceControl label="Check this custom checkbox" wrapperClassName="mb-3" labelClassName={MUTED_CHOICE_LABEL_CLASS} />
            <ToneButton type="submit">
              <strong>Sign in</strong>
            </ToneButton>
          </div>
        </div>
      </form>
    </FormCard>
  );
}
