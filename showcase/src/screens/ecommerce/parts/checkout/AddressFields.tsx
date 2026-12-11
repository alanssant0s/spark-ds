import type { ReactNode } from "react";
import { Select, TextArea, TextField } from "@ds";
import { COUNTRIES } from "@/data/ecommerce/countries";

const COUNTRY_OPTIONS = COUNTRIES.map((country) => ({ value: country, label: country }));

const HALF = "md:col-span-3";
const THIRD = "md:col-span-2";
const FULL = "md:col-span-6";

/** Campos de endereço do checkout (grade de 6 colunas do Spark); `children` entram ao final da mesma grade. */
export function AddressFields({ idPrefix, children }: { idPrefix: string; children?: ReactNode }) {
  return (
    <div className="grid gap-x-5 gap-y-5 pb-5 md:grid-cols-6">
      <div className={HALF}>
        <TextField id={`${idPrefix}-first`} label="First Name" placeholder="Enter your first name" />
      </div>
      <div className={HALF}>
        <TextField id={`${idPrefix}-last`} label="Last Name" placeholder="Enter your last name" />
      </div>
      <div className={HALF}>
        <TextField id={`${idPrefix}-email`} label="Email" type="email" required placeholder="Enter your email" />
      </div>
      <div className={HALF}>
        <TextField id={`${idPrefix}-phone`} label="Phone" type="tel" required placeholder="(xx) xxx xxxx xxx" />
      </div>
      <div className={FULL}>
        <TextArea id={`${idPrefix}-address`} label="Address" required rows={2} placeholder="Enter your address" />
      </div>
      <div className={THIRD}>
        <TextField id={`${idPrefix}-city`} label="Town / City" placeholder="Enter your city name" />
      </div>
      <div className={THIRD}>
        <TextField id={`${idPrefix}-state`} label="State" placeholder="Enter your state" />
      </div>
      <div className={THIRD}>
        <TextField id={`${idPrefix}-zip`} label="Zip / Postal Code" placeholder="Enter your zip code" />
      </div>
      <div className={FULL}>
        <Select id={`${idPrefix}-country`} label="Country" placeholder="Select Country" options={COUNTRY_OPTIONS} />
      </div>
      {children}
    </div>
  );
}
