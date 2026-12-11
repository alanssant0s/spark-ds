import { CardStack } from "./parts/layout";
import { ChoicesCard } from "./parts/elements/ChoicesCard";
import { FloatingLabelsCard } from "./parts/elements/FloatingLabelsCard";
import { InputGroupCard } from "./parts/elements/InputGroupCard";
import { InputSizesCard } from "./parts/elements/InputSizesCard";
import { InputTypesCard } from "./parts/elements/InputTypesCard";
import { TextfieldCard } from "./parts/elements/TextfieldCard";

/** form-elements: Basic Elements. */
export default function ElementsScreen() {
  return (
    <CardStack>
      <TextfieldCard />
      <InputTypesCard />
      <InputGroupCard />
      <FloatingLabelsCard />
      <InputSizesCard />
      <ChoicesCard />
    </CardStack>
  );
}
