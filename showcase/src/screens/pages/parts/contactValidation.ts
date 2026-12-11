import {
  EMAIL_PATTERN,
  MESSAGE_MIN_LENGTH,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/data/pages/contact";

/** Valida o formulário de contato e devolve os erros por campo (vazio = válido). */
export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!values.name.trim()) errors.name = "Enter your full name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (!values.subject.trim()) errors.subject = "Tell us the reason for contact.";
  if (values.message.trim().length < MESSAGE_MIN_LENGTH) {
    errors.message = `Write at least ${MESSAGE_MIN_LENGTH} characters.`;
  }
  return errors;
}
