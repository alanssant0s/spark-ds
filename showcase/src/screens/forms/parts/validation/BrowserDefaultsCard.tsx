import { ChoiceControl } from "../ChoiceControl";
import { InputField } from "../InputField";
import { InputGroup, InputGroupText } from "../InputGroup";
import { FieldLabel, FormCard } from "../layout";
import { SelectField } from "../SelectField";
import { ToneButton } from "../ToneButton";
import { CUSTOM_STATE_OPTIONS } from "@/data/forms/validation";

/** "Browser Defaults": usa a validação nativa do navegador (sem `noValidate`). */
export function BrowserDefaultsCard() {
  return (
    <FormCard title="Browser Defaults">
      <form onSubmit={(event) => event.preventDefault()}>
        <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div>
            <FieldLabel htmlFor="validationDefault01">First name</FieldLabel>
            <InputField id="validationDefault01" type="text" defaultValue="Mark" required />
          </div>
          <div>
            <FieldLabel htmlFor="validationDefault02">Last name</FieldLabel>
            <InputField id="validationDefault02" type="text" defaultValue="Otto" required />
          </div>
          <div>
            <FieldLabel htmlFor="validationDefaultUsername">Username</FieldLabel>
            <InputGroup>
              <InputGroupText side="start">@</InputGroupText>
              <InputField id="validationDefaultUsername" type="text" required flatStart className="min-w-0 flex-1" />
            </InputGroup>
          </div>
        </div>
        <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-4">
          <div className="md:col-span-2">
            <FieldLabel htmlFor="validationDefault03">City</FieldLabel>
            <InputField id="validationDefault03" type="text" required />
          </div>
          <div>
            <FieldLabel htmlFor="validationDefault04">State</FieldLabel>
            <SelectField
              id="validationDefault04"
              name="state"
              options={[...CUSTOM_STATE_OPTIONS]}
              placeholder="Choose..."
              required
            />
          </div>
          <div>
            <FieldLabel htmlFor="validationDefault05">Zip</FieldLabel>
            <InputField id="validationDefault05" type="text" required />
          </div>
        </div>
        <ChoiceControl id="invalidCheck2" label="Agree to terms and conditions" required />
        <div className="mt-5">
          <ToneButton type="submit">Submit form</ToneButton>
        </div>
      </form>
    </FormCard>
  );
}
