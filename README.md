# @innova/lumen-ds

Design System da Innova (Lumen): componentes React + tokens `ds-*`, multi-brand via [getdesign.md](https://getdesign.md).

- **Repo:** `Innova-Publica/lumen-ds` (branches `dev` → `main`)
- **Pacote:** `@innova/lumen-ds` (fonte TypeScript; sem build separado)
- **Peers:** React 19, React DOM 19, Tailwind CSS v4

## Adicionar em um projeto

### 1. Instalar a dependência

Escolha **um** caminho:

#### A) Path local (dev rápido)

Útil quando o DS e a app estão no mesmo disco:

```bash
pnpm add @innova/lumen-ds@file:../../../innova/packages/design-system
```

Ajuste o caminho relativo ao `package.json` da app.

> **CI/Docker:** `file:` apontando para fora do contexto de build **quebra**. Em produção use a opção B.

#### B) Vendor no repositório da app (recomendado para Docker/GHCR)

Copia o pacote para dentro da app (ex.: `vendor/lumen-ds`) e referencia:

```json
{
  "dependencies": {
    "@innova/lumen-ds": "file:./vendor/lumen-ds"
  }
}
```

No `Dockerfile`, copie o vendor **antes** do `pnpm install`:

```dockerfile
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY vendor/lumen-ds ./vendor/lumen-ds
RUN pnpm install --frozen-lockfile --ignore-scripts
```

Para atualizar o vendor a partir do clone do DS:

```bash
rsync -a --delete \
  --exclude node_modules --exclude showcase --exclude .git \
  /caminho/para/design-system/ ./vendor/lumen-ds/
```

(No AdSpark existe `web/scripts/sync-lumen-ds.sh` como referência.)

#### C) Git (sem vendor)

```bash
pnpm add @innova/lumen-ds@github:Innova-Publica/lumen-ds#main
```

Repo privado: configure credencial/token no CI (`git` HTTPS ou SSH).

### 2. Next.js — transpile

O pacote exporta `.ts`/`.tsx` direto. Em `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@innova/lumen-ds"],
};

export default nextConfig;
```

**Turbopack (Next 16):** `file:` em `node_modules` aponta para `src/index.ts` e o bundler falha com `Unknown module type`. Alias o pacote para o source **fora** de `node_modules`:

```ts
import path from "node:path";

const lumenDs = path.join(__dirname, "vendor/lumen-ds/src/index.ts");

const nextConfig: NextConfig = {
  transpilePackages: ["@innova/lumen-ds"],
  turbopack: { resolveAlias: { "@innova/lumen-ds": lumenDs } },
  webpack: (config) => {
    config.resolve.alias = { ...config.resolve.alias, "@innova/lumen-ds": lumenDs };
    return config;
  },
};
```

Vite / outros bundlers: inclua `@innova/lumen-ds` na lista de pacotes a transpilar (equivalente ao `transpilePackages`).

### 3. CSS global (Tailwind v4)

No CSS de entrada da app (ex. `globals.css`):

```css
@import "tailwindcss";

/* Faz o Tailwind enxergar classes usadas dentro do DS */
@source "../../node_modules/@innova/lumen-ds/src";

@import "@innova/lumen-ds/tokens";
@import "../../node_modules/@innova/lumen-ds/src/styles/themes.css";
@import "../../node_modules/@innova/lumen-ds/src/styles/brands.css";
@import "../../node_modules/@innova/lumen-ds/src/styles/craft.css";
```

Ajuste o caminho do `@source` / dos `@import` de `src/styles/*` se o pacote estiver em `vendor/lumen-ds` (aponta para `./vendor/lumen-ds/src` ou `node_modules/@innova/lumen-ds/src` após o install).

Exports oficiais:

| Import | Conteúdo |
|--------|----------|
| `@innova/lumen-ds/tokens` | Design tokens (`@theme` / CSS vars) |
| `@innova/lumen-ds/styles` | `globals.css` do pacote (opcional) |
| `@innova/lumen-ds` | Componentes e helpers |

### 4. Tema e brand no `<html>`

O visual runtime usa atributos no documento:

```html
<html data-ds-theme="light" data-ds-brand="snowflake">
```

Temas: `light` | `dark` | `semi-dark`  
Brands (GetDesign free): `apple`, `loom`, `basecamp`, `snowflake`, `databricks`, `circleci`, `algolia`, `paypal`, `sap`

Helpers JS (opcional):

```ts
import { applyBrandToDocument, applyAccentToDocument } from "@innova/lumen-ds";
```

Accent custom (ex. navy da marca do produto) pode sobrescrever `--color-ds-primary*` no CSS da app **depois** dos imports do DS.

### 5. Usar componentes

```tsx
import { AppShell, Button, Select, Table, Text, TextField } from "@innova/lumen-ds";

export function Example() {
  return (
    <Button variant="primary" size="sm">
      Salvar
    </Button>
  );
}
```

Em toolbars e filtros de lista, prefira `size="sm"` em `TextField` / `Select` / `SearchInput` / `Button` para densidade alinhada.

## Tokens

Use classes / vars `ds-*`. **Não** hardcode hex, px ou fontes nos componentes de produto.

Exemplos:

- Cores: `bg-ds-canvas`, `text-ds-ink`, `border-ds-hairline`, `bg-ds-primary`
- Tipo: `text-ds-body`, `font-ds-text`, `text-ds-caption`
- Raio: `rounded-ds-md`, `rounded-ds-lg`, `rounded-ds-pill`
- Espaço: tokens de spacing do tema

## Onde colocar UI nova

1. Confirme se já existe no Lumen (nome diferente ou composição).
2. Se for **primitivo reutilizável** (Button, Modal, Table, campo, shell…): implemente **neste repo**, com tokens e showcase se couber; depois bump/atualize a dep na app.
3. Na app só entra composição de tela, glue de domínio e wrappers finos.

## Showcase local

```bash
cd showcase
pnpm install
pnpm dev
```

Troca de brand: `?brand=snowflake` (ou FAB de appearance). O showcase deve importar `brands.css`.

## Desenvolvimento do pacote

```bash
pnpm typecheck
```

Fluxo de publicação do DS: commit em `dev`, depois promover/push em `main`. Apps que vendorizam o pacote precisam rodar o sync do vendor e commit na app.

## Referências

- `AGENTS.md` — regras do agente / multi-brand
- `DESIGN.md` (+ `DESIGN-*.md`) — fonte visual por brand
- Exemplo de consumo em produção: AdSpark (`file:./vendor/lumen-ds` + `transpilePackages`)
