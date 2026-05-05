"use client";

import { useState } from "react";
import TermsModal from "./TermsModal";
import PrivacyModal from "./PrivacyModal";
import ResponsibleLendingModal from "./ResponsibleLendingModal";

const linkClass =
  "font-body text-[12px] text-warm-white/30 hover:text-warm-white/60 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-midnight rounded-sm";

const dot = <span className="text-warm-white/15 text-[10px]" aria-hidden="true">·</span>;

export default function FooterLegalLinks() {
  const [privacy, setPrivacy] = useState(false);
  const [terms, setTerms] = useState(false);
  const [lending, setLending] = useState(false);

  return (
    <>
      <nav aria-label="Legal links" className="flex items-center gap-4 flex-wrap justify-center">
        <button onClick={() => setPrivacy(true)} className={linkClass}>Privacy Policy</button>
        {dot}
        <button onClick={() => setTerms(true)} className={linkClass}>Terms of Use</button>
        {dot}
        <button onClick={() => setLending(true)} className={linkClass}>Responsible Lending</button>
      </nav>

      <PrivacyModal isOpen={privacy} onClose={() => setPrivacy(false)} />
      <TermsModal isOpen={terms} onClose={() => setTerms(false)} />
      <ResponsibleLendingModal isOpen={lending} onClose={() => setLending(false)} />
    </>
  );
}
