import React from "react";

export default function Button({
  className = "",
  variant = "default",
  ...props
}) {
  const base = "neo-btn";
  const variants = {
    default: "",
    primary: "neo-btn--primary",
  };
  return (
    <button
      className={`${base} ${variants[variant] ?? ""} ${className}`}
      {...props}
    />
  );
}
