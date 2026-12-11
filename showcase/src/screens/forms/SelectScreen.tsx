import { CardStack } from "./parts/layout";
import { ChoicesCard } from "./parts/select/ChoicesCard";
import { Select2Card } from "./parts/select/Select2Card";

/** form-select: Choices.js e Select2. */
export default function SelectScreen() {
  return (
    <CardStack>
      <ChoicesCard />
      <Select2Card />
    </CardStack>
  );
}
