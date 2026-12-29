# Design System — v2.0

One SaaS & Enterprise component quality bar, distinct product identities. `@kareem/portfolio-ui` provides the token architecture, responsive shell, elevated card primitives, and accessibility rules; each product owns its visual identity via `html[data-brand="..."]` and optional `data-theme="dark"`.

## Product Identity Matrix (`data-brand`)

| Brand | Domain | Default Surface | Signature Palette |
|---|---|---|---|
| `olist` | Executive E-Commerce Analytics | Light SaaS canvas + dark navy sidebar | `#0f172a` sidebar, `#1d4ed8` royal blue, `#d97706` amber |
| `cmapss` | Aerospace Predictive Maintenance | Dark industrial telemetry (`#070c15`) | `#38bdf8` cyan telemetry, `#f59e0b` amber RUL, `#22c55e` healthy |
| `demand` | Inventory Intelligence | Crisp teal-slate canvas + deep teal sidebar | `#0b292e` sidebar, `#0d7477` teal, `#d97706` forecast amber |
| `pharmacy` | Pharmacy Management Intelligence (RTL) | Clinical crisp white + deep emerald sidebar | `#0c3b36` sidebar, `#0f766e` emerald, `#b45309` bronze |
| `nsl` | Security Operations (SOC) | Obsidian dark (`#060a10`) | `#38bdf8` detector cyan, `#f59e0b` warning, `#ef4444` alert |
| `pm25` | Environmental Air Quality Monitoring | Clean sky-slate + deep ocean sidebar | `#0c2b36` sidebar, `#0e7490` cyan-sky, `#d97706` AQI warn |

## Core Tokens
- **Surfaces & Elevation:** `--bg`, `--surface`, `--surface-2`, `--surface-3`, `--hairline`, `--hairline-strong`, `--elev-1`, `--elev-2`, `--elev-3` (set to `none` in dark themes).
- **Sidebar Tokens:** `--sidebar-bg`, `--sidebar-border`, `--sidebar-text`, `--sidebar-text-hi`, `--sidebar-muted`, `--sidebar-hover-bg`, `--sidebar-active-bg`, `--sidebar-active-text`.
- **Semantic Status:** `--ok`, `--warn`, `--crit`, `--info` with `-soft` pill backgrounds; colour is always paired with words.
- **Typography:** Inter (UI + tabular figures `font-feature-settings: "tnum" 1`), Fraunces (optional editorial display), monospace for telemetry/metrics.
- **RTL Support:** Logical CSS properties (`border-inline-end`, `inset-inline-start`, `text-align: start/end`) ensure native RTL rendering without layout flips.
- **Responsive Breakpoints:** Verified at `360px`, `390px`, `768px`, `1024px`, and `1440px` with zero horizontal overflow.

## Exported Components
`PageShell`, `KpiCard` (supports `label`, `value`, `sub`, `delta`, `hint`, `icon`), `ChartFrame`, `DataTable`, `BarList`, `EmptyState`, `Alert`, `Delta`, `SegmentedControl`, plus number/currency/date formatters.
