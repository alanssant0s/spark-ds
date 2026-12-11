import type { ApprovalStatus, AttendanceStatus } from "@/data/hrm/attendance";
import type { DepartmentStatus } from "@/data/hrm/departments";
import type { HolidayStatus } from "@/data/hrm/holidays";
import type { LeaveStatus } from "@/data/hrm/leaves";
import type { PayrollStatus } from "@/data/hrm/payroll";
import type { StaffStatus } from "@/data/hrm/staff";
import type { ToneMap } from "./StatusBadge";

export const ATTENDANCE_TONES: ToneMap<AttendanceStatus> = {
  Present: "success",
  Late: "warning",
  "Half Day": "warning",
  "On Leave": "info",
  Absent: "danger",
};

export const APPROVAL_TONES: ToneMap<ApprovalStatus> = {
  Approved: "success",
  Pending: "warning",
  Rejected: "danger",
};

export const STAFF_TONES: ToneMap<StaffStatus> = {
  Active: "success",
  "On Leave": "warning",
  Probation: "warning",
  "Review Pending": "warning",
  Suspended: "danger",
};

export const DEPARTMENT_TONES: ToneMap<DepartmentStatus> = {
  Active: "success",
  Inactive: "danger",
  "On Hold": "warning",
  Restructuring: "warning",
};

export const LEAVE_TONES: ToneMap<LeaveStatus> = APPROVAL_TONES;

export const HOLIDAY_TONES: ToneMap<HolidayStatus> = {
  Active: "success",
  Optional: "info",
};

export const PAYROLL_TONES: ToneMap<PayrollStatus> = {
  Paid: "success",
  Processing: "warning",
  "On Hold": "danger",
  "Pending Review": "warning",
};
