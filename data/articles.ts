import { createMetadata, siteConfig } from "@/lib/metadata";
import { estimateReadingTime } from "@/lib/utils";
import { content as engineeringLaptops } from "@/data/content/best-laptops-engineering-students-2026";
import { content as budgetLaptops } from "@/data/content/best-budget-laptops-under-50000";
import { content as mechanicalKeyboards } from "@/data/content/best-mechanical-keyboards-students";
import { content as notebooks } from "@/data/content/best-notebooks-college-students";
import { content as deskAccessories } from "@/data/content/best-study-desk-accessories";
import { content as wirelessMouse } from "@/data/content/best-wireless-mouse-productivity";
import { content as tablets } from "@/data/content/best-tablets-note-taking";
import { content as roomSetup } from "@/data/content/student-room-setup-essentials";
import { content as powerBanks } from "@/data/content/best-power-banks-college";
import { content as headphones } from "@/data/content/best-headphones-online-classes";

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt: string;
  category: string;
  image: string;
  imageAlt: string;
  author: string;
  readingTime: number;
  content: string;
  keywords: string[];
};

const articleDefinitions = [
  {
    slug: "best-laptops-engineering-students-2026",
    title: "Best Laptops for Engineering Students 2026",
    excerpt:
      "A practical guide to choosing a laptop that handles CAD, programming, simulations, and everyday coursework without overspending.",
    publishedAt: "2026-01-15",
    updatedAt: "2026-06-01",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=1200&q=80",
    imageAlt: "Engineering student laptop on desk with textbooks",
    author: "StudentTechHub Editorial",
    content: engineeringLaptops,
    keywords: ["engineering laptop", "student laptop 2026", "CAD laptop", "programming laptop"],
  },
  {
    slug: "best-budget-laptops-under-50000",
    title: "Best Budget Laptops Under ₹50000",
    excerpt:
      "Affordable laptops that still deliver reliable performance for lectures, assignments, browsing, and light creative work.",
    publishedAt: "2026-02-03",
    updatedAt: "2026-05-20",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1200&q=80",
    imageAlt: "Budget laptop on a student desk",
    author: "StudentTechHub Editorial",
    content: budgetLaptops,
    keywords: ["budget laptop", "laptop under 50000", "affordable student laptop"],
  },
  {
    slug: "best-mechanical-keyboards-students",
    title: "Best Mechanical Keyboards for Students",
    excerpt:
      "Compact, comfortable mechanical keyboards that improve typing during essays, coding sessions, and long study nights.",
    publishedAt: "2026-02-18",
    updatedAt: "2026-05-15",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=1200&q=80",
    imageAlt: "Mechanical keyboard on study desk",
    author: "StudentTechHub Editorial",
    content: mechanicalKeyboards,
    keywords: ["mechanical keyboard students", "study keyboard", "typing keyboard"],
  },
  {
    slug: "best-notebooks-college-students",
    title: "Best Notebooks for College Students",
    excerpt:
      "Paper quality, binding, and layout matter more than you think. Here is how to pick notebooks that survive a full semester.",
    publishedAt: "2026-03-01",
    updatedAt: "2026-05-10",
    category: "Stationery",
    image: "https://images.unsplash.com/photo-1531346877767-9e812c43a88a?w=1200&q=80",
    imageAlt: "College notebooks and pens on desk",
    author: "StudentTechHub Editorial",
    content: notebooks,
    keywords: ["college notebooks", "study notebooks", "note-taking paper"],
  },
  {
    slug: "best-study-desk-accessories",
    title: "Best Study Desk Accessories",
    excerpt:
      "Small upgrades that make a real difference: lighting, stands, organizers, and tools that keep your workspace functional.",
    publishedAt: "2026-03-12",
    updatedAt: "2026-05-08",
    category: "Productivity",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=1200&q=80",
    imageAlt: "Organized student desk with accessories",
    author: "StudentTechHub Editorial",
    content: deskAccessories,
    keywords: ["desk accessories", "study desk setup", "student workspace"],
  },
  {
    slug: "best-wireless-mouse-productivity",
    title: "Best Wireless Mouse for Productivity",
    excerpt:
      "Comfortable, reliable wireless mice for research, presentations, and daily coursework — without unnecessary gaming features.",
    publishedAt: "2026-03-22",
    updatedAt: "2026-05-05",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=1200&q=80",
    imageAlt: "Wireless mouse on productivity desk",
    author: "StudentTechHub Editorial",
    content: wirelessMouse,
    keywords: ["wireless mouse", "productivity mouse", "student mouse"],
  },
  {
    slug: "best-tablets-note-taking",
    title: "Best Tablets for Note Taking",
    excerpt:
      "Tablets with stylus support can replace stacks of notebooks. We break down what to look for and where compromises make sense.",
    publishedAt: "2026-04-02",
    updatedAt: "2026-05-01",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=1200&q=80",
    imageAlt: "Tablet with stylus for note taking",
    author: "StudentTechHub Editorial",
    content: tablets,
    keywords: ["tablet note taking", "student tablet", "digital notes"],
  },
  {
    slug: "student-room-setup-essentials",
    title: "Student Room Setup Essentials",
    excerpt:
      "Build a dorm or hostel room that supports focus, rest, and study with practical essentials that fit small spaces and budgets.",
    publishedAt: "2026-04-15",
    updatedAt: "2026-04-28",
    category: "Productivity",
    image: "https://images.unsplash.com/photo-1524758631624-e2822fce3041?w=1200&q=80",
    imageAlt: "Minimal student room study corner",
    author: "StudentTechHub Editorial",
    content: roomSetup,
    keywords: ["student room setup", "dorm essentials", "study corner"],
  },
  {
    slug: "best-power-banks-college",
    title: "Best Power Banks for College",
    excerpt:
      "Stay charged between classes with power banks that balance capacity, portability, and safe charging for daily campus life.",
    publishedAt: "2026-04-25",
    updatedAt: "2026-04-25",
    category: "Productivity",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=1200&q=80",
    imageAlt: "Power bank in student backpack",
    author: "StudentTechHub Editorial",
    content: powerBanks,
    keywords: ["power bank college", "student power bank", "portable charger"],
  },
  {
    slug: "best-headphones-online-classes",
    title: "Best Headphones for Online Classes",
    excerpt:
      "Clear audio and a dependable microphone matter for lectures and group calls. These headphones balance comfort, price, and reliability.",
    publishedAt: "2026-05-05",
    updatedAt: "2026-05-05",
    category: "Technology",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200&q=80",
    imageAlt: "Headphones for online classes",
    author: "StudentTechHub Editorial",
    content: headphones,
    keywords: ["headphones online classes", "student headphones", "video call headphones"],
  },
];

export const articles: Article[] = articleDefinitions.map((article) => ({
  ...article,
  readingTime: estimateReadingTime(article.content),
}));

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getLatestArticles(limit = 6): Article[] {
  return [...articles]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
}

export function searchArticles(query: string): Article[] {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return articles;

  return articles.filter(
    (article) =>
      article.title.toLowerCase().includes(normalized) ||
      article.excerpt.toLowerCase().includes(normalized) ||
      article.category.toLowerCase().includes(normalized) ||
      article.keywords.some((keyword) => keyword.toLowerCase().includes(normalized))
  );
}

export function getArticleMetadata(slug: string) {
  const article = getArticleBySlug(slug);
  if (!article) return null;

  return createMetadata({
    title: `${article.title} | ${siteConfig.name}`,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    image: article.image,
    type: "article",
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    keywords: article.keywords,
  });
}
