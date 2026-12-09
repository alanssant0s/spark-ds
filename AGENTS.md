# Innova Design System (multi-brand)

## Design system
- Brands (GetDesign free): Apple, Loom, Basecamp, Snowflake, Databricks, CircleCI, Algolia, PayPal, SAP.
- Use semantic `ds-*` tokens. Never hard-code hex/px/font in components.
- Runtime switch: `data-ds-brand` via `src/styles/brands.css` + Appearance FAB (`?brand=`).
- Showcase must import `brands.css` (`showcase/src/index.css`).

Sources: https://getdesign.md — slugs match brand ids (`databricks`, `circleci`, `algolia`, `paypal`, `sap`, …).
