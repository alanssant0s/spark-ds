import { Checkbox, TextArea } from "@ds";
import { AddressFields } from "./AddressFields";
import { StepHeading } from "./StepHeading";

export function BillingStep() {
  return (
    <>
      <StepHeading title="Billing Information" description="Fill the form below in order to send you the order's invoice." />
      <AddressFields idPrefix="billing">
        <div className="md:col-span-6">
          <Checkbox label="Ship to different address ?" />
        </div>
        <div className="md:col-span-6">
          <TextArea label="Order Notes:" rows={3} placeholder="Write some note.." />
        </div>
      </AddressFields>
    </>
  );
}
