import { CardStack } from "./parts/layout";
import { InputMaskCard, TouchspinCard, TypeaheadCard } from "./parts/plugins/PluginCards";

/** form-other-plugin: Inputmask, Typeahead e Touchspin. */
export default function OtherPluginScreen() {
  return (
    <CardStack>
      <InputMaskCard />
      <TypeaheadCard />
      <TouchspinCard />
    </CardStack>
  );
}
