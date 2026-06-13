import Link from "next/link";

export default function Hero() {
  return (
    <section className="section-padding bg-white">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-block rounded-full bg-primary/20 px-4 py-1 text-sm font-medium text-text">
            Student-focused product research
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
            Helping Students Make Smarter Buying Decisions
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-text-muted sm:text-xl">
            We research technology, study tools, and student essentials so you can choose the
            right products with confidence.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/blog"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-text hover:bg-primary-dark"
            >
              Read Buying Guides
            </Link>
            <Link
              href="/categories/technology"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-6 py-3 text-sm font-semibold text-text hover:bg-secondary"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
