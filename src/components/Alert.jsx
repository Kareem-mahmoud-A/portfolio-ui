import React from "react";

/** A statement the reader should not miss: an insight, a warning about the
 *  data, or the reason a figure is an assumption. Tone is never carried by
 *  colour alone — the text says what it is. */
export default function Alert({ tone = "info", title, children }) {
  return (
    <div className={`alert alert-${tone}`} role={tone === "crit" ? "alert" : "note"}>
      {title ? <div className="alert-title">{title}</div> : null}
      <div className="alert-body">{children}</div>
    </div>
  );
}
