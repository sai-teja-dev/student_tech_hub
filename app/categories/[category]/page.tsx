import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import {
  categoryMeta,
  getProductsByCategory,
  type Product,
} from "@/data/products";
import { createMetadata } from "@/lib/metadata";

type CategoryKey = Product["category"];

type CategoryPageProps = {
  params: Promise<{ category: string }>;
};

const validCategories: CategoryKey[] = ["technology", "stationery", "productivity"];

function isValidCategory(category: string): category is CategoryKey {
  return validCategories.includes(category as CategoryKey);
}

export async function generateStaticParams() {
  return validCategories.map((category) => ({ category }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  if (!isValidCategory(category)) return {};

  const meta = categoryMeta[category];
  return createMetadata({
    title: `${meta.title} Recommendations | StudentTechHub`,
    description: meta.description,
    path: `/categories/${category}`,
    keywords: meta.subcategories.map((s) => `student ${s.toLowerCase()}`),
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categoryParam } = await params;

  if (!isValidCategory(categoryParam)) {
    return (
      <div className="section-padding bg-white">
        <div className="container-main text-center">
          <h1 className="text-3xl font-bold text-text">Category Not Found</h1>
          <p className="mt-4 text-text-muted">The category you requested does not exist.</p>
        </div>
      </div>
    );
  }

  const meta = categoryMeta[categoryParam];
  const products = getProductsByCategory(categoryParam);

  return (
    <div className="section-padding bg-white">
      <div className="container-main">
        <header className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold text-text">{meta.title}</h1>
          <p className="mt-4 text-lg text-text-muted">{meta.description}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {meta.subcategories.map((sub) => (
              <span
                key={sub}
                className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-text-muted"
              >
                {sub}
              </span>
            ))}
          </div>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
