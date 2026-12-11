import { useId } from "react";
import { cn } from "@ds/lib/cn";
import {
  FORM_DROPDOWN_DESCRIPTION,
  TEXT_DROPDOWN_DESCRIPTION,
  TEXT_DROPDOWN_PARAGRAPHS,
} from "../../../data/ui/dropdowns";
import { CatalogSection } from "./CatalogSection";
import { Icon } from "@/components/Icon";
import { MenuDropdown } from "./MenuDropdown";
import { ToneButton } from "./ToneButton";

const FIELD_CLASS =
  "block w-full rounded-ds-sm border border-ds-hairline bg-ds-canvas px-3 py-1.75 text-sm text-ds-ink placeholder:text-ds-ink-muted-48 focus:border-ds-primary focus:outline-none";

function ToggleLabel({ label }: { label: string }) {
  return (
    <>
      {label}
      <Icon name="tabler:chevron-down" className="text-base" />
    </>
  );
}

/** Cartão "Text": menu com parágrafos livres. */
export function TextDropdownCard() {
  return (
    <CatalogSection title="Text" description={TEXT_DROPDOWN_DESCRIPTION}>
      <MenuDropdown
        panelClassName="w-44 p-4"
        renderToggle={(toggle) => (
          <ToneButton tone="primary" {...toggle}>
            <ToggleLabel label="Text Dropdown" />
          </ToneButton>
        )}
      >
        {TEXT_DROPDOWN_PARAGRAPHS.map((paragraph, index) => (
          <p key={paragraph} className={cn(index < TEXT_DROPDOWN_PARAGRAPHS.length - 1 && "mb-3")}>
            {paragraph}
          </p>
        ))}
      </MenuDropdown>
    </CatalogSection>
  );
}

/** Cartão "Forms": formulário de login dentro do menu. */
export function FormDropdownCard() {
  const emailId = useId();
  const passwordId = useId();
  const rememberId = useId();

  return (
    <CatalogSection title="Forms" description={FORM_DROPDOWN_DESCRIPTION}>
      <MenuDropdown
        autoClose="outside"
        panelClassName="w-72 p-4"
        renderToggle={(toggle) => (
          <ToneButton tone="secondary" {...toggle}>
            <ToggleLabel label="Form" />
          </ToneButton>
        )}
      >
        <form className="space-y-3" onSubmit={(event) => event.preventDefault()}>
          <div>
            <label htmlFor={emailId} className="mb-1.5 block text-sm font-medium text-ds-ink">
              Email address
            </label>
            <input id={emailId} type="email" placeholder="email@example.com" className={FIELD_CLASS} />
          </div>
          <div>
            <label htmlFor={passwordId} className="mb-1.5 block text-sm font-medium text-ds-ink">
              Password
            </label>
            <input id={passwordId} type="password" placeholder="Password" className={FIELD_CLASS} />
          </div>
          <div className="flex items-center gap-2">
            <input id={rememberId} type="checkbox" className="size-4 accent-ds-primary" />
            <label htmlFor={rememberId} className="text-sm">
              Remember me
            </label>
          </div>
          <ToneButton tone="primary" type="submit">
            Sign in
          </ToneButton>
        </form>
        <hr className="my-3 border-t border-ds-hairline" />
        <a href="#" onClick={(event) => event.preventDefault()} className="block px-1 py-1 hover:text-ds-primary">
          New around here? Sign up
        </a>
        <a href="#" onClick={(event) => event.preventDefault()} className="block px-1 py-1 hover:text-ds-primary">
          Forgot password?
        </a>
      </MenuDropdown>
    </CatalogSection>
  );
}
