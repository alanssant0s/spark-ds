import type { ReactNode } from "react";

/** Linguagens suportadas (mesmos nomes de classe do Prism usados no Paces). */
export type CodeLanguage = "markup" | "javascript";

type TokenKind = "tag" | "property" | "attr-name" | "attr-value" | "punctuation" | "string" | "keyword" | "operator" | "plain";

type Token = { text: string; kind: TokenKind };

/** Cores do tema Prism do Paces, mapeadas para os tokens `ds-*`. */
const TOKEN_CLASS: Record<TokenKind, string> = {
  tag: "text-ds-primary",
  property: "text-ds-primary",
  punctuation: "text-ds-primary",
  "attr-name": "text-ds-success",
  string: "text-ds-success",
  "attr-value": "text-ds-danger",
  keyword: "text-ds-danger",
  // Marrom do operador do Prism: o amarelo `warning` escurecido.
  operator: "text-[color-mix(in_srgb,var(--color-ds-warning),black_40%)]",
  plain: "",
};

const JS_KEYWORDS = new Set(["let", "const", "var", "function", "return", "if", "else", "new", "true", "false", "null"]);

const MARKUP_TAG_PATTERN = /(<\/?[\w-]+(?:\s[^<>]*)?\/?>)/g;
const MARKUP_TAG_PARTS = /(<\/?)([\w-]+)|([\w-]+)(=)(")([^"]*)(")|(\/?>)|(\s+)/g;
const JS_PATTERN =
  /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')(?=\s*:)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|([A-Za-z_$][\w$]*)|([{}[\];(),.])|(=>|[=+\-*/<>!&|?:]+)|(\s+)|(.)/g;

function tokenizeTag(tag: string): Token[] {
  const tokens: Token[] = [];
  for (const match of tag.matchAll(MARKUP_TAG_PARTS)) {
    const [, open, name, attr, equals, openQuote, value, closeQuote, close, space] = match;
    if (open !== undefined) tokens.push({ text: open, kind: "tag" }, { text: name, kind: "tag" });
    else if (attr !== undefined)
      tokens.push(
        { text: attr, kind: "attr-name" },
        { text: equals, kind: "punctuation" },
        { text: openQuote, kind: "punctuation" },
        { text: value, kind: "attr-value" },
        { text: closeQuote, kind: "punctuation" },
      );
    else if (close !== undefined) tokens.push({ text: close, kind: "tag" });
    else if (space !== undefined) tokens.push({ text: space, kind: "plain" });
  }
  return tokens;
}

function tokenizeMarkup(source: string): Token[] {
  return source
    .split(MARKUP_TAG_PATTERN)
    .flatMap((part, index): Token[] => (index % 2 === 1 ? tokenizeTag(part) : [{ text: part, kind: "plain" }]));
}

function tokenizeJavascript(source: string): Token[] {
  const tokens: Token[] = [];
  for (const match of source.matchAll(JS_PATTERN)) {
    const [text, property, string, word, punctuation, operator] = match;
    if (property !== undefined) tokens.push({ text, kind: "property" });
    else if (string !== undefined) tokens.push({ text, kind: "string" });
    else if (word !== undefined) tokens.push({ text, kind: JS_KEYWORDS.has(word) ? "keyword" : "plain" });
    else if (punctuation !== undefined) tokens.push({ text, kind: "punctuation" });
    else if (operator !== undefined) tokens.push({ text, kind: "operator" });
    else tokens.push({ text, kind: "plain" });
  }
  return tokens;
}

/** Realce de sintaxe mínimo (equivalente ao Prism do Paces) para os trechos de exemplo. */
export function highlightCode(source: string, language: CodeLanguage): ReactNode[] {
  const tokens = language === "markup" ? tokenizeMarkup(source) : tokenizeJavascript(source);
  return tokens.map((token, index) =>
    token.kind === "plain" ? (
      token.text
    ) : (
      <span key={index} className={TOKEN_CLASS[token.kind]}>
        {token.text}
      </span>
    ),
  );
}
