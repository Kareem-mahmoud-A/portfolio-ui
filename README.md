# portfolio-ui

The design system behind Kareem Mahmoud's portfolio projects: paper, ink and bronze, one serif for
headings, tabular figures for every number, light as the default theme.

It exists so the projects share one visual language instead of four lookalikes that drift. The
Olist commerce analytics site and the C-MAPSS predictive maintenance site both consume this package
at a pinned tag.

## What is in it

| Export | What it does |
| --- | --- |
| `tokens.css` | Every colour, space, radius and type size as a CSS variable, the light and dark themes, the fonts, and the shared layout: shell, sidebar, cards, KPI strip, bar list, table, section headings, responsive rules |
| `ChartFrame` | The frame every chart renders inside. It owns the plot margins and axis defaults so a tick label is never clipped, plus `axisX`, `axisY`, `gridProps`, `TICK`, `CHART_MARGIN` |
| `KpiCard` | One metric: label, value, optional delta with a stated comparison |
| `BarList` | A ranked list: label, bar, value, optional share. One component, one bar height, everywhere |
| `DataTable` | A table with a scroll affordance on narrow screens rather than silent clipping |
| `EmptyState` | What a panel says when there is nothing to show, instead of an empty box |
| `PageShell` | Page frame: eyebrow, title, subtitle, badge, filters slot, footer |
| `format` | `money`, `moneyExact`, `compactMoney`, `number`, `percent`, `monthLabel`, `shortMonth` |

What deliberately stays in each app: the filter controls, because what you can filter on is app
specific, and any chart type that only one project needs.

## Use it

```json
"dependencies": { "@kareem/portfolio-ui": "github:Kareem-mahmoud-A/portfolio-ui#v1.0.0" }
```

```jsx
import "@kareem/portfolio-ui/tokens.css";
import { PageShell, KpiCard, ChartFrame, BarList } from "@kareem/portfolio-ui";
```

React 18 or newer is a peer dependency and is not bundled.

## Build

```bash
npm install
node build.mjs      # writes dist/index.js, dist/tokens.css, dist/fonts
```

The package ships plain ESM, so a consuming Vite app needs no special configuration.

## Licence

MIT for the code. The palette, type choices and layout are the project's own work.
