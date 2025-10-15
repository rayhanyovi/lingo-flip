"use client";

import React from "react";
import * as ReactDOM from "react-dom";
import { X, Info } from "lucide-react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export default function Modal({
  open,
  onClose,
  title,
  children,
  className,
}: ModalProps) {
  if (!open) return null;

  const modalContent = (
    <div
      className={`neo-backdrop ${className}`}
      role="dialog"
      aria-modal="true"
    >
      <div className="neo-modal relative">
        <button
          aria-label="Close"
          onClick={onClose}
          className="neo-iconbtn absolute top-3 right-3"
          type="button"
        >
          <X size={18} />
        </button>
        <div className="flex items-center gap-2 mb-3">
          <Info className="text-[color:var(--primary)]" />
          <div className="font-semibold">{title}</div>
        </div>
        <div className="prose prose-sm max-w-none">{children}</div>
      </div>
    </div>
  );

  // Render in a portal to avoid parent stacking contexts (e.g., Drawer/header)
  return typeof window !== "undefined" && document?.body
    ? ReactDOM.createPortal(modalContent, document.body)
    : modalContent;
}
