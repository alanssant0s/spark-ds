---
version: "DESIGN.md Pro"
name: Basecamp Analysis
analyzedBy: getdesign.md
source: "https://getdesign.md/design-md/basecamp"
license: "getdesign.md License — https://getdesign.md/license"
description: Document-like pastel canvases, soft blue action colour, yellow marker highlight. Graphik → Source Sans 3 substitute in this package.
---

# Basecamp brand variation (Innova DS)

Full analysis: https://getdesign.md/basecamp/design-md

Mapped onto semantic `ds-*` tokens via `[data-ds-brand="basecamp"]` in `src/styles/brands.css`. Switch with Appearance FAB or `?brand=basecamp`.

## Key tokens

| Role | Value |
|---|---|
| Primary (Soft Blue) | `#2377d2` |
| Highlight (marker) | `#ffdc74` |
| Highlight dark | `#5d4186` |
| Canvas (mint paper) | `#f5faf6` |
| Surface | `#ffffff` |
| Surface tint | `#f4f5f5` |
| Selected | `#eff5fc` |
| Ink | `#29353c` |
| Ink muted | `#6d767b` |
| Hairline | `#eaebec` |

## Radius (tight document UI)

| Token | Approx |
|---|---|
| xs–sm | 3–6px |
| md–lg | 8–12px |
| pill | 8px (not fully round) |

## Type

- **Source Sans 3** (Graphik substitute)
- Body ~15px, slight negative tracking, weight 400/500/600

## Do's

- Pastel paper canvas behind white sheets
- One soft blue for actions
- Tight radii; stacked soft shadows over hard borders

## Don'ts

- Don't use Loom-style oversized radii
- Don't make every CTA a full pill
- Don't ignore the document-like, plain-spoken voice
