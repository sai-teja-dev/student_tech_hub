export const siteConfig = {
  name: "StudentTechHub",
  title: "StudentTechHub — Student Technology & Study Essentials",
  description:
    "Independent research and honest recommendations for laptops, study tools, stationery, and productivity gear to help students make smarter buying decisions.",
  url: "https://studenttechhub.com",
  email: "hello@studenttechhub.com",
  locale: "en_US",
  twitterHandle: "@studenttechhub",
};

export type PageMetadata = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  keywords?: string[];
};

export function createMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  keywords,
}: PageMetadata) {
  const url = `${siteConfig.url}${path}`;
  const ogImage = image ?? `${siteConfig.url}/og-default.jpg`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      site: siteConfig.twitterHandle,
      images: [ogImage],
    },
  };
}
