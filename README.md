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

## Known constraint: url() references in the shared CSS

A consuming Vite build leaves `url()` references inside CSS imported from
`node_modules` untouched. Point `tokens.css` at separate font files and every
consumer silently falls back to system fonts while the build reports success,
which is how a deployed site loses its typeface without anyone noticing.

The fix, already applied in `build.mjs`: inline the fonts as data URIs so the
stylesheet is self-contained.

```js
css = css.replace(/url\("\.\.\/fonts\/([^"]+)"\)/g, (_m, name) =>
  `url("data:font/woff2;base64,${readFileSync(`fonts/${name}`).toString("base64")}")`);
```

If you add an image or another font to `tokens.css`, inline it the same way, or
it will 404 only in a deployed consumer. Check with
`grep -c "data:font/woff2" dist/assets/*.css` after a build: zero means the
fonts are being referenced, not shipped.

## Known constraint: grid rules and metric counts

The shared `.kpi-grid` assumes six metrics: three per row below 1400px. A page
with four metrics gets three and a stranded fourth. A consumer with a different
count overrides it, and the override needs a more specific selector than the
package's (`.main .kpi-grid`) because the package CSS can land after the app CSS
in the bundle.

## Build

```bash
npm install
node build.mjs      # writes dist/index.js, dist/tokens.css, dist/fonts
```

The package ships plain ESM, so a consuming Vite app needs no special configuration.

## Licence

MIT for the code. The palette, type choices and layout are the project's own work.
