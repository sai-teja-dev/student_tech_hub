import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "About Us | StudentTechHub",
  description:
    "Learn about StudentTechHub's mission to help students choose technology, study tools, and essentials through independent research and honest recommendations.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="section-padding bg-white">
      <div className="container-main">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-bold text-text">About StudentTechHub</h1>
          <p className="mt-4 text-lg text-text-muted">
            We help students navigate technology and study product decisions with clarity, context,
            and honest comparisons.
          </p>

          <div className="prose-content mt-10">
            <h2>Our Mission</h2>
            <p>
              College comes with enough financial pressure without buying the wrong laptop, keyboard,
              or study accessory. StudentTechHub exists to simplify those decisions. We research products
              through the lens of real student life—lectures, deadlines, shared rooms, long commutes,
              and tight budgets—and publish guides that respect your time and money.
            </p>

            <h2>Student-Focused Recommendations</h2>
            <p>
              Generic tech reviews often ignore how students actually work. We prioritize portability
              for daily campus carry, battery life for back-to-back classes, keyboards comfortable
              enough for essay marathons, and price ranges that reflect student realities. Whether
              you are an engineering major running simulations or a humanities student living in
              documents and PDFs, our categories are organized around workflows you recognize.
            </p>

            <h2>Independent Research Approach</h2>
            <p>
              Our recommendations are shaped by specification analysis, feature comparisons, user
              feedback patterns, and practical use cases—not by brand marketing briefs. When we
              include affiliate links, they never influence our conclusions. We clearly disclose
              affiliate relationships and maintain editorial separation between revenue and rankings.
            </p>

            <h2>Product Comparison Methodology</h2>
            <p>
              Each guide and product review follows a consistent framework:
            </p>
            <ul>
              <li>Identify the primary student use case (note-taking, coding, CAD, online classes, etc.)</li>
              <li>Compare specifications that materially affect that use case</li>
              <li>Document realistic pros and cons—not only headline features</li>
              <li>Provide estimated price ranges rather than false precision on fluctuating retail prices</li>
              <li>Revisit content when major product generations change the value landscape</li>
            </ul>

            <h2>What We Are Not</h2>
            <p>
              We are not a substitute for your university&apos;s official IT requirements, financial
              advisor, or hands-on testing in a store when possible. We provide research and
              recommendations to support your decision—we do not guarantee every product will fit
              every individual perfectly.
            </p>

            <h2>Transparency</h2>
            <p>
              Some links on this site are affiliate links. We may earn a commission at no additional
              cost to you. Read our{" "}
              <a href="/affiliate-disclosure">Affiliate Disclosure</a> and{" "}
              <a href="/disclaimer">Disclaimer</a> for full details.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
