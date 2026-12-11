export type LeaveStatus = "Pending" | "Approved" | "Rejected";

export type LeaveRow = {
  employeeId: string;
  employee: string;
  department: string;
  from: string;
  to: string;
  leaveType: string;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
  /** "--" enquanto a solicitação está pendente. */
  approvedBy: string;
};

export const LEAVE_TYPES: string[] = ["Sick Leave", "Casual Leave", "Paid Leave", "Maternity Leave", "Unpaid Leave"];

export const LEAVE_STATUSES: LeaveStatus[] = ["Pending", "Approved", "Rejected"];

export const LEAVE_DEPARTMENTS: string[] = ["HR", "Finance", "IT", "Design", "Operations", "Marketing", "Support"];

export const LEAVE_ROWS: LeaveRow[] = [
  { employeeId: "EMP-1024", employee: "Fabio Duarte", department: "Design", from: "24 Oct 2025", to: "25 Oct 2025", leaveType: "Sick Leave", reason: "Flu and recovery", status: "Pending", appliedOn: "22 Oct 2025", approvedBy: "--" },
  { employeeId: "EMP-1078", employee: "Rosa Pacheco", department: "HR", from: "10 Oct 2025", to: "12 Oct 2025", leaveType: "Casual Leave", reason: "Family event", status: "Approved", appliedOn: "08 Oct 2025", approvedBy: "Eva Leal" },
  { employeeId: "EMP-1091", employee: "Marina Leal", department: "IT", from: "18 Sep 2025", to: "19 Sep 2025", leaveType: "Paid Leave", reason: "Short vacation", status: "Rejected", appliedOn: "15 Sep 2025", approvedBy: "Rosa Pacheco" },
  { employeeId: "EMP-1115", employee: "Miguel Leal", department: "Finance", from: "02 Oct 2025", to: "03 Oct 2025", leaveType: "Casual Leave", reason: "Personal errand", status: "Approved", appliedOn: "29 Sep 2025", approvedBy: "Eva Leal" },
  { employeeId: "EMP-1156", employee: "Eli Moura", department: "Marketing", from: "07 Oct 2025", to: "09 Oct 2025", leaveType: "Sick Leave", reason: "Fever", status: "Approved", appliedOn: "05 Oct 2025", approvedBy: "Rosa Pacheco" },
  { employeeId: "EMP-1182", employee: "Dora Pacheco", department: "Operations", from: "20 Sep 2025", to: "22 Sep 2025", leaveType: "Maternity Leave", reason: "Pre-delivery care", status: "Pending", appliedOn: "18 Sep 2025", approvedBy: "--" },
  { employeeId: "EMP-1199", employee: "Anita Neri", department: "Support", from: "05 Sep 2025", to: "06 Sep 2025", leaveType: "Casual Leave", reason: "Family function", status: "Approved", appliedOn: "03 Sep 2025", approvedBy: "Eva Leal" },
  { employeeId: "EMP-1210", employee: "Lina Pacheco", department: "Admin", from: "25 Aug 2025", to: "26 Aug 2025", leaveType: "Casual Leave", reason: "Out of town", status: "Approved", appliedOn: "22 Aug 2025", approvedBy: "Rosa Pacheco" },
  { employeeId: "EMP-1225", employee: "Clara Pacheco", department: "Sales", from: "15 Aug 2025", to: "16 Aug 2025", leaveType: "Paid Leave", reason: "Wedding attendance", status: "Approved", appliedOn: "12 Aug 2025", approvedBy: "Eva Leal" },
  { employeeId: "EMP-1242", employee: "Vitor Duarte", department: "Logistics", from: "10 Jul 2025", to: "12 Jul 2025", leaveType: "Casual Leave", reason: "Travel with family", status: "Approved", appliedOn: "08 Jul 2025", approvedBy: "Rosa Pacheco" },
];
