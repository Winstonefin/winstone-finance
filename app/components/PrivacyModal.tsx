"use client";

import LegalModal, { ModalSection } from "./LegalModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function PrivacyModal({ isOpen, onClose }: Props) {
  return (
    <LegalModal
      isOpen={isOpen}
      onClose={onClose}
      title="Privacy Policy"
      subtitle="Winstone Finance Ltd — how we collect, use, and protect your information"
    >
      <p className="text-sage">
        Winstone Finance Ltd (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) is committed
        to protecting your personal information. This Privacy Policy explains how we collect, use,
        disclose, and safeguard your information in accordance with the New Zealand Privacy Act
        2020.
      </p>

      <ModalSection title="1. Information We Collect">
        <p>We collect personal information that you provide directly to us, including:</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Full name, date of birth, and contact details (email, phone)</li>
          <li>Driver&apos;s licence details and residency/visa status</li>
          <li>Property address and living situation</li>
          <li>Employment details, income, and financial information</li>
          <li>Credit history obtained through authorised credit bureaus</li>
        </ul>
        <p>
          We may also collect technical data such as IP address, browser type, and pages visited
          when you use our website. This data is collected automatically via cookies and analytics
          tools.
        </p>
      </ModalSection>

      <ModalSection title="2. How We Use Your Information">
        <p>We use your personal information to:</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Assess and process your finance application</li>
          <li>Verify your identity and eligibility</li>
          <li>Manage your loan account and communicate with you about it</li>
          <li>Conduct credit and affordability assessments</li>
          <li>Meet our legal and regulatory obligations under NZ law</li>
          <li>Improve our website, products, and customer experience</li>
          <li>Send relevant updates or offers (you may opt out at any time)</li>
        </ul>
      </ModalSection>

      <ModalSection title="3. Sharing Your Information">
        <p>
          We may share your personal information with trusted third parties where necessary,
          including:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Credit reporting agencies (e.g. Centrix, Equifax NZ) for credit checks</li>
          <li>Lending partners and funders involved in processing your application</li>
          <li>Insurance providers if you apply for an insurance product</li>
          <li>Our IT and software service providers under strict confidentiality obligations</li>
          <li>Regulatory bodies and law enforcement where required by law</li>
        </ul>
        <p>
          We do not sell your personal information to third parties for marketing purposes.
        </p>
      </ModalSection>

      <ModalSection title="4. Credit Checks">
        <p>
          By submitting a finance application, you expressly authorise Winstone Finance to obtain
          credit reports and financial information about you from credit reporting agencies. This
          may be recorded on your credit file. We will only conduct credit checks where you have
          applied for a financial product.
        </p>
      </ModalSection>

      <ModalSection title="5. Cookies & Website Data">
        <p>
          Our website uses cookies to enhance your experience and analyse site usage. Cookies are
          small files stored on your device. You may disable cookies in your browser settings,
          though this may affect some website functionality. We use analytics tools (such as
          Google Analytics) to understand how visitors use our site — this data is aggregated and
          does not personally identify you.
        </p>
      </ModalSection>

      <ModalSection title="6. Data Security">
        <p>
          We take reasonable steps to protect your personal information from unauthorised access,
          loss, misuse, or disclosure. All data transmitted through our website is encrypted using
          256-bit SSL technology. Access to your information within our organisation is restricted
          to staff who need it to perform their duties.
        </p>
        <p>
          While we implement strong security measures, no internet transmission is completely
          secure. We encourage you to contact us immediately if you suspect any unauthorised
          access to your information.
        </p>
      </ModalSection>

      <ModalSection title="7. Data Retention">
        <p>
          We retain your personal information for as long as necessary to fulfil the purposes
          outlined in this policy, or as required by New Zealand law. Loan records are typically
          retained for seven years following the completion of a loan. You may request deletion of
          your data where we are not legally required to retain it.
        </p>
      </ModalSection>

      <ModalSection title="8. Your Rights">
        <p>Under the Privacy Act 2020, you have the right to:</p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Request access to personal information we hold about you</li>
          <li>Request correction of inaccurate or incomplete information</li>
          <li>Ask us to delete information we are not legally required to keep</li>
          <li>Withdraw consent for marketing communications at any time</li>
          <li>Lodge a complaint with the Office of the Privacy Commissioner</li>
        </ul>
        <p>
          To exercise any of these rights, please contact us using the details below. We will
          respond within 20 working days as required by law.
        </p>
      </ModalSection>

      <ModalSection title="9. Third-Party Links">
        <p>
          Our website may contain links to third-party websites. We are not responsible for the
          privacy practices of those websites and encourage you to read their privacy policies
          before providing any personal information.
        </p>
      </ModalSection>

      <ModalSection title="10. Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time to reflect changes in our practices
          or legal requirements. The current version will always be available on our website. We
          encourage you to review this policy periodically.
        </p>
      </ModalSection>

      <ModalSection title="11. Contact Us">
        <p>
          For any privacy-related questions, concerns, or to exercise your rights, please contact
          our Privacy Officer:
        </p>
        <ul className="mt-2 space-y-1">
          <li>Phone: <a href="tel:0278844006" className="text-forest-green font-semibold hover:underline">027 884 4006</a></li>
          <li>Email: <a href="mailto:info@winstonefinance.co.nz" className="text-forest-green font-semibold hover:underline">info@winstonefinance.co.nz</a></li>
          <li>Address: 21 Canal Road, Avondale, Auckland 1026, New Zealand</li>
        </ul>
        <p className="mt-2">
          If you are not satisfied with our response, you may contact the Office of the New
          Zealand Privacy Commissioner at{" "}
          <a
            href="https://www.privacy.org.nz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-forest-green font-semibold hover:underline"
          >
            www.privacy.org.nz
          </a>
          .
        </p>
      </ModalSection>

      <p className="text-[12px] text-sage/70 pt-2 border-t border-mist">
        This policy is governed by the New Zealand Privacy Act 2020. Last updated: May 2026.
      </p>
    </LegalModal>
  );
}
