import React from "react";

export default function Card({ className = "", ...props }) {
  return (
    <div
      className={`neo-surface neo-border rounded-lg p-4 ${className}`}
      {...props}
    />
  );
}
