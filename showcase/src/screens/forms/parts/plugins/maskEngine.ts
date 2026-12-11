const DIGIT = /\d/;
const THOUSANDS_GROUP = 3;
/** Posições do formato: `0` dígito obrigatório, `9` dígito opcional, `#` dígito repetível. */
const isSlot = (symbol: string): boolean => symbol === "0" || symbol === "9" || symbol === "#";

/** Preenchimento da esquerda para a direita; literais já digitados ou próximos são inseridos. */
function applyForward(input: string, format: string): string {
  let result = "";
  let position = 0;
  for (const typed of input) {
    while (position < format.length) {
      const symbol = format[position];
      if (isSlot(symbol)) {
        if (DIGIT.test(typed)) {
          result += typed;
          if (symbol !== "#") position += 1;
        } else if (symbol === "9" && format[position + 1] === typed) {
          // Dígito opcional omitido: o usuário digitou o separador seguinte.
          result += typed;
          position += 2;
        }
        break;
      }
      result += symbol;
      position += 1;
      if (symbol === typed) break;
    }
    if (position >= format.length) break;
  }
  return result;
}

/** Preenchimento da direita para a esquerda (valores monetários, CPF, CNPJ). */
function applyReverse(input: string, format: string): string {
  const digits = input.replace(/\D/g, "");
  let remaining = digits.length;
  let result = "";
  for (let position = format.length - 1; position >= 0 && remaining > 0; position -= 1) {
    const symbol = format[position];
    if (isSlot(symbol)) {
      remaining -= 1;
      result = digits[remaining] + result;
    } else {
      result = symbol + result;
    }
  }
  if (remaining > 0 && format.includes("#")) {
    const separator = format.replace(/[#09]/g, "")[0] ?? "";
    let head = digits.slice(0, remaining);
    const groups: string[] = [];
    while (head.length > THOUSANDS_GROUP) {
      groups.unshift(head.slice(-THOUSANDS_GROUP));
      head = head.slice(0, -THOUSANDS_GROUP);
    }
    groups.unshift(head);
    const prefix = groups.join(separator);
    // O primeiro símbolo literal à esquerda do último "#" já foi inserido.
    return result.startsWith(separator) ? prefix + result : prefix + separator + result;
  }
  return result.replace(/^[^\d]+/, "");
}

/** Aplica o formato (`00/00/0000`, `#.##0,00`...) ao texto digitado. */
export function applyMask(input: string, format: string, reverse: boolean): string {
  return reverse ? applyReverse(input, format) : applyForward(input, format);
}
