import { useId } from "react";
import { CHECK_ME_OUT_LABEL } from "@/data/forms/layout";
import { ChoiceControl } from "../ChoiceControl";
import { InputField } from "../InputField";
import { FormCard } from "../layout";
import { ToneButton } from "../ToneButton";
import { HorizontalRow, LabeledField, MUTED_CHOICE_LABEL_CLASS } from "./LabeledField";

const preventSubmit = (event: { preventDefault: () => void }) => event.preventDefault();

export function BasicExampleCard() {
  const emailId = useId();
  const passwordId = useId();
  return (
    <FormCard title="Basic Example">
      <form onSubmit={preventSubmit} className="flex flex-col gap-6">
        <LabeledField id={emailId} label="Email address" hint="We'll never share your email with anyone else.">
          <InputField id={emailId} type="email" placeholder="Enter email" required />
        </LabeledField>
        <LabeledField id={passwordId} label="Password">
          <InputField id={passwordId} type="password" placeholder="Password" required />
        </LabeledField>
        <ChoiceControl label={CHECK_ME_OUT_LABEL} labelClassName={MUTED_CHOICE_LABEL_CLASS} />
        <div>
          <ToneButton type="submit">
            <strong>Submit</strong>
          </ToneButton>
        </div>
      </form>
    </FormCard>
  );
}

export function HorizontalFormCard() {
  const emailId = useId();
  const passwordId = useId();
  const repeatId = useId();
  return (
    <FormCard title="Horizontal Form">
      <form onSubmit={preventSubmit} className="flex flex-col gap-6">
        <HorizontalRow columns={4} label="Email" htmlFor={emailId} labelClassName="pt-0.5">
          <InputField id={emailId} type="email" placeholder="Email" required />
        </HorizontalRow>
        <HorizontalRow columns={4} label="Password" htmlFor={passwordId} labelClassName="pt-0.5">
          <InputField id={passwordId} type="password" placeholder="Password" required />
        </HorizontalRow>
        <HorizontalRow columns={4} label="Re Password" htmlFor={repeatId} labelClassName="pt-0.5">
          <InputField id={repeatId} type="password" placeholder="Retype Password" required />
        </HorizontalRow>
        <HorizontalRow columns={4}>
          <ChoiceControl label={CHECK_ME_OUT_LABEL} labelClassName={MUTED_CHOICE_LABEL_CLASS} />
        </HorizontalRow>
        <HorizontalRow columns={4}>
          <ToneButton tone="info" type="submit">
            <strong>Sign in</strong>
          </ToneButton>
        </HorizontalRow>
      </form>
    </FormCard>
  );
}

export function LabelSizingCard() {
  const smallId = useId();
  const defaultId = useId();
  const largeId = useId();
  return (
    <FormCard title="Horizontal Form Label Sizing">
      <form onSubmit={preventSubmit} className="flex flex-col gap-6">
        <HorizontalRow columns={6} label="Email" htmlFor={smallId} labelClassName="mb-2 text-xs">
          <InputField id={smallId} fieldSize="sm" type="email" placeholder="col-form-label-sm" required />
        </HorizontalRow>
        <HorizontalRow columns={6} label="Email" htmlFor={defaultId} labelClassName="pt-0.5">
          <InputField id={defaultId} type="email" placeholder="col-form-label" required />
        </HorizontalRow>
        <HorizontalRow columns={6} label="Email" htmlFor={largeId} labelClassName="mb-2 text-base">
          <InputField id={largeId} fieldSize="lg" type="email" placeholder="col-form-label-lg" required />
        </HorizontalRow>
      </form>
    </FormCard>
  );
}
