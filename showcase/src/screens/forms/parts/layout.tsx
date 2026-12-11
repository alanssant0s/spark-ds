import { Children, Fragment, type ReactNode } from "react";
import { Card } from "@ds";
import { cn } from "@ds/lib/cn";

/** Divisor tracejado entre linhas (`border-default-300 my-5 border-t border-dashed`). */
export function DashedDivider({ className }: { className?: string }) {
  return <div role="separator" className={cn("my-5 border-t border-dashed border-ds-hairline", className)} />;
}

/** Pilha vertical de cartões (`grid grid-cols-1 gap-base`). */
export function CardStack({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-5">{children}</div>;
}

/** Cartão do Spark: título, descrição opcional e corpo com padding de 20px. */
export function FormCard({
  title,
  description,
  actions,
  children,
  bodyClassName,
  flush,
}: {
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  bodyClassName?: string;
  /** Corpo sem padding: use com `CardSection` quando o cartão tem vários blocos. */
  flush?: boolean;
}) {
  return (
    <Card
      title={title}
      description={description}
      actions={actions}
      bodyClassName={bodyClassName}
      flush={flush}
    >
      {children}
    </Card>
  );
}

/** Bloco de um cartão com vários corpos (separados por borda sólida, como no tema). */
export function CardSection({
  children,
  bordered = false,
  className,
  title,
}: {
  children: ReactNode;
  bordered?: boolean;
  className?: string;
  /** Subtítulo da seção (ex.: "Datepicker"). */
  title?: ReactNode;
}) {
  return (
    <div className={cn("p-5", bordered && "border-t border-ds-hairline", className)}>
      {title ? <h4 className="mb-7.5 font-ds-secondary text-ds-card-title font-medium leading-normal text-ds-ink">{title}</h4> : null}
      {children}
    </div>
  );
}

/** Intercala um divisor tracejado entre os filhos. */
export function Divided({ children, divider }: { children: ReactNode; divider?: ReactNode }) {
  const items = Children.toArray(children);
  return (
    <>
      {items.map((child, index) => (
        <Fragment key={index}>
          {index > 0 ? (divider ?? <DashedDivider />) : null}
          {child}
        </Fragment>
      ))}
    </>
  );
}

/** Duas colunas de linhas `label | controle` (`grid lg:grid-cols-2 gap-base`). */
export function RowColumns({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">{children}</div>;
}

/** Uma coluna de `FormRow`, com divisor tracejado entre as linhas. */
export function RowColumn({ children }: { children: ReactNode }) {
  return (
    <div>
      <Divided>{children}</Divided>
    </div>
  );
}

const LABEL_CLASS = "block py-2 font-ds-text text-ds-body font-semibold text-ds-ink";

/** Linha horizontal: rótulo à esquerda (1/3) e controle à direita (2/3). */
export function FormRow({
  label,
  htmlFor,
  children,
  controlClassName,
  labelClassName,
}: {
  label: ReactNode;
  htmlFor?: string;
  children: ReactNode;
  controlClassName?: string;
  labelClassName?: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-1.5 lg:grid-cols-3 lg:gap-9">
      <div>
        {htmlFor ? (
          <label htmlFor={htmlFor} className={cn(LABEL_CLASS, labelClassName)}>
            {label}
          </label>
        ) : (
          <span className={cn(LABEL_CLASS, labelClassName)}>{label}</span>
        )}
      </div>
      <div className={cn("lg:col-span-2", controlClassName)}>{children}</div>
    </div>
  );
}

/** Rótulo vertical de campo (formulários empilhados). */
export function FieldLabel({
  htmlFor,
  children,
  required,
  className,
}: {
  htmlFor?: string;
  children: ReactNode;
  required?: boolean;
  className?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn("mb-2 block font-ds-text text-ds-body font-semibold text-ds-ink", className)}
    >
      {children}
      {required ? <span className="text-ds-danger"> *</span> : null}
    </label>
  );
}

/** Texto de código em rosa (`<code>` do tema). */
export function CodeText({ children }: { children: ReactNode }) {
  return <code className="font-mono text-ds-danger">{children}</code>;
}

/** Texto de ajuda sob o título, em cinza. */
export function MutedText({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("font-ds-text text-ds-body text-ds-ink-muted-48", className)}>{children}</p>;
}

/**
 * Linha de documentação do plugin: título + descrição à esquerda, demo à direita
 * (`grid lg:grid-cols-2`), usada em Select, Pickers, Inputmask e Typeahead.
 */
export function DocRow({
  title,
  description,
  children,
  titleClassName,
  wideControl = false,
}: {
  title: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  titleClassName?: string;
  /** Proporção 1/3 + 2/3 (Range Slider) em vez de 1/2 + 1/2. */
  wideControl?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5",
        wideControl ? "md:grid-cols-2 lg:grid-cols-3" : "lg:grid-cols-2",
      )}
    >
      <div>
        <h5 className={cn("mb-2 font-ds-text text-ds-body font-semibold text-ds-ink", titleClassName)}>{title}</h5>
        {description ? <div className="font-ds-text text-ds-body text-ds-ink-muted-48">{description}</div> : null}
      </div>
      <div className={wideControl ? "md:col-span-1 lg:col-span-2" : undefined}>{children}</div>
    </div>
  );
}

/** Divisor tracejado grande entre `DocRow`s (`hr my-7.5 border-dashed`). */
export function DocDivider() {
  return <hr className="my-7.5 border-0 border-t border-dashed border-ds-hairline" />;
}

/** Lista de `DocRow`s separadas por `DocDivider`. */
export function DocRows({ children }: { children: ReactNode }) {
  return <Divided divider={<DocDivider />}>{children}</Divided>;
}
