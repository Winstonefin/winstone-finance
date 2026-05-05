"use client";

import LegalModal, { ModalSection } from "./LegalModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function TermsModal({ isOpen, onClose }: Props) {
  return (
    <LegalModal
      isOpen={isOpen}
      onClose={onClose}
      title="Terms & Conditions"
      subtitle="Winstone Finance Ltd — please read carefully before applying"
    >
      <p className="text-sage">
        Welcome to Winstone Finance! These terms and conditions outline the rules and regulations
        for the use of the Winstone Finance website and our financial services. By accessing this
        website or submitting an application, you accept these terms in full.
      </p>

      <ModalSection title="1. Definitions">
        <p>
          &ldquo;Client&rdquo;, &ldquo;You&rdquo; and &ldquo;Your&rdquo; refers to the person
          accessing this website and submitting an application. &ldquo;Winstone Finance&rdquo;,
          &ldquo;We&rdquo;, &ldquo;Our&rdquo; and &ldquo;Us&rdquo; refers to Winstone Finance Ltd
          (FSP Registration No. FSP1012196), a Registered Financial Service Provider under New
          Zealand law. All terms refer to the offer, acceptance, and consideration of payment
          necessary to provide our services, in accordance with New Zealand legislation, including
          the Credit Contracts and Consumer Finance Act 2003 (CCCFA).
        </p>
      </ModalSection>

      <ModalSection title="2. Eligibility">
        <p>To apply for finance you must:</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Be 18 years of age or older</li>
          <li>Hold a valid New Zealand driver&apos;s licence or overseas equivalent</li>
          <li>Be a New Zealand citizen, permanent resident, or hold an eligible visa</li>
          <li>Have a verifiable source of income</li>
        </ul>
        <p>
          We welcome applications from all employment types, visa categories, and income groups
          including government beneficiaries. Approval is subject to lending criteria and credit
          assessment.
        </p>
      </ModalSection>

      <ModalSection title="3. Finance Applications">
        <p>
          Submitting an application does not constitute a guarantee of approval. All applications
          are assessed on individual merit. Winstone Finance reserves the right to decline any
          application without obligation to provide a reason. Approved finance is subject to signed
          loan documentation and satisfactory completion of all verification steps.
        </p>
        <p>
          Interest rates, fees, and repayment terms are disclosed at the time of offer and are
          subject to change prior to contract execution. All fees and charges will be clearly
          stated in your loan agreement — we do not charge hidden fees.
        </p>
      </ModalSection>

      <ModalSection title="4. Responsible Lending">
        <p>
          Winstone Finance is committed to responsible lending. We will only offer credit that we
          reasonably believe is suitable and affordable for you. We conduct affordability
          assessments in accordance with the CCCFA. If you are experiencing financial hardship,
          please contact us promptly so we can work with you on a solution.
        </p>
      </ModalSection>

      <ModalSection title="5. Privacy & Data">
        <p>
          By submitting an application, you authorise Winstone Finance to collect, hold, use, and
          disclose your personal information for the purpose of assessing your credit application,
          managing your loan, and complying with our legal obligations. We may share your
          information with credit bureaus, lending partners, and other third parties as required.
        </p>
        <p>
          Your information is protected in accordance with the New Zealand Privacy Act 2020. We
          use industry-standard 256-bit SSL encryption for all data transmitted through this
          website.
        </p>
      </ModalSection>

      <ModalSection title="6. Cookies">
        <p>
          Our website uses cookies to improve your browsing experience and enable key
          functionality. By accessing Winstone Finance, you agree to our use of cookies in line
          with our Privacy Policy. You may disable cookies in your browser settings, although some
          features of the website may not function as intended.
        </p>
      </ModalSection>

      <ModalSection title="7. Intellectual Property">
        <p>
          All content on this website — including text, images, logos, and code — is the
          intellectual property of Winstone Finance Ltd and is protected by New Zealand copyright
          law. You may not reproduce, distribute, or republish any material from this website
          without prior written consent.
        </p>
      </ModalSection>

      <ModalSection title="8. Limitation of Liability">
        <p>
          To the maximum extent permitted by applicable New Zealand law, Winstone Finance excludes
          all representations, warranties, and conditions relating to this website and its use.
          Nothing in this disclaimer limits liability for death, personal injury, or fraudulent
          misrepresentation caused by our negligence.
        </p>
        <p>
          We do not guarantee the accuracy or completeness of information on this website and
          reserve the right to change content at any time without notice.
        </p>
      </ModalSection>

      <ModalSection title="9. Governing Law">
        <p>
          These terms and conditions are governed by and construed in accordance with the laws of
          New Zealand. Any disputes arising under these terms will be subject to the exclusive
          jurisdiction of the New Zealand courts.
        </p>
      </ModalSection>

      <ModalSection title="10. Contact Us">
        <p>If you have questions about these terms, please contact us:</p>
        <ul className="mt-2 space-y-1">
          <li>Phone: <a href="tel:0278844006" className="text-forest-green font-semibold hover:underline">027 884 4006</a></li>
          <li>Email: <a href="mailto:info@winstonefinance.co.nz" className="text-forest-green font-semibold hover:underline">info@winstonefinance.co.nz</a></li>
          <li>Address: 21 Canal Road, Avondale, Auckland 1026, New Zealand</li>
        </ul>
      </ModalSection>

      <p className="text-[12px] text-sage/70 pt-2 border-t border-mist">
        Lending criteria and terms apply. Winstone Finance Ltd is a Registered FSP (FSP1012196).
      </p>
    </LegalModal>
  );
}
