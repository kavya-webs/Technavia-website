import { MetadataRoute } from "next";
import { ARTICLES, RESULTS } from "@/lib/data";

const MONTH_INDEX: Record<string, string> = {
  january: "01",
  february: "02",
  march: "03",
  april: "04",
  may: "05",
  june: "06",
  july: "07",
  august: "08",
  september: "09",
  october: "10",
  november: "11",
  december: "12",
};

function parseArticleDate(rawDate: string): Date {
  const trimmed = rawDate.trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) {
    return new Date(`${trimmed.slice(0, 10)}T00:00:00.000Z`);
  }
  const parts = trimmed.split(/\s+/);
  if (parts.length === 2 && /^\d{4}$/.test(parts[1])) {
    const month = MONTH_INDEX[parts[0].toLowerCase()];
    if (month) {
      return new Date(`${parts[1]}-${month}-01T00:00:00.000Z`);
    }
  }
  return new Date("2026-12-03T00:00:00.000Z");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://technaviatechnology.com";

  // Static core indexable routes (200 OK canonicals only; legal/private/lp noindexed routes omitted)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date("2026-12-09T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date("2026-12-09T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/pricing`,
      lastModified: new Date("2026-12-08T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/seo`,
      lastModified: new Date("2026-12-09T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/services/web-development`,
      lastModified: new Date("2026-12-09T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/ai-automations`,
      lastModified: new Date("2026-12-09T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/results`,
      lastModified: new Date("2026-12-08T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/case-studies`,
      lastModified: new Date("2026-12-08T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: new Date("2026-12-08T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/process`,
      lastModified: new Date("2026-12-09T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blogs`,
      lastModified: new Date("2026-12-09T00:00:00.000Z"),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date("2026-12-09T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date("2026-12-09T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/book`,
      lastModified: new Date("2026-12-01T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq`,
      lastModified: new Date("2026-12-09T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/tools`,
      lastModified: new Date("2026-12-09T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/industries`,
      lastModified: new Date("2026-11-27T00:00:00.000Z"),
      changeFrequency: "monthly",
      priority: 0.75,
    },
  ];

  // Dynamic verified proof case studies synced from src/lib/data.ts
  const resultRoutes: MetadataRoute.Sitemap = RESULTS.map((res) => ({
    url: `${baseUrl}/results/${res.id}`,
    lastModified: new Date("2026-12-08T00:00:00.000Z"),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  // Dynamic published articles synced from src/lib/data.ts (excludes DRAFT_ARTICLES)
  const blogRoutes: MetadataRoute.Sitemap = ARTICLES.map((article) => ({
    url: `${baseUrl}/blogs/${article.slug}`,
    lastModified: parseArticleDate(
      article.updatedIso || article.publishedIso || article.date
    ),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...resultRoutes, ...blogRoutes];
}
