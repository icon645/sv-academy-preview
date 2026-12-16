import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy — S.V. Academy Nagpur",
  description:
    "Read the S.V. Academy website privacy policy covering enquiry data, how information is used, storage, cookies and your choices.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="This policy explains how S.V. Academy handles information submitted through this website, including course enquiries and communications."
      updated="16 December 2026"
    >
      <LegalSection title="1. Information We Collect">
        <p>
          When you submit an enquiry, we may collect your full name, mobile number, email address,
          course or program of interest, preferred learning mode, message and the page from which
          the enquiry was submitted.
        </p>
        <p>
          We may also receive basic technical information through hosting and security logs, such
          as browser type, device information and approximate request time. This website does not
          request sensitive financial account information, trading credentials or identity
          documents through its enquiry forms.
        </p>
      </LegalSection>
      <LegalSection title="2. How We Use Information">
        <p>Enquiry information is used to:</p>
        <ul>
          <li>Respond to questions about courses, programs and availability;</li>
          <li>Share verified schedules, fees and learning-mode information when requested;</li>
          <li>Maintain internal records of admissions and educational enquiries;</li>
          <li>Improve website content and the clarity of our communication.</li>
        </ul>
        <p>
          We do not sell personal information. We do not use enquiry data to provide personalised
          investment advice or trading recommendations.
        </p>
      </LegalSection>
      <LegalSection title="3. Storage and Security">
        <p>
          Enquiries submitted through this website are stored in the academy's enquiry database and
          are accessible only for legitimate administrative follow-up. Reasonable technical and
          organisational safeguards are used, but no internet transmission or storage system can be
          guaranteed completely secure.
        </p>
        <p>
          Information is retained only as long as reasonably necessary for enquiry handling,
          record-keeping and applicable legal obligations.
        </p>
      </LegalSection>
      <LegalSection title="4. Cookies and Analytics">
        <p>
          This website may use essential browser storage for user-experience purposes, such as
          remembering whether the introductory loading animation has already been shown. If
          analytics or marketing tools are introduced later, this policy and any required consent
          controls will be updated before activation.
        </p>
      </LegalSection>
      <LegalSection title="5. Third-Party Services">
        <p>
          The contact page may display a Google Maps embed and links to Google Maps directions.
          WhatsApp links, when enabled, open an external service governed by its own privacy
          policy. External websites are not controlled by S.V. Academy.
        </p>
      </LegalSection>
      <LegalSection title="6. Your Choices and Rights">
        <p>
          You may ask the academy to correct or delete your enquiry information, subject to
          applicable record-keeping requirements. To make a request, use the website enquiry form
          and clearly mention “Privacy Request” in your message.
        </p>
      </LegalSection>
      <LegalSection title="7. Updates to This Policy">
        <p>
          This policy may be revised when website features or legal requirements change. The
          updated date at the top of this page will be revised accordingly. Continued use of the
          website after an update means the revised policy applies to subsequent interactions.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

export const dynamic = "force-dynamic";