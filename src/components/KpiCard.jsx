import React from "react";

export default function KpiCard({ label, value, unit, formula, hint, delta, sub, icon }) {
  const direction = !delta ? null : delta.startsWith("+") || delta.startsWith("▲") ? "up" : delta.startsWith("-") || delta.startsWith("▼") ? "down" : "flat";
  const defText = formula || sub;
  return (
    <div className="kpi" title={hint || formula || undefined}>
      <div className="kpi-head">
        <div className="kpi-label" style={hint ? { cursor: "help" } : undefined}>{label}</div>
        {icon ? <span className="kpi-icon" aria-hidden="true">{icon}</span> : null}
      </div>
      <div className="kpi-value">
        {value}
        {unit ? <span className="kpi-unit">{unit}</span> : null}
      </div>
      {defText ? <div className="kpi-sub">{defText}</div> : null}
      {delta ? <div className={`kpi-delta ${direction}`}>{delta}</div> : null}
    </div>
  );
}
