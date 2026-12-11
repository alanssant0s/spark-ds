import { useState } from "react";
import { TextField } from "@ds";
import { PAYMENT_METHOD_LOGOS, paymentLogoSrc } from "@/data/ecommerce/images";
import { PAYMENT_METHODS, type PaymentMethodId } from "@/data/ecommerce/checkout";
import { ChoiceCard } from "../ChoiceCard";
import { StepHeading } from "./StepHeading";

function CardFields() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-ds-caption text-ds-ink">
        Enjoy an extra <strong className="text-ds-success">10% discount</strong> when you pay with your <strong>Credit Card</strong>.
      </p>
      <TextField label="Card Number" placeholder="xxxx xxxx xxxx xxxx" />
      <TextField label="Name on card" placeholder="Full name" />
      <div className="grid grid-cols-2 gap-4">
        <TextField label="Expiry date" placeholder="MM/YY" />
        <TextField label="CVV code" placeholder="xxx" />
      </div>
    </div>
  );
}

export function PaymentStep() {
  const [method, setMethod] = useState<PaymentMethodId>("card");
  return (
    <>
      <StepHeading title="Payment Method" description="Select your preferred payment method to complete your purchase securely." />
      <div className="flex flex-col gap-3">
        {PAYMENT_METHODS.map((item) => (
          <ChoiceCard
            key={item.id}
            name="payment-method"
            value={item.id}
            selected={method === item.id}
            onSelect={(value) => setMethod(value as PaymentMethodId)}
            title={item.title}
            aside={PAYMENT_METHOD_LOGOS[item.id].map((logo) => (
              <img key={logo.file} src={paymentLogoSrc(logo.file)} alt="" className={logo.sizeClass} />
            ))}
            description={item.description}
          >
            {item.id === "card" ? <CardFields /> : null}
          </ChoiceCard>
        ))}
      </div>
    </>
  );
}
