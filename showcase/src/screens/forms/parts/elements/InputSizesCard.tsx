import { SELECT_MENU_OPTIONS } from "@/data/forms/elements";
import { FormCard, FormRow, RowColumn, RowColumns } from "../layout";
import { InputField } from "../InputField";
import { SelectField } from "../SelectField";

const GRID_SIZE_INPUT_CLASS = "w-full lg:w-1/3";

/** Cartão "Input Sizes": pequeno, normal, grande e em grade. */
export function InputSizesCard() {
  return (
    <FormCard title="Input Sizes">
      <RowColumns>
        <RowColumn>
          <FormRow label="Small" htmlFor="input-small">
            <InputField id="input-small" type="text" placeholder=".input-sm" fieldSize="sm" />
          </FormRow>
          <FormRow label="Large" htmlFor="input-large">
            <InputField id="input-large" type="text" placeholder=".input-lg" fieldSize="lg" />
          </FormRow>
          <FormRow label="Large Select">
            <SelectField
              aria-label="Large Select"
              fieldSize="lg"
              options={[...SELECT_MENU_OPTIONS]}
              placeholder="Open this select menu"
            />
          </FormRow>
        </RowColumn>
        <RowColumn>
          <FormRow label="Normal" htmlFor="input-normal">
            <InputField id="input-normal" type="text" placeholder="Normal" />
          </FormRow>
          <FormRow label="Grid Sizes" htmlFor="input-gridsize">
            <InputField
              id="input-gridsize"
              type="text"
              placeholder="col-span-4"
              className={GRID_SIZE_INPUT_CLASS}
            />
          </FormRow>
          <FormRow label="Small Select">
            <SelectField
              aria-label="Small Select"
              fieldSize="sm"
              options={[...SELECT_MENU_OPTIONS]}
              placeholder="Open this select menu"
            />
          </FormRow>
        </RowColumn>
      </RowColumns>
    </FormCard>
  );
}
