# @innova/design-system

Design System da Innova baseado no catálogo **Apple** do [getdesign.md](https://getdesign.md/apple/design-md).

## Stack

- React 19 + TypeScript
- Tailwind CSS v4 (`@theme` tokens)
- Fonte: `DESIGN.md` (fonte de verdade visual)

## Uso em uma app Next.js

1. Linke o pacote (workspace / `file:` / path alias).
2. No CSS global da app:

```css
@import "tailwindcss";
@import "@innova/design-system/tokens";
```

3. Importe componentes:

```tsx
import { Button, ProductTile, Text } from "@innova/design-system";

export function Hero() {
  return (
    <ProductTile
      surface="light"
      title="Novo produto"
      tagline="Simples. Poderoso."
      primaryAction={{ label: "Saiba mais", href: "/produto" }}
      secondaryAction={{ label: "Comprar", href: "/comprar" }}
    />
  );
}
```

## Tokens

Classes Tailwind geradas a partir do prefixo `ds`:

- Cores: `bg-ds-primary`, `text-ds-ink`, `bg-ds-canvas-parchment`
- Tipo: `text-ds-hero-display`, `text-ds-body`, `font-ds-display`
- Raio: `rounded-ds-pill`, `rounded-ds-lg`
- Espaço: `p-ds-section`, `gap-ds-lg`
- Sombra de produto: `shadow-ds-product` (só em imagery)

## Regras

Siga `DESIGN.md` e `AGENTS.md`. Não hardcode hex/px/font fora dos tokens.
