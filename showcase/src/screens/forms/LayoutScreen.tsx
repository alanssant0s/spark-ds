import { CardStack } from "./parts/layout";
import { FloatingLabelsCard } from "./parts/layouts/FloatingLabelsCard";
import { InlineFormCard, FormRowCard } from "./parts/layouts/RowCards";
import { BasicFormCard, ModalFormCard } from "./parts/layouts/SignInCards";
import { BasicExampleCard, HorizontalFormCard, LabelSizingCard } from "./parts/layouts/SimpleFormCards";

/** form-layout: variações de layout de formulário (login, modal, horizontal, inline, linha e rótulos flutuantes). */
export default function LayoutScreen() {
  return (
    <CardStack>
      <BasicFormCard />
      <ModalFormCard />
      <BasicExampleCard />
      <HorizontalFormCard />
      <LabelSizingCard />
      <InlineFormCard />
      <FormRowCard />
      <FloatingLabelsCard />
    </CardStack>
  );
}
