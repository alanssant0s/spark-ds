import { ChoiceControl } from "../ChoiceControl";
import { FieldFeedback } from "../FieldFeedback";
import { InputField } from "../InputField";
import { InputGroup, InputGroupText } from "../InputGroup";
import { FieldLabel, FormCard } from "../layout";
import { SelectField } from "../SelectField";
import { ToneButton } from "../ToneButton";
import { SERVER_FIELD_STATES, SERVER_STATE_OPTIONS, SERVER_TERMS_MESSAGE } from "@/data/forms/validation";

const FORM_GRID_CLASS = "grid grid-cols-1 gap-5 md:grid-cols-12";

type ServerField = keyof typeof SERVER_FIELD_STATES;

function toneOfServer(field: ServerField) {
  return SERVER_FIELD_STATES[field].state === "valid" ? "success" : "danger";
}

function ServerFeedback({ field }: { field: ServerField }) {
  const { state, message } = SERVER_FIELD_STATES[field];
  return <FieldFeedback tone={state === "valid" ? "success" : "danger"}>{message}</FieldFeedback>;
}

/** "Server-side": estados já resolvidos pelo servidor (fixos). */
export function ServerSideCard() {
  return (
    <FormCard title="Server-side">
      <form noValidate className={FORM_GRID_CLASS} onSubmit={(event) => event.preventDefault()}>
        <div className="md:col-span-4">
          <FieldLabel htmlFor="serverFirstName">First name</FieldLabel>
          <InputField
            id="serverFirstName"
            type="text"
            defaultValue="Mark"
            tone={toneOfServer("firstName")}
            required
          />
          <ServerFeedback field="firstName" />
        </div>
        <div className="md:col-span-4">
          <FieldLabel htmlFor="serverLastName">Last name</FieldLabel>
          <InputField id="serverLastName" type="text" defaultValue="Otto" tone={toneOfServer("lastName")} required />
          <ServerFeedback field="lastName" />
        </div>
        <div className="md:col-span-4">
          <FieldLabel htmlFor="serverUsername">Username</FieldLabel>
          <InputGroup>
            <InputGroupText side="start">@</InputGroupText>
            <InputField
              id="serverUsername"
              type="text"
              placeholder="johndoe123"
              tone={toneOfServer("username")}
              flatStart
              className="min-w-0 flex-1"
              required
            />
          </InputGroup>
          <ServerFeedback field="username" />
        </div>
        <div className="md:col-span-6">
          <FieldLabel htmlFor="serverCity">City</FieldLabel>
          <InputField id="serverCity" type="text" placeholder="Enter city" tone={toneOfServer("city")} required />
          <ServerFeedback field="city" />
        </div>
        <div className="md:col-span-3">
          <FieldLabel htmlFor="serverState">State</FieldLabel>
          <SelectField
            id="serverState"
            options={[...SERVER_STATE_OPTIONS]}
            placeholder="Choose..."
            tone={toneOfServer("state")}
            required
          />
          <ServerFeedback field="state" />
        </div>
        <div className="md:col-span-3">
          <FieldLabel htmlFor="serverZip">Zip</FieldLabel>
          <InputField id="serverZip" type="text" placeholder="Zip code" tone={toneOfServer("zip")} required />
          <ServerFeedback field="zip" />
        </div>
        <div className="md:col-span-12">
          <ChoiceControl id="serverTerms" label="Agree to terms and conditions" invalid />
          <FieldFeedback tone="danger">{SERVER_TERMS_MESSAGE}</FieldFeedback>
        </div>
        <div className="md:col-span-12">
          <ToneButton type="submit">Submit form</ToneButton>
        </div>
      </form>
    </FormCard>
  );
}
