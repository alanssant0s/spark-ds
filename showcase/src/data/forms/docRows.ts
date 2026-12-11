/** Trecho de uma descrição: texto corrido ou `<code>` em rosa. */
export type DocSegment = { kind: "text" | "code"; text: string };

export type DocDescription = readonly DocSegment[];

export const text = (value: string): DocSegment => ({ kind: "text", text: value });
export const code = (value: string): DocSegment => ({ kind: "code", text: value });

/** Linha de documentação: título e descrição (usada por Select, Pickers e Inputmask). */
export type DocRowSpec = {
  id: string;
  title: string;
  description: DocDescription;
};
