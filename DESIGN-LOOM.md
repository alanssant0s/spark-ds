---
version: "DESIGN.md Pro"
name: Loom Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/loom"
license: "getdesign.md License — https://getdesign.md/license"
description: Async video messaging. Crisp white paper, confident cobalt blue, pillowy rounded surfaces. Charlie → Plus Jakarta Sans substitute in this package.
---

# Loom brand variation (Innova DS)

Full analysis: https://getdesign.md/loom/design-md

This package maps Loom onto the same semantic `ds-*` tokens used by Apple via `[data-ds-brand="loom"]` in `src/styles/brands.css`. Components do not branch on brand — switch live in the Appearance FAB (`?brand=loom`).

## Key tokens

| Role | Value |
|---|---|
| Primary (Cobalt) | `#1868db` |
| Primary focus / sky | `#4d8ced` |
| Soft blue wash | `#e9f2fe` |
| Discovery purple | `#964ac0` |
| Lavender wash | `#f8eefe` |
| Canvas | `#ffffff` |
| Mist | `#f0f1f2` |
| Ink | `#292a2e` |
| Muted | `#7d818a` |
| Hairline | `#e4e2e7` |
| Charcoal | `#1f1f21` |

## Radius (pillowy)

| Token | Value |
|---|---|
| xs | 2px |
| sm | 12px |
| md | 24px |
| lg | 44px |
| xl | 72px (pastel cards — use via custom class if needed) |
| full / pill | 9999px |

## Type

- Display / text: **Plus Jakarta Sans** (Charlie Display/Text substitute)
- Body ~16px / 1.5; display weights 700; relaxed lead 1.5–1.65

## Do's

- One action colour (cobalt) for CTAs and active indicators
- Fully-round pills; soft media radii
- Whitespace + colour bands for depth more than shadows

## Don'ts

- Don't square off pills / signature cards
- Don't add a second action colour (purple is storytelling only)
- Don't over-shadow
