import { useId } from "react";
import { FLOATING_SELECT_PLACEHOLDER, GENDER_OPTIONS, STATE_OPTIONS } from "@/data/forms/layout";
import { FloatingInput, FloatingSelect, FloatingTextarea } from "../FloatingField";
import { FormCard } from "../layout";
import { ToneButton } from "../ToneButton";

/** Cartão "Floating Labels" da página Layouts (rótulos no topo do campo). */
export function FloatingLabelsCard() {
  const ids = {
    username: useId(),
    fullName: useId(),
    phone: useId(),
    birth: useId(),
    gender: useId(),
    street: useId(),
    state: useId(),
    website: useId(),
    bio: useId(),
  };
  return (
    <FormCard title="Floating Labels">
      <form onSubmit={(event) => event.preventDefault()}>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          <FloatingInput variant="top" id={ids.username} label="Username" className="md:col-span-3" />
          <FloatingInput variant="top" id={ids.fullName} label="Full Name" className="md:col-span-3" />
          <FloatingInput variant="top" id={ids.phone} label="Phone Number" className="md:col-span-2" />
          <FloatingInput variant="top" id={ids.birth} type="date" label="Date of Birth" className="md:col-span-2" />
          <FloatingSelect variant="top" id={ids.gender} label="Gender" className="md:col-span-2">
            <option>{FLOATING_SELECT_PLACEHOLDER}</option>
            {GENDER_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FloatingSelect>
          <FloatingInput variant="top" id={ids.street} label="Street Address" className="md:col-span-4" />
          <FloatingSelect variant="top" id={ids.state} label="State" className="md:col-span-2">
            <option>{FLOATING_SELECT_PLACEHOLDER}</option>
            {STATE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </FloatingSelect>
          <FloatingInput variant="top" id={ids.website} label="Website (optional)" className="md:col-span-3" />
          <FloatingTextarea
            variant="top"
            id={ids.bio}
            label="Short Bio"
            className="md:col-span-3 [&_textarea]:h-25"
          />
          <div className="md:col-span-6">
            <ToneButton tone="success" type="submit">
              <strong>Create Account</strong>
            </ToneButton>
          </div>
        </div>
      </form>
    </FormCard>
  );
}
