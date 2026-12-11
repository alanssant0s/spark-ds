import { useState } from "react";
import { SAVED_ADDRESSES, SHIPPING_METHODS } from "@/data/ecommerce/checkout";
import { ChoiceCard } from "../ChoiceCard";
import { ToneButton } from "../ToneButton";
import { AddressFields } from "./AddressFields";
import { StepHeading } from "./StepHeading";

export function ShippingStep() {
  const [address, setAddress] = useState<string>(SAVED_ADDRESSES[0].id);
  const [method, setMethod] = useState<string>(SHIPPING_METHODS[0].id);
  return (
    <>
      <StepHeading title="Saved Address" description="Provide your address details to receive the order invoice." />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SAVED_ADDRESSES.map((item) => (
          <ChoiceCard
            key={item.id}
            name="saved-address"
            value={item.id}
            selected={address === item.id}
            onSelect={setAddress}
            title={`${item.label} - ${item.name}`}
            description={
              <>
                {item.lines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
                <span className="block">P: {item.phone}</span>
              </>
            }
          />
        ))}
      </div>
      <div className="mt-6">
        <StepHeading title="Add New Address" description="Provide your address details to receive the order invoice." />
        <AddressFields idPrefix="shipping" />
        <ToneButton tone="primary" className="mt-4">Save</ToneButton>
      </div>
      <div className="mt-6">
        <StepHeading title="Shipping Method" description="Choose your preferred shipping method to receive your order on time." />
        <div className="flex flex-col gap-3">
          {SHIPPING_METHODS.map((item) => (
            <ChoiceCard key={item.id} name="shipping-method" value={item.id} selected={method === item.id} onSelect={setMethod} title={item.title} description={item.description} />
          ))}
        </div>
      </div>
    </>
  );
}

