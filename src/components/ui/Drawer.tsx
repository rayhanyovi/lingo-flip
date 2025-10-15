"use client";

import React, { useRef, useEffect } from "react";

type DrawerProps = {
  open: boolean;
  onOpenChange: (next: boolean) => void;
  side?: "right" | "left";
  title?: string;
  children: React.ReactNode;
};

export default function Drawer({
  open,
  onOpenChange,
  side = "right",
  title,
  children,
}: DrawerProps) {
  const asideRef = useRef<HTMLElement>(null);

  // Manage body scroll lock when open
  useEffect(() => {
    if (open) {
      const initial = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = initial;
      };
    }
    return;
  }, [open]);

  // Trap focus inside drawer when open
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      // Handle Escape to close
      if (e.key === "Escape") {
        e.preventDefault();
        onOpenChange(false);
      }
      // Trap focus
      if (e.key === "Tab" && asideRef.current) {
        const focusable = asideRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first) {
            last.focus();
            e.preventDefault();
          }
        } else {
          if (active === last) {
            first.focus();
            e.preventDefault();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    // On open, focus first focusable element inside drawer or the close button
    setTimeout(() => {
      if (!asideRef.current) return;
      const focusable = asideRef.current.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      focusable?.focus();
    }, 0);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onOpenChange]);

  // Prevent scrolling of background when drawer is open on mobile

  // Fix visual bug: rounded border should match side
  const borderRadius =
    side === "right"
      ? "rounded-l-[var(--radius-lg)]"
      : "rounded-r-[var(--radius-lg)]";

  // Close drawer if background clicked
  const handleOverlayClick = (
    e: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    e.stopPropagation();
    onOpenChange(false);
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40"
          onClick={handleOverlayClick}
          aria-hidden="true"
        />
      )}
      <aside
        ref={asideRef}
        className={`fixed top-0 ${
          side === "right" ? "right-0" : "left-0"
        } z-50 h-full w-[85vw] max-w-sm bg-[color:var(--surface)] neo-border ${borderRadius} md:hidden transform transition-transform duration-200 ${
          open
            ? "translate-x-0"
            : side === "right"
            ? "translate-x-full"
            : "-translate-x-full"
        }`}
        style={{ outline: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label={title || "Drawer"}
        tabIndex={-1}
      >
        <div className="p-4 border-b border-[color:var(--border)] flex items-center justify-between">
          <div className="font-medium">{title}</div>
          <button
            className="neo-iconbtn"
            aria-label="Close"
            onClick={() => onOpenChange(false)}
            tabIndex={0}
            autoFocus
          >
            ✕
          </button>
        </div>
        <div className="p-4 overflow-y-auto h-[calc(100%-56px)]">
          {children}
        </div>
      </aside>
    </>
  );
}
