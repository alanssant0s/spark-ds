import { DropdownMenu, TextArea } from "@ds";
import { Icon } from "@/components/Icon";
import { GROUP_SELECT_OPTIONS, INPUT_DROPDOWN_ITEMS } from "@/data/forms/elements";
import { FormCard, FormRow, RowColumn, RowColumns } from "../layout";
import { FILE_INPUT_CLASS, CONTROL_SHAPE_CLASS } from "../fieldStyles";
import { InputField } from "../InputField";
import { InputGroup, InputGroupText } from "../InputGroup";
import { SelectField } from "../SelectField";
import { ToneButton } from "../ToneButton";

const GROUP_TEXTAREA_CLASS = `${CONTROL_SHAPE_CLASS} rounded-s-none! px-3! py-2!`;

/** Cartão "Input Group": addons, botões e menus colados aos campos. */
export function InputGroupCard() {
  return (
    <FormCard title="Input Group">
      <RowColumns>
        <RowColumn>
          <FormRow label="Username">
            <InputGroup>
              <InputGroupText side="start">@</InputGroupText>
              <InputField aria-label="Username" type="text" placeholder="Username" flatStart className="min-w-0 flex-1" />
            </InputGroup>
          </FormRow>
          <FormRow label="Amount">
            <InputGroup>
              <InputGroupText side="start">$</InputGroupText>
              <InputField aria-label="Amount" type="text" flatStart flatEnd className="min-w-0 flex-1" />
              <InputGroupText side="end">.00</InputGroupText>
            </InputGroup>
          </FormRow>
          <FormRow label="Textarea">
            <InputGroup>
              <InputGroupText side="start">
                With textarea
              </InputGroupText>
              <div className="min-w-0 flex-1">
                <TextArea aria-label="Textarea" rows={2} className={GROUP_TEXTAREA_CLASS} />
              </div>
            </InputGroup>
          </FormRow>
          <FormRow label="Wrapping">
            <InputGroup>
              <InputGroupText side="start">@</InputGroupText>
              <InputField aria-label="Wrapping username" type="text" placeholder="Username" flatStart className="min-w-0 flex-1" />
            </InputGroup>
          </FormRow>
          <FormRow label="Input + Button">
            <InputGroup>
              <InputField
                aria-label="Recipient's username"
                type="text"
                placeholder="Recipient's username"
                flatEnd
                className="min-w-0 flex-1"
              />
              <ToneButton tone="dark" flat="start">
                Button
              </ToneButton>
            </InputGroup>
          </FormRow>
          <FormRow label="Multiple Files" htmlFor="formFileMultiple01">
            <InputField id="formFileMultiple01" type="file" multiple name="file-input" controlClassName={FILE_INPUT_CLASS} />
          </FormRow>
        </RowColumn>
        <RowColumn>
          <FormRow label="Recipient">
            <InputGroup>
              <InputField
                aria-label="Recipient"
                type="text"
                placeholder="Recipient's username"
                flatEnd
                className="min-w-0 flex-1"
              />
              <InputGroupText side="end">@example.com</InputGroupText>
            </InputGroup>
          </FormRow>
          <FormRow label="Email Login">
            <InputGroup>
              <InputField aria-label="Username" type="text" placeholder="Username" flatEnd className="min-w-0 flex-1" />
              <InputGroupText side="middle">@</InputGroupText>
              <InputField aria-label="Server" type="text" placeholder="Server" flatStart className="min-w-0 flex-1" />
            </InputGroup>
          </FormRow>
          <FormRow label="Vanity URL">
            <InputGroup>
              <InputGroupText side="start" nowrap>
                https://example.com/users/
              </InputGroupText>
              <InputField aria-label="Vanity URL" type="text" flatStart className="min-w-0 flex-1" />
            </InputGroup>
          </FormRow>
          <FormRow label="Dropdown + Input">
            <InputGroup>
              <DropdownMenu
                align="left"
                trigger={
                  <ToneButton tone="primary" flat="end" aria-haspopup="menu">
                    Dropdown
                    <Icon name="tabler:chevron-down" className="size-4" />
                  </ToneButton>
                }
                items={INPUT_DROPDOWN_ITEMS.map((item) => ({ ...item, onSelect: () => undefined }))}
              />
              <InputField aria-label="Dropdown input" type="text" flatStart className="min-w-0 flex-1" />
            </InputGroup>
          </FormRow>
          <FormRow label="File Input" htmlFor="inputGroupFile04">
            <InputField id="inputGroupFile04" type="file" name="file-input" controlClassName={FILE_INPUT_CLASS} />
          </FormRow>
          <FormRow label="Input Group Select">
            <InputGroup>
              <InputGroupText side="start">Options</InputGroupText>
              <SelectField
                aria-label="Options"
                options={[...GROUP_SELECT_OPTIONS]}
                placeholder="Choose..."
                flatStart
                className="min-w-0 flex-1"
              />
            </InputGroup>
          </FormRow>
        </RowColumn>
      </RowColumns>
    </FormCard>
  );
}
