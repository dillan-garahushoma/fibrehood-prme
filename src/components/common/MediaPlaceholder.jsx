import React from "react";

export function MediaPlaceholder({ label, className = "", tone = "dark" }) {
  const isLight = tone === "light";
  return (
    <div
      role="img"
      aria-label={`${label} photo needed`}
      className={`flex min-h-48 flex-col justify-end p-6 ${isLight ? "bg-loop/15 text-signal" : "bg-signal-deep text-paper"} ${className}`}
    >
      <span className={`text-xs font-semibold uppercase tracking-[0.16em] ${isLight ? "text-signal" : "text-loop"}`}>Photo needed</span>
      <span className={`mt-2 max-w-sm text-sm leading-relaxed ${isLight ? "text-signal/80" : "text-paper/85"}`}>{label}</span>
    </div>
  );
}

export default MediaPlaceholder;
