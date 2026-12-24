// src/components/ChartFrame.jsx
import React from "react";
import { jsx, jsxs } from "react/jsx-runtime";
var CHART_MARGIN = { top: 6, right: 14, bottom: 6, left: 4 };
var X_AXIS_HEIGHT = 28;
var TICK = { fill: "var(--muted)", fontSize: 11 };
var axisX = {
  tick: TICK,
  tickMargin: 10,
  height: X_AXIS_HEIGHT,
  axisLine: false,
  tickLine: false,
  interval: "preserveStartEnd"
};
var axisY = {
  tick: TICK,
  tickMargin: 8,
  width: 52,
  axisLine: false,
  tickLine: false
};
var gridProps = { stroke: "var(--grid)", vertical: false };
function ChartFrame({ title, note, height = 260, children, aside }) {
  const auto = height === "auto";
  return /* @__PURE__ */ jsxs("section", { className: "chart-card", children: [
    /* @__PURE__ */ jsxs("div", { className: "chart-head", children: [
      /* @__PURE__ */ jsx("h3", { className: "chart-title", children: title }),
      note ? /* @__PURE__ */ jsx("p", { className: "chart-note", children: note }) : null
    ] }),
    /* @__PURE__ */ jsx(
      "div",
      {
        className: auto ? "chart-body chart-body-auto" : "chart-body",
        style: auto ? void 0 : { height },
        children
      }
    ),
    aside ? /* @__PURE__ */ jsx("div", { className: "chart-note", style: { marginTop: 8 }, children: aside }) : null
  ] });
}

// src/components/KpiCard.jsx
import React2 from "react";
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function KpiCard({ label, value, hint, delta }) {
  const direction = !delta ? null : delta.startsWith("+") ? "up" : "down";
  return /* @__PURE__ */ jsxs2("div", { className: "kpi", title: hint || void 0, children: [
    /* @__PURE__ */ jsx2("div", { className: "kpi-label", style: hint ? { cursor: "help" } : void 0, children: label }),
    /* @__PURE__ */ jsx2("div", { className: "kpi-value", children: value }),
    delta ? /* @__PURE__ */ jsx2("div", { className: `kpi-delta ${direction}`, children: delta }) : null
  ] });
}

// src/components/BarList.jsx
import React3 from "react";
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function BarList({ rows, valueFormat, shareFormat }) {
  const max = Math.max(...rows.map((row) => row.value), 1);
  return /* @__PURE__ */ jsx3("ul", { className: "barlist", children: rows.map((row) => /* @__PURE__ */ jsxs3("li", { children: [
    /* @__PURE__ */ jsx3("span", { className: "barlist-label", title: row.label, children: row.label }),
    /* @__PURE__ */ jsx3("span", { className: "barlist-track", children: /* @__PURE__ */ jsx3("span", { className: "barlist-fill", style: { width: `${100 * row.value / max}%` } }) }),
    /* @__PURE__ */ jsx3("span", { className: "barlist-value", children: valueFormat(row.value) }),
    shareFormat ? /* @__PURE__ */ jsx3("span", { className: "barlist-share", children: shareFormat(row.share) }) : null
  ] }, row.label)) });
}

// src/components/DataTable.jsx
import React4 from "react";
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function DataTable({ columns, rows, emptyLabel = "No rows." }) {
  if (!rows.length) return /* @__PURE__ */ jsx4("div", { className: "empty", children: emptyLabel });
  return /* @__PURE__ */ jsxs4("div", { className: "table-shell", children: [
    /* @__PURE__ */ jsx4("div", { className: "table-wrap", children: /* @__PURE__ */ jsxs4("table", { className: "table", children: [
      /* @__PURE__ */ jsx4("thead", { children: /* @__PURE__ */ jsx4("tr", { children: columns.map((column) => /* @__PURE__ */ jsx4("th", { style: column.align ? { textAlign: column.align } : void 0, children: column.label }, column.key)) }) }),
      /* @__PURE__ */ jsx4("tbody", { children: rows.map((row, index) => /* @__PURE__ */ jsx4("tr", { children: columns.map((column) => /* @__PURE__ */ jsx4("td", { style: column.align ? { textAlign: column.align } : void 0, children: column.render ? column.render(row) : row[column.key] }, column.key)) }, row.id ?? index)) })
    ] }) }),
    /* @__PURE__ */ jsx4("p", { className: "table-hint", children: "Scroll the table sideways for the remaining columns." })
  ] });
}

// src/components/EmptyState.jsx
import React5 from "react";
import { jsx as jsx5 } from "react/jsx-runtime";
function EmptyState({ children }) {
  return /* @__PURE__ */ jsx5("div", { className: "empty", children });
}

// src/components/PageShell.jsx
import React6 from "react";
import { jsx as jsx6, jsxs as jsxs5 } from "react/jsx-runtime";
function PageShell({ eyebrow, title, subtitle, badge, filters, footer, children }) {
  return /* @__PURE__ */ jsxs5("main", { className: "main", children: [
    /* @__PURE__ */ jsxs5("div", { className: "topbar", children: [
      /* @__PURE__ */ jsxs5("div", { children: [
        /* @__PURE__ */ jsx6("p", { className: "eyebrow", children: eyebrow }),
        /* @__PURE__ */ jsx6("h1", { children: title }),
        subtitle ? /* @__PURE__ */ jsx6("p", { className: "subtitle", children: subtitle }) : null
      ] }),
      badge ? /* @__PURE__ */ jsx6("div", { className: "topbar-right", children: /* @__PURE__ */ jsx6("span", { className: "period-badge", children: badge }) }) : null
    ] }),
    filters,
    children,
    footer ? /* @__PURE__ */ jsx6("p", { className: "footer-note", children: footer }) : null
  ] });
}

// src/lib/format.js
var money = (v) => {
  if (v === null || v === void 0 || Number.isNaN(v)) return "\u2014";
  if (Math.abs(v) >= 1e6) return `R$ ${(v / 1e6).toFixed(2)}m`;
  if (Math.abs(v) >= 1e3) return `R$ ${(v / 1e3).toFixed(1)}k`;
  return `R$ ${v.toFixed(2)}`;
};
var moneyExact = (v) => {
  if (v === null || v === void 0 || Number.isNaN(v)) return "\u2014";
  return `R$ ${v.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
};
var compactMoney = (v) => {
  if (Math.abs(v) >= 1e6) return `R$${(v / 1e6).toFixed(1)}M`;
  if (Math.abs(v) >= 1e3) return `R$${Math.round(v / 1e3)}k`;
  return `R$${Math.round(v)}`;
};
var number = (v, digits = 0) => v === null || v === void 0 || Number.isNaN(v) ? "\u2014" : v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
var percent = (v, digits = 1) => v === null || v === void 0 || Number.isNaN(v) ? "\u2014" : `${v.toFixed(digits)}%`;
var monthLabel = (iso) => {
  const [y, m] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC"
  });
};
var shortMonth = (iso) => {
  const [y, m] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", {
    month: "short",
    timeZone: "UTC"
  });
};
export {
  BarList,
  CHART_MARGIN,
  ChartFrame,
  DataTable,
  EmptyState,
  KpiCard,
  PageShell,
  TICK,
  X_AXIS_HEIGHT,
  axisX,
  axisY,
  compactMoney,
  gridProps,
  money,
  moneyExact,
  monthLabel,
  number,
  percent,
  shortMonth
};
