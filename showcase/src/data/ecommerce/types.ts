/** Tons semânticos usados por badges, ícones e cartões de resumo do módulo Ecommerce. */
export type Tone = "primary" | "secondary" | "success" | "info" | "warning" | "danger";

/** Data e hora já formatadas, como o Spark exibe ("18 Apr, 2025" + "12:24 PM"). */
export type DateTimeLabel = {
  date: string;
  time: string;
};

/** Pessoa com avatar de iniciais (cliente, revisor, gerente...). */
export type Person = {
  name: string;
  email: string;
};

/** Resumo de um cartão de indicadores de topo de página. */
export type CountStat = {
  id: string;
  label: string;
  value: string;
  delta: string;
  deltaTone: Tone;
  icon: string;
  iconTone: Tone;
};
