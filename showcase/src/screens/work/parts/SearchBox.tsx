import { TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { cn } from "@ds/lib/cn";

export type SearchBoxProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  className?: string;
};

/** Campo de busca de toolbar (lupa de 18px à esquerda, 208px de largura como no tema). */
export function SearchBox({ value, onChange, placeholder, className }: SearchBoxProps) {
  return (
    <TextField
      value={value}
      placeholder={placeholder}
      aria-label={placeholder}
      leading={<Icon name="tabler:search" className="size-4.5" />}
      className={cn("w-full sm:w-52", className)}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
