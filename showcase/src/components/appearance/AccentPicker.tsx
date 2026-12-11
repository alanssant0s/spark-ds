import { DS_ACCENTS, getAccent, type DsAccentId } from "@ds";
import { SHOWCASE_BRAND } from "@/appearance/options";
import { Icon } from "../Icon";

/** O accent `blue` é o azul da própria marca; os demais são cores fixas do DS. */
const ACCENTS = DS_ACCENTS.map((accent) =>
  getAccent(accent.id, SHOWCASE_BRAND),
);

type AccentPickerProps = {
  value: DsAccentId;
  onChange: (accent: DsAccentId) => void;
};

/** Bolinhas de cor primária, como o "Primary Color" do customizer do Velzon. */
export function AccentPicker({ value, onChange }: AccentPickerProps) {
  return (
    <section aria-label="Primary color">
      <h3 className="m-0 font-ds-text text-ds-caption font-semibold tracking-[0.08em] text-ds-ink-muted-48 uppercase">
        Primary Color
      </h3>
      <div
        className="mt-3 flex flex-wrap gap-2.5"
        role="radiogroup"
        aria-label="Primary color"
      >
        {ACCENTS.map((accent) => {
          const selected = accent.id === value;
          return (
            <button
              key={accent.id}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={accent.label}
              title={accent.label}
              onClick={() => onChange(accent.id)}
              // O anel de seleção acompanha a cor da própria bolinha.
              style={{
                backgroundColor: accent.primary,
                ["--tw-ring-color" as string]: accent.primary,
              }}
              className={`inline-flex size-8 cursor-pointer items-center justify-center rounded-full border-2 border-ds-canvas text-white transition-shadow ${
                selected
                  ? "ring-2 ring-offset-2 ring-offset-ds-canvas"
                  : "hover:ring-2 hover:ring-offset-2 hover:ring-offset-ds-canvas"
              }`}
            >
              {selected ? (
                <Icon name="tabler:check" className="size-4" />
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}
