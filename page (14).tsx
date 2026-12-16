import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Risk Disclosure — S.V. Academy Nagpur",
  description:
    "Important risk disclosure for S.V. Academy's financial market education: market risk, leverage, derivatives, forex, commodities, cryptocurrency and education-only scope.",
  alternates: { canonical: "/risk-disclosure" },
};

export default function RiskDisclosurePage() {
  return (
    <LegalPage
      eyebrow="Important Disclosure"
      title="Risk Disclosure"
      description="Financial markets involve risk. Read this disclosure before using educational content or considering any form of market participation."
      updated="16 December 2026"
    >
      <LegalSection title="Education, Not Advice">
        <p>
          S.V. Academy provides financial market education for learning and informational purposes
          only. Nothing on this website or in an educational session is investment advice, a
          research recommendation or a recommendation to buy or sell any financial instrument.
          Market outcomes are not guaranteed.
        </p>
        <p>
          Learners are responsible for their own decisions. Personal financial, legal, tax and
          accounting decisions should be discussed with appropriately qualified professionals who
          understand individual circumstances.
        </p>
      </LegalSection>
      <LegalSection title="Market Risk">
        <p>
          Prices of shares, derivatives, commodities, currencies and digital assets can rise or
          fall. Investors and traders may lose part or all of the capital committed. Liquidity can
          change quickly, and orders may execute at prices different from those expected,
          especially during volatile or fast-moving markets.
        </p>
      </LegalSection>
      <LegalSection title="Leverage and Derivatives Risk">
        <p>
          Futures, options and other leveraged products can magnify gains and losses relative to the
          margin committed. Losses can exceed expectations and, in certain products or situations,
          may exceed the amount initially committed. Derivatives may not be suitable for every
          learner or investor.
        </p>
        <p>
          Options buyers can lose the premium paid. Option sellers and futures participants can face
          substantially larger obligations. Understanding contract specifications, margin rules and
          expiry is essential before any participation.
        </p>
      </LegalSection>
      <LegalSection title="Commodity and Forex Risk">
        <p>
          Commodity markets can be affected by weather, geopolitics, production decisions,
          inventories, currency movements and global demand. Currency markets can move in response
          to interest-rate expectations, inflation, economic data and geopolitical events.
        </p>
        <p>
          Forex participation is subject to jurisdiction-specific rules that may change. Learners
          should review current regulations and use only appropriately authorised channels where
          participation is lawful.
        </p>
      </LegalSection>
      <LegalSection title="Cryptocurrency and Digital Asset Risk">
        <p>
          Digital assets are highly volatile and may lose substantial value. Risks include market
          manipulation, platform failure, cybersecurity incidents, loss of private keys, custody
          failures, limited liquidity and evolving regulation. S.V. Academy does not promote any
          coin, token, exchange or digital asset scheme.
        </p>
      </LegalSection>
      <LegalSection title="Psychological and Behavioural Risk">
        <p>
          Fear, greed, overconfidence, confirmation bias and loss aversion can lead to impulsive
          decisions. Educational frameworks and journals support self-review but do not guarantee
          disciplined behaviour or profitable outcomes. If market activity causes financial or
          emotional distress, stop and seek appropriate professional guidance.
        </p>
      </LegalSection>
      <LegalSection title="No Assured Returns or Registration Claims">
        <p>
          S.V. Academy does not offer assured-return schemes, profit-sharing arrangements, account
          handling, tips or portfolio management through this website. No SEBI registration,
          accreditation or certification is claimed unless separately verified and published by the
          academy.
        </p>
        <p>
          If any person claims to represent S.V. Academy while promising guaranteed returns or
          requesting trading account access, treat it as unverified and contact the academy through
          the official enquiry channel.
        </p>
      </LegalSection>
    </LegalPage>
  );
}

export const dynamic = "force-dynamic";