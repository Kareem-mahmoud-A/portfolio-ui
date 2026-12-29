# Design system — v1.1

One component quality, thirteen identities. The package supplies tokens, primitives and the rules;
each product supplies its own identity through `data-brand` on `<html>`. Nothing here forces a
layout on a product, and no two products share a palette.

## Why an identity layer

The failure this system is built to prevent is the portfolio that looks like one template repeated.
Components are therefore written against semantic tokens only — `--accent`, `--series-1`, `--radius-md`,
`--font-display` — and never against a colour. A product changes identity by setting those tokens in
one block:

```css
html[data-brand="cmapss"] { --accent: #b45309; --radius-md: 2px; --series-2: #3f6b52; }
```

Shipped identities: `olist` (ink navy, brass, square corners, serif display), `cmapss` (steel and
amber, 2px corners), `demand` (deep teal, sand, soft corners), `pharmacy` (green and bronze),
`nsl` (near-black SOC surface, signal red, sky-blue series), `pm25` (sky and earth). A product
without a brand block gets the neutral paper/ink/bronze base.

## Tokens

**Colour.** Ground, surface, surface-2/3, hairline, hairline-strong, text, text-2, muted, accent,
accent-strong, accent-soft, ok/warn/crit/info with a `-soft` companion for each, five series colours
and a grid colour. Light is the default; `html[data-theme="dark"]` is the secondary theme. Every
status colour is always paired with a word in the interface — colour alone never carries meaning.

**Type.** `--text-2xs` 10.5 → `--text-display` 34. Body is 14, labels 11, metrics 26, display 34.
Line height 1.6 for prose, 1.25 for figures. Figures are tabular (`font-feature-settings: "tnum" 1`)
everywhere, so a column of numbers lines up.

**Space.** 4, 8, 12, 16, 24, 32, 48, 64. Card padding is 16 or 24; section gaps are 24 or 32. Nothing
uses an odd number.

**Radius.** Three steps only: small (inputs, chips), medium (cards, tables), large (panels). Products
shift the values, never the roles.

**Elevation.** Three steps: 1 for resting cards, 2 for raised cards, 3 for popovers. Dark themes set
all three to none — a shadow on a dark surface reads as dirt.

**Focus.** One ring: `--focus`, a 2px gap then a 2px accent ring. Applied globally to `:focus-visible`.

## Components

`PageShell` — sidebar, brand, navigation, main region. The only place navigation lives.
`KpiCard` — label, figure, optional delta, optional hint. Label is uppercase 10px; figure is the
largest thing in the card.
`ChartFrame` — title, caption, legend slot, fixed plot margins and axis styles so two charts on one
page share a grid.
`DataTable` — sticky header, tabular figures, sortable columns with `aria-sort`, empty state.
`BarList` — ranked horizontal bars with a value column, for "top N" answers.
`EmptyState` — a sentence, not an empty box.
`Alert` *(new)* — insight, warning or assumption, with a tone that is stated in words as well.
`SegmentedControl` *(new)* — period switch built on radio inputs, so arrow keys work natively.
`Delta` *(new)* — a change against a required base; refuses to render without one.

## Rules a product must follow

1. One accent per product, plus the status colours. A fourth hue turns a dashboard into a rainbow.
2. A chart starts at zero unless the chart is explicitly a rate or an index, and the caption says which.
3. A filter must filter rows. A control that swaps between pre-computed totals is not a filter and is
   not called one.
4. No button without a handler. No "Live" label on static data. No forecast drawn as a measurement.
5. Every page states its data source, its period and its licence in the shell, not in a footnote.
6. Empty, loading and error states are designed, not left to chance.
7. Responsive to 360px: tables scroll inside their own container, never the page.
8. Contrast meets WCAG AA (4.5:1 for body, 3:1 for large text); the muted token is set to clear it.

## Using it

```jsx
import { PageShell, KpiCard, ChartFrame, DataTable, Alert } from "@kareem/portfolio-ui";
import "@kareem/portfolio-ui/tokens.css";
```

```html
<html lang="en" data-brand="olist" data-theme="light">
```

Static pages (the ones built by `build_demo.py`) cannot import a React package. They copy
`dist/tokens.css` into the page at build time and use the same class names, so one stylesheet still
governs every product.
