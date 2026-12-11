import { useState, type ReactNode } from "react";
import { Card } from "@ds";
import { MailSidebar, type MailSidebarProps } from "./MailSidebar";
import { PaneToggle, ResponsivePane } from "./ResponsivePane";

export type MailLayoutProps = MailSidebarProps & {
  /** Recebe o botão hambúrguer (visível abaixo de `lg`) para posicionar no cabeçalho. */
  children: (paneToggle: ReactNode) => ReactNode;
};

/** Moldura de duas colunas compartilhada por inbox, detalhe e composição. */
export function MailLayout({ children, ...sidebar }: MailLayoutProps) {
  const [paneOpen, setPaneOpen] = useState(false);
  return (
    <div className="lg:flex lg:h-[calc(100vh-200px)] lg:min-h-[30rem] lg:gap-1.25">
      <ResponsivePane title="Mail" open={paneOpen} onClose={() => setPaneOpen(false)} className="w-56.5 shrink-0">
        <Card flush className="h-full" bodyClassName="h-full overflow-y-auto">
          <MailSidebar {...sidebar} />
        </Card>
      </ResponsivePane>
      <div className="h-[calc(100vh-200px)] min-h-[30rem] min-w-0 flex-1 lg:h-full">
        {children(<PaneToggle onClick={() => setPaneOpen(true)} label="Open mail menu" />)}
      </div>
    </div>
  );
}
