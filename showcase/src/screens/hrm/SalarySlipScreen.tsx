import { Button, Card } from "@ds";
import { Icon } from "@/components/Icon";
import {
  SALARY_DEDUCTION_IDS,
  SALARY_EARNING_IDS,
  SALARY_NET_PAY_ID,
  SALARY_SLIP_FIELDS,
  SALARY_TOTAL_EARNINGS_ID,
} from "@/data/hrm/forms";
import { FormFields, useFormValues, type FormValues } from "./parts/FormFields";

const FORM_ID = "salarySlipForm";

function sum(values: FormValues, ids: readonly string[]): number {
  return ids.reduce((total, id) => total + (Number(values[id]) || 0), 0);
}

/** Totais derivados dos campos de proventos e descontos (vazios enquanto nada foi digitado). */
function computeTotals(values: FormValues): FormValues {
  const earnings = sum(values, SALARY_EARNING_IDS);
  const deductions = sum(values, SALARY_DEDUCTION_IDS);
  const hasInput = [...SALARY_EARNING_IDS, ...SALARY_DEDUCTION_IDS].some((id) => values[id]);
  return {
    [SALARY_TOTAL_EARNINGS_ID]: hasInput ? String(earnings) : "",
    [SALARY_NET_PAY_ID]: hasInput ? String(earnings - deductions) : "",
  };
}

export default function SalarySlipScreen() {
  const { values, setValue, reset } = useFormValues(SALARY_SLIP_FIELDS);

  return (
    <Card
      title={
        <span className="inline-flex items-center gap-2">
          <Icon name="tabler:file-text" /> Create Salary Slip
        </span>
      }
      actions={
        <Button size="sm" variant="pearl">
          <Icon name="tabler:printer" /> Print Preview
        </Button>
      }
      footer={
        <div className="flex items-center justify-end gap-2">
          <Button type="button" variant="pearl" onClick={reset}>
            Reset
          </Button>
          <Button type="submit" form={FORM_ID}>
            <Icon name="tabler:device-floppy" /> Generate Slip
          </Button>
        </div>
      }
    >
      <form id={FORM_ID} onSubmit={(event) => event.preventDefault()}>
        <FormFields
          fields={SALARY_SLIP_FIELDS}
          values={values}
          computed={computeTotals(values)}
          onChange={setValue}
          gridClassName="md:grid-cols-2"
        />
      </form>
    </Card>
  );
}
