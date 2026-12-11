import { ChoiceControl } from "../ChoiceControl";
import { FieldFeedback } from "../FieldFeedback";
import { InputField } from "../InputField";
import { InputGroup, InputGroupText } from "../InputGroup";
import { FormCard } from "../layout";
import { SelectField } from "../SelectField";
import { ToneButton } from "../ToneButton";
import { useFormValidation } from "../useFormValidation";
import { ValidationField, toneOf } from "./ValidationField";
import {
  CUSTOM_STATE_OPTIONS,
  CUSTOM_VALIDATION_INITIAL,
  CUSTOM_VALIDATION_RULES,
  type AddressField,
} from "@/data/forms/validation";

const FORM_GRID_CLASS = "grid grid-cols-1 gap-5 md:grid-cols-12";

/** "Custom styles Validation": validação do lado do cliente, só marca os campos após enviar. */
export function CustomValidationCard() {
  const form = useFormValidation<AddressField>(CUSTOM_VALIDATION_RULES, CUSTOM_VALIDATION_INITIAL);
  const text = (name: AddressField) => String(form.values[name]);

  return (
    <FormCard title="Custom styles Validation">
      <form noValidate className={FORM_GRID_CLASS} onSubmit={form.handleSubmit}>
        <ValidationField
          className="md:col-span-4"
          label="First Name"
          htmlFor="firstName"
          state={form.stateOf("firstName")}
          validMessage="Looks great!"
          errorMessage={form.errors.firstName}
        >
          {(tone) => (
            <InputField
              id="firstName"
              type="text"
              tone={tone}
              value={text("firstName")}
              onChange={(event) => form.setValue("firstName", event.target.value)}
              required
            />
          )}
        </ValidationField>
        <ValidationField
          className="md:col-span-4"
          label="Last Name"
          htmlFor="lastName"
          state={form.stateOf("lastName")}
          validMessage="Looks great!"
          errorMessage={form.errors.lastName}
        >
          {(tone) => (
            <InputField
              id="lastName"
              type="text"
              tone={tone}
              value={text("lastName")}
              onChange={(event) => form.setValue("lastName", event.target.value)}
              required
            />
          )}
        </ValidationField>
        <ValidationField
          className="md:col-span-4"
          label="Username"
          htmlFor="username"
          state={form.stateOf("username")}
          errorMessage={form.errors.username}
        >
          {(tone) => (
            <InputGroup>
              <InputGroupText side="start">@</InputGroupText>
              <InputField
                id="username"
                type="text"
                placeholder="johndoe123"
                tone={tone}
                flatStart
                className="min-w-0 flex-1"
                value={text("username")}
                onChange={(event) => form.setValue("username", event.target.value)}
                required
              />
            </InputGroup>
          )}
        </ValidationField>
        <ValidationField
          className="md:col-span-6"
          label="City"
          htmlFor="city"
          state={form.stateOf("city")}
          errorMessage={form.errors.city}
        >
          {(tone) => (
            <InputField
              id="city"
              type="text"
              placeholder="San Francisco"
              tone={tone}
              value={text("city")}
              onChange={(event) => form.setValue("city", event.target.value)}
              required
            />
          )}
        </ValidationField>
        <ValidationField
          className="md:col-span-3"
          label="State"
          htmlFor="state"
          state={form.stateOf("state")}
          errorMessage={form.errors.state}
        >
          {(tone) => (
            <SelectField
              id="state"
              options={[...CUSTOM_STATE_OPTIONS]}
              placeholder="Choose..."
              tone={tone}
              value={text("state")}
              onValueChange={(value) => form.setValue("state", value)}
              required
            />
          )}
        </ValidationField>
        <ValidationField
          className="md:col-span-3"
          label="Zip Code"
          htmlFor="zip"
          state={form.stateOf("zip")}
          errorMessage={form.errors.zip}
        >
          {(tone) => (
            <InputField
              id="zip"
              type="text"
              placeholder="94107"
              tone={tone}
              value={text("zip")}
              onChange={(event) => form.setValue("zip", event.target.value)}
              required
            />
          )}
        </ValidationField>
        <div className="md:col-span-12">
          <ChoiceControl
            id="terms"
            label="I agree to the terms and conditions"
            checked={Boolean(form.values.terms)}
            onChange={(event) => form.setValue("terms", event.target.checked)}
            invalid={toneOf(form.stateOf("terms")) === "danger"}
            wrapperClassName="flex-wrap"
          />
          {form.stateOf("terms") === "invalid" ? (
            <FieldFeedback tone="danger" className="mt-2">
              {form.errors.terms}
            </FieldFeedback>
          ) : null}
        </div>
        <div className="md:col-span-12">
          <ToneButton type="submit">Submit Form</ToneButton>
        </div>
      </form>
    </FormCard>
  );
}
