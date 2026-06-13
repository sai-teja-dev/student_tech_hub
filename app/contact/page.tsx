import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { createMetadata, siteConfig } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Contact Us | StudentTechHub",
  description:
    "Get in touch with StudentTechHub for questions, feedback, or partnership inquiries. Find answers to common questions in our FAQ.",
  path: "/contact",
});

const faqs = [
  {
    question: "Do you accept free products for review?",
    answer:
      "We may request review samples in some cases, but editorial conclusions remain independent. Sponsored content, if ever published, will be clearly labeled separately from buying guides.",
  },
  {
    question: "How often do you update buying guides?",
    answer:
      "We review major guides when new product generations launch or when pricing shifts significantly. Each article displays published and updated dates for transparency.",
  },
  {
    question: "Can you recommend a product for my specific major?",
    answer:
      "Our guides are organized by use case and budget. For personalized advice, share your major, software requirements, and budget via the contact form—we read every message even if response times vary.",
  },
  {
    question: "Are your price ranges accurate?",
    answer:
      "Prices fluctuate with sales, region, and availability. We provide estimated ranges based on typical retail pricing at the time of writing. Always verify current prices before purchasing.",
  },
  {
    question: "How do affiliate links work?",
    answer:
      "If you purchase through certain links, we may earn a commission at no extra cost to you. This supports site maintenance and research. See our Affiliate Disclosure page for complete details.",
  },
];

export default function ContactPage() {
  return (
    <div className="section-padding bg-white">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold text-text">Contact Us</h1>
          <p className="mt-4 text-lg text-text-muted">
            Questions, corrections, or feedback—we would like to hear from you.
          </p>
          <p className="mt-2 text-sm text-text-muted">
            Email:{" "}
            <a href={`mailto:${siteConfig.email}`} className="font-medium text-text underline">
              {siteConfig.email}
            </a>
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          <ContactForm />
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-2xl font-bold text-text">Frequently Asked Questions</h2>
          <div className="mt-8 space-y-6">
            {faqs.map((faq) => (
              <article key={faq.question} className="rounded-xl border border-border p-6">
                <h3 className="text-lg font-semibold text-text">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-muted">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
