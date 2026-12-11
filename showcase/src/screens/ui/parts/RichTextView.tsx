import { Fragment } from "react";
import type { RichText } from "../../../data/ui/richText";
import { Code } from "./Code";

/** Renderiza `RichText`: texto simples, `<code>` e `<b>`. */
export function RichTextView({ value }: { value: RichText }) {
  if (typeof value === "string") return <>{value}</>;
  return (
    <>
      {value.map((part, index) => {
        if (typeof part === "string") return <Fragment key={index}>{part}</Fragment>;
        if ("code" in part) return <Code key={index}>{part.code}</Code>;
        return <b key={index}>{part.bold}</b>;
      })}
    </>
  );
}
