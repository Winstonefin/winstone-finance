"use client";

import { useState } from "react";
import TermsModal from "./TermsModal";

export default function TermsLink({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={className}
      >
        Terms of Use
      </button>
      <TermsModal isOpen={open} onClose={() => setOpen(false)} />
    </>
  );
}
