import type { ReactNode } from "react";

/** Trecho de código inline (`<code>` do tema, em tom de perigo). */
export function InlineCode({ children }: { children: ReactNode }) {
  return <code className="font-mono text-ds-caption text-ds-danger">{children}</code>;
}

/** Linhas de instrução separadas por quebra, como os `<br />` do original. */
export function DescriptionLines({ lines }: { lines: readonly ReactNode[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <p key={index}>{line}</p>
      ))}
    </>
  );
}
