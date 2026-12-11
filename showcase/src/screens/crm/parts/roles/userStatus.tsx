import type { UserStatus } from "@/data/crm/roles";
import type { Tone } from "@/data/crm/types";
import { ToneBadge } from "../ToneBadge";

export const USER_STATUS_TONE: Record<UserStatus, Tone> = {
  Active: "success",
  Inactive: "warning",
  Suspended: "danger",
};

export function UserStatusBadge({ status }: { status: UserStatus }) {
  return <ToneBadge tone={USER_STATUS_TONE[status]}>{status}</ToneBadge>;
}
