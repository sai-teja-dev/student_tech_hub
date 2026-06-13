import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import StructuredData from "@/components/StructuredData";
import { articles, getArticleBySlug, getArticleMetadata } from "@/data/articles";
import { markdownToHtml } from "@/lib/markdown";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/lib/metadata";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  return getArticleMetadata(slug) ?? {};
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const htmlContent = markdownToHtml(article.content);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: article.image,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${article.slug}`,
    },
  };

  return (
    <article className="section-padding bg-white">
      <StructuredData data={articleSchema} />
      <div className="container-main">
        <div className="mx-auto max-w-3xl">
          <header>
            <p className="text-sm font-medium text-text-muted">
              <span className="rounded-full bg-secondary px-2.5 py-0.5">{article.category}</span>
            </p>
            <h1 className="mt-4 text-4xl font-bold text-text">{article.title}</h1>
            <p className="mt-4 text-lg text-text-muted">{article.excerpt}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm text-text-muted">
              <span>By {article.author}</span>
              <span>·</span>
              <time dateTime={article.publishedAt}>{formatDate(article.publishedAt)}</time>
              <span>·</span>
              <span>{article.readingTime} min read</span>
            </div>
          </header>

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl bg-secondary">
            <Image
              src={article.image}
              alt={article.imageAlt}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>

          <div
            className="prose-content mt-10"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          <div className="mt-12 rounded-xl border border-border bg-secondary/30 p-6">
            <p className="text-sm text-text-muted">
              <strong className="text-text">Affiliate disclosure:</strong> Some links on this website
              may be affiliate links. We may earn a commission at no additional cost to you. Prices
              and availability change—verify details with retailers before purchasing.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}
