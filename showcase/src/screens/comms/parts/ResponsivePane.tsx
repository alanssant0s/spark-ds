import type { ReactNode } from "react";
import { Drawer } from "@ds";
import { IconTipButton } from "./IconTipButton";

export type ResponsivePaneProps = {
  /** Título do drawer em telas abaixo de `lg`. */
  title: string;
  open: boolean;
  onClose: () => void;
  /** Classes do container visível a partir de `lg`. */
  className?: string;
  children: ReactNode;
};

/**
 * Painel lateral fixo em `lg+` e offcanvas (Drawer) abaixo disso.
 * O conteúdo é o mesmo nos dois modos.
 */
export function ResponsivePane({ title, open, onClose, className, children }: ResponsivePaneProps) {
  return (
    <>
      <div className={["hidden lg:block", className].filter(Boolean).join(" ")}>{children}</div>
      <div className="lg:hidden">
        <Drawer open={open} onClose={onClose} title={title} side="left">
          {children}
        </Drawer>
      </div>
    </>
  );
}

/** Botão hambúrguer que abre o `ResponsivePane`; some em `lg+`. */
export function PaneToggle({ onClick, label }: { onClick: () => void; label: string }) {
  return <IconTipButton icon="tabler:menu-4" label={label} onClick={onClick} className="lg:hidden" />;
}
