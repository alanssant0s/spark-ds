import type { RouteMap } from "@/routes/types";

/** Títulos e trilhas seguem o `page-title-head` do Paces (a sidebar usa rótulos diferentes). */
export const routes: RouteMap = {
  "apps-hrm-staffs": {
    load: () => import("./StaffsScreen"),
    title: "Staffs",
    breadcrumb: ["HRM", "Staffs"],
  },
  "apps-hrm-staff-profile": {
    load: () => import("./StaffProfileScreen"),
    title: "Staff Profile",
    breadcrumb: ["HRM", "Staff Profile"],
  },
  "apps-hrm-staff-add": {
    load: () => import("./StaffAddScreen"),
    title: "Add Staff",
    breadcrumb: ["HRM", "Add Staff"],
  },
  "apps-hrm-departments": { load: () => import("./DepartmentsScreen") },
  "apps-hrm-attendance": { load: () => import("./AttendanceScreen") },
  "apps-hrm-leaves": {
    load: () => import("./LeavesScreen"),
    title: "Leaves",
    breadcrumb: ["HRM", "Leaves"],
  },
  "apps-hrm-leave-add": {
    load: () => import("./LeaveAddScreen"),
    title: "Add Leave",
    breadcrumb: ["HRM", "Add Leave"],
  },
  "apps-hrm-holidays": { load: () => import("./HolidaysScreen") },
  "apps-hrm-payroll": { load: () => import("./PayrollScreen") },
  "apps-hrm-create-salary-slip": {
    load: () => import("./SalarySlipScreen"),
    title: "Salary Slip",
    breadcrumb: ["HRM", "Salary Slip"],
  },
};
