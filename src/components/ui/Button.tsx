import React from "react";

export default function Button({
  className = "",
  variant = "default",
  ...props
}) {
  const base = "neo-btn";
  const variants: any = {
    //TODO: Define type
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
