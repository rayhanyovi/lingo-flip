"use client";

import * as React from "react";

type Props = {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  className?: string;
  id?: string;
  "aria-label"?: string;
};

export default function ToggleSwitch({
  checked,
  onCheckedChange,
  className = "",
  id,
  ...a11y
}: Props) {
  return (
    <label className={`toggle-wrapper ${className}`} htmlFor={id}>
      <input
        id={id}
        className="toggle-checkbox"
        type="checkbox"
        checked={checked}
        onChange={(e) => onCheckedChange(e.target.checked)}
        role="switch"
        aria-checked={checked}
        {...a11y}
      />
      <div className="toggle-container neo-surface neo-border">
        <div className="toggle-button">
          <div className="toggle-button-circles-container">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="toggle-button-circle" />
            ))}
          </div>
        </div>
        <span className="toggle-icon toggle-icon--left" aria-hidden>
          ☀️
        </span>
        <span className="toggle-icon toggle-icon--right" aria-hidden>
          🌙
        </span>
      </div>
    </label>
  );
}
