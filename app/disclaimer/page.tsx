import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Disclaimer | StudentTechHub",
  description:
    "Legal disclaimer for StudentTechHub covering informational content, product recommendations, affiliate links, and limitation of liability.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="section-padding bg-white">
      <div className="container-main">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-text">Disclaimer</h1>
          <p className="mt-4 text-sm text-text-muted">Last updated: June 1, 2026</p>

          <div className="prose-content mt-10">
            <h2>General Information Only</h2>
            <p>
              The information provided on StudentTechHub is for general informational and educational
              purposes only. While we strive for accuracy and regularly update content, we make no
              representations or warranties of any kind, express or implied, about the completeness,
              accuracy, reliability, suitability, or availability of information, products, services,
              or related graphics on the website.
            </p>

            <h2>Not Professional Advice</h2>
            <p>
              Content on this website does not constitute financial, legal, technical, medical, or
              academic advice. Product recommendations are based on general research and typical student
              use cases. Your individual requirements may differ. Consult official university IT
              guidelines, instructors, or qualified professionals for advice specific to your situation.
            </p>

            <h2>Product Recommendations</h2>
            <p>
              Product names, specifications, price ranges, and availability change frequently. Estimated
              prices are approximate at the time of writing and may not reflect current retail pricing,
              regional variations, taxes, shipping, or promotional discounts. Always verify specifications
              and prices directly with retailers before purchasing.
            </p>
            <p>
              We do not manufacture, sell, or ship products. Any purchase you make is a transaction
              between you and the retailer. We are not responsible for product defects, warranty claims,
              returns, shipping delays, or customer service issues with third-party sellers.
            </p>

            <h2>Affiliate Relationships</h2>
            <p>
              StudentTechHub participates in affiliate programs. We may earn commissions from qualifying
              purchases made through links on this site. See our{" "}
              <a href="/affiliate-disclosure">Affiliate Disclosure</a> for details. Affiliate
              relationships do not remove the need for your own due diligence before buying.
            </p>

            <h2>External Links</h2>
            <p>
              Our website contains links to external websites not operated by us. We have no control over
              the content, privacy policies, or practices of third-party sites and accept no
              responsibility for them. Inclusion of any link does not imply endorsement unless explicitly
              stated.
            </p>

            <h2>User Responsibility</h2>
            <p>
              You use this website and act on its content at your own risk. You are responsible for
              evaluating products, reading retailer policies, and ensuring purchases meet your academic
              and personal requirements.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by applicable law, StudentTechHub, its owners, contributors,
              and affiliates shall not be liable for any direct, indirect, incidental, consequential, or
              special damages arising from or related to your use of the website or reliance on its
              content, including but not limited to purchase decisions, data loss, or service interruptions.
            </p>

            <h2>Accuracy and Updates</h2>
            <p>
              We aim to correct factual errors when identified. Technology evolves rapidly—guides may
              become outdated between updates. Publication and revision dates are provided on articles
              to indicate currency.
            </p>

            <h2>Testimonials and Examples</h2>
            <p>
              Any examples, scenarios, or user experiences described are illustrative. Results and
              satisfaction vary by individual, institution, and use case.
            </p>

            <h2>Changes</h2>
            <p>
              We may revise this Disclaimer at any time. Continued use of the website after changes
              constitutes acceptance of the updated terms.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about this Disclaimer may be directed to hello@studenttechhub.com or via our{" "}
              <a href="/contact">contact page</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
