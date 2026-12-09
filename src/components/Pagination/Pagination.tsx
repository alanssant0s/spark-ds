import { cn } from "../../lib/cn";
import { Button } from "../Button";
import { Text } from "../Text";

export type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
};

export function Pagination({ page, totalPages, onPageChange, className }: PaginationProps) {
  return (
    <div className={cn("flex items-center justify-between gap-4", className)}>
      <Text variant="caption" tone="muted-80">
        Página {page} de {totalPages}
      </Text>
      <div className="flex gap-2">
        <Button
          variant="pearl"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Anterior
        </Button>
        <Button
          variant="pearl"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Próxima
        </Button>
      </div>
    </div>
  );
}
