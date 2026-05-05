"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function LegalModal({ isOpen, onClose, title, subtitle, children }: LegalModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      closeRef.current?.focus();
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-midnight/70 backdrop-blur-sm"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="relative bg-white rounded-2xl shadow-[0_24px_80px_rgba(11,20,16,0.35)] w-full max-w-2xl max-h-[85vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-mist bg-gradient-to-r from-forest-green to-emerald-green shrink-0">
          <div>
            <h2
              id="legal-modal-title"
              className="font-heading text-[20px] font-bold text-warm-white leading-tight"
            >
              {title}
            </h2>
            <p className="font-body text-[12px] text-warm-white/60 mt-0.5">{subtitle}</p>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-warm-white hover:bg-white/20 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-forest-green shrink-0"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-7 flex-1 space-y-6 font-body text-[14px] text-charcoal leading-[1.75]">
          {children}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-mist bg-frost shrink-0 flex items-center justify-between gap-4">
          <p className="font-body text-[12px] text-sage">
            Winstone Finance Ltd &nbsp;·&nbsp; FSP1012196 &nbsp;·&nbsp; May 2026
          </p>
          <button
            onClick={onClose}
            className="font-body text-[14px] font-semibold bg-forest-green text-warm-white px-5 py-2.5 rounded-md hover:bg-emerald-green transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 shrink-0"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export function ModalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-heading text-[16px] font-bold text-charcoal mb-2">{title}</h3>
      <div className="text-sage space-y-2">{children}</div>
    </div>
  );
}
