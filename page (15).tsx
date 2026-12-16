import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions — S.V. Academy Nagpur",
  description:
    "Read the terms and conditions for using the S.V. Academy website, educational content, enquiry system and learning program information.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms & Conditions"
      description="These terms govern the use of the S.V. Academy website and its educational content. By using the website, you acknowledge these terms."
      updated="16 December 2026"
    >
      <LegalSection title="1. Educational Purpose Only">
        <p>
          S.V. Academy provides financial market education and professional skill-development
          information. Website content, articles, illustrations and course materials are intended
          for learning and informational purposes only.
        </p>
        <p>
          Nothing on this website constitutes investment advice, a research recommendation, a
          solicitation, portfolio management or a recommendation to buy or sell any financial
          instrument. No content should be treated as personalised financial, legal, tax or
          accounting advice.
        </p>
      </LegalSection>
      <LegalSection title="2. No Guaranteed Outcomes">
        <p>
          Financial markets involve risk. Market outcomes are uncertain and are not guaranteed.
          S.V. Academy does not promise profits, accuracy of predictions, admission outcomes,
          employment outcomes or financial success. Past performance examples, where used for
          education, do not indicate future results.
        </p>
      </LegalSection>
      <LegalSection title="3. Course and Program Information">
        <p>
          Course pages describe educational areas and learning objectives. They do not confirm an
          active batch or enrolment availability. Fees, duration, batch schedules, certification
          and learning modes are shared only after verification by the academy.
        </p>
        <p>
          The academy may revise curriculum, sequencing, faculty, schedules and delivery formats
          to maintain educational quality. Confirmed learners should rely on the latest written
          communication from the academy.
        </p>
      </LegalSection>
      <LegalSection title="4. Enquiries and Communication">
        <p>
          By submitting an enquiry, you confirm that the information provided is accurate and that
          the academy may contact you about your request using the details supplied. Enquiry
          submission does not guarantee admission, a seat, a callback time or enrolment.
        </p>
        <p>
          WhatsApp, telephone and email channels are enabled only when verified details are
          published. External communication platforms operate under their own terms.
        </p>
      </LegalSection>
      <LegalSection title="5. Intellectual Property">
        <p>
          Website text, design, graphics, curriculum presentation and branding are the property of
          S.V. Academy or its licensors. You may view and print content for personal educational
          reference. Reproduction, redistribution, commercial use or modification requires prior
          written permission.
        </p>
      </LegalSection>
      <LegalSection title="6. Acceptable Use">
        <ul>
          <li>Do not misuse the enquiry system for spam, misleading submissions or unlawful content.</li>
          <li>Do not attempt to disrupt website security, availability or underlying infrastructure.</li>
          <li>Do not misrepresent S.V. Academy content as investment advice or an assured-return scheme.</li>
          <li>Do not copy, scrape or republish website content at scale without permission.</li>
        </ul>
      </LegalSection>
      <LegalSection title="7. Third-Party Links">
        <p>
          Links to maps, social platforms or other external websites are provided for convenience.
          S.V. Academy does not control and is not responsible for external content,
          availability, security or privacy practices.
        </p>
      </LegalSection>
      <LegalSection title="8. Limitation and Updates">
        <p>
          To the extent permitted by applicable law, S.V. Academy is not liable for decisions made
          solely on the basis of general website content. These terms may be updated as the website
          and programs evolve. The latest version will be published on this page.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

export const dynamic = "force-dynamic";