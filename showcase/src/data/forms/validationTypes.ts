export type FieldValue = string | boolean;

/** Regra de um campo: obrigatório e, opcionalmente, um formato. */
export type FieldRule = {
  requiredMessage: string;
  pattern?: { regex: RegExp; message: string };
};
