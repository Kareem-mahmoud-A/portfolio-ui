import React from "react";

export default function KpiCard({ label, value, hint, delta, sub, icon }) {
  const direction = !delta ? null : delta.startsWith("+") || delta.startsWith("▲") ? "up" : delta.startsWith("-") || delta.startsWith("▼") ? "down" : "flat";
  return (
    <div className="kpi" title={hint || undefined}>
      <div className="kpi-head">
        <div className="kpi-label" style={hint ? { cursor: "help" } : undefined}>{label}</div>
        {icon ? <span className="kpi-icon" aria-hidden="true">{icon}</span> : null}
      </div>
      <div className="kpi-value">{value}</div>
      {sub ? <div className="kpi-sub">{sub}</div> : null}
      {delta ? <div className={`kpi-delta ${direction}`}>{delta}</div> : null}
    </div>
  );
}
