import { Icon as IconifyIcon, addCollection } from "@iconify/react";
import { FLAGS_COLLECTION, type FlagCode } from "@/data/dashboards/flags";

addCollection(FLAGS_COLLECTION);

export type FlagProps = {
  code: FlagCode;
  label: string;
  className?: string;
};

/** Bandeira redonda (circle-flags) offline. */
export function Flag({ code, label, className = "size-5" }: FlagProps) {
  return <IconifyIcon icon={`circle-flags:${code}`} className={className} aria-label={label} role="img" />;
}
