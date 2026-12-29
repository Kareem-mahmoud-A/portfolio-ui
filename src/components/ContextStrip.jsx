import React from "react";

/** Compact analytical orientation strip answering "What am I looking at?"
 *  immediately at the top of a dashboard: source, data type, period, records, goal. */
export default function ContextStrip({ items = [] }) {
  if (!items.length) return null;
  return (
    <section className="context-strip" aria-label="Dataset and analytical scope">
      {items.map((item) => (
        <div className="context-item" key={item.label}>
          <span className="context-label">{item.label}</span>
          <span className="context-value">{item.value}</span>
        </div>
      ))}
    </section>
  );
}
