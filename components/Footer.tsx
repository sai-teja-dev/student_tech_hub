import Link from "next/link";

const footerLinks = {
  company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
  legal: [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
    { href: "/disclaimer", label: "Disclaimer" },
  ],
  categories: [
    { href: "/categories/technology", label: "Technology" },
    { href: "/categories/stationery", label: "Stationery" },
    { href: "/categories/productivity", label: "Productivity" },
  ],
  resources: [{ href: "/blog", label: "Blog" }],
};

export default function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/50">
      <div className="container-main section-padding">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-bold text-text">
              Student<span className="text-primary-dark">Tech</span>Hub
            </p>
            <p className="mt-3 text-sm leading-relaxed text-text-muted">
              Independent research and honest recommendations to help students choose technology,
              study tools, and essentials with confidence.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-text">Company</h2>
            <ul className="mt-4 space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-text-muted hover:text-text">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-text">Categories</h2>
            <ul className="mt-4 space-y-2">
              {footerLinks.categories.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-text-muted hover:text-text">
                    {link.label}
                  </Link>
                </li>
              ))}
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-text-muted hover:text-text">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-text">Legal</h2>
            <ul className="mt-4 space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-text-muted hover:text-text">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8">
          <p className="text-center text-sm text-text-muted">
            © {new Date().getFullYear()} StudentTechHub. All rights reserved.
          </p>
          <p className="mt-2 text-center text-xs text-text-muted">
            Some links on this website may be affiliate links. We may earn a commission at no
            additional cost to you. See our{" "}
            <Link href="/affiliate-disclosure" className="underline hover:text-text">
              Affiliate Disclosure
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
