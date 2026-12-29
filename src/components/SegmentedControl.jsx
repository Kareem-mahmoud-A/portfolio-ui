import React from "react";

/** A period or mode switch. Rendered as real radio inputs so arrow keys work
 *  without a keyboard handler. */
export default function SegmentedControl({ label, value, options, onChange }) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <label key={o.value} className={`segment${o.value === value ? " is-on" : ""}`}>
          <input
            type="radio"
            name={label}
            value={o.value}
            checked={o.value === value}
            onChange={() => onChange(o.value)}
          />
          <span>{o.label}</span>
        </label>
      ))}
    </div>
  );
}
