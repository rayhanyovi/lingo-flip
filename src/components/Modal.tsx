import React from "react";
import Card from "./ui/Card";
import { X, Info } from "lucide-react";

//TODO: Define type
export default function Modal({ open, onClose, title, children }: any) {
  if (!open) return null;
  return (
    <div className="neo-backdrop">
      <Card className="neo-modal relative">
        <button
          aria-label="Close"
          onClick={onClose}
          className="neo-iconbtn absolute top-3 right-3"
        >
          <X size={18} />
        </button>
        <div className="flex items-center gap-2 mb-3">
          <Info className="text-[color:var(--primary)]" />
          <div className="font-semibold">{title}</div>
        </div>
        <div className="prose prose-sm max-w-none">{children}</div>
      </Card>
    </div>
  );
}
