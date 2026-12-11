import { WIZARD_CARDS } from "@/data/forms/wizard";
import { CardStack } from "./parts/layout";
import { WizardCard } from "./parts/wizard/WizardCard";

/** form-wizard: wizard básico, com validação, com barra de progresso e vertical. */
export default function WizardScreen() {
  return (
    <CardStack>
      {WIZARD_CARDS.map((spec) => (
        <WizardCard key={spec.id} spec={spec} />
      ))}
    </CardStack>
  );
}
