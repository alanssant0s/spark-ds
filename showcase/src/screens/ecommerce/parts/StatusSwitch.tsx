import { useState } from "react";
import { Switch } from "@ds";

/** Interruptor de status de linha, com estado local. */
export function StatusSwitch({ initial, label }: { initial: boolean; label: string }) {
  const [checked, setChecked] = useState(initial);
  return <Switch checked={checked} onCheckedChange={setChecked} aria-label={label} />;
}
