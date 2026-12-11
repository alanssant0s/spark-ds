export type DepartmentStatus = "Active" | "Inactive" | "On Hold" | "Restructuring";

export type DepartmentRow = {
  name: string;
  code: string;
  /** Head of department. */
  head: string;
  totalStaff: number;
  established: string;
  status: DepartmentStatus;
};

export const DEPARTMENT_STATUSES: DepartmentStatus[] = ["Active", "Inactive", "On Hold", "Restructuring"];

export const DEPARTMENT_ROWS: DepartmentRow[] = [
  { name: "Human Resources", code: "HR-001", head: "Luiz Alves", totalStaff: 12, established: "Jan 15, 2021", status: "Active" },
  { name: "Finance", code: "FIN-002", head: "Vera Neri", totalStaff: 9, established: "Mar 05, 2020", status: "Active" },
  { name: "Engineering", code: "ENG-003", head: "Marina Duarte", totalStaff: 24, established: "Aug 12, 2019", status: "Active" },
  { name: "Design", code: "DSN-004", head: "Dora Pacheco", totalStaff: 7, established: "Jun 25, 2022", status: "Inactive" },
  { name: "Marketing", code: "MKT-005", head: "Bruno Duarte", totalStaff: 10, established: "May 11, 2023", status: "On Hold" },
  { name: "Operations", code: "OPS-006", head: "Theo Neri", totalStaff: 15, established: "Feb 17, 2020", status: "Active" },
  { name: "Sales", code: "SAL-007", head: "Fran Moura", totalStaff: 18, established: "Oct 08, 2021", status: "Active" },
  { name: "Customer Support", code: "SUP-008", head: "Otto Neri", totalStaff: 20, established: "Jul 02, 2022", status: "Active" },
  { name: "Research & Development", code: "RND-009", head: "Bruno Pacheco", totalStaff: 11, established: "Sep 13, 2021", status: "On Hold" },
  { name: "IT & Infrastructure", code: "IT-010", head: "Anita Alves", totalStaff: 14, established: "Nov 27, 2018", status: "Active" },
];
