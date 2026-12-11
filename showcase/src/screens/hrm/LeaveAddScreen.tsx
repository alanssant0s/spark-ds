import { Button, Card } from "@ds";
import { Icon } from "@/components/Icon";
import { LEAVE_FORM_FIELDS } from "@/data/hrm/forms";
import { FormFields, useFormValues } from "./parts/FormFields";

const FORM_ID = "applyLeaveForm";

export default function LeaveAddScreen() {
  const { values, setValue, reset } = useFormValues(LEAVE_FORM_FIELDS);

  return (
    <Card
      title={
        <span className="inline-flex items-center gap-2">
          <Icon name="lucide:calendar-plus" /> Apply for Leave
        </span>
      }
      footer={
        <div className="flex justify-end gap-3">
          <Button type="reset" form={FORM_ID} variant="pearl">
            <Icon name="tabler:refresh" /> Reset
          </Button>
          <Button type="submit" form={FORM_ID}>
            <Icon name="tabler:send-2" /> Submit Application
          </Button>
        </div>
      }
    >
      <form
        id={FORM_ID}
        onSubmit={(event) => event.preventDefault()}
        onReset={(event) => {
          event.preventDefault();
          reset();
        }}
      >
        <FormFields fields={LEAVE_FORM_FIELDS} values={values} onChange={setValue} gridClassName="md:grid-cols-6" />
      </form>
    </Card>
  );
}
