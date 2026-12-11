import { useState } from "react";
import { Button, Card, Tabs, TabPanel } from "@ds";
import { STAFF_TABS, type FormFieldSpec } from "@/data/hrm/forms";
import { FormFields, useFormValues } from "./parts/FormFields";

/** O DS não tem variante "success" de botão; `!` vence o fundo transparente do `ghost`. */
const SUCCESS_BUTTON_CLASS = "bg-ds-success! text-ds-on-primary! hover:bg-ds-success! hover:opacity-90";
const FIRST_TAB_ID = STAFF_TABS[0].id;
const TAB_ITEMS = STAFF_TABS.map(({ id, label }) => ({ id, label }));
const ALL_FIELDS: FormFieldSpec[] = STAFF_TABS.flatMap((tab) => tab.fields);

export default function StaffAddScreen() {
  const [activeTab, setActiveTab] = useState(FIRST_TAB_ID);
  const { values, setValue, reset } = useFormValues(ALL_FIELDS);

  return (
    <Card>
      <form
        onSubmit={(event) => event.preventDefault()}
        onReset={(event) => {
          event.preventDefault();
          reset();
        }}
      >
        <div className="-mx-5 -mt-5 mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-ds-hairline px-5">
          <h2 className="m-0 font-ds-text text-ds-body font-semibold text-ds-ink">Fill Details</h2>
          <Tabs items={TAB_ITEMS} value={activeTab} onChange={setActiveTab} className="overflow-x-auto border-b-0" />
        </div>
        {STAFF_TABS.map((tab) => (
          <TabPanel key={tab.id} when={tab.id} active={activeTab}>
            <FormFields fields={tab.fields} values={values} onChange={setValue} gridClassName="md:grid-cols-3" />
          </TabPanel>
        ))}
        <div className="mt-7 flex justify-end gap-3">
          <Button type="reset" variant="pearl">
            Reset
          </Button>
          <Button type="submit" variant="ghost" className={SUCCESS_BUTTON_CLASS}>
            Save Staff
          </Button>
        </div>
      </form>
    </Card>
  );
}
