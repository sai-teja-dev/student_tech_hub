import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy | StudentTechHub",
  description:
    "StudentTechHub Privacy Policy covering cookies, analytics, data collection, contact forms, third-party links, affiliate links, and your privacy rights.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="section-padding bg-white">
      <div className="container-main">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-text">Privacy Policy</h1>
          <p className="mt-4 text-sm text-text-muted">Last updated: June 1, 2026</p>

          <div className="prose-content mt-10">
            <p>
              StudentTechHub (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the website
              studenttechhub.com. This Privacy Policy explains how we collect, use, disclose, and
              safeguard information when you visit our website.
            </p>

            <h2>Information We Collect</h2>
            <h3>Information You Provide</h3>
            <p>
              When you use our contact form or newsletter signup, we may collect your name, email
              address, and message content. You choose what to submit. Do not send sensitive personal
              information through these forms.
            </p>
            <h3>Automatically Collected Information</h3>
            <p>
              Like most websites, we may automatically collect certain technical data including IP
              address, browser type, device type, operating system, referring URLs, pages viewed,
              and timestamps. This data helps us understand site usage and improve performance.
            </p>

            <h2>Cookies and Similar Technologies</h2>
            <p>
              We use cookies and similar tracking technologies to enhance user experience, remember
              preferences, and analyze traffic patterns. Cookies are small data files stored on your
              device. You can control cookies through your browser settings. Disabling cookies may
              affect some site functionality.
            </p>
            <p>Types of cookies we may use include:</p>
            <ul>
              <li>Essential cookies required for basic site operation</li>
              <li>Analytics cookies that help us understand how visitors use the site</li>
              <li>Preference cookies that remember settings you choose</li>
            </ul>

            <h2>Analytics</h2>
            <p>
              We may use analytics services such as Google Analytics or privacy-focused alternatives
              to measure traffic, popular content, and user behavior in aggregate. Analytics providers
              may set their own cookies and collect information according to their privacy policies.
              We use analytics data to improve content relevance, site speed, and navigation—not to
              build individual profiles for sale.
            </p>

            <h2>Contact Forms</h2>
            <p>
              Information submitted through contact forms is used to respond to inquiries, address
              corrections, and improve our content. We retain messages only as long as necessary for
              these purposes unless a longer retention period is required by law.
            </p>

            <h2>Third-Party Links</h2>
            <p>
              Our website contains links to third-party websites including retailers, manufacturers,
              and reference resources. We are not responsible for the privacy practices or content of
              third-party sites. We encourage you to review the privacy policies of any external site
              you visit.
            </p>

            <h2>Affiliate Links</h2>
            <p>
              Some links on StudentTechHub are affiliate links. When you click an affiliate link and
              make a purchase, the retailer may share limited transaction information with us or our
              affiliate network partner to confirm the referral and calculate commissions. We do not
              receive your full payment details through affiliate programs. Affiliate partners operate
              under their own privacy policies.
            </p>

            <h2>How We Use Information</h2>
            <p>We may use collected information to:</p>
            <ul>
              <li>Operate and maintain the website</li>
              <li>Respond to contact and newsletter requests</li>
              <li>Analyze usage trends and improve content</li>
              <li>Detect, prevent, and address technical issues or abuse</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2>Information Sharing</h2>
            <p>
              We do not sell your personal information. We may share information with service
              providers who assist in hosting, analytics, email delivery, or form processing—bound
              by confidentiality obligations. We may disclose information if required by law or to
              protect rights, safety, and security.
            </p>

            <h2>Data Security</h2>
            <p>
              We implement reasonable administrative and technical measures to protect information.
              No internet transmission or storage system is completely secure. We cannot guarantee
              absolute security.
            </p>

            <h2>Your Rights</h2>
            <p>
              Depending on your location, you may have rights regarding your personal data, including:
            </p>
            <ul>
              <li>Access to personal data we hold about you</li>
              <li>Correction of inaccurate information</li>
              <li>Deletion of certain data</li>
              <li>Objection to or restriction of certain processing</li>
              <li>Data portability where applicable</li>
              <li>Withdrawal of consent for marketing communications</li>
            </ul>
            <p>
              To exercise these rights, contact us at hello@studenttechhub.com. We will respond within
              a reasonable timeframe as required by applicable law.
            </p>

            <h2>Children&apos;s Privacy</h2>
            <p>
              Our website is intended for general audiences including college-aged students. We do not
              knowingly collect personal information from children under 13. If you believe we have
              collected such information, contact us for prompt deletion.
            </p>

            <h2>International Visitors</h2>
            <p>
              If you access the site from outside your home country, your information may be processed
              in jurisdictions with different data protection laws.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy periodically. Changes will be posted on this page with
              an updated revision date. Continued use of the site after changes constitutes acceptance
              of the revised policy.
            </p>

            <h2>Contact Us</h2>
            <p>
              For privacy-related questions, email hello@studenttechhub.com or use our{" "}
              <a href="/contact">contact page</a>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
