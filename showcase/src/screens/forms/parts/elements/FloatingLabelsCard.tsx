import { FormCard, FormRow, RowColumn, RowColumns } from "../layout";
import { FloatingInput, FloatingSelect, FloatingTextarea } from "../FloatingField";
import { SELECT_MENU_OPTIONS } from "@/data/forms/elements";

const COMMENTS_ROWS = 4;

/** Cartão "Floating Labels". */
export function FloatingLabelsCard() {
  return (
    <FormCard title="Floating Labels">
      <RowColumns>
        <RowColumn>
          <FormRow label="Email address">
            <FloatingInput id="hs-floating-input-email" type="email" label="Email" defaultValue="" />
          </FormRow>
          <FormRow label="Comments">
            <FloatingTextarea id="floatingTextarea" label="Comments" rows={COMMENTS_ROWS} />
          </FormRow>
        </RowColumn>
        <RowColumn>
          <FormRow label="Password">
            <FloatingInput id="floatingPassword" type="password" label="Password" />
          </FormRow>
          <FormRow label="Select Menu">
            <FloatingSelect id="floatingSelect" label="Works with selects" defaultValue="">
              <option value="" disabled>
                Open this select menu
              </option>
              {SELECT_MENU_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </FloatingSelect>
          </FormRow>
        </RowColumn>
      </RowColumns>
    </FormCard>
  );
}
