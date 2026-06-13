import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Affiliate Disclosure | StudentTechHub",
  description:
    "FTC-compliant affiliate disclosure for StudentTechHub. Learn how affiliate links work and how they support our independent student product research.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <div className="section-padding bg-white">
      <div className="container-main">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-text">Affiliate Disclosure</h1>
          <p className="mt-4 text-sm text-text-muted">Last updated: June 1, 2026</p>

          <div className="prose-content mt-10">
            <p className="rounded-lg border border-primary/40 bg-primary/10 p-4 text-text">
              <strong>Some links on this website may be affiliate links. We may earn a commission at
              no additional cost to you.</strong>
            </p>

            <h2>What Are Affiliate Links?</h2>
            <p>
              Affiliate links are special URLs that track when a visitor arrives at a retailer or
              service from our website and completes a qualifying purchase or action. Retailers pay
              us a small commission as a referral fee. The price you pay is not increased because of
              our commission—you pay the same price you would through a non-affiliate link in most
              cases.
            </p>

            <h2>FTC Compliance Statement</h2>
            <p>
              In accordance with the U.S. Federal Trade Commission (FTC) guidelines concerning the
              use of endorsements and testimonials in advertising, we disclose our affiliate
              relationships clearly and conspicuously. Material connections between StudentTechHub
              and merchants we link to are identified on this page and near relevant product
              recommendations where practicable.
            </p>

            <h2>Editorial Independence</h2>
            <p>
              Affiliate partnerships do not determine which products we recommend, our product
              rankings, or the pros and cons we publish. Our buying guides are written to help
              students make informed decisions based on research and stated criteria—not commission
              rates. We reject arrangements that require positive coverage in exchange for payment
              or affiliate status.
            </p>

            <h2>Which Links Are Affiliate Links?</h2>
            <p>
              Product &quot;Check Price&quot; buttons and certain outbound retailer links may be
              affiliate links. Placeholder links on this demonstration site use example.com URLs.
              In production, these would point to participating retailers. Links are typically marked
              with rel=&quot;sponsored&quot; attributes and short disclosures near call-to-action
              buttons.
            </p>

            <h2>Amazon Associates Disclosure</h2>
            <p>
              StudentTechHub is a participant in the Amazon Services LLC Associates Program, an
              affiliate advertising program designed to provide a means for sites to earn advertising
              fees by advertising and linking to Amazon.com and affiliated sites. As an Amazon
              Associate, we earn from qualifying purchases. Amazon and the Amazon logo are
              trademarks of Amazon.com, Inc. or its affiliates.
            </p>

            <h2>Other Affiliate Programs</h2>
            <p>
              We may participate in additional affiliate programs operated by other retailers,
              technology brands, or affiliate networks. Each program operates under its own terms.
              Commissions vary by product category and merchant.
            </p>

            <h2>How Affiliate Revenue Supports the Site</h2>
            <p>
              Affiliate commissions help fund website hosting, content research, updates, and
              operational costs. This support allows us to publish free buying guides and
              comparisons for students without paywalls.
            </p>

            <h2>Your Choice</h2>
            <p>
              You are never obligated to use our links. If you prefer not to use affiliate links, you
              may search for products directly on retailer websites. We appreciate when readers use
              our links because it supports continued research—but your decision is entirely yours.
            </p>

            <h2>Questions</h2>
            <p>
              If you have questions about this disclosure, contact us at hello@studenttechhub.com or
              visit our <a href="/contact">contact page</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
