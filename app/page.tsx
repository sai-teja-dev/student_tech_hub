import Hero from "@/components/Hero";
import BlogCard from "@/components/BlogCard";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import WhyTrustUs from "@/components/WhyTrustUs";
import Newsletter from "@/components/Newsletter";
import SearchBar from "@/components/SearchBar";
import { getLatestArticles } from "@/data/articles";
import { getFeaturedProducts, getProductsByCategory, categoryMeta } from "@/data/products";

const categories = [
  {
    title: categoryMeta.technology.title,
    description: categoryMeta.technology.description,
    href: "/categories/technology",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    imageAlt: "Student using laptop for coursework",
    itemCount: getProductsByCategory("technology").length,
  },
  {
    title: categoryMeta.stationery.title,
    description: categoryMeta.stationery.description,
    href: "/categories/stationery",
    image: "https://images.unsplash.com/photo-1456513087680-9fa5bd086831?w=800&q=80",
    imageAlt: "Stationery and notebooks on desk",
    itemCount: getProductsByCategory("stationery").length,
  },
  {
    title: categoryMeta.productivity.title,
    description: categoryMeta.productivity.description,
    href: "/categories/productivity",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
    imageAlt: "Productive student workspace",
    itemCount: getProductsByCategory("productivity").length,
  },
];

const studentResources = [
  {
    title: "Buying Guides",
    description: "In-depth comparisons to help you choose laptops, accessories, and study tools.",
    href: "/blog",
  },
  {
    title: "Technology Picks",
    description: "Curated recommendations for laptops, keyboards, headphones, and more.",
    href: "/categories/technology",
  },
  {
    title: "Study Setup Tips",
    description: "Desk accessories and room essentials for a focused workspace.",
    href: "/categories/productivity",
  },
  {
    title: "Affiliate Disclosure",
    description: "Transparent information about how we fund our independent research.",
    href: "/affiliate-disclosure",
  },
];

export default function HomePage() {
  const latestArticles = getLatestArticles(3);
  const featuredProducts = getFeaturedProducts().slice(0, 6);

  return (
    <>
      <Hero />

      <section className="section-padding bg-secondary/30" aria-labelledby="featured-guides">
        <div className="container-main">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="featured-guides" className="text-3xl font-bold text-text">
                Featured Guides
              </h2>
              <p className="mt-2 max-w-2xl text-text-muted">
                Latest buying guides researched for real student budgets and daily study needs.
              </p>
            </div>
            <SearchBar className="w-full sm:max-w-sm" />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestArticles.map((article) => (
              <BlogCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white" aria-labelledby="popular-categories">
        <div className="container-main">
          <h2 id="popular-categories" className="text-3xl font-bold text-text">
            Popular Categories
          </h2>
          <p className="mt-2 max-w-2xl text-text-muted">
            Browse recommendations by the type of gear you are shopping for.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <CategoryCard key={category.href} {...category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary/30" aria-labelledby="recommended-products">
        <div className="container-main">
          <h2 id="recommended-products" className="text-3xl font-bold text-text">
            Recommended Products
          </h2>
          <p className="mt-2 max-w-2xl text-text-muted">
            Honest picks with clear pros, cons, and estimated price ranges.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <WhyTrustUs />

      <section className="section-padding bg-white" aria-labelledby="student-resources">
        <div className="container-main">
          <h2 id="student-resources" className="text-3xl font-bold text-text">
            Student Resources
          </h2>
          <p className="mt-2 max-w-2xl text-text-muted">
            Helpful starting points for research, setup planning, and transparent disclosures.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {studentResources.map((resource) => (
              <a
                key={resource.href}
                href={resource.href}
                className="rounded-xl border border-border bg-white p-6 hover:border-primary"
              >
                <h3 className="text-lg font-semibold text-text">{resource.title}</h3>
                <p className="mt-2 text-sm text-text-muted">{resource.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
