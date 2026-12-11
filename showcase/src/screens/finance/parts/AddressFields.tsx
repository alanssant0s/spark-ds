import { useState } from "react";
import { Select, TextArea, TextField } from "@ds";
import { PHONE_CODE_OPTIONS } from "@/data/finance/invoice-form";
import { LabeledField } from "./LabeledField";

export type AddressFieldsProps = {
  title: string;
  /** Prefixo único para ids/labels (billing, shipping). */
  idPrefix: string;
  defaultPhoneCode: string;
};

/** `!` vence o padding e o raio fixos do `TextArea` do DS (raio 4px, 8px/12px no Spark). */
const ADDRESS_AREA_CLASS = "mb-3 rounded-ds-xs! px-3! py-2! tracking-normal!";

/** Bloco de endereço da fatura: nome, endereço e telefone com código do país (select e input colados, `input-group`). */
export function AddressFields({ title, idPrefix, defaultPhoneCode }: AddressFieldsProps) {
  const [phoneCode, setPhoneCode] = useState(defaultPhoneCode);

  return (
    <LabeledField label={title}>
      <TextField aria-label={`${title} name`} id={`${idPrefix}-name`} placeholder="Name" className="mb-3" />
      <TextArea aria-label={`${title} address`} id={`${idPrefix}-address`} placeholder="Address" rows={3} className={ADDRESS_AREA_CLASS} />
      <div className="flex">
        <Select
          aria-label={`${title} phone code`}
          value={phoneCode}
          options={PHONE_CODE_OPTIONS}
          onValueChange={setPhoneCode}
          className="w-30 shrink-0"
          controlClassName="rounded-r-none!"
        />
        <TextField aria-label={`${title} phone number`} id={`${idPrefix}-phone`} placeholder="Phone Number" className="-ml-px min-w-0 flex-1" controlClassName="rounded-l-none!" />
      </div>
    </LabeledField>
  );
}
