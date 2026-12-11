import { useId, type ReactNode, type SelectHTMLAttributes } from "react";
import { cn } from "@ds/lib/cn";
import { Icon } from "@/components/Icon";
import type { FilterOption } from "./catalogFilters";

const CONTROL_CLASS =
  "h-9.25 w-full rounded-ds-xs border border-ds-hairline bg-ds-canvas font-ds-text text-ds-body font-normal text-ds-ink-muted-80 outline-none transition-colors placeholder:text-ds-ink-muted-48 focus:border-ds-primary focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ds-primary-focus";

/** Campo com ícone à esquerda (`input-icon-group`). */
function IconField({ icon, className, children }: { icon: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("relative", className)}>
      <Icon
        name={icon}
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ds-ink-muted-48"
      />
      {children}
    </div>
  );
}

export interface ProductSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ProductSearch({ value, onChange }: ProductSearchProps) {
  return (
    <IconField icon="tabler:search" className="w-52">
      <input
        type="search"
        aria-label="Search product name"
        placeholder="Search product name.."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={cn(CONTROL_CLASS, "pr-3 pl-10")}
      />
    </IconField>
  );
}

interface SelectShellProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "className" | "onChange"> {
  onValueChange: (value: string) => void;
  paddingClass: string;
  children: ReactNode;
}

/** `select` nativo sem aparência do navegador, com seta própria. */
function SelectShell({ onValueChange, paddingClass, children, ...props }: SelectShellProps) {
  return (
    <>
      <select
        {...props}
        onChange={(event) => onValueChange(event.target.value)}
        className={cn(CONTROL_CLASS, "cursor-pointer appearance-none", paddingClass)}
      >
        {children}
      </select>
      <Icon
        name="tabler:chevron-down"
        className="pointer-events-none absolute top-1/2 right-3 size-3.5 -translate-y-1/2 text-ds-ink-muted-80"
      />
    </>
  );
}

export interface FilterSelectProps {
  icon: string;
  /** Rótulo da opção vazia ("Category", "Status"...); também nomeia o controle. */
  placeholder: string;
  options: readonly FilterOption[];
  value: string;
  onChange: (value: string) => void;
}

/** Filtro com ícone; a primeira opção ("todos") tem o valor vazio. */
export function FilterSelect({ icon, placeholder, options, value, onChange }: FilterSelectProps) {
  return (
    <IconField icon={icon} className="w-40">
      <SelectShell aria-label={placeholder} value={value} onValueChange={onChange} paddingClass="pr-8 pl-9">
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </SelectShell>
    </IconField>
  );
}

export interface PageSizeSelectProps {
  value: number;
  options: readonly number[];
  onChange: (value: number) => void;
}

export function PageSizeSelect({ value, options, onChange }: PageSizeSelectProps) {
  const id = useId();
  return (
    <div className="relative w-18">
      <SelectShell
        id={id}
        aria-label="Rows per page"
        value={value}
        onValueChange={(next) => onChange(Number(next))}
        paddingClass="pr-8 pl-3"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </SelectShell>
    </div>
  );
}
