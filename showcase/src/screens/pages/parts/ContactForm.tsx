import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button, Text, TextArea, TextField } from "@ds";
import {
  EMPTY_CONTACT_FORM,
  type ContactFormErrors,
  type ContactFormValues,
} from "@/data/pages/contact";
import { validateContactForm } from "./contactValidation";

/** Formulário de contato com validação ao enviar e ao sair do campo. */
export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange =
    (field: keyof ContactFormValues) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...values, [field]: event.target.value };
      setValues(next);
      setSubmitted(false);
      // Só revalida campos que já mostram erro, para não gritar enquanto digita.
      if (errors[field]) setErrors((current) => ({ ...current, [field]: validateContactForm(next)[field] }));
    };

  const handleBlur = (field: keyof ContactFormValues) => () => {
    setErrors((current) => ({ ...current, [field]: validateContactForm(values)[field] }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitted(true);
    setValues(EMPTY_CONTACT_FORM);
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="rounded-2xl border border-dashed border-ds-hairline p-6 md:p-7.5"
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <TextField
          label="Full Name"
          placeholder="Enter your full name"
          value={values.name}
          error={errors.name}
          onChange={handleChange("name")}
          onBlur={handleBlur("name")}
        />
        <TextField
          label="Email Address"
          type="email"
          placeholder="Enter your email"
          value={values.email}
          error={errors.email}
          onChange={handleChange("email")}
          onBlur={handleBlur("email")}
        />
        <TextField
          className="lg:col-span-2"
          label="Subject"
          placeholder="What’s the reason for contact?"
          value={values.subject}
          error={errors.subject}
          onChange={handleChange("subject")}
          onBlur={handleBlur("subject")}
        />
        <div className="lg:col-span-2">
          <TextArea
            label="Message"
            rows={5}
            placeholder="Write your message here..."
            value={values.message}
            error={errors.message}
            onChange={handleChange("message")}
            onBlur={handleBlur("message")}
          />
        </div>
      </div>
      <div className="mt-5 flex items-center justify-end gap-4">
        {submitted ? (
          <Text variant="caption" tone="primary" role="status">
            Message sent. We will get back to you soon.
          </Text>
        ) : null}
        <Button type="submit" className="rounded-full">
          Send Message
        </Button>
      </div>
    </form>
  );
}
