"use client";
import { useState } from "react";

// Phones only: shows the first `h` pixels of its children and a button that opens the rest.
// On tablets and computers it does nothing. The content is always in the HTML.
// Use it only where the content is certainly taller than `h` (the button sits over the cut).
export function Fold({ children, label = "Read the full guide", h = 220 }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={open ? "fold open" : "fold"} style={{ "--fold-h": `${h}px` }}>
      {children}
      <button type="button" className="fold-btn" onClick={() => setOpen(true)}>{label} ↓</button>
    </div>
  );
}
