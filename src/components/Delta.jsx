import React from "react";

/** A change against a named base. `base` is required: a delta without a base
 *  is decoration, and the component refuses to render one. */
export default function Delta({ value, base, invert = false, suffix = "" }) {
  if (!base) return <span className="delta flat">no comparable period</span>;
  const d = (value - base) / base;
  const good = invert ? d < 0 : d > 0;
  const tone = Math.abs(d) < 0.005 ? "flat" : good ? "up" : "down";
  const arrow = Math.abs(d) < 0.005 ? "=" : d > 0 ? "▲" : "▼";
  return (
    <span className={`delta ${tone}`} title={`against ${base.toLocaleString()}${suffix}`}>
      {arrow} {(Math.abs(d) * 100).toFixed(1)}%
    </span>
  );
}
