import type { FormFieldSpec } from "../FormModal";
import { ROLE_NAMES, USER_STATUSES } from "@/data/crm/roles";

/** Campos do modal "Add New Role" (também usado em "Edit Role"). */
export const ROLE_FIELDS: readonly FormFieldSpec[] = [
  { id: "name", label: "Role Name", placeholder: "e.g. Developer, Project Manager" },
  { id: "description", label: "Description", placeholder: "Brief description" },
  {
    id: "responsibilities",
    label: "Key Responsibilities",
    type: "textarea",
    wide: true,
    placeholder: "Enter responsibilities separated by commas or lines",
  },
  { id: "icon", label: "Role Icon", placeholder: "e.g. shield, briefcase" },
];

/** Campos do modal "Add New User". */
export const USER_FIELDS: readonly FormFieldSpec[] = [
  { id: "name", label: "Full Name", placeholder: "Enter full name" },
  { id: "email", label: "Email", type: "email", placeholder: "Enter email" },
  { id: "role", label: "Role", type: "select", placeholder: "Select role", options: ROLE_NAMES },
  { id: "status", label: "Status", type: "select", placeholder: "Select status", options: USER_STATUSES },
];

const RESPONSIBILITY_SEPARATOR = /[,\n]/;

/** "A, B\nC" → ["A", "B", "C"], descartando vazios. */
export function parseResponsibilities(raw: string): string[] {
  return raw
    .split(RESPONSIBILITY_SEPARATOR)
    .map((item) => item.trim())
    .filter(Boolean);
}
