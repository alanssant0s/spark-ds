import { CardStack } from "./parts/layout";
import { ColorpickerCard, DateRangeCard, FlatpickrCard } from "./parts/pickers/PickerCards";

/** form-pickers: Flatpickr, Date Range Picker e Colorpicker. */
export default function PickersScreen() {
  return (
    <CardStack>
      <FlatpickrCard />
      <DateRangeCard />
      <ColorpickerCard />
    </CardStack>
  );
}
