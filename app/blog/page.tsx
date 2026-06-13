import type { Metadata } from "next";
import BlogCard from "@/components/BlogCard";
import SearchBar from "@/components/SearchBar";
import { articles, searchArticles } from "@/data/articles";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = createMetadata({
  title: "Blog & Buying Guides | StudentTechHub",
  description:
    "Student-focused buying guides covering laptops, study accessories, stationery, productivity tools, and dorm essentials.",
  path: "/blog",
  keywords: ["student buying guides", "tech reviews", "study tools", "college essentials"],
});

type BlogPageProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { q } = await searchParams;
  const filteredArticles = q ? searchArticles(q) : articles;

  return (
    <div className="section-padding bg-white">
      <div className="container-main">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold text-text">Blog & Buying Guides</h1>
          <p className="mt-4 text-lg text-text-muted">
            Practical research to help you choose the right tools for college and campus life.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-xl">
          <SearchBar placeholder="Search buying guides..." />
        </div>

        {q && (
          <p className="mt-6 text-center text-sm text-text-muted">
            {filteredArticles.length} result{filteredArticles.length !== 1 ? "s" : ""} for &quot;{q}&quot;
          </p>
        )}

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredArticles.map((article) => (
            <BlogCard key={article.slug} article={article} />
          ))}
        </div>

        {filteredArticles.length === 0 && (
          <p className="mt-10 text-center text-text-muted">
            No guides found. Try a different search term or browse all articles above.
          </p>
        )}
      </div>
    </div>
  );
}
