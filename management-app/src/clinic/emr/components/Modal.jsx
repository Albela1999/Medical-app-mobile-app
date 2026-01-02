// src/clinic/emr/components/Modal.jsx
import React from "react";

export default function Modal({
  open,
  onClose,
  children,
  panelWidth = "w-[650px]",
  glass = true,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fadeIn">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div
        className={`
          relative ${panelWidth} max-h-[90vh] overflow-y-auto rounded-2xl p-0 shadow-2xl z-50 
          transition-all duration-200
          ${glass ? "bg-[#f7f7fa]/70 backdrop-blur-xl border border-white/40" : "bg-white"}
        `}
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 bg-white/80 text-gray-700 rounded-full h-8 w-8 flex items-center justify-center shadow hover:scale-105"
        >
          ✕
        </button>

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
