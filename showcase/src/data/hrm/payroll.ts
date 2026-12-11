export type PayrollStatus = "Paid" | "Processing" | "On Hold" | "Pending Review";

export type PayrollRow = {
  id: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  period: string;
  baseSalary: string;
  allowances: string;
  actualSalary: string;
  deductions: string;
  netPay: string;
  status: PayrollStatus;
};

export const PAYROLL_STATUSES: PayrollStatus[] = ["Paid", "Processing", "On Hold", "Pending Review"];

export const PAYROLL_DEPARTMENTS: string[] = [
  "Human Resources",
  "Finance",
  "IT",
  "Operations",
  "Marketing",
  "Design",
  "Sales",
  "Customer Support",
  "Research & Development",
];

export const PAYROLL_PERIODS: { value: string; label: string }[] = [
  { value: "Oct 2025", label: "October 2025" },
  { value: "Sep 2025", label: "September 2025" },
  { value: "Aug 2025", label: "August 2025" },
  { value: "Jul 2025", label: "July 2025" },
];

export const PAYROLL_ROWS: PayrollRow[] = [
  { id: "PAY-001", name: "Luiz Alves", email: "luiz.alves@company.com", department: "Human Resources", designation: "HR Manager", period: "Oct 2025", baseSalary: "$6,200", allowances: "$500", actualSalary: "$6,700", deductions: "$6,700", netPay: "$6,550", status: "Paid" },
  { id: "PAY-002", name: "Marina Leal", email: "marina.leal@company.com", department: "IT", designation: "Software Engineer", period: "Oct 2025", baseSalary: "$5,000", allowances: "$400", actualSalary: "$5,400", deductions: "$100", netPay: "$5,300", status: "Processing" },
  { id: "PAY-003", name: "Rosa Pacheco", email: "rosa.pacheco@company.com", department: "Finance", designation: "Accountant", period: "Oct 2025", baseSalary: "$4,800", allowances: "$250", actualSalary: "$5,050", deductions: "$100", netPay: "$4,950", status: "On Hold" },
  { id: "PAY-004", name: "Rita Neri", email: "rita.neri@company.com", department: "Marketing", designation: "Marketing Executive", period: "Oct 2025", baseSalary: "$4,200", allowances: "$300", actualSalary: "$4,500", deductions: "$120", netPay: "$4,380", status: "Paid" },
  { id: "PAY-005", name: "Dora Pacheco", email: "dora.pacheco@company.com", department: "Design", designation: "UI/UX Designer", period: "Oct 2025", baseSalary: "$4,600", allowances: "$400", actualSalary: "$5,000", deductions: "$80", netPay: "$4,920", status: "Paid" },
  { id: "PAY-006", name: "Tomas Neri", email: "tomas.neri@company.com", department: "Operations", designation: "Operations Lead", period: "Oct 2025", baseSalary: "$5,500", allowances: "$600", actualSalary: "$6,100", deductions: "$200", netPay: "$5,900", status: "Paid" },
  { id: "PAY-007", name: "Fabio Moura", email: "fabio.moura@company.com", department: "Admin", designation: "Office Administrator", period: "Oct 2025", baseSalary: "$3,800", allowances: "$250", actualSalary: "$4,050", deductions: "$50", netPay: "$4,000", status: "Processing" },
  { id: "PAY-008", name: "Caio Duarte", email: "caio.duarte@company.com", department: "Sales", designation: "Sales Manager", period: "Oct 2025", baseSalary: "$6,000", allowances: "$800", actualSalary: "$6,800", deductions: "$200", netPay: "$6,600", status: "Paid" },
  { id: "PAY-009", name: "Lina Alves", email: "lina.alves@company.com", department: "Customer Support", designation: "Support Specialist", period: "Oct 2025", baseSalary: "$3,900", allowances: "$150", actualSalary: "$4,050", deductions: "$70", netPay: "$3,980", status: "Processing" },
  { id: "PAY-010", name: "Tais Pacheco", email: "tais.pacheco@company.com", department: "Logistics", designation: "Warehouse Supervisor", period: "Oct 2025", baseSalary: "$4,400", allowances: "$200", actualSalary: "$4,600", deductions: "$80", netPay: "$4,520", status: "Paid" },
  { id: "PAY-011", name: "Lia Alves", email: "lia.alves@company.com", department: "Legal", designation: "Legal Advisor", period: "Oct 2025", baseSalary: "$5,800", allowances: "$350", actualSalary: "$6,150", deductions: "$180", netPay: "$5,970", status: "Paid" },
  { id: "PAY-012", name: "Lara Moura", email: "lara.moura@company.com", department: "Engineering", designation: "QA Engineer", period: "Oct 2025", baseSalary: "$4,700", allowances: "$200", actualSalary: "$4,900", deductions: "$90", netPay: "$4,810", status: "Processing" },
  { id: "PAY-013", name: "Enzo Alves", email: "enzo.alves@company.com", department: "Public Relations", designation: "PR Manager", period: "Oct 2025", baseSalary: "$5,200", allowances: "$300", actualSalary: "$5,500", deductions: "$120", netPay: "$5,380", status: "On Hold" },
  { id: "PAY-014", name: "Hugo Alves", email: "hugo.alves@company.com", department: "Procurement", designation: "Purchase Officer", period: "Oct 2025", baseSalary: "$4,300", allowances: "$250", actualSalary: "$4,550", deductions: "$70", netPay: "$4,480", status: "Paid" },
  { id: "PAY-015", name: "Celia Alves", email: "celia.alves@company.com", department: "Research & Development", designation: "Data Scientist", period: "Oct 2025", baseSalary: "$6,700", allowances: "$600", actualSalary: "$7,300", deductions: "$250", netPay: "$7,050", status: "Paid" },
];
