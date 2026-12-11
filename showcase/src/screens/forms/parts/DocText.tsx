import { Fragment } from "react";
import type { DocDescription } from "@/data/forms/docRows";
import { CodeText } from "./layout";

/** Renderiza uma descrição com trechos `<code>` em rosa, separados por espaço. */
export function DocText({ segments }: { segments: DocDescription }) {
  return (
    <>
      {segments.map((segment, index) => (
        <Fragment key={index}>
          {index > 0 ? " " : null}
          {segment.kind === "code" ? <CodeText>{segment.text}</CodeText> : segment.text}
        </Fragment>
      ))}
    </>
  );
}
