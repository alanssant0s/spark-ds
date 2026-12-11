import { Button } from "@ds";
import { Icon } from "@/components/Icon";
import { PromoBanner } from "../PromoBanner";

const CONTACTS = [
  { icon: "tabler:mail", text: "support@company.com" },
  { icon: "tabler:phone", text: "+1 (234) 567-890" },
];

/** "Company Contact": banner secundário com e-mail, telefone e botão de suporte. */
export function ContactCard() {
  return (
    <PromoBanner title="Company Contact" text="Get in touch with our support team." tone="secondary">
      {CONTACTS.map((contact) => (
        <p key={contact.icon} className="mb-2.5 flex items-center gap-2.5 font-ds-text text-ds-caption opacity-90">
          <Icon name={contact.icon} />
          {contact.text}
        </p>
      ))}
      <Button variant="pearl" className="mt-2.5 w-full">
        Contact Support
      </Button>
    </PromoBanner>
  );
}
