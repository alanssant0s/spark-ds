export type StaffStatus = "Active" | "On Leave" | "Probation" | "Suspended" | "Review Pending";

export type StaffRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  /** Rótulo exibido no chip de país (igual ao tema, ex.: "UK"). */
  country: string;
  /** Código ISO 3166-1 alpha-2 usado para desenhar a bandeira. */
  flag: string;
  joined: string;
  role: string;
  department: string;
  status: StaffStatus;
};

export const STAFF_STATUSES: StaffStatus[] = ["Active", "On Leave", "Probation", "Suspended", "Review Pending"];

export const STAFF_DEPARTMENTS: string[] = [
  "Human Resources",
  "IT Department",
  "Operations",
  "Marketing",
  "Finance",
  "Design",
  "Analytics",
  "Product",
  "Quality Assurance",
];

export const STAFF_ROWS: StaffRow[] = [
  { id: "STF-001", name: "Luiz Alves", email: "luiz.alves@company.com", phone: "+1 202 555 0147", country: "US", flag: "us", joined: "Feb 10, 2024", role: "HR Manager", department: "Human Resources", status: "Active" },
  { id: "STF-002", name: "Lia Pacheco", email: "lia.pacheco@company.com", phone: "+44 7700 900123", country: "UK", flag: "gb", joined: "Jan 25, 2024", role: "Software Engineer", department: "IT Department", status: "On Leave" },
  { id: "STF-003", name: "Celia Neri", email: "celia.neri@company.com", phone: "+61 401 222 890", country: "AU", flag: "au", joined: "Mar 05, 2024", role: "Project Coordinator", department: "Operations", status: "Suspended" },
  { id: "STF-004", name: "Fabio Moura", email: "fabio.moura@company.com", phone: "+1 303 555 0172", country: "CA", flag: "ca", joined: "Apr 18, 2024", role: "Marketing Lead", department: "Marketing", status: "Active" },
  { id: "STF-005", name: "Theo Moura", email: "theo.moura@company.com", phone: "+49 1512 345678", country: "GE", flag: "de", joined: "May 12, 2024", role: "Financial Analyst", department: "Finance", status: "Active" },
  { id: "STF-006", name: "Ursula Alves", email: "ursula.alves@company.com", phone: "+33 6 12 34 56 78", country: "FR", flag: "fr", joined: "Jun 02, 2024", role: "UX Designer", department: "Design", status: "Probation" },
  { id: "STF-007", name: "Elisa Alves", email: "elisa.alves@company.com", phone: "+34 612 345 678", country: "SP", flag: "es", joined: "Jul 21, 2024", role: "Data Analyst", department: "Analytics", status: "Active" },
  { id: "STF-008", name: "Milo Pacheco", email: "milo.pacheco@company.com", phone: "+39 347 123 4567", country: "IT", flag: "it", joined: "Aug 08, 2024", role: "QA Tester", department: "Quality Assurance", status: "Review Pending" },
  { id: "STF-009", name: "Ivo Alves", email: "ivo.alves@company.com", phone: "+41 79 123 4567", country: "SW", flag: "ch", joined: "Sep 15, 2024", role: "Legal Advisor", department: "Legal", status: "Active" },
  { id: "STF-010", name: "Noa Neri", email: "noa.neri@company.com", phone: "+65 8123 4567", country: "SI", flag: "sg", joined: "Oct 04, 2024", role: "Sales Executive", department: "Sales", status: "Probation" },
  { id: "STF-011", name: "Hugo Alves", email: "hugo.alves@company.com", phone: "+31 6 12 34 56 78", country: "NE", flag: "nl", joined: "Nov 11, 2024", role: "Network Administrator", department: "IT Department", status: "Active" },
  { id: "STF-012", name: "Breno Pacheco", email: "breno.pacheco@company.com", phone: "+353 86 123 4567", country: "IR", flag: "ie", joined: "Dec 02, 2024", role: "Content Strategist", department: "Marketing", status: "Review Pending" },
  { id: "STF-013", name: "Ines Moura", email: "ines.moura@company.com", phone: "+351 912 345 678", country: "PO", flag: "pt", joined: "Dec 18, 2024", role: "Product Manager", department: "Product", status: "Active" },
];
