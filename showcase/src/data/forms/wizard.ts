export type WizardStepId = "student" | "address" | "course" | "parent" | "documents";

export type WizardStep = {
  id: WizardStepId;
  title: string;
  subtitle: string;
  icon: string;
};

export const WIZARD_STEPS: readonly WizardStep[] = [
  { id: "student", title: "Student Info", subtitle: "Personal details", icon: "tabler:user-circle" },
  { id: "address", title: "Address Info", subtitle: "Where you live", icon: "tabler:map-pin" },
  { id: "course", title: "Course Info", subtitle: "Select your course", icon: "tabler:book" },
  { id: "parent", title: "Parent Info", subtitle: "Guardian details", icon: "tabler:users" },
  { id: "documents", title: "Documents", subtitle: "Upload certificates", icon: "tabler:folder-open" },
];

export type WizardFieldKind = "text" | "email" | "tel" | "date" | "select" | "file";

export type WizardField = {
  id: string;
  label: string;
  kind: WizardFieldKind;
  placeholder?: string;
  options?: readonly { value: string; label: string }[];
};

export type WizardStepFields = {
  /** Campos em uma coluna (`documents`) ou em duas. */
  columns: 1 | 2;
  fields: readonly WizardField[];
};

const choice = (value: string, label: string = value) => ({ value, label });

export const WIZARD_FIELDS: Record<WizardStepId, WizardStepFields> = {
  student: {
    columns: 2,
    fields: [
      { id: "fullName", label: "Full Name", kind: "text", placeholder: "Enter your full name" },
      { id: "email", label: "Email", kind: "email", placeholder: "Enter your email" },
      { id: "phone", label: "Phone Number", kind: "tel", placeholder: "Enter your phone number" },
      { id: "birthDate", label: "Date of Birth", kind: "date" },
    ],
  },
  address: {
    columns: 2,
    fields: [
      { id: "street", label: "Street Address", kind: "text", placeholder: "123 Main St" },
      { id: "city", label: "City", kind: "text", placeholder: "e.g., New York" },
      { id: "state", label: "State", kind: "text", placeholder: "e.g., California" },
      { id: "zip", label: "Zip Code", kind: "text", placeholder: "e.g., 10001" },
    ],
  },
  course: {
    columns: 2,
    fields: [
      {
        id: "course",
        label: "Choose Course",
        kind: "select",
        placeholder: "Select",
        options: [choice("Engineering"), choice("Medical"), choice("Business")],
      },
      {
        id: "enrollment",
        label: "Enrollment Type",
        kind: "select",
        placeholder: "Select",
        options: [choice("Full Time"), choice("Part Time")],
      },
      {
        id: "batch",
        label: "Preferred Batch Time",
        kind: "select",
        placeholder: "Select Time",
        options: [
          choice("Morning", "Morning (8am – 12pm)"),
          choice("Afternoon", "Afternoon (1pm – 5pm)"),
          choice("Evening", "Evening (6pm – 9pm)"),
        ],
      },
      {
        id: "mode",
        label: "Mode of Study",
        kind: "select",
        placeholder: "Select Mode",
        options: [choice("Offline"), choice("Online"), choice("Hybrid")],
      },
    ],
  },
  parent: {
    columns: 2,
    fields: [
      { id: "parentName", label: "Parent/Guardian Name", kind: "text", placeholder: "e.g., Rui Farias" },
      { id: "relation", label: "Relation", kind: "text", placeholder: "e.g., Father, Mother" },
      { id: "parentPhone", label: "Parent Phone", kind: "text", placeholder: "e.g., +1 555 123 4567" },
      { id: "parentEmail", label: "Parent Email", kind: "text", placeholder: "e.g., parent@example.com" },
    ],
  },
  documents: {
    columns: 1,
    fields: [
      { id: "idProof", label: "Upload ID Proof", kind: "file" },
      { id: "marksheet", label: "Upload Previous Marksheet", kind: "file" },
    ],
  },
};

export type WizardVariant = "basic" | "validation" | "progress" | "vertical";

export type WizardCardSpec = { id: WizardVariant; title: string };

export const WIZARD_CARDS: readonly WizardCardSpec[] = [
  { id: "basic", title: "Basic Wizard" },
  { id: "validation", title: "Validation Support" },
  { id: "progress", title: "Progressbar Support" },
  { id: "vertical", title: "Vertical Wizard" },
];

export const WIZARD_MESSAGES = {
  required: "This field is required.",
  email: "Enter a valid email address.",
} as const;

export const WIZARD_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
