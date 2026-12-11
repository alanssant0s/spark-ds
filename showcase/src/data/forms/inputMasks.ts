import { code, text, type DocDescription } from "./docRows";

export const INPUTMASK_INTRO =
  "Inputmask is a javascript library that creates an input mask. Inputmask can run against vanilla javascript, jQuery, and jqlite. (Hoverable Inputmask)";

export type MaskRowSpec = {
  id: string;
  title: string;
  format: string;
  /** Preenche da direita para a esquerda (valores monetários, CPF, CNPJ). */
  reverse?: boolean;
};

export const MASK_ROWS: readonly MaskRowSpec[] = [
  { id: "date", title: "Date", format: "00/00/0000" },
  { id: "hour", title: "Hour", format: "00:00:00" },
  { id: "date-hour", title: "Date & Hour", format: "00/00/0000 00:00:00" },
  { id: "zip", title: "ZIP Code", format: "00000-000" },
  { id: "crazy-zip", title: "Crazy ZIP Code", format: "0-00-00-00" },
  { id: "money", title: "Money", format: "000.000.000.000.000,00", reverse: true },
  { id: "money-2", title: "Money 2", format: "#.##0,00", reverse: true },
  { id: "phone", title: "Telephone", format: "0000-0000" },
  { id: "phone-area", title: "Telephone with Area Code", format: "(00) 0000-0000" },
  { id: "phone-us", title: "US Telephone", format: "(000) 000-0000" },
  { id: "cell-sp", title: "São Paulo Cellphones", format: "(00) 00000-0000" },
  { id: "cpf", title: "CPF", format: "000.000.000-00", reverse: true },
  { id: "cnpj", title: "CNPJ", format: "00.000.000/0000-00", reverse: true },
  { id: "ip", title: "IP Address", format: "099.099.099.099" },
];

/** "Add attribute `data-toggle…` `data-mask-format…` [, `data-reverse…`]". */
export function maskDescription(spec: MaskRowSpec): DocDescription {
  const base = [
    text("Add attribute"),
    code('data-toggle="input-mask"'),
    code(`data-mask-format="${spec.format}"`),
  ];
  return spec.reverse ? [...base, text(","), code('data-reverse="true"')] : base;
}
