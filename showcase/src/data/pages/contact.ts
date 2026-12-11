/** Dados da página `pages-contact-us`. */

export type ContactInfoBlock = {
  id: string;
  icon: string;
  label: string;
  lines: string[];
};

export const CONTACT_INFO: readonly ContactInfoBlock[] = [
  { id: "phone", icon: "tabler:phone-call", label: "Contact Numbers", lines: ["+1 (800) 123-4567", "+1 (415) 987-6543"] },
  { id: "email", icon: "tabler:mail", label: "Email", lines: ["support@yourcompany.com", "info@yourcompany.com"] },
  {
    id: "address",
    icon: "tabler:map-pin",
    label: "Address",
    lines: ["Premium HQ, 123 Market Street, 5th", "Floor, Financial District, San Francisco, CA 94103, United States"],
  },
];

export type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export const EMPTY_CONTACT_FORM: ContactFormValues = { name: "", email: "", subject: "", message: "" };

/** Tamanho mínimo da mensagem para o formulário aceitar o envio. */
export const MESSAGE_MIN_LENGTH = 10;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
