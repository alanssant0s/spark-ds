/** Quantas colunas o campo ocupa na grade do formulário (3, 2 ou 6 colunas, conforme a página). */
export type FieldSpan = 1 | 2 | 3 | 6;

type FieldBase = {
  id: string;
  label: string;
  span?: FieldSpan;
  required?: boolean;
};

export type InputKind = "text" | "email" | "password" | "number" | "date" | "file";

export type InputField = FieldBase & {
  kind: InputKind;
  placeholder?: string;
  defaultValue?: string;
  readOnly?: boolean;
  hint?: string;
};

export type SelectField = FieldBase & {
  kind: "select";
  options: string[];
  /** Quando presente, adiciona uma opção vazia com este rótulo (ex.: "Select Department"). */
  placeholder?: string;
};

export type TextAreaField = FieldBase & {
  kind: "textarea";
  rows: number;
  placeholder?: string;
};

export type CheckboxField = Omit<FieldBase, "required"> & { kind: "checkbox" };

/** Título de seção em caixa alta (ex.: "Earnings"). */
export type HeadingField = { kind: "heading"; id: string; label: string; span?: FieldSpan };

export type DividerField = { kind: "divider"; id: string; span?: FieldSpan };

export type FormFieldSpec =
  | InputField
  | SelectField
  | TextAreaField
  | CheckboxField
  | HeadingField
  | DividerField;

export type StaffTab = {
  id: string;
  label: string;
  fields: FormFieldSpec[];
};

// ---------------------------------------------------------------- Add Staff

export const STAFF_TABS: StaffTab[] = [
  {
    id: "personal",
    label: "Personal Info",
    fields: [
      { kind: "text", id: "firstName", label: "First Name", required: true },
      { kind: "text", id: "lastName", label: "Last Name", required: true },
      { kind: "email", id: "email", label: "Email", required: true },
      { kind: "text", id: "phone", label: "Phone" },
      { kind: "select", id: "gender", label: "Gender", options: ["Male", "Female", "Other"] },
      { kind: "date", id: "dob", label: "Date of Birth" },
      { kind: "select", id: "maritalStatus", label: "Marital Status", options: ["Single", "Married", "Divorced"] },
      { kind: "text", id: "nationality", label: "Nationality" },
      {
        kind: "select",
        id: "bloodGroup",
        label: "Blood Group",
        options: ["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"],
      },
      { kind: "textarea", id: "address", label: "Address", rows: 2, span: 3 },
      { kind: "text", id: "city", label: "City" },
      { kind: "text", id: "state", label: "State" },
      { kind: "text", id: "country", label: "Country" },
      { kind: "text", id: "postalCode", label: "Postal Code" },
      { kind: "select", id: "idType", label: "ID Type", options: ["Passport", "National ID", "Driving License"] },
      { kind: "text", id: "idNumber", label: "ID Number" },
    ],
  },
  {
    id: "job",
    label: "Job Details",
    fields: [
      { kind: "text", id: "employeeId", label: "Employee ID", defaultValue: "EMP-8941", placeholder: "EMP-XXXX" },
      {
        kind: "select",
        id: "department",
        label: "Department",
        options: ["IT", "HR", "Finance", "Design", "Sales", "Operations"],
      },
      { kind: "text", id: "designation", label: "Designation", placeholder: "e.g., Software Engineer" },
      { kind: "text", id: "team", label: "Team" },
      { kind: "date", id: "joiningDate", label: "Joining Date" },
      { kind: "select", id: "shift", label: "Shift", options: ["Morning", "Mid Shift", "Night Shift"] },
      {
        kind: "select",
        id: "employmentType",
        label: "Employment Type",
        options: ["Full-Time", "Part-Time", "Contract", "Intern"],
      },
      { kind: "select", id: "workMode", label: "Work Mode", options: ["Onsite", "Hybrid", "Remote"] },
      { kind: "text", id: "manager", label: "Manager / Reporting To" },
    ],
  },
  {
    id: "bank",
    label: "Bank & Salary",
    fields: [
      { kind: "text", id: "bankName", label: "Bank Name" },
      { kind: "text", id: "accountNumber", label: "Account Number" },
      { kind: "text", id: "ifscCode", label: "IFSC / SWIFT Code" },
      { kind: "text", id: "branch", label: "Branch" },
      { kind: "text", id: "taxId", label: "PAN / Tax ID" },
      { kind: "number", id: "salary", label: "Salary (Monthly)", placeholder: "USD $" },
      { kind: "select", id: "paymentMode", label: "Payment Mode", options: ["Bank Transfer", "Cheque", "Cash"] },
      { kind: "text", id: "pfNumber", label: "PF Number" },
      { kind: "text", id: "esiNumber", label: "ESI Number" },
    ],
  },
  {
    id: "emergency",
    label: "Emergency Contact",
    fields: [
      { kind: "text", id: "emergencyName", label: "Name" },
      { kind: "text", id: "emergencyRelation", label: "Relation", placeholder: "e.g., Mother" },
      { kind: "text", id: "emergencyPhone", label: "Phone Number" },
      { kind: "textarea", id: "emergencyAddress", label: "Address", rows: 2, span: 3 },
    ],
  },
  {
    id: "access",
    label: "System Access",
    fields: [
      { kind: "text", id: "username", label: "Username" },
      { kind: "password", id: "password", label: "Password" },
      { kind: "select", id: "role", label: "Role", options: ["Admin", "Manager", "Staff", "HR"] },
      { kind: "select", id: "accessStatus", label: "Status", options: ["Active", "Inactive", "Suspended"] },
      { kind: "checkbox", id: "sendCredentials", label: "Send login credentials to staff via email", span: 3 },
    ],
  },
];

// ---------------------------------------------------------------- Add Leave

export const LEAVE_FORM_FIELDS: FormFieldSpec[] = [
  { kind: "text", id: "employeeId", label: "Employee ID", placeholder: "e.g., EMP-1035", required: true, span: 2 },
  { kind: "text", id: "employeeName", label: "Full Name", placeholder: "Enter full name", required: true, span: 2 },
  {
    kind: "select",
    id: "department",
    label: "Department",
    placeholder: "Select Department",
    options: ["HR", "Finance", "IT", "Design", "Marketing", "Operations"],
    required: true,
    span: 2,
  },
  { kind: "date", id: "leaveFrom", label: "From Date", required: true, span: 2 },
  { kind: "date", id: "leaveTo", label: "To Date", required: true, span: 2 },
  {
    kind: "select",
    id: "leaveType",
    label: "Leave Type",
    placeholder: "Select Leave Type",
    options: ["Sick Leave", "Casual Leave", "Paid Leave", "Unpaid Leave", "Maternity Leave", "Half Day Leave"],
    required: true,
    span: 2,
  },
  {
    kind: "textarea",
    id: "reason",
    label: "Reason",
    rows: 3,
    placeholder: "Explain your reason for leave",
    required: true,
    span: 6,
  },
  {
    kind: "text",
    id: "contactNumber",
    label: "Contact Number",
    placeholder: "+1 234 567 890",
    required: true,
    span: 3,
  },
  {
    kind: "text",
    id: "emergencyContact",
    label: "Emergency Contact Person",
    placeholder: "Name of emergency contact",
    required: true,
    span: 3,
  },
  {
    kind: "file",
    id: "supportDoc",
    label: "Supporting Document (optional)",
    hint: "Attach medical certificate or proof if required (PDF/JPG/PNG).",
    span: 6,
  },
  { kind: "textarea", id: "remarks", label: "Additional Remarks", rows: 3, placeholder: "Optional comments...", span: 6 },
];

// -------------------------------------------------------------- Salary slip

/** Ids dos campos numéricos que compõem o total de proventos. */
export const SALARY_EARNING_IDS = ["basicSalary", "houseAllowance", "medicalAllowance", "transportAllowance"] as const;

/** Ids dos campos numéricos que compõem os descontos. */
export const SALARY_DEDUCTION_IDS = ["tax", "providentFund", "loanDeduction"] as const;

export const SALARY_TOTAL_EARNINGS_ID = "totalEarnings";
export const SALARY_NET_PAY_ID = "netPay";

export const SALARY_SLIP_FIELDS: FormFieldSpec[] = [
  {
    kind: "select",
    id: "employeeName",
    label: "Employee Name",
    placeholder: "Select Employee",
    options: ["Luiz Alves", "Marina Leal", "Rosa Pacheco", "Dora Pacheco", "Caio Duarte"],
    required: true,
    span: 1,
  },
  { kind: "text", id: "employeeId", label: "Employee ID", placeholder: "e.g., EMP-1015", required: true, span: 1 },
  {
    kind: "select",
    id: "department",
    label: "Department",
    placeholder: "Select Department",
    options: ["Human Resources", "Finance", "IT", "Marketing", "Operations"],
    required: true,
    span: 1,
  },
  {
    kind: "text",
    id: "designation",
    label: "Designation",
    placeholder: "e.g., Senior Developer",
    required: true,
    span: 1,
  },
  {
    kind: "select",
    id: "payPeriod",
    label: "Pay Period",
    placeholder: "Select Month",
    options: ["October 2025", "September 2025", "August 2025", "July 2025"],
    required: true,
    span: 1,
  },
  { kind: "date", id: "payDate", label: "Pay Date", required: true, span: 1 },
  { kind: "heading", id: "earningsHeading", label: "Earnings", span: 2 },
  { kind: "number", id: "basicSalary", label: "Basic Salary ($)", placeholder: "e.g., 5000", required: true, span: 1 },
  { kind: "number", id: "houseAllowance", label: "House Allowance ($)", placeholder: "e.g., 800", span: 1 },
  { kind: "number", id: "medicalAllowance", label: "Medical Allowance ($)", placeholder: "e.g., 400", span: 1 },
  { kind: "number", id: "transportAllowance", label: "Transport Allowance ($)", placeholder: "e.g., 300", span: 1 },
  { kind: "heading", id: "deductionsHeading", label: "Deductions", span: 2 },
  { kind: "number", id: "tax", label: "Tax ($)", placeholder: "e.g., 200", span: 1 },
  { kind: "number", id: "providentFund", label: "Provident Fund ($)", placeholder: "e.g., 150", span: 1 },
  { kind: "number", id: "loanDeduction", label: "Loan Deduction ($)", placeholder: "e.g., 100", span: 1 },
  { kind: "divider", id: "totalsDivider", span: 2 },
  {
    kind: "number",
    id: SALARY_TOTAL_EARNINGS_ID,
    label: "Total Earnings ($)",
    placeholder: "Auto-calculated",
    readOnly: true,
    span: 1,
  },
  {
    kind: "number",
    id: SALARY_NET_PAY_ID,
    label: "Net Pay ($)",
    placeholder: "Auto-calculated",
    readOnly: true,
    span: 1,
  },
  { kind: "textarea", id: "remarks", label: "Remarks", rows: 2, placeholder: "Optional notes or remarks", span: 2 },
];
