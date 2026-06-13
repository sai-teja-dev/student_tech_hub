const trustPoints = [
  {
    title: "Independent research",
    description:
      "We evaluate products based on student needs, not brand partnerships. Our recommendations come from hands-on research and real-world use cases.",
  },
  {
    title: "Student-focused recommendations",
    description:
      "Every guide considers budgets, dorm constraints, coursework demands, and the realities of campus life.",
  },
  {
    title: "Honest reviews",
    description:
      "We highlight both strengths and limitations so you can make informed decisions without marketing hype.",
  },
  {
    title: "Product comparisons",
    description:
      "Side-by-side breakdowns help you understand trade-offs between price, performance, and portability.",
  },
  {
    title: "Updated regularly",
    description:
      "We revisit guides when new models launch and when student workflows change, keeping advice current.",
  },
];

export default function WhyTrustUs() {
  return (
    <section className="section-padding bg-white" aria-labelledby="trust-heading">
      <div className="container-main">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="trust-heading" className="text-3xl font-bold text-text">
            Why Trust StudentTechHub
          </h2>
          <p className="mt-4 text-text-muted">
            Our goal is simple: help students spend wisely on tools that actually support learning.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trustPoints.map((point) => (
            <article
              key={point.title}
              className="rounded-xl border border-border bg-white p-6"
            >
              <div className="mb-4 h-1 w-10 rounded-full bg-primary" aria-hidden="true" />
              <h3 className="text-lg font-semibold text-text">{point.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{point.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
