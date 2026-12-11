import { EDITOR_CARDS, QUILL_INTRO } from "@/data/forms/editors";
import { RichTextEditor, type EditorTheme } from "./parts/editor/RichTextEditor";
import { CardSection, CardStack, FormCard } from "./parts/layout";

const THEMES: readonly EditorTheme[] = ["snow", "bubble"];

/** form-text-editors: editores Snow (barra fixa) e Bubble (barra flutuante). */
export default function TextEditorsScreen() {
  return (
    <CardStack>
      <FormCard title="Quilljs" description={QUILL_INTRO} flush>
        {THEMES.map((theme, index) => {
          const copy = EDITOR_CARDS[theme];
          return (
            <CardSection key={theme} bordered={index > 0} className={index > 0 ? "border-dashed" : undefined}>
              <h5 className="mb-1.25 font-ds-text text-ds-body font-semibold text-ds-ink">{copy.title}</h5>
              <p className="mb-4 font-ds-text text-ds-body text-ds-ink-muted-48">{copy.description}</p>
              <RichTextEditor theme={theme} label={copy.title} />
            </CardSection>
          );
        })}
      </FormCard>
    </CardStack>
  );
}
