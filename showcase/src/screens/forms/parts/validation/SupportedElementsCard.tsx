import { TextArea } from "@ds";
import { ChoiceControl } from "../ChoiceControl";
import { CONTROL_SHAPE_CLASS, FILE_INPUT_CLASS } from "../fieldStyles";
import { FieldFeedback } from "../FieldFeedback";
import { InputField } from "../InputField";
import { FieldLabel, FormCard } from "../layout";
import { SelectField } from "../SelectField";
import { ToneButton } from "../ToneButton";
import { SUPPORTED_SELECT_OPTIONS } from "@/data/forms/validation";

const TEXTAREA_CLASS = `${CONTROL_SHAPE_CLASS} border-ds-danger! hover:border-ds-danger! px-3! py-2!`;

/** "Supported Elements": textarea, checks, radios, select e arquivo em estado de validação. */
export function SupportedElementsCard() {
  return (
    <FormCard title="Supported Elements">
      <form noValidate className="space-y-6" onSubmit={(event) => event.preventDefault()}>
        <div>
          <FieldLabel htmlFor="validationTextarea">Textarea</FieldLabel>
          <TextArea
            id="validationTextarea"
            placeholder="Required example textarea"
            required
            className={TEXTAREA_CLASS}
          />
          <FieldFeedback tone="danger">Please enter a message in the textarea.</FieldFeedback>
        </div>
        <div>
          <ChoiceControl id="validationFormCheck1" label="Check this checkbox" invalid />
          <FieldFeedback tone="danger" className="ms-6.5">
            Example invalid feedback text
          </FieldFeedback>
        </div>
        <div className="space-y-2">
          <ChoiceControl kind="radio" name="radio-stacked" id="validationFormCheck2" label="Toggle this radio" invalid className="rounded-ds-xs!" />
          <div className="flex flex-wrap items-center gap-x-3">
            <ChoiceControl
              kind="radio"
              name="radio-stacked"
              id="validationFormCheck3"
              label="Or toggle this other radio"
              invalid
              className="rounded-ds-xs!"
            />
            <FieldFeedback tone="danger" className="mt-0">
              More example invalid feedback text
            </FieldFeedback>
          </div>
        </div>
        <SelectField
          aria-label="Supported select"
          options={[...SUPPORTED_SELECT_OPTIONS]}
          placeholder="Open this select menu"
          tone="success"
          required
        />
        <div>
          <InputField aria-label="Example file" type="file" required controlClassName={FILE_INPUT_CLASS} />
          <FieldFeedback tone="danger">Example invalid form file feedback</FieldFeedback>
        </div>
        <ToneButton type="submit" disabled>
          Submit form
        </ToneButton>
      </form>
    </FormCard>
  );
}
