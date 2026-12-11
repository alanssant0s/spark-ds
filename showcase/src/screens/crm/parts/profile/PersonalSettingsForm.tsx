import { useState } from "react";
import { TextArea, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { PERSONAL_SECTIONS, SOCIAL_FIELD_ICONS, type PersonalField, type PersonalSection } from "@/data/crm/profile";
import { PlainLink } from "../PlainLink";
import { ToneButton } from "../ToneButton";

/** Classes literais: o Tailwind precisa ver cada `lg:col-span-*` no código-fonte. */
const LG_COLUMNS: Record<number, string> = { 2: "lg:grid-cols-2", 6: "lg:grid-cols-6" };
const LG_SPAN: Record<number, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  6: "lg:col-span-6",
};

export type PersonalSettingsFormProps = {
  /** Troca o `span` de campos específicos (a página de conta usa outra grade de endereço). */
  spanOverrides?: Readonly<Record<string, number>>;
  /** Espaçamento vertical entre linhas da grade. */
  rowGap?: "base" | "wide";
};

function FieldControl({ field, value, onChange }: { field: PersonalField; value: string; onChange: (next: string) => void }) {
  if (field.type === "textarea") {
    return <TextArea label={field.label} rows={4} placeholder={field.placeholder} value={value} onChange={(event) => onChange(event.target.value)} />;
  }
  if (field.type === "file") {
    return (
      <div>
        <label htmlFor={field.id} className="mb-1.5 block font-ds-text text-ds-caption font-medium text-ds-ink">
          {field.label}
        </label>
        <input
          id={field.id}
          type="file"
          className="block w-full rounded-ds-sm border border-ds-hairline font-ds-text text-ds-caption file:mr-4 file:cursor-pointer file:border-0 file:bg-ds-canvas-parchment file:px-3 file:py-2"
        />
      </div>
    );
  }
  const icon = SOCIAL_FIELD_ICONS[field.id];
  return (
    <div>
      <TextField
        label={field.label}
        type={field.type ?? "text"}
        placeholder={field.placeholder}
        value={value}
        leading={icon ? <Icon name={icon} className="size-4" /> : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {field.hint ? (
        <span className="mt-1 block font-ds-text text-ds-fine-print text-ds-ink-muted-48 italic">
          <PlainLink>{field.hint}</PlainLink>
        </span>
      ) : null}
    </div>
  );
}

function Section({
  section,
  values,
  spanOverrides,
  rowGap,
  onChange,
}: {
  section: PersonalSection;
  values: Record<string, string>;
  spanOverrides: Readonly<Record<string, number>>;
  rowGap: "base" | "wide";
  onChange: (id: string, value: string) => void;
}) {
  return (
    <section aria-label={section.title}>
      <h5 className="mb-5 flex items-center justify-center gap-1.5 rounded-ds-sm border border-dashed border-ds-hairline bg-ds-canvas-parchment/40 p-1.5 font-ds-text text-ds-caption font-medium uppercase">
        <Icon name={section.icon} className="size-4" />
        {section.title}
      </h5>
      <div className={`mb-5 grid grid-cols-1 gap-x-5 ${rowGap === "wide" ? "gap-y-5" : "gap-y-4"} ${LG_COLUMNS[section.columns]}`}>
        {section.fields.map((field) => {
          const span = spanOverrides[field.id] ?? field.span ?? 1;
          return (
            <div key={field.id} className={LG_SPAN[span]}>
              <FieldControl field={field} value={values[field.id] ?? ""} onChange={(next) => onChange(field.id, next)} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

/** Formulário de perfil compartilhado (Profile > Settings e Account Settings): Personal, Address, Company e Social. */
export function PersonalSettingsForm({ spanOverrides = {}, rowGap = "base" }: PersonalSettingsFormProps) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(true);
      }}
    >
      {PERSONAL_SECTIONS.map((section) => (
        <Section
          key={section.id}
          section={section}
          values={values}
          spanOverrides={spanOverrides}
          rowGap={rowGap}
          onChange={(id, value) => {
            setSaved(false);
            setValues((current) => ({ ...current, [id]: value }));
          }}
        />
      ))}
      <div className="mt-6 flex items-center justify-end gap-3">
        {saved ? (
          <span role="status" className="font-ds-text text-ds-caption text-ds-success">
            Changes saved
          </span>
        ) : null}
        <ToneButton tone="success" type="submit">
          Save Changes
        </ToneButton>
      </div>
    </form>
  );
}
