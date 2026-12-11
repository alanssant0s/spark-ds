/** Data ISO `YYYY-MM-DD`. A formatação para exibição fica em `screens/crm/parts/format.ts`. */
export type IsoDate = string;

/** Tons semânticos do Paces, mapeados para os tokens `ds-*` na camada de tela. */
export type Tone = "primary" | "secondary" | "success" | "info" | "warning" | "danger" | "dark" | "neutral";

/** Empresas que aparecem com logotipo nas tabelas do CRM. */
export type BrandKey =
  | "google"
  | "microsoft"
  | "amazon"
  | "airbnb"
  | "dropbox"
  | "openai"
  | "apple"
  | "shell"
  | "figma"
  | "starbucks"
  | "slack"
  | "asana"
  | "meta"
  | "spotify"
  | "hm";

/** Chave das fotos de usuário do tema (`user-1` a `user-10`), usadas só para achar o nome em `PEOPLE`. */
export type PhotoKey =
  | "user-1"
  | "user-2"
  | "user-3"
  | "user-4"
  | "user-5"
  | "user-6"
  | "user-7"
  | "user-8"
  | "user-9"
  | "user-10";

/** Código ISO 3166-1 alpha-2 em maiúsculas (`GB`, `US`...). */
export type CountryCode = string;

export type CountryRef = {
  code: CountryCode;
  /** Texto exibido ao lado da bandeira (`UK`, `US`...). */
  label: string;
};

export type PersonContact = {
  name: string;
  email: string;
};

/** Avatar de uma pessoa: foto do tema ou círculo de iniciais colorido. */
export type AvatarSpec = { photo: PhotoKey } | { tone: Tone };
