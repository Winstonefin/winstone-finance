"use client";

import LegalModal, { ModalSection } from "./LegalModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResponsibleLendingModal({ isOpen, onClose }: Props) {
  return (
    <LegalModal
      isOpen={isOpen}
      onClose={onClose}
      title="Responsible Lending Policy"
      subtitle="Winstone Finance Ltd — our commitment to lending you can afford"
    >
      <p className="text-sage">
        Winstone Finance Ltd is a Responsible Financial Service Provider (FSP1012196) committed
        to ethical, transparent, and affordable lending. This policy outlines our obligations and
        your rights under the Credit Contracts and Consumer Finance Act 2003 (CCCFA) and related
        New Zealand legislation.
      </p>

      <ModalSection title="1. Our Commitment">
        <p>
          We believe finance should improve your life — not put you under unnecessary pressure. We
          are committed to:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Only offering credit we genuinely believe you can afford to repay</li>
          <li>Being transparent about all fees, interest rates, and total costs</li>
          <li>Treating you fairly and with respect throughout the process</li>
          <li>Responding promptly and helpfully if your circumstances change</li>
          <li>Never charging hidden fees or using misleading advertising</li>
        </ul>
      </ModalSection>

      <ModalSection title="2. Affordability Assessment">
        <p>
          Before approving any finance, we conduct a thorough affordability assessment. This
          involves reviewing your income, existing financial commitments, living expenses, and
          credit history to ensure the loan repayments are manageable for you. We will ask for
          documentation such as payslips, bank statements, or benefit letters to verify your
          financial situation.
        </p>
        <p>
          We will not approve a loan if we believe the repayments would cause you financial
          hardship or are likely to leave you unable to meet your other essential commitments.
        </p>
      </ModalSection>

      <ModalSection title="3. Full Cost Disclosure">
        <p>
          We will always clearly disclose the full cost of your loan before you sign any
          agreement, including:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Total amount borrowed (principal)</li>
          <li>Annual interest rate and how it is calculated</li>
          <li>All establishment fees, administration fees, and third-party costs</li>
          <li>Total amount repayable over the full loan term</li>
          <li>Weekly, fortnightly, or monthly repayment amounts</li>
          <li>Any early repayment charges or penalties</li>
        </ul>
        <p>
          You will receive a Loan Disclosure Statement in plain English prior to signing. Please
          read it carefully. You have the right to seek independent legal or financial advice
          before signing.
        </p>
      </ModalSection>

      <ModalSection title="4. Interest Rates & Fees">
        <p>
          Interest rates vary depending on your individual circumstances, loan amount, and
          repayment term. Rates are disclosed in your personalised offer and Loan Disclosure
          Statement. We do not charge hidden fees — any establishment or administration fees are
          clearly itemised before you commit.
        </p>
        <p>
          Default interest may apply if you miss repayments. We will always contact you before
          applying default charges and will work with you to find a solution.
        </p>
      </ModalSection>

      <ModalSection title="5. Your Right to Cancel">
        <p>
          Under the CCCFA, you have the right to cancel your credit contract within five working
          days of receiving your Loan Disclosure Statement. If you cancel, you must repay the
          principal amount and any interest that has accrued, but you will not be charged any
          cancellation fee.
        </p>
        <p>
          To cancel, notify us in writing by email or post within the cancellation period.
        </p>
      </ModalSection>

      <ModalSection title="6. Financial Hardship">
        <p>
          If you experience a change in circumstances — such as job loss, illness, relationship
          breakdown, or unexpected expenses — that affects your ability to meet repayments, please
          contact us as soon as possible. We are here to help.
        </p>
        <p>
          Under the CCCFA, you have the right to apply for a hardship variation. We can explore
          options such as:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Temporarily reducing or pausing repayments</li>
          <li>Extending the loan term to lower instalment amounts</li>
          <li>Restructuring your repayment schedule</li>
        </ul>
        <p>
          We will respond to your hardship application within five working days and will not take
          enforcement action while your application is being assessed in good faith.
        </p>
      </ModalSection>

      <ModalSection title="7. Complaints Process">
        <p>
          If you are unhappy with any aspect of our service or lending decision, you can lodge a
          complaint with us directly. We will acknowledge your complaint within two working days
          and aim to resolve it within 20 working days.
        </p>
        <p>
          If we cannot resolve your complaint to your satisfaction, you have the right to escalate
          it to:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>
            <strong className="text-charcoal">Financial Services Complaints Ltd (FSCL)</strong> —
            our independent dispute resolution scheme
          </li>
          <li>
            <strong className="text-charcoal">Commerce Commission</strong> — for CCCFA compliance
            issues
          </li>
          <li>
            <strong className="text-charcoal">Financial Markets Authority (FMA)</strong> — for
            financial services conduct issues
          </li>
        </ul>
      </ModalSection>

      <ModalSection title="8. Vulnerable Customers">
        <p>
          We recognise that some customers may be in vulnerable situations, including those facing
          domestic hardship, mental health challenges, or significant life events. Our team is
          trained to identify and respond to vulnerability with care, flexibility, and appropriate
          referrals to support services where needed.
        </p>
        <p>
          If you are unsure whether finance is right for you, we encourage you to seek independent
          financial advice from a budget adviser. Free services are available through{" "}
          <a
            href="https://www.moneytalks.co.nz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-forest-green font-semibold hover:underline"
          >
            MoneyTalks
          </a>{" "}
          (0800 345 123) or the{" "}
          <a
            href="https://www.cffc.org.nz"
            target="_blank"
            rel="noopener noreferrer"
            className="text-forest-green font-semibold hover:underline"
          >
            Commission for Financial Capability
          </a>
          .
        </p>
      </ModalSection>

      <ModalSection title="9. No Pressure Lending">
        <p>
          We will never pressure you to accept a loan offer. You are free to take as much time as
          you need to consider the offer, seek independent advice, and ask us any questions before
          making a decision. Our staff are trained to give you honest, balanced information — not
          to sell you a product that is not right for you.
        </p>
      </ModalSection>

      <ModalSection title="10. Contact Us">
        <p>
          To discuss your loan, raise a hardship application, or make a complaint, please contact
          us:
        </p>
        <ul className="mt-2 space-y-1">
          <li>Phone: <a href="tel:0278844006" className="text-forest-green font-semibold hover:underline">027 884 4006</a></li>
          <li>Email: <a href="mailto:info@winstonefinance.co.nz" className="text-forest-green font-semibold hover:underline">info@winstonefinance.co.nz</a></li>
          <li>Address: 21 Canal Road, Avondale, Auckland 1026, New Zealand</li>
          <li>Hours: Mon–Fri 9:00 AM–5:30 PM &nbsp;|&nbsp; Sat–Sun 9:00 AM–2:00 PM</li>
        </ul>
      </ModalSection>

      <p className="text-[12px] text-sage/70 pt-2 border-t border-mist">
        Winstone Finance Ltd is a Responsible Financial Service Provider (FSP1012196) regulated
        under the Credit Contracts and Consumer Finance Act 2003 and the Financial Service
        Providers (Registration and Dispute Resolution) Act 2008.
      </p>
    </LegalModal>
  );
}
