import type { ReactNode } from "react";
import { Card } from "@ds";

export type DetailLayoutProps = {
  /** Cartão principal (`DetailOverview`), ocupa 3 de 4 colunas. */
  main: ReactNode;
  /** Conteúdo da barra lateral (`DetailSidebar`), dentro de um cartão colado ao principal. */
  sidebar: ReactNode;
};

/** Grade de "View Project" / "Task Details": os dois cartões se encostam no desktop (sem espaço entre eles). */
export function DetailLayout({ main, sidebar }: DetailLayoutProps) {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-4 lg:gap-0">
      <div className="lg:col-span-3">{main}</div>
      <Card flush className="h-full shadow-none lg:rounded-s-none">
        {sidebar}
      </Card>
    </div>
  );
}
