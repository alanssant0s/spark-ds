import { CardStack } from "./parts/layout";
import { BrowserDefaultsCard } from "./parts/validation/BrowserDefaultsCard";
import { CustomValidationCard } from "./parts/validation/CustomValidationCard";
import { ServerSideCard } from "./parts/validation/ServerSideCard";
import { SupportedElementsCard } from "./parts/validation/SupportedElementsCard";

/** form-validation: Validation. */
export default function ValidationScreen() {
  return (
    <CardStack>
      <CustomValidationCard />
      <ServerSideCard />
      <SupportedElementsCard />
      <BrowserDefaultsCard />
    </CardStack>
  );
}
