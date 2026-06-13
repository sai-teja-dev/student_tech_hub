import Link from "next/link";
import Image from "next/image";
import { formatDate } from "@/lib/utils";
import type { Article } from "@/data/articles";

type BlogCardProps = {
  article: Article;
};

export default function BlogCard({ article }: BlogCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-border bg-white">
      <Link href={`/blog/${article.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-secondary">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-text-muted">
          <span className="rounded-full bg-secondary px-2.5 py-0.5 font-medium">{article.category}</span>
          <span>{formatDate(article.publishedAt)}</span>
          <span>·</span>
          <span>{article.readingTime} min read</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold text-text">
          <Link href={`/blog/${article.slug}`} className="hover:underline">
            {article.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-text-muted">{article.excerpt}</p>
        <Link
          href={`/blog/${article.slug}`}
          className="mt-4 text-sm font-semibold text-text hover:underline"
        >
          Read guide →
        </Link>
      </div>
    </article>
  );
}
